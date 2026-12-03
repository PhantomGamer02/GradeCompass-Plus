/**
 * The non-gradebook tabs.
 *
 * - **Student info** comes from `PXP_Get_StudentSummary`, the same
 *   RTCommunication call the portal makes on every page load.
 * - **Documents and mail** live on pages that, unlike the gradebook, do not
 *   embed their rows. They declare a `PXPRemoteDataStore` and fetch from
 *   `DXDataGridRequest` after the page loads, so reading their HTML alone finds
 *   nothing at all — these readers follow that call instead.
 *
 * Column names still vary by district. Each reader distinguishes "the server
 * said there are none" from "this page was not understood" and reports the
 * latter as an error listing the columns it did find, because a lane that
 * silently returns nothing looks healthy for months.
 */

import type {
	Absence,
	Attendance,
	AttendanceDetailPeriod,
	Period
} from '$lib/types/Attendance';
import type { CourseHistory, CourseHistoryCourse } from '$lib/types/CourseHistory';
import type { Documents, StudentDocumentData } from '$lib/types/Documents';
import type { InboxItemListingsMessageXML, MailData } from '$lib/types/MailData';
import type { StudentInfo } from '$lib/types/StudentInfo';
import { PortalAuthError, PortalError, looksLikeLoginPage, type PortalSession } from './client';
import type { PortalContext } from './gradebook';
import { decodeEntities, readCellValue, stripTags } from './html';
import {
	findNavPath,
	normalizeDate,
	parseAttendanceDates,
	parseAttendanceCalendarDates,
	parseAttendanceRows,
	parseCellHref,
	parseDocumentKeys,
	parseGridRows,
	parseNavigation,
	parseRemoteDataStores,
	toNumber,
	type GridRow,
	type NavLink,
	type RemoteDataStore
} from './parse';
import type { SummaryStudent } from './types';

const XSD = 'http://www.w3.org/2001/XMLSchema';
const XSI = 'http://www.w3.org/2001/XMLSchema-instance';

const namespaces = { '_xmlns:xsd': XSD, '_xmlns:xsi': XSI };

/** Case-insensitive lookup across the column names a district might use. */
function field(row: GridRow, ...names: string[]): string | undefined {
	const lookup = new Map(Object.entries(row).map(([key, value]) => [key.toLowerCase(), value]));

	for (const name of names) {
		const value = lookup.get(name.toLowerCase());
		if (value === undefined || value === null || value === '') continue;

		if (typeof value === 'string' || typeof value === 'number') return String(value);

		// Grid cells often wrap their text in a JSON object keyed `value`.
		if (typeof value === 'object' && 'value' in value) {
			const inner = (value as { value?: unknown }).value;
			if (typeof inner === 'string' || typeof inner === 'number') return String(inner);
		}
	}

	return undefined;
}

/**
 * A grid cell as display text.
 *
 * The portal renders links inside its cells, so a column's value is often
 * markup like `<a href="PXP_ShowDocument…">Subject</a>` rather than the string
 * it appears to be. Anything shown as plain text has to come through here, or
 * the markup itself ends up on screen.
 *
 * Message bodies are the exception — those are meant to stay HTML.
 */
function text(row: GridRow, ...names: string[]): string | undefined {
	const value = field(row, ...names);
	if (value === undefined) return undefined;

	if (!value.includes('<')) return decodeEntities(value).trim() || undefined;

	return stripTags(value) || undefined;
}

/** The first cell among `names` whose markup contains a real link. */
function cellHref(row: GridRow, ...names: string[]): string | undefined {
	for (const name of names) {
		const match = Object.entries(row).find(([key]) => key.toLowerCase() === name.toLowerCase());

		const href = parseCellHref(match?.[1]);
		if (href) return href;
	}

	return undefined;
}

async function loadPage(session: PortalSession, path: string, lane: string): Promise<string> {
	const html = await session.getPage(path);

	if (looksLikeLoginPage(html))
		throw new PortalError(`The portal session expired while loading ${lane}`, 401);

	return html;
}

/**
 * Where each module lives: patterns to recognise it in the portal's menu, and
 * the conventional page names to try when the menu does not list it.
 *
 * Page names are not uniform across districts — Synergy Mail is
 * `PXP2_Messages.aspx` on some and `PXP2_SynergyMail.aspx` on others.
 */
export const MODULE_PAGES = {
	documents: {
		match: [/PXP2_Documents\.aspx/i],
		defaults: ['/PXP2_Documents.aspx?AGU=0'],
		looksRight: (html: string) => /DocumentsGrid|DocumentTitle|DocumentUploadDate/i.test(html)
	},
	mail: {
		match: [/PXP2_Messages\.aspx/i, /PXP2_SynergyMail\.aspx/i, /PXP2_Mail\.aspx/i],
		defaults: [
			'/PXP2_Messages.aspx?AGU=0&folderType=Inbox',
			'/PXP2_Messages.aspx?AGU=0',
			'/PXP2_SynergyMail.aspx?AGU=0'
		],
		looksRight: (html: string) => /InboxGrid|SMMessageGU|folderType|MessageSubject/i.test(html)
	},
	attendance: {
		// Districts that do not enable the Attendance module often surface the
		// same information through the Calendar instead.
		match: [/PXP2_Attendance\.aspx/i, /PXP2_Calendar\.aspx/i],
		defaults: ['/PXP2_Attendance.aspx?AGU=0', '/PXP2_Calendar.aspx?AGU=0'],
		// Loading the module's own scripts counts as the module being present.
		// Before a term starts there is no calendar to render, and treating that
		// as "your district doesn't publish attendance" would be wrong.
		looksRight: (html: string) =>
			/attendance-root|calendar-sm|att-icon|data-date=/i.test(html) ||
			/PXP2_Attendance\.js|PXP2_ReportAbsence\.js/i.test(html)
	},
	courseHistory: {
		match: [/PXP2_CourseHistory\.aspx/i],
		defaults: ['/PXP2_CourseHistory.aspx?AGU=0'],
		looksRight: (html: string) =>
			/CourseHistory|MarkName|SchoolYear|PXP2_CourseHistory\.js/i.test(html)
	},
	studentInfo: {
		// Some districts publish demographics as "My Account" instead.
		match: [/PXP2_Student\.aspx/i, /PXP2_MyAccount\.aspx/i],
		defaults: ['/PXP2_Student.aspx?AGU=0', '/PXP2_MyAccount.aspx?AGU=0'],
		looksRight: () => true
	}
} as const;

