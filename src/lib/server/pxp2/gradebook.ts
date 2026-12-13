/**
 * Drives the portal through the same sequence its own front-end performs to
 * render the Grade Book tab, then hands the result to the mapper.
 */

import type { Gradebook } from '$lib/types/Gradebook';
import { PortalAuthError, PortalError, looksLikeLoginPage, type PortalSession } from './client';
import { mapGradebook, type CourseSource } from './map';
import {
	defaultGradingPeriodIndex,
	parseAssignmentGrid,
	parseCategoryWeights,
	parseCourseListings,
	parseCurrentGrade,
	parseFocusData,
	parseStudentSummary,
	type NavLink
} from './parse';
import type {
	ClassData,
	FocusClass,
	FocusClassInfoData,
	FocusGradingPeriod,
	FocusSchool,
	LoadControlData,
	PxpResponse,
	StudentSummary
} from './types';

const GRADEBOOK_PAGE = '/PXP2_Gradebook.aspx';
const RT_COMMUNICATION = '/Service/RTCommunication.asmx/XMLDoRequest?PORTAL=StudentVUE';
const FOCUS_CLASS_INFO = '/service/PXP2Communication.asmx/GradebookFocusClassInfo';
const LOAD_CONTROL = '/service/PXP2Communication.asmx/LoadControl';
const CLASS_DATA = '/api/GB/ClientSideData/Transfer?action=genericdata.classdata-GetClassData';

/** Resolved once per session and reused across report periods. */
export interface PortalContext {
	studentGU: string;
	agu: string;
	summary?: StudentSummary;
	/** Absent when the portal is between school years. */
	school?: FocusSchool;
	schoolID: string | number;
	gradingPeriods: FocusGradingPeriod[];
	defaultIndex: number;
	/** The gradebook landing page, kept for its period/room/email details. */
	gradebookHtml: string;
	/** The portal's own module menu, resolved lazily on first use. */
	navigation?: NavLink[];
	/** Module pages confirmed to load, so they are not re-probed. */
	modulePaths?: Partial<Record<string, string>>;
}

/** Asks RTCommunication for the student summary; also powers the info tab. */
export async function fetchStudentSummary(
	session: PortalSession
): Promise<StudentSummary | undefined> {
	const body = new URLSearchParams({
		xml: '<REV_REQUEST><EVENT NAME="PXP_Get_StudentSummary"><REQUEST WINDOW_ID="gradecompass"></REQUEST></EVENT></REV_REQUEST>'
	});

	try {
		const xml = await session.postForm(RT_COMMUNICATION, body);

		if (looksLikeLoginPage(xml)) throw new PortalAuthError('The portal session expired');

		return parseStudentSummary(xml);
	} catch (error) {
		if (error instanceof PortalAuthError) throw error;

		// The summary is a convenience; the gradebook page works without it.
		return undefined;
	}
}

/** Loads the gradebook landing page and reads its embedded focus data. */
export async function loadContext(session: PortalSession): Promise<PortalContext> {
	const summary = await fetchStudentSummary(session);
	const student = summary?.students?.[0];

	const studentGU = student?.studentGU ?? summary?.personGU ?? '';
	const agu = student?.agu ?? '0';

	const query = new URLSearchParams({ AGU: agu });
	if (studentGU) query.set('studentGU', studentGU);

	const html = await session.getPage(`${GRADEBOOK_PAGE}?${query}`);

	if (looksLikeLoginPage(html))
		throw new PortalAuthError('The portal session expired while loading grades');

	const focusData = parseFocusData(html);

	// No focus data can mean two very different things, and reporting the wrong
	// one either hides a broken lane or invents a fault that is not there.
	//
	// The portal renders `PXP.GBFocusData` server-side only when there is a term
	// to focus. Between school years the gradebook page comes back as the module
	// shell — its own script present, no data — which is a real empty state. A
	// page without even that script is one this code failed to read.
	if (!focusData && !/PXP2_Gradebook\.js/i.test(html))
		throw new PortalError(
			"GradeCompass could not read your district's gradebook page. Its layout differs from the one GradeCompass understands.",
			502
		);

	const schools = focusData?.Schools ?? [];

	// Between school years the portal serves the gradebook page with no grading
	// periods at all. That is a normal state, not a failure: the account is fine
	// and every other tab still works, so the context is returned empty and the
	// grades view renders as "nothing published yet".
	const school = schools.find((candidate) => (candidate.GradingPeriods?.length ?? 0) > 0);

	const gradingPeriods = school?.GradingPeriods ?? [];

	return {
		studentGU,
		agu,
		summary,
		school: school ?? schools[0],
		schoolID: school?.SchoolID ?? school?.SchoolId ?? '',
		gradingPeriods,
		defaultIndex: gradingPeriods.length > 0 ? defaultGradingPeriodIndex(gradingPeriods) : 0,
		gradebookHtml: html
	};
}

const periodGU = (period: FocusGradingPeriod) => period.GU ?? period.Gu ?? '';
const orgYearGU = (period: FocusGradingPeriod) => period.OrgYearGU ?? period.OrgYearGu ?? '';
const markPeriodGU = (period: FocusGradingPeriod) =>
	period.MarkPeriods?.[0]?.GU ?? period.MarkPeriods?.[0]?.Gu ?? '';

/** Unwraps the ASMX envelope, surfacing the portal's own error text. */
function unwrap<T>(response: PxpResponse<T>, what: string): { data: T; focusKey: string } {
	const payload = response.d;

	if (!payload) throw new PortalError(`The portal returned an unexpected ${what} response`);

	const error = payload.Error;
	if (error) {
		const message = typeof error === 'string' ? error : (error.Message ?? '');
		throw new PortalError(message || `The portal could not load ${what}`);
	}

	if (payload.Data === undefined)
		throw new PortalError(`The portal returned an empty ${what} response`);

	return { data: payload.Data, focusKey: payload.FOCUS_KEY ?? '' };
}

