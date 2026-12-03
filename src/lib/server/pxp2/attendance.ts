import type {
	Absence,
	Attendance,
	AttendanceDayDetails,
	AttendanceDetailPeriod,
	Period
} from '$lib/types/Attendance';
import { PortalError, type FetchLike } from './client';
import { fetchPortalAttendance } from './lanes';
import { StudentVueMobileClient, type StudentVueAttendanceResponses } from './mobile';
import { resolveContext, withSession } from './sessions';

type JsonRecord = Record<string, unknown>;

const DAILY_COLLECTIONS = ['dailyAttendance', 'dailyAttendanceList', 'attendanceDays'];
const PERIOD_COLLECTIONS = ['periodAttendance', 'periodAttendanceList', 'attendancePeriods'];
const GENERIC_COLLECTIONS = ['pastAttendanceData', 'attendanceData', 'attendance', 'absences'];

function isRecord(value: unknown): value is JsonRecord {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseJson(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return value;
	}
}

function field(row: JsonRecord, ...names: string[]): unknown {
	const wanted = new Set(names.map((name) => name.toLowerCase()));
	for (const [key, raw] of Object.entries(row)) {
		if (!wanted.has(key.toLowerCase())) continue;
		const value = parseJson(raw);
		if (isRecord(value) && 'value' in value) return value.value;
		return value;
	}
	return undefined;
}

function text(value: unknown): string {
	if (typeof value === 'string') return value.trim();
	if (typeof value === 'number' && Number.isFinite(value)) return String(value);
	return '';
}

function firstText(row: JsonRecord, ...names: string[]): string {
	for (const name of names) {
		const result = text(field(row, name));
		if (result) return result;
	}
	return '';
}

function rowsFrom(value: unknown): JsonRecord[] {
	const parsed = parseJson(value);
	if (Array.isArray(parsed)) return parsed.filter(isRecord);
	if (!isRecord(parsed)) return [];

	for (const key of ['rows', 'items', 'records', 'results']) {
		const nested = field(parsed, key);
		if (Array.isArray(nested)) return nested.filter(isRecord);
	}

	return [];
}

function findCollection(
	value: unknown,
	names: string[],
	depth = 0
): { found: boolean; rows: JsonRecord[] } {
	const parsed = parseJson(value);
	if (depth > 5 || !isRecord(parsed)) return { found: false, rows: [] };

	const wanted = new Set(names.map((name) => name.toLowerCase()));
	for (const [key, nested] of Object.entries(parsed)) {
		if (wanted.has(key.toLowerCase())) return { found: true, rows: rowsFrom(nested) };
	}
	for (const nested of Object.values(parsed)) {
		const found = findCollection(nested, names, depth + 1);
		if (found.found) return found;
	}
	return { found: false, rows: [] };
}

function parseDate(value: string): string {
	const text = value.trim();
	const us = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
	if (us) return `${Number(us[1])}/${Number(us[2])}/${us[3]}`;

	const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
	if (iso) return `${Number(iso[2])}/${Number(iso[3])}/${iso[1]}`;

	return '';
}

function dateFrom(row: JsonRecord): string {
	return parseDate(
		firstText(row, 'attendanceDate', 'date', 'schoolDate', 'schDate', 'attDate', 'dateString')
	);
}