export type ModuleName = keyof typeof MODULE_PAGES;

/** Loads the portal menu once per session. */
export async function loadNavigation(
	session: PortalSession,
	context: PortalContext
): Promise<NavLink[]> {
	context.navigation ??= parseNavigation(await session.getPage('/Home_PXP2.aspx?AGU=0'));

	return context.navigation;
}

/**
 * Resolves a module's page: the menu first, then the conventional names, each
 * actually fetched so a district that simply names things differently still
 * works. Only when nothing responds is the module reported as unavailable.
 */
export async function resolveModulePage(
	session: PortalSession,
	context: PortalContext,
	module: ModuleName
): Promise<{ path: string; html: string }> {
	context.modulePaths ??= {};

	const nav = await loadNavigation(session, context);

	const candidates = [
		context.modulePaths[module],
		findNavPath(nav, [...MODULE_PAGES[module].match]),
		...MODULE_PAGES[module].defaults
	].filter((path): path is string => typeof path === 'string');

	let lastError: unknown;
	let served = false;

	for (const path of [...new Set(candidates)]) {
		try {
			const html = await session.getPage(path);

			if (looksLikeLoginPage(html))
				throw new PortalError(`The portal session expired while loading ${module}`, 401);

			// A district with the module switched off still answers 200 — with the
			// site shell. Status alone is not evidence the page is the right one.
			served = true;
			if (!MODULE_PAGES[module].looksRight(html)) continue;

			context.modulePaths[module] = path;

			return { path, html };
		} catch (error) {
			if (error instanceof PortalError && error.status === 401) throw error;

			lastError = error;
		}
	}

	throw new PortalError(
		served
			? `Your district does not publish ${module} to StudentVUE.`
			: `Your district's portal did not serve a ${module} page. ${lastError instanceof Error ? lastError.message : ''}`.trim(),
		404
	);
}

const DX_DATA_GRID = '/service/PXP2Communication.asmx/DXDataGridRequest';

/**
 * Loads a remote grid's rows the way the portal's own DevExpress store does.
 *
 * `gridParameters` is passed straight back to the server untouched — it is the
 * page's own opaque configuration, and inventing one does not work.
 */
export async function fetchRemoteGridRows(
	session: PortalSession,
	context: PortalContext,
	store: RemoteDataStore
): Promise<GridRow[]> {
	const response = await session.postJson<{
		d?: { data?: unknown[]; totalCount?: number };
		data?: unknown[];
	}>(DX_DATA_GRID, {
		request: {
			agu: context.agu,
			dataRequestType: 'Load',
			gridParameters: store.gridParameters,
			dataSourceTypeName: store.dataSourceType,
			loadOptions: { skip: 0, take: 500, requireTotalCount: true }
		}
	});

	const rows = response.d?.data ?? response.data ?? [];

	return rows.filter(
		(row): row is GridRow => typeof row === 'object' && row !== null && !Array.isArray(row)
	);
}

interface GridResult {
	rows: GridRow[];
	/** `none` means the page was not understood, as opposed to being empty. */
	source: 'inline' | 'remote' | 'none';
}

/**
 * Rows for a page's grid, from wherever that page keeps them: inline first,
 * then each remote store whose name matches `wants`.
 *
 * The distinction in `source` matters. A remote store that answers with zero
 * rows means the student genuinely has none; finding no store at all means the
 * page is laid out in a way this code does not understand, and reporting that
 * as "you have no documents" would be a lie.
 */
async function gridRows(
	session: PortalSession,
	context: PortalContext,
	html: string,
	gridName: string,
	identify: (row: GridRow) => boolean,
	wants: RegExp
): Promise<GridResult> {
	const inline = parseGridRows(html, gridName, identify).filter(identify);
	if (inline.length > 0) return { rows: inline, source: 'inline' };

	const stores = parseRemoteDataStores(html).filter((store) => wants.test(store.dataSourceType));

	let answered = false;

	for (const store of stores) {
		try {
			const rows = await fetchRemoteGridRows(session, context, store);
			answered = true;

			if (rows.length > 0) return { rows, source: 'remote' };
		} catch {
			// Try the next store; the page can declare several.
		}
	}

	return { rows: [], source: answered ? 'remote' : 'none' };
}

/** Names the columns a page actually had, so a mapping gap is diagnosable. */
const unreadable = (lane: string, rows: GridRow[]) =>
	new PortalError(
		`GradeCompass could not read your district's ${lane} page.` +
			(rows.length > 0 ? ` Columns found: ${Object.keys(rows[0] ?? {}).join(', ')}` : '')
	);

/* ------------------------------------------------------------------ *
 * Student info
 * ------------------------------------------------------------------ */

/** Every spelling of the grade-level field seen across districts' summaries. */
const GRADE_KEYS = /^(grade|gradelevel|currentgrade|studentgrade|gradelvl|grd)$/i;

/** A plausible grade level, so a bad read never becomes a confident answer. */
const GRADE_VALUE = /^(?:grade\s*)?(?:1[0-2]|[1-9]|K|KG|TK|PK|PreK)$/i;

/**
 * Grade level out of the student summary.
 *
 * `PXP_Get_StudentSummary` is not consistent between districts: some spell the
 * field `grade`, some `gradeLevel`, and some omit it entirely. The summary is
 * plain JSON straight off the portal, so the keys are matched rather than
 * assumed, and a missing one yields `''` rather than a number.
 */
function summaryGrade(student: SummaryStudent): string {
	for (const [key, value] of Object.entries(student)) {
		if (!GRADE_KEYS.test(key.replace(/[\s_-]/g, ''))) continue;
		if (typeof value !== 'string' && typeof value !== 'number') continue;

		const grade = String(value).trim();

		// `0` is what a district sends for "not set", not a real grade level.
		if (grade && grade !== '0') return grade;
	}

	return '';
}