/** Lists the classes shown for a grading period, and mints the focus key. */
export async function fetchClassList(
	session: PortalSession,
	context: PortalContext,
	period: FocusGradingPeriod
): Promise<{ classes: FocusClass[]; focusKey: string }> {
	const response = await session.postJson<PxpResponse<FocusClassInfoData>>(
		FOCUS_CLASS_INFO,
		{
			request: {
				gradingPeriodGU: periodGU(period),
				AGU: context.agu,
				orgYearGU: orgYearGU(period),
				schoolID: context.schoolID,
				markPeriodGU: markPeriodGU(period)
			}
		},
		{ AGU: context.agu }
	);

	const { data, focusKey } = unwrap(response, 'class list');

	return { classes: data.Classes ?? [], focusKey };
}

/**
 * Loads one class's detail fragment. This also moves the session's server-side
 * focus onto that class, which is what makes the following `GetClassData` call
 * return the right course — so the two must stay paired and sequential.
 */
async function fetchClassDetailHtml(
	session: PortalSession,
	context: PortalContext,
	period: FocusGradingPeriod,
	focusClass: FocusClass,
	focusKey: string
): Promise<{ html: string; focusKey: string }> {
	const response = await session.postJson<PxpResponse<LoadControlData>>(
		LOAD_CONTROL,
		{
			request: {
				control: focusClass.ClassDetailControl ?? 'Gradebook_ClassDetails',
				parameters: {
					viewName: null,
					studentGU: context.studentGU,
					schoolID: context.schoolID,
					classID: focusClass.ID,
					markPeriodGU: markPeriodGU(period),
					gradePeriodGU: periodGU(period),
					subjectID: -1,
					teacherID: -1,
					assignmentID: -1,
					standardIdentifier: null,
					AGU: context.agu,
					OrgYearGU: orgYearGU(period),
					gradingPeriodGroup: null
				}
			}
		},
		{ AGU: context.agu, ...(focusKey ? { FOCUS_KEY: focusKey } : {}) }
	);

	const detail = unwrap(response, 'class details');
	return { html: detail.data.html ?? '', focusKey: detail.focusKey };
}

/** Reads the focused class's gradebook JSON: categories, weights, and marks. */
async function fetchClassData(
	session: PortalSession,
	focusKey: string
): Promise<ClassData | undefined> {
	try {
		return await session.postJson<ClassData>(
			CLASS_DATA,
			{
				FriendlyName: 'genericdata.classdata',
				Method: 'GetClassData',
				Parameters: '{}'
			},
			{
				CURRENT_WEB_PORTAL: 'StudentVUE',
				...(focusKey ? { FOCUS_KEY: focusKey } : {})
			}
		);
	} catch (error) {
		if (error instanceof PortalAuthError) throw error;

		// Rich-content classes and some districts do not serve this; the HTML
		// fragment alone still yields assignments.
		return undefined;
	}
}

export interface FetchGradebookOptions {
	/** Index into the portal's grading-period list; defaults to the current one. */
	reportPeriod?: number;
	/** Reuses an already-resolved context instead of reloading the landing page. */
	context?: PortalContext;
}

/**
 * Retrieves one report period's gradebook. Requesting an index the portal does
 * not offer falls back to the default period, which is what the SOAP service
 * did and what the report-period switcher expects.
 */
export async function fetchGradebook(
	session: PortalSession,
	options: FetchGradebookOptions = {}
): Promise<{ gradebook: Gradebook; context: PortalContext }> {
	const context = options.context ?? (await loadContext(session));

	const requested = options.reportPeriod;

	const index =
		requested !== undefined && requested >= 0 && requested < context.gradingPeriods.length
			? requested
			: context.defaultIndex;

	const period = context.gradingPeriods[index];

	// No grading periods published yet — report an empty gradebook rather than
	// failing, so the rest of the app stays usable.
	if (!period)
		return {
			gradebook: mapGradebook({ gradingPeriods: [], selectedIndex: 0, courses: [] }),
			context
		};

	const { classes, focusKey } = await fetchClassList(session, context, period);

	const listings = parseCourseListings(context.gradebookHtml);

	const sources: CourseSource[] = [];

	// Sequential on purpose: `GetClassData` reads the session's focused class,
	// so overlapping requests would hand back another course's grades.
	for (const focusClass of classes) {
		let html = '';
		let detailFocusKey = focusKey;

		try {
			const detail = await fetchClassDetailHtml(session, context, period, focusClass, focusKey);
			html = detail.html;
			detailFocusKey = detail.focusKey || focusKey;
		} catch (error) {
			if (error instanceof PortalAuthError) throw error;
			// Keep the course listed even if its detail pane fails to load.
		}

		const fetchedClassData = html ? await fetchClassData(session, detailFocusKey) : undefined;
		const classData =
			fetchedClassData?.classId !== undefined && focusClass.ID !== undefined &&
			Number(fetchedClassData.classId) !== Number(focusClass.ID)
				? undefined
				: fetchedClassData;

		sources.push({
			focusClass,
			listing: listings.find((listing) => listing.classID === focusClass.ID),
			grid: parseAssignmentGrid(html),
			currentGrade: parseCurrentGrade(html),
			categoryWeights: parseCategoryWeights(html),
			classData
		});
	}

	return {
		gradebook: mapGradebook({
			gradingPeriods: context.gradingPeriods,
			selectedIndex: index,
			courses: sources
		}),
		context
	};
}