function isFuture(value: string): boolean {
	const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
	if (!match) return true;
	const timestamp = Date.UTC(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
	const now = new Date();
	return timestamp > Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function humanReason(row: JsonRecord): string {
	const reason = firstText(
		row,
		'attendanceReason',
		'reasonDescription',
		'absenceReason',
		'reason',
		'attendanceType',
		'statusDescription',
		'description',
		'codeDescription'
	);
	return /^\d+$/.test(reason) ? '' : reason;
}

function attendanceStatus(row: JsonRecord): string {
	return firstText(
		row,
		'attendanceStatus',
		'status',
		'attendanceCodeDescription',
		'attendanceCode',
		'code'
	);
}

function mapDetailPeriod(row: JsonRecord): AttendanceDetailPeriod {
	return {
		_Number: firstText(row, 'periodNumber', 'period', 'periodNum', 'number'),
		_Time: firstText(row, 'time', 'periodTime', 'timeRange', 'startTime'),
		_Course: firstText(row, 'course', 'courseName', 'courseTitle', 'className'),
		_Room: firstText(row, 'room', 'roomName', 'location'),
		_Teacher: firstText(row, 'teacher', 'teacherName', 'staff', 'staffName'),
		_Reason: humanReason(row),
		_Note: firstText(row, 'note', 'comment')
	};
}

function mapPeriod(row: JsonRecord, schoolName: string): Period {
	const reason = humanReason(row);
	const status = attendanceStatus(row);
	return {
		_Number: firstText(row, 'periodNumber', 'period', 'periodNum', 'number'),
		_Name: status || reason,
		_Reason: reason,
		_Course: firstText(row, 'course', 'courseName', 'courseTitle', 'className'),
		_Staff: firstText(row, 'teacher', 'teacherName', 'staff', 'staffName'),
		_StaffEMail: firstText(row, 'teacherEmail', 'staffEmail'),
		_IconName: firstText(row, 'iconName', 'attendanceIcon', 'attendanceCode'),
		_SchoolName: firstText(row, 'schoolName') || schoolName,
		_StaffGU: '',
		_OrgYearGU: ''
	};
}

interface AttendanceRows {
	daily: JsonRecord[];
	periods: JsonRecord[];
	found: boolean;
}

function extractRows(data: unknown, allowGeneric: boolean): AttendanceRows {
	const daily = findCollection(data, DAILY_COLLECTIONS);
	const periods = findCollection(data, PERIOD_COLLECTIONS);
	if (daily.found || periods.found) {
		return {
			daily: daily.rows,
			periods: periods.rows,
			found: true
		};
	}

	if (!allowGeneric) return { daily: [], periods: [], found: false };

	const generic = findCollection(data, GENERIC_COLLECTIONS);
	if (!generic.found) return { daily: [], periods: [], found: false };

	const dailyRows: JsonRecord[] = [];
	const periodRows: JsonRecord[] = [];
	for (const row of generic.rows) {
		if (!dateFrom(row)) continue;
		if (field(row, 'periodNumber', 'period', 'periodNum') !== undefined) periodRows.push(row);
		else dailyRows.push(row);
	}

	return { daily: dailyRows, periods: periodRows, found: true };
}

function fromResponses(responses: StudentVueAttendanceResponses): Attendance {
	const current = extractRows(responses.current, false);
	if (!current.found)
		throw new PortalError('StudentVUE returned an unrecognized current attendance response.');

	const past = responses.past === undefined ? undefined : extractRows(responses.past, true);
	const historyWarning =
		responses.pastWarning ||
		(past && !past.found
			? 'StudentVUE returned an unrecognized past attendance response.'
			: undefined);

	const entries = new Map<string, { daily: JsonRecord[]; periods: JsonRecord[] }>();
	const add = (row: JsonRecord, kind: 'daily' | 'period') => {
		const date = dateFrom(row);
		if (!date || isFuture(date)) return;
		const entry = entries.get(date) ?? { daily: [], periods: [] };
		entry[kind].push(row);
		entries.set(date, entry);
	};

	for (const row of current.daily) add(row, 'daily');
	for (const row of current.periods) add(row, 'period');
	for (const row of past?.daily ?? []) add(row, 'daily');
	for (const row of past?.periods ?? []) add(row, 'period');

	const absences: Absence[] = [...entries].map(([date, entry]) => {
		const daily = entry.daily[0] ?? {};
		const periodRows = entry.periods;
		const schoolName =
			firstText(daily, 'schoolName', 'school') ||
			firstText(periodRows[0] ?? {}, 'schoolName', 'school');
		const reason = humanReason(daily);
		const periods = periodRows.map((row) => mapPeriod(row, schoolName));
		const details: AttendanceDayDetails = {
			_SchoolName: schoolName,
			_TermName: firstText(daily, 'termName', 'term'),
			_Date: date,
			_Reason: reason,
			_ArrivalTime: firstText(daily, 'arrivalTime', 'arriveTime'),
			_DepartureTime: firstText(daily, 'departureTime', 'departTime'),
			_RotationDay: firstText(daily, 'rotationDay', 'dayRotation'),
			_Note: firstText(daily, 'note', 'comment'),
			Periods: periodRows.map(mapDetailPeriod)
		};

		return {
			Periods: { Period: periods },
			_AbsenceDate: date,
			_Reason: reason,
			_Note: firstText(daily, 'note', 'comment'),
			_DailyIconName: firstText(daily, 'iconName', 'attendanceIcon'),
			_CodeAllDayReasonType: firstText(daily, 'reasonType', 'attendanceCode'),
			_CodeAllDayDescription: reason || attendanceStatus(daily),
			Details: details
		};
	});

	absences.sort(
		(a, b) =>
			Date.parse(b._AbsenceDate) - Date.parse(a._AbsenceDate) ||
			b._AbsenceDate.localeCompare(a._AbsenceDate)
	);

	return {
		Absences: { Absence: absences },
		_SchoolName:
			absences.find((absence) => absence.Details?._SchoolName)?._SchoolName ?? '',
		_HistoryWarning: historyWarning
	};
}

export async function fetchStudentAttendance(
	domain: string,
	username: string,
	password: string,
	options: { fetch?: FetchLike } = {}
): Promise<Attendance> {
	const client = new StudentVueMobileClient(domain, username, password, options);
	const attendance = fromResponses(await client.attendance());
	const historyUnavailable = /Attendance data not available for this school/i.test(
		attendance._HistoryWarning ?? ''
	);
	if (!historyUnavailable) return attendance;

	try {
		const portalAttendance = await withSession(
			{ domain, username, password },
			async (session, entry) =>
				fetchPortalAttendance(session, await resolveContext(session, entry)),
			{ fetch: options.fetch }
		);
		const mobileRecords = attendance.Absences.Absence ?? [];
		const portalRecords = portalAttendance.Absences.Absence ?? [];
		const mergedByDate = new Map(
			mobileRecords.map((record) => [record._AbsenceDate, record] as const)
		);
		for (const portalRecord of portalRecords) {
			const mobileRecord = mergedByDate.get(portalRecord._AbsenceDate);
			if (!mobileRecord) {
				mergedByDate.set(portalRecord._AbsenceDate, portalRecord);
				continue;
			}

			const mobilePeriods = mobileRecord.Periods.Period ?? [];
			const periodNumbers = new Set(
				mobilePeriods.map((period) => period._Number).filter(Boolean)
			);
			const additionalPeriods = (portalRecord.Periods.Period ?? []).filter(
				(period) => !period._Number || !periodNumbers.has(period._Number)
			);
			mergedByDate.set(portalRecord._AbsenceDate, {
				...mobileRecord,
				Periods: { Period: [...mobilePeriods, ...additionalPeriods] },
				_Reason: mobileRecord._Reason || portalRecord._Reason,
				_Note: mobileRecord._Note || portalRecord._Note,
				_DailyIconName: mobileRecord._DailyIconName || portalRecord._DailyIconName,
				_CodeAllDayReasonType:
					mobileRecord._CodeAllDayReasonType || portalRecord._CodeAllDayReasonType,
				_CodeAllDayDescription:
					mobileRecord._CodeAllDayDescription || portalRecord._CodeAllDayDescription
			});
		}
		const merged = [...mergedByDate.values()];
		merged.sort(
			(a, b) =>
				Date.parse(b._AbsenceDate) - Date.parse(a._AbsenceDate) ||
				b._AbsenceDate.localeCompare(a._AbsenceDate)
		);

		return {
			...attendance,
			Absences: { Absence: merged },
			_SchoolName: attendance._SchoolName || portalAttendance._SchoolName,
			_HistoryWarning:
				portalAttendance._HistoryWarning ||
				(portalRecords.length === 0 ? attendance._HistoryWarning : undefined)
		};
	} catch (error) {
		return {
			...attendance,
			_HistoryWarning: `${attendance._HistoryWarning}. Portal attendance fallback failed: ${
				error instanceof Error ? error.message : String(error)
			}`
		};
	}
}