/**
 * Second source for the grade level: the student info page, read only when the
 * summary carried none.
 *
 * Districts lay this page out differently and no capture of one that omits the
 * grade was available, so the scrape is deliberately narrow — a label reading
 * "Grade" followed by its value — and anything that does not look like a grade
 * level is discarded. Failing to find one leaves the field empty, which the
 * page handles; guessing would put a wrong grade on screen instead.
 */
async function scrapeGrade(session: PortalSession, context: PortalContext): Promise<string> {
	try {
		const { html } = await resolveModulePage(session, context, 'studentInfo');

		for (const match of html.matchAll(/Grade(?:\s*Level)?\s*:?\s*<\/[^>]+>([\s\S]{0,200})/gi)) {
			const value = stripTags(match[1] ?? '').split(/\s+/)[0] ?? '';

			if (GRADE_VALUE.test(value)) return value;
		}
	} catch {
		// A district that does not publish this page is not an error here.
	}

	return '';
}

export async function fetchStudentInfo(
	session: PortalSession,
	context: PortalContext
): Promise<StudentInfo> {
	const student = context.summary?.students?.[0];

	if (!student) throw new PortalError('The portal did not return your student details');

	// The portal serves the photo as an ordinary authenticated file; the app
	// renders it as a data URI, so it has to come back base64-encoded.
	const photo = student.photo
		? await session.getBase64(`/${student.photo.replace(/^\/+/, '')}`)
		: undefined;

	const grade = summaryGrade(student) || (await scrapeGrade(session, context));

	return {
		FormattedName: student.name ?? '',
		PermID: toNumber(student.sisNumber) ?? 0,
		// Not published on this surface; the portal exposes no demographics here.
		Gender: '',
		Grade: grade,
		Photo: photo ?? '',
		...namespaces,
		_Type: 'Short',
		_ShowPhysicianAndDentistInfo: 'false'
	};
}

/* ------------------------------------------------------------------ *
 * Attendance fallback
 * ------------------------------------------------------------------ */

const ATT_CALENDAR_DAY = '/service/PXP2Communication.asmx/AttGetCalendarDay';
const MAX_ATTENDANCE_DAYS = 400;

function schoolYearProbeDates(referenceDates: string[]): string[] {
	const parsed = referenceDates
		.map((value) => {
			const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
			return match
				? new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]))
				: undefined;
		})
		.filter((date): date is Date => date !== undefined && !Number.isNaN(date.getTime()));
	const reference = parsed.at(-1) ?? new Date();
	const startYear = reference.getMonth() >= 6 ? reference.getFullYear() : reference.getFullYear() - 1;
	const hasAugustDate = parsed.some((date) => date.getMonth() === 7);
	const start = new Date(startYear, hasAugustDate ? 7 : 8, 1);
	const end = new Date(startYear + 1, 5, 30);
	const dates: string[] = [];

	for (const date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
		if (date.getDay() === 0 || date.getDay() === 6) continue;
		dates.push(`${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`);
	}

	return dates;
}

interface CalendarDayResponse {
	d?: {
		Error?: { Message?: string } | string | null;
		Data?: {
			PeriodDailySummary?: {
				Schools?: { SchoolName?: string; Terms?: { Rows?: GridRow[] }[] }[];
				[key: string]: unknown;
			};
			PeriodSummary?: {
				Schools?: { SchoolName?: string; Terms?: { Rows?: GridRow[] }[] }[];
			};
			[key: string]: unknown;
		};
		[key: string]: unknown;
	};
}

interface CalendarDayData {
	rows: GridRow[];
	schedulePeriods: Period[];
	scheduleDetails: AttendanceDetailPeriod[];
	notScheduled: boolean;
	note: string;
	reason: string;
	codeReasonType: string;
	codeDescription: string;
}

/**
 * Day notes are not consistently placed in the portal response. Some
 * districts put them on PeriodDailySummary, while others put them on a
 * containing day object. Search object properties, but do not descend into
 * period rows: those are period-level values, not the day's note.
 */
function nestedDayText(value: unknown, names: string[], depth = 0): string {
	if (depth > 5 || value === null || typeof value !== 'object' || Array.isArray(value)) return '';

	const record = value as Record<string, unknown>;
	const wanted = new Set(names.map((name) => name.toLowerCase()));
	for (const [key, raw] of Object.entries(record)) {
		if (wanted.has(key.toLowerCase())) {
			const result = text(record as GridRow, key);
			if (result) return result;
		}
	}

	for (const [key, nested] of Object.entries(record)) {
		if (/^(rows?|periods?)$/i.test(key)) continue;
		const result = nestedDayText(nested, names, depth + 1);
		if (result) return result;
	}

	return '';
}

function firstRowText(rows: GridRow[], names: string[]): string {
	for (const row of rows) {
		const value = text(row, ...names);
		if (value) return value;
	}

	return '';
}

function attendanceSchedule(rows: GridRow[], schoolName: string): {
	periods: Period[];
	details: AttendanceDetailPeriod[];
} {
	const periods: Period[] = [];
	const details: AttendanceDetailPeriod[] = [];

	for (const row of rows) {
		const number = text(row, 'Period', 'PeriodNumber', 'periodNumber', 'PeriodNum');
		if (!number || !Array.isArray(row.Sections)) continue;

		for (const rawSection of row.Sections) {
			if (typeof rawSection !== 'object' || rawSection === null || Array.isArray(rawSection))
				continue;
			const section = rawSection as GridRow;
			const reason = text(section, 'ReasonDescription', 'Description', 'Reason') ?? '';
			const course = text(section, 'Course', 'CourseTitle', 'ClassName') ?? '';
			const room = text(section, 'Room', 'RoomName', 'Location') ?? '';
			const teacher = text(section, 'Teacher', 'Staff', 'TeacherName') ?? '';
			const icon = text(section, 'ReasonTypeIcon', 'IconName', 'AttendanceIcon') ?? '';
			const time = text(row, 'Time', 'PeriodTime', 'timeRange') ?? '';

			periods.push({
				_Number: number,
				_Name: reason,
				_Reason: reason,
				_Course: course,
				_Staff: teacher,
				_StaffEMail: '',
				_IconName: icon,
				_SchoolName: schoolName,
				_StaffGU: text(section, 'StaffGU') ?? '',
				_OrgYearGU: ''
			});
			details.push({
				_Number: number,
				_Name: reason,
				_Time: time,
				_Course: course,
				_Room: room,
				_Teacher: teacher,
				_Reason: reason,
				_Note: ''
			});
		}
	}

	return { periods, details };
}

function attendanceGridPeriod(row: GridRow, column: string, schoolName: string): Period {
	const raw = row[column];
	const markup = attendanceCellValue(raw);
	const icon = markup.match(/\bclass=["']([^"']*\batt-icon\b[^"']*)["']/i)?.[1] ?? '';
	const code = markup.match(/\bdata-type=["']([^"']+)["']/i)?.[1]?.toUpperCase() ?? '';
	const codeStatus: Record<string, string> = {
		ABS: 'Absent',
		TDY: 'Tardy',
		EXC: 'Excused',
		ACT: 'Activity'
	};
	const status = attendanceCellText(row, column) ?? '';
	const number = column.match(/^AttPeriods?_([^.]*)/i)?.[1] ?? '';
	const reason = status || codeStatus[code] || '';

	return {
		_Number: number,
		_Name: reason || icon,
		_Reason: reason,
		_Course: '',
		_Staff: '',
		_StaffEMail: '',
		_IconName: [icon, code].filter(Boolean).join(' '),
		_SchoolName: schoolName,
		_StaffGU: '',
		_OrgYearGU: ''
	};
}

function attendanceCellValue(value: unknown): string {
	if (typeof value === 'string') return readCellValue(value) ?? value;
	if (typeof value === 'number' && Number.isFinite(value)) return String(value);
	if (typeof value === 'object' && value !== null && 'value' in value)
		return attendanceCellValue((value as { value?: unknown }).value);
	return '';
}

function attendanceCellText(row: GridRow, column: string): string | undefined {
	const value = attendanceCellValue(row[column]);
	if (!value) return undefined;
	return (value.includes('<') ? stripTags(value) : decodeEntities(value).trim()) || undefined;
}

function isNotScheduledAttendanceValue(value: unknown): boolean {
	const content = attendanceCellValue(value);
	return /not\s*scheduled|non[-\s]?instructional|data-type=["']?NS\b|icon[_-]?not[-_]?scheduled/i.test(
		content
	);
}

function attendanceGridRecord(row: GridRow, schoolName: string): Absence | undefined {
	const date = normalizeDate(text(row, 'Date'));
	if (!date) return undefined;

	const periodColumns = Object.keys(row).filter((key) => /^AttPeriods?_/i.test(key));
	const scheduledPeriodColumns = periodColumns.filter(
		(key) => !isNotScheduledAttendanceValue(row[key])
	);
	const reason = attendanceCellText(row, 'AttAllDayReason') ?? '';
	const note =
		text(
			row,
			'AttAllDayNote',
			'AttAllDayNotes',
			'AttNote',
			'AttendanceNote',
			'AbsenceNote',
			'AllDayNote',
			'Note',
			'Comment'
		) ?? '';
	const dayReason =
		reason ||
		(periodColumns.length > 0 && scheduledPeriodColumns.length === 0
			? 'Not Scheduled'
			: '');
	const periods = scheduledPeriodColumns.map((key) => attendanceGridPeriod(row, key, schoolName));
	const details = {
		_SchoolName: schoolName,
		_TermName: '',
		_Date: date,
		_Reason: dayReason,
		_ArrivalTime: '',
		_DepartureTime: '',
		_RotationDay: '',
		_Note: note,
		Periods: periods.map((period) => ({
			_Number: period._Number,
			_Name: period._Name,
			_Time: '',
			_Course: period._Course,
			_Room: '',
			_Teacher: period._Staff,
			_Reason: period._Reason,
			_Note: ''
		}))
	};

	return {
		Periods: { Period: periods },
		_AbsenceDate: date,
		_Reason: reason,
		_Note: note,
		_DailyIconName: '',
		_CodeAllDayReasonType: '',
		_CodeAllDayDescription: dayReason,
		Details: { ...details, _Note: note }
	};
}

async function fetchCalendarDay(
	session: PortalSession,
	context: PortalContext,
	date: string,
	refererPath: string
): Promise<CalendarDayData> {
	const referer = new URL(refererPath, session.origin);
	if (!referer.searchParams.has('AGU')) referer.searchParams.set('AGU', context.agu);

	const response = await session.postJson<CalendarDayResponse>(
		ATT_CALENDAR_DAY,
		{ agu: Number(context.agu), date },
		{ AGU: context.agu, Referer: referer.toString() }
	);
	if (!response.d) throw new PortalError('The portal returned an unexpected attendance response.');

	if (response.d.Error) {
		const error = response.d.Error;
		const message = typeof error === 'string' ? error : error.Message;
		throw new PortalError(message || 'The portal could not load attendance for this date.');
	}

	const schools = response.d.Data?.PeriodDailySummary?.Schools ?? [];
	const periodSummarySchools = response.d.Data?.PeriodSummary?.Schools ?? [];
	if (schools.length === 0 && periodSummarySchools.length === 0) {
		return {
			rows: [],
			schedulePeriods: [],
			scheduleDetails: [],
			notScheduled: true,
			note: '',
			reason: '',
			codeReasonType: '',
			codeDescription: 'Not Scheduled'
		};
	}

	const summary = response.d.Data?.PeriodDailySummary;
	const summaryRows = schools.flatMap((school) =>
		(school.Terms ?? []).flatMap((term) => term.Rows ?? [])
	);
	const scheduleRows = periodSummarySchools.flatMap((school) =>
		(school.Terms ?? []).flatMap((term) => term.Rows ?? [])
	);
	const schedule = attendanceSchedule(scheduleRows, schools[0]?.SchoolName ?? '');
	return {
		rows: summaryRows,
		schedulePeriods: schedule.periods,
		scheduleDetails: schedule.details,
		notScheduled: false,
		note:
			firstRowText(summaryRows, [
				'AttendanceNote',
				'AttAllDayNote',
				'AttAllDayNotes',
				'DailyNote',
				'AllDayNote',
				'AbsenceNote',
				'Note',
				'Comment'
			]) ||
			nestedDayText(response.d.Data, [
			'AttendanceNote',
		'AttAllDayNote',
		'AttAllDayNotes',
		'DailyNote',
		'AllDayNote',
		'AbsenceNote',
		'Note',
		'Comment'
			]),
		reason:
			firstRowText(summaryRows, ['DailyReason', 'AllDayReason', 'Reason']) ||
			nestedDayText(summary, ['DailyReason', 'AllDayReason', 'Reason']),
		codeReasonType: nestedDayText(summary, ['CodeAllDayReasonType']),
		codeDescription: nestedDayText(summary, ['CodeAllDayDescription'])
	};
}

/** Reads historical event details from the portal when the mobile API omits them. */
export async function fetchPortalAttendance(
	session: PortalSession,
	context: PortalContext
): Promise<Attendance> {
	const { html, path } = await resolveModulePage(session, context, 'attendance');
	const schoolName = context.school?.SchoolName ?? '';
	const rows = parseAttendanceRows(html);
	const schoolDays = [
		...new Set(rows.map((row) => normalizeDate(text(row, 'Date'))).filter((date) => Boolean(date)))
	];
	const gridRecords = new Map<string, Absence>();
	for (const row of rows) {
		const record = attendanceGridRecord(row, schoolName);
		if (record && !gridRecords.has(record._AbsenceDate))
			gridRecords.set(record._AbsenceDate, record);
	}
	const directRecords = [...gridRecords.values()];
	const calendarDates = parseAttendanceCalendarDates(html);
	const dates = [
		...new Set([
			...directRecords.map((record) => record._AbsenceDate),
			...schoolDays,
			...parseAttendanceDates(html),
			...calendarDates,
			...schoolYearProbeDates(calendarDates.length > 0 ? calendarDates : schoolDays)
		])
	].slice(0, MAX_ATTENDANCE_DAYS);
	const absences: Absence[] = [...directRecords];
	const scheduledDays = new Set(schoolDays);
	const warnings: string[] = [];

	for (let batchStart = 0; batchStart < dates.length; batchStart += 8) {
		const batch = dates.slice(batchStart, batchStart + 8);
		await Promise.all(
			batch.map(async (date) => {
			try {
			const day = await fetchCalendarDay(session, context, date, path);
			const rows = day.rows;
			if (day.schedulePeriods.length > 0) scheduledDays.add(date);

			const fetchedRecord: Absence = {
				Periods: {
					Period: day.schedulePeriods
				},
				_AbsenceDate: date,
				_Reason: day.reason,
				_Note: day.note,
				_DailyIconName: '',
				_CodeAllDayReasonType: day.codeReasonType,
				_CodeAllDayDescription: day.notScheduled ? 'Not Scheduled' : day.codeDescription,
				Details: {
					_SchoolName: schoolName,
					_TermName: '',
					_Date: date,
					_Reason: day.reason,
					_ArrivalTime: '',
					_DepartureTime: '',
					_RotationDay: firstRowText(rows, ['RotationDay']),
					_Note: day.note,
					Periods: day.scheduleDetails
				}
			};
			const existingIndex = absences.findIndex((record) => record._AbsenceDate === date);
			if (existingIndex < 0) {
				absences.push(fetchedRecord);
				return;
			}

			const existing = absences[existingIndex]!;
			const existingPeriods = existing.Periods.Period ?? [];
			absences[existingIndex] = {
				...existing,
				Periods: {
					Period:
						(fetchedRecord.Periods.Period?.length ?? 0) > 0
							? fetchedRecord.Periods.Period
							: existingPeriods
				},
				_Reason: existing._Reason || fetchedRecord._Reason,
				_Note: existing._Note || fetchedRecord._Note,
				_CodeAllDayDescription:
					existing._CodeAllDayDescription || fetchedRecord._CodeAllDayDescription,
				Details: fetchedRecord.Details
					? {
						...fetchedRecord.Details,
						_Reason: fetchedRecord.Details._Reason || existing.Details?._Reason || existing._Reason,
						_Note: fetchedRecord.Details._Note || existing.Details?._Note || existing._Note
					}
					: existing.Details
			};
			} catch (error) {
			if (error instanceof PortalAuthError) throw error;
			warnings.push(
				`Could not load attendance for ${date}: ${
					error instanceof Error ? error.message : String(error)
				}`
			);
			}
			})
		);
		}

	absences.sort((a, b) => Date.parse(a._AbsenceDate) - Date.parse(b._AbsenceDate));

	return {
		Absences: { Absence: absences },
		_SchoolName: schoolName,
		_SchoolDays: [...scheduledDays].sort(
			(a, b) => Date.parse(a) - Date.parse(b)
		),
		_SchoolDaysWarning:
			scheduledDays.size === 0
				? 'StudentVUE returned no school-day calendar dates; month navigation is unavailable.'
				: undefined,
		_HistoryWarning: warnings.length > 0 ? warnings.join('; ') : undefined
	};
}

/* ------------------------------------------------------------------ *
 * Documents
 * ------------------------------------------------------------------ */

export async function fetchDocuments(
	session: PortalSession,
	context: PortalContext
): Promise<Documents> {
	const { html } = await resolveModulePage(session, context, 'documents');

	// The documents page carries several inline data sources — a category
	// dropdown sits alongside the real table — so the table is identified by
	// having any recognisable document column rather than one specific key.
	const { rows, source } = await gridRows(
		session,
		context,
		html,
		'DocumentsGrid',
		(row) =>
			field(row, 'DocumentTitle', 'DocumentUploadDate', 'DocumentCategory', 'DocumentGU', 'DGU') !==
			undefined,
		/document/i
	);

	if (source === 'none') throw unreadable('documents', rows);

	// Not every district exposes a document id as a column; where it is absent
	// the page's own links are the only handle on the file.
	const keys = parseDocumentKeys(html);

	const documents: StudentDocumentData[] = rows.map((row, index) => ({
		// The row's own link is the most reliable handle: this grid publishes no
		// id column, and pairing page GUIDs by position is a guess. Must be
		// unique regardless, since the UI keys its list on it.
		_DocumentGU:
			cellHref(row, 'DocumentTitle', 'DocumentFileName', 'DocumentName', 'Document') ??
			field(row, 'DocumentGU', 'documentGU', 'DGU') ??
			keys[index] ??
			`${UNKEYED_DOCUMENT}${index}`,
		_DocumentFileName:
			text(row, 'DocumentFileName', 'FileName', 'documentFileName', 'DocumentTitle') ?? '',
		_DocumentDate: normalizeDate(
			text(row, 'DocumentUploadDate', 'DocumentDate', 'Date', 'documentDate')
		),
		_DocumentType:
			text(row, 'DocumentCategory', 'DocumentType', 'Category', 'documentType') ?? 'Document',
		_StudentGU: context.studentGU,
		_DocumentComment:
			text(row, 'DocumentTitle', 'DocumentComment', 'Comment', 'Notes', 'DocumentName') ?? ''
	}));

	return {
		StudentDocumentDatas: { StudentDocumentData: documents },
		...namespaces,
		_showDateColumn: 'true',
		_showDocNameColumn: 'true',
		_showDocCatColumn: 'true',
		_StudentGU: context.studentGU,
		_StudentSSY: ''
	};
}

/**
 * Downloads a file the portal links to from `page`.
 *
 * The portal serves documents and attachments as ordinary authenticated
 * downloads rather than through a JSON method, so the link is located by the
 * identifier it carries and then fetched directly.
 */
/** True when the handle is already a link rather than an id to look up. */
const isLink = (identifier: string) => /\.aspx|^https?:\/\/|^\//i.test(identifier);

/** Normalises a portal link to an origin-relative path. */
function toPath(href: string): string {
	if (/^https?:\/\//i.test(href)) {
		const url = new URL(href);
		return `${url.pathname}${url.search}`;
	}

	return href.startsWith('/') ? href : `/${href}`;
}

async function fetchLinkedFile(
	session: PortalSession,
	page: string,
	identifier: string,
	lane: string
): Promise<{ base64: string; fileName: string }> {
	if (!identifier) throw new PortalError(`Missing ${lane} identifier`, 400);

	// The row already carried its own link, so there is nothing to search for.
	let href = isLink(identifier) ? identifier : undefined;

	if (!href) {
		const html = await loadPage(session, page, lane);

		// Otherwise find a URL on the page that carries this identifier.
		const escaped = identifier.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		const pattern = new RegExp(`["']([^"']*${escaped}[^"']*)["']`, 'i');

		const found = html.match(pattern)?.[1];
		if (found && /^[./]|^https?:/i.test(found)) href = found;
	}

	if (!href)
		throw new PortalError(
			`GradeCompass could not find that ${lane} on your district's portal.`,
			404
		);

	const path = toPath(href);

	const base64 = await session.getBase64(path);

	// Name the path that was tried; "not found" on its own is undiagnosable.
	if (!base64)
		throw new PortalError(
			`Your district's portal did not return that ${lane} (tried ${path}).`,
			404
		);

	return {
		base64,
		fileName: path.split('/').pop()?.split('?')[0] ?? identifier
	};
}

/** Marks a document row the page gave us no handle for. */
const UNKEYED_DOCUMENT = 'gradecompass-unkeyed-';

export async function fetchDocumentContent(session: PortalSession, documentGU: string) {
	if (documentGU.startsWith(UNKEYED_DOCUMENT))
		throw new PortalError(
			"Your district's portal does not publish a link for this document. Open it from StudentVUE directly.",
			404
		);

	const { base64, fileName } = await fetchLinkedFile(
		session,
		'/PXP2_Documents.aspx',
		documentGU,
		'document'
	);

	return {
		Base64Code: base64,
		...namespaces,
		_DocumentGU: documentGU,
		_FileName: fileName,
		_DocFileName: fileName,
		_DocType: fileName.split('.').pop() ?? ''
	};
}

export async function fetchAttachment(session: PortalSession, attachmentGU: string) {
	const { base64, fileName } = await fetchLinkedFile(
		session,
		'/PXP2_SynergyMail.aspx',
		attachmentGU,
		'attachment'
	);

	return {
		Base64Code: base64,
		...namespaces,
		_SmAttachmentGU: attachmentGU,
		_DocumentName: fileName
	};
}

/* ------------------------------------------------------------------ *
 * Mail
 * ------------------------------------------------------------------ */

/**
 * Synergy Mail is not part of the PXP2 page at all.
 *
 * `PXP2_Messages.aspx` ships no data; its bundle calls a separate Revelation
 * service — `SM.callOAuthService('ST.Messaging', 'GetMessages')` — which
 * resolves to `/st_api/<service>/<method>?PORTAL=3`. Scraping the page finds
 * nothing, so the inbox is read from that service directly.
 */
const stApiPath = (service: string, method: string) =>
	`/st_api/${service}/${method}?PORTAL=${STUDENT_PORTAL}`;

/** Portal discriminator the mail service expects; 3 is StudentVUE. */
const STUDENT_PORTAL = 3;

const MESSAGING_SERVICE = 'ST.Messaging';

/** Calls a Revelation service and unwraps its `Result` envelope. */
async function callStService<T>(
	session: PortalSession,
	method: string,
	params: Record<string, unknown> = {}
): Promise<T | undefined> {
	const response = await session.postJson<{
		Result?: T;
		Error?: { Message?: string } | string;
	}>(stApiPath(MESSAGING_SERVICE, method), params);

	const error = response.Error;
	if (error) {
		const message = typeof error === 'string' ? error : (error.Message ?? '');
		throw new PortalError(message || `The portal could not load ${method}`);
	}

	return response.Result;
}

interface StFolder {
	folderId?: number | string;
	folderType?: string;
	name?: string;
}

interface StRecipient {
	/** The Recipient model names these `contactDetails*`, not `details*`. */
	contactDetails1?: string;
	contactDetails2?: string;
	content?: string;
	id?: string | number;
}

interface StMessage {
	messageId?: string | number;
	messagePersonId?: string | number;
	from?: StRecipient | string;
	isSystemMessage?: boolean;
	subject?: string;
	messageText?: string;
	sendDateTime?: string;
	sendDateTimeFormattedShort?: string;
	sendDateTimeFormattedLong?: string;
	mailRead?: boolean | string;
	hasAttachments?: boolean;
	attachments?: {
		attachmentId?: string;
		smAttachmentGU?: string;
		name?: string;
		fileName?: string;
	}[];
	priority?: string;
	messageStatus?: string;
}

/** Locates the inbox among the account's mail folders. */
async function inboxFolder(session: PortalSession): Promise<StFolder | undefined> {
	const folders = await callStService<StFolder[]>(session, 'GetFolders', {
		languageCode: 'en'
	});

	if (!Array.isArray(folders)) return undefined;

	return (
		folders.find((folder) => /inbox/i.test(String(folder.folderType ?? ''))) ??
		folders.find((folder) => /inbox/i.test(String(folder.name ?? ''))) ??
		folders[0]
	);
}

const senderName = (message: StMessage): string => {
	const from = message.from;
	if (typeof from === 'string') return stripTags(from);

	return stripTags(from?.contactDetails1 ?? from?.content ?? '');
};

const senderDetail = (message: StMessage): string => {
	const from = message.from;
	if (typeof from === 'string') return '';

	return stripTags(from?.contactDetails2 ?? '');
};

const stMessage = (message: StMessage): InboxItemListingsMessageXML => {
	const sent =
		message.sendDateTimeFormattedShort ??
		message.sendDateTime ??
		message.sendDateTimeFormattedLong ??
		'';

	const attachments = (message.attachments ?? []).map((attachment) => ({
		_SmAttachmentGU: String(attachment.smAttachmentGU ?? attachment.attachmentId ?? ''),
		_DocumentName: attachment.fileName ?? attachment.name ?? 'Attachment'
	}));

	return {
		From: {
			RecipientXML: {
				_RecipientType: 'From',
				_RecipientList: 'Staff',
				_GroupUserTypes: '',
				_Details1: senderName(message),
				_Details2: senderDetail(
					message
				) as InboxItemListingsMessageXML['From']['RecipientXML']['_Details2'],
				_ReadCount: '0',
				_PersonCount: '1'
			}
		},
		To: '',
		CC: '',
		BCC: '',
		Attachments: attachments.length > 0 ? { AttachmentXML: attachments } : '',
		_SMMessageGU: String(message.messageId ?? ''),
		_SMMsgPersonGU: String(message.messagePersonId ?? ''),
		_SendDateTime: sent,
		_Subject: stripTags(message.subject ?? ''),
		// Deliberately raw: the app renders this as HTML.
		_MessageText: message.messageText ?? '',
		_FolderType: 'Inbox',
		_Priority: 'None',
		_IsItDraft: 'false',
		_MailRead: String(message.mailRead ?? 'true'),
		_OriginalLanguageCode: '',
		_Translated: 'false',
		_SendDateTimeFormattedLong: message.sendDateTimeFormattedLong ?? sent,
		_SendDateTimeFormattedShort: message.sendDateTimeFormattedShort ?? sent,
		_ReadCount: '0',
		_PersonCount: '1',
		_UpdateContactLog: 'false',
		_TranslationComplete: 'false',
		_ContactCategory: 'SM',
		_AssociatedStudentGU: '',
		_IsMeeting: 'false',
		_VidConfGU: '',
		_MeetingStartDate: '',
		_Deleted: 'false',
		_NoReply: 'false',
		_EnforceSecurity: 'false',
		_MessageStatus: 'Sent',
		_MeetingEndDate: '',
		_CanJoinMeeting: 'false',
		_MeetingDateString: '',
		_MeetingHost: '',
		_Recurrence: '',
		_RecurrenceText: ''
	} as InboxItemListingsMessageXML;
};

const inboxMessage = (row: GridRow): InboxItemListingsMessageXML => {
	const sender = text(row, 'From', 'SenderName', 'FromName', 'Sender') ?? '';
	const sent = text(row, 'SendDateTime', 'Date', 'SentDate', 'DateSent') ?? '';

	return {
		From: {
			RecipientXML: {
				_RecipientType: 'From',
				_RecipientList: 'Staff',
				_GroupUserTypes: '',
				_Details1: sender,
				_ReadCount: '0',
				_PersonCount: '1'
			}
		},
		To: '',
		CC: '',
		BCC: '',
		Attachments: '',
		_SMMessageGU: field(row, 'SMMessageGU', 'MessageGU', 'smMessageGU') ?? '',
		_SMMsgPersonGU: '',
		_SendDateTime: sent,
		_Subject: text(row, 'Subject', 'MessageSubject', 'Title') ?? '',
		// Deliberately raw: the app renders this as HTML.
		_MessageText: field(row, 'MessageText', 'Body', 'Message', 'MessageBody') ?? '',
		_FolderType: 'Inbox',
		_Priority: 'None',
		_IsItDraft: 'false',
		_MailRead: field(row, 'MailRead', 'IsRead') ?? 'true',
		_OriginalLanguageCode: '',
		_Translated: 'false',
		_SendDateTimeFormattedLong: sent,
		_SendDateTimeFormattedShort: sent,
		_ReadCount: '0',
		_PersonCount: '1',
		_UpdateContactLog: 'false',
		_TranslationComplete: 'false',
		_ContactCategory: 'SM',
		_AssociatedStudentGU: '',
		_IsMeeting: 'false',
		_VidConfGU: '',
		_MeetingStartDate: '',
		_Deleted: 'false',
		_NoReply: 'false',
		_EnforceSecurity: 'false',
		_MessageStatus: 'Sent',
		_MeetingEndDate: '',
		_CanJoinMeeting: 'false',
		_MeetingDateString: '',
		_MeetingHost: '',
		_Recurrence: '',
		_RecurrenceText: ''
	} as InboxItemListingsMessageXML;
};

/** How many message bodies to request at once. */
const MAIL_BODY_CONCURRENCY = 6;

/**
 * How many messages to load.
 *
 * Each one costs a separate request for its body, so the inbox is deliberately
 * shallow — a full mailbox took long enough to feel broken.
 */
const MAX_MESSAGES = 15;

/**
 * Loads one message's body.
 *
 * `GetMessages` returns the listing only — subject, sender, date — so the body
 * has to be fetched per message.
 *
 * `markAsRead` is always false. Reading mail in GradeCompass must not change
 * what the student sees in StudentVUE.
 */
async function fetchMessageBody(
	session: PortalSession,
	message: StMessage
): Promise<StMessage | undefined> {
	// The portal's own inbox passes `messagePersonId` here, not `messageId`.
	// Sending the wrong one fails and the message opens blank.
	const id = message.messagePersonId ?? message.messageId;

	if (id === undefined) return undefined;

	try {
		return await callStService<StMessage>(session, 'GetMessage', {
			id,
			languageCode: 'en',
			markAsRead: false,
			isSystemMessage: message.isSystemMessage ?? false
		});
	} catch {
		// Keep the listing entry; it just opens empty.
		return undefined;
	}
}

export async function fetchMail(session: PortalSession, context: PortalContext): Promise<MailData> {
	const folder = await inboxFolder(session);

	const result = await callStService<{
		data?: StMessage[];
		totalCount?: number;
	}>(session, 'GetMessages', {
		folderType: folder?.folderType ?? 'Inbox',
		folderId: folder?.folderId ?? 0,
		languageCode: 'en',
		showDeleted: false,
		skip: 0,
		take: MAX_MESSAGES
	});

	const listing = result?.data;

	if (!Array.isArray(listing))
		throw new PortalError("GradeCompass could not read your district's mail.");

	const messages = listing.slice(0, MAX_MESSAGES);

	// Fill in bodies in bounded batches rather than one request at a time.
	for (let offset = 0; offset < messages.length; offset += MAIL_BODY_CONCURRENCY) {
		const batch = messages.slice(offset, offset + MAIL_BODY_CONCURRENCY);

		const bodies = await Promise.all(batch.map((message) => fetchMessageBody(session, message)));

		bodies.forEach((body, index) => {
			if (body) messages[offset + index] = { ...messages[offset + index], ...body };
		});
	}

	return {
		FolderListViews: { FolderListViewXML: [] },
		InboxItemListings: { MessageXML: messages.map(stMessage) },
		SentItemListings: { MessageXML: [] },
		DraftItemListings: { MessageXML: [] },
		ArchiveItemListings: '',
		OutboxItemListings: '',
		AllOtherFolderMessages: '',
		...namespaces,
		...mailComposeDefaults,
		_PersonGU: context.studentGU
	};
}

const mailComposeDefaults = {
	_NewSignature: '',
	_ReplySignature: '',
	_EnableForwarding: 'false',
	_emailAddresses: '',
	_ParentRecipientAccessValue: '0',
	_StudentRecipientAccessValue: '0',
	_StaffRecipientAccessValue: '0',
	_UserGroupsTabAllowed: 'false',
	_MassEmailTabAllowed: 'false',
	_StudentGroupsTabAllowed: 'false',
	_ContactListsTabAllowed: 'false',
	_StaffTabAllowed: 'false',
	_ParentsTabAllowed: 'false',
	_StudentsTabAllowed: 'false',
	_ClassesTabAllowed: 'false',
	_TeachersTabAllowed: 'false',
	_CounselorsTabAllowed: 'false',
	_ShowBCC: 'false',
	_SynergyMailForwardingEnabled: 'false',
	_SM_CheckUnreadMessagesTimeout: '0',
	_SM_MaxAttachmentSizeMB: '0',
	_SM_JobTitleColumnVisible: 'false',
	_SM_TypeColumnVisible: 'false',
	_SM_ContactLogOption: '',
	_SM_SupportingClassesDropDown: 'false',
	_SM_SupportingMessageSubjectAsElement: 'false'
} satisfies Omit<
	MailData,
	| 'FolderListViews'
	| 'InboxItemListings'
	| 'SentItemListings'
	| 'DraftItemListings'
	| 'ArchiveItemListings'
	| 'OutboxItemListings'
	| 'AllOtherFolderMessages'
	| '_xmlns:xsd'
	| '_xmlns:xsi'
	| '_PersonGU'
>;

/* ------------------------------------------------------------------ *
 * Course history
 * ------------------------------------------------------------------ */

/**
 * Past years' final marks.
 *
 * This is the only prior-year surface the portal offers. The gradebook focuses
 * the current term and nothing else, so once a year rolls over its assignments
 * are gone from the portal entirely — the old SOAP API served them, which is
 * why the original app could show last year over the summer and this cannot.
 */
export async function fetchCourseHistory(
	session: PortalSession,
	context: PortalContext
): Promise<CourseHistory> {
	const { html } = await resolveModulePage(session, context, 'courseHistory');

	const { rows, source } = await gridRows(
		session,
		context,
		html,
		'CourseHistoryGrid',
		(row) =>
			field(row, 'CourseTitle', 'Course', 'CourseName') !== undefined ||
			field(row, 'Mark', 'MarkName', 'Grade') !== undefined,
		/course|history|mark/i
	);

	if (source === 'none') throw unreadable('course history', rows);

	// Group by whatever the portal labels its terms with; districts differ on
	// whether that is a school year, a term name, or both.
	const terms = new Map<string, CourseHistoryCourse[]>();

	for (const row of rows) {
		const name = text(row, 'CourseTitle', 'Course', 'CourseName', 'CourseID');
		const mark = text(row, 'Mark', 'MarkName', 'Grade', 'FinalMark');

		if (!name && !mark) continue;

		const year = text(row, 'SchoolYear', 'Year', 'OrgYear') ?? '';
		const term = text(row, 'TermName', 'Term', 'GradePeriod', 'MarkPeriod') ?? '';

		const label = [year, term].filter(Boolean).join(' · ') || 'Course history';

		terms.set(label, [
			...(terms.get(label) ?? []),
			{
				name: name ?? '',
				mark: mark ?? '',
				period: text(row, 'Period', 'PeriodNumber'),
				percent: text(row, 'Percent', 'Percentage', 'Score'),
				credit: text(row, 'Credit', 'CreditEarned', 'Credits'),
				school: text(row, 'School', 'SchoolName')
			}
		]);
	}

	return {
		terms: [...terms].map(([name, courses]) => ({ name, courses }))
	};
}
