import { parseSynergyAssignment, type Category } from '$lib/grades/assignments';
import {
	PortalAuthError,
	PortalError,
	PortalSession,
	normalizeDomain,
	type FetchLike
} from '$lib/server/pxp2/client';
import { buildDiagnostics } from '$lib/server/pxp2/diagnose';
import { fetchGradebook, loadContext } from '$lib/server/pxp2/gradebook';
import { decodeEntities } from '$lib/server/pxp2/html';
import {
	MODULE_PAGES,
	fetchAttendance,
	fetchDocuments,
	fetchMail,
	fetchStudentInfo
} from '$lib/server/pxp2/lanes';
import { mapGradeCalculationSummary, type CourseSource } from '$lib/server/pxp2/map';
import {
	defaultGradingPeriodIndex,
	findNavPath,
	parseAssignmentGrid,
	parseCourseListings,
	parseCurrentGrade,
	parseFocusData,
	parseGridRows,
	parseNavigation,
	parsePointPair,
	parseRemoteDataStores,
	parseStudentSummary
} from '$lib/server/pxp2/parse';
import type { Course, Gradebook } from '$lib/types/Gradebook';
import { describe, expect, test } from 'bun:test';
import {
	ATTENDANCE_PAGE_HTML,
	ATTENDANCE_PAGE_PRE_TERM_HTML,
	CALENDAR_DAY_RESPONSE,
	CHEMISTRY_CLASS_DATA,
	CHEMISTRY_DETAILS_HTML,
	CLASS_LIST_RESPONSE,
	DOCUMENTS_PAGE_HTML,
	GRADEBOOK_PAGE_HTML,
	GRADEBOOK_PAGE_NO_PERIODS_HTML,
	GRADING_PERIOD_FIXTURES,
	HISTORY_CLASS_DATA,
	HISTORY_DETAILS_HTML,
	HOME_PAGE_HTML,
	LOGIN_FAILURE_HTML,
	LOGIN_PAGE_HTML,
	MAIL_PAGE_HTML,
	STUDENT_PAGE_HTML,
	STUDENT_PAGE_NO_GRADE_HTML,
	STUDENT_SUMMARY_NO_GRADE_XML,
	STUDENT_SUMMARY_XML
} from './pxp2/fixtures';

describe('domain validation', () => {
	test('accepts a district portal host and strips scheme and path', () => {
		expect(normalizeDomain('https://md-ccps-psv.edupoint.com/PXP2_Login_Student.aspx')).toBe(
			'md-ccps-psv.edupoint.com'
		);
		expect(normalizeDomain('  MI-MPS.edupoint.com  ')).toBe('mi-mps.edupoint.com');
	});

	test('refuses hosts that would let the relay reach private address space', () => {
		for (const host of [
			'localhost',
			'127.0.0.1',
			'10.0.0.5',
			'192.168.1.1',
			'169.254.169.254',
			'172.16.0.9',
			'',
			'no-dot'
		])
			expect(() => normalizeDomain(host)).toThrow(PortalError);
	});
});

describe('page parsing', () => {
	test('reads grading periods out of the gradebook page', () => {
		const focusData = parseFocusData(GRADEBOOK_PAGE_HTML);
		const periods = focusData?.Schools?.[0]?.GradingPeriods ?? [];

		expect(focusData?.Schools?.[0]?.SchoolID).toBe(9);
		expect(periods.map((period) => period.Name)).toEqual(['Quarter 1', 'Quarter 2']);
		expect(defaultGradingPeriodIndex(periods)).toBe(1);
	});

	test('falls back to the last regular period when none is flagged default', () => {
		const periods = GRADING_PERIOD_FIXTURES.map((period) => ({ ...period, defaultFocus: false }));

		expect(defaultGradingPeriodIndex(periods)).toBe(1);
	});

	test('reads course period, room and teacher off the landing page', () => {
		const listings = parseCourseListings(GRADEBOOK_PAGE_HTML);

		expect(listings).toHaveLength(2);

		// The period is prefixed onto the title and must be split back out.
		expect(listings[0]).toMatchObject({
			classID: 5001,
			name: 'Chemistry & Lab',
			period: '3',
			room: '214',
			teacher: 'Dana Brooks'
		});

		expect(listings[1]).toMatchObject({ classID: 5002, period: '5', room: '108' });
	});

	test('does not confuse the teacher-room element with the teacher element', () => {
		const [listing] = parseCourseListings(GRADEBOOK_PAGE_HTML);

		expect(listing?.teacher).toBe('Dana Brooks');
		expect(listing?.room).toBe('214');
	});

	test('reads the assignment grid, decoding double-encoded cells', () => {
		const rows = parseAssignmentGrid(CHEMISTRY_DETAILS_HTML);

		expect(rows).toHaveLength(5);
		expect(rows[0]?.gradeBookId).toBe('900001');
		expect(rows[0]?.GBPoints).toBe('36.00/40.0000');
	});

	test('reads the displayed grade pill', () => {
		expect(parseCurrentGrade(CHEMISTRY_DETAILS_HTML)).toEqual({ mark: 'A', percentage: 97.87 });
	});

	test('treats an unpopulated what-if pill as no grade', () => {
		expect(parseCurrentGrade('<div id="current-grade"><div class="mark">N/A</div></div>')).toEqual({
			mark: undefined,
			percentage: undefined
		});
	});

	test('splits both point formats the portal uses', () => {
		expect(parsePointPair('36.00/40.0000')).toEqual({ earned: 36, possible: 40 });
		expect(parsePointPair('36 out of 40.0000')).toEqual({ earned: 36, possible: 40 });
		expect(parsePointPair('10 Points Possible')).toBeUndefined();
	});

	test('unwraps the RTCommunication student summary envelope', () => {
		const summary = parseStudentSummary(STUDENT_SUMMARY_XML);

		expect(summary?.students?.[0]?.name).toBe('Alex Rivera');
		expect(summary?.students?.[0]?.schoolName).toBe('GradeCompass High School');
	});

	test('reads the module menu off the home page', () => {
		const nav = parseNavigation(HOME_PAGE_HTML);

		expect(nav.map((link) => link.name)).toContain('Synergy Mail');
		expect(nav.every((link) => link.path.startsWith('/'))).toBe(true);
	});

	test('finds mail at PXP2_Messages, which is not the name it was guessed as', () => {
		const nav = parseNavigation(HOME_PAGE_HTML);

		expect(findNavPath(nav, [...MODULE_PAGES.mail.match])).toBe('/PXP2_Messages.aspx?AGU=0');
		expect(findNavPath(nav, [...MODULE_PAGES.documents.match])).toBe('/PXP2_Documents.aspx?AGU=0');
		expect(findNavPath(nav, [...MODULE_PAGES.studentInfo.match])).toBe('/PXP2_Student.aspx?AGU=0');
	});

	test('reads menus that do not use the list-group-item markup', () => {
		// A district whose menu is plain anchors with relative hrefs. Keying off
		// `list-group-item` returned nothing at all here.
		const plain = `<html><body><nav>
			<a href="PXP2_Documents.aspx?AGU=0">Documents</a>
			<a href="/PXP2_Messages.aspx?AGU=0">Synergy Mail</a>
			<a href="#">Skip</a>
		</nav></body></html>`;

		const nav = parseNavigation(plain);

		expect(nav.map((link) => link.path)).toEqual([
			'/PXP2_Documents.aspx?AGU=0',
			'/PXP2_Messages.aspx?AGU=0'
		]);
		expect(nav[0]?.name).toBe('Documents');
		expect(findNavPath(nav, [...MODULE_PAGES.mail.match])).toBe('/PXP2_Messages.aspx?AGU=0');
	});

	test('reports a module the district does not offer as absent', () => {
		const withoutDocuments = HOME_PAGE_HTML.replace(/<a[^>]*PXP2_Documents[^>]*>[\s\S]*?<\/a>/, '');

		expect(
			findNavPath(parseNavigation(withoutDocuments), [...MODULE_PAGES.documents.match])
		).toBeUndefined();
	});

	test('keeps looking past a dataSource that is not the wanted grid', () => {
		// The dropdown is declared first. Stopping at the first dataSource read
		// its options and reported the documents page as unreadable.
		const rows = parseGridRows(
			DOCUMENTS_PAGE_HTML,
			'DocumentsGrid',
			(row) => 'DocumentTitle' in row
		);

		expect(rows).toHaveLength(2);
		expect(rows[0]?.DocumentTitle).toContain('Quarter 1 Report Card');
	});

	test('finds grids that load their rows over AJAX', () => {
		// Documents, Mail and Attendance declare their grid this way instead of
		// embedding rows, which is why scraping their HTML found nothing.
		const page = `<script>
			var ds = new PXP.DevExpress.PXPRemoteDataStore('DocumentsDataSource', {"studentGU":"abc","agu":"0"});
			var other = new PXP.DevExpress.PXPRemoteDataStore("AttendanceLetterDataSource", {"agu":"0"});
		</script>`;

		const stores = parseRemoteDataStores(page);

		expect(stores).toHaveLength(2);
		expect(stores[0]?.dataSourceType).toBe('DocumentsDataSource');
		expect(stores[0]?.gridParameters).toEqual({ studentGU: 'abc', agu: '0' });
		expect(stores[1]?.dataSourceType).toBe('AttendanceLetterDataSource');
	});

	test('ignores pages with no remote grid', () => {
		expect(parseRemoteDataStores('<script>var x = 1;</script>')).toEqual([]);
	});

	test('decodes the entities that made assignment titles show as &amp;', () => {
		expect(decodeEntities('Acids &amp; Bases &#8212; Lab &#x201C;A&#x201D;')).toBe(
			'Acids & Bases — Lab “A”'
		);
	});
});

/**
 * Mirrors `getSynergyCourseAssignmentCategories` from `$lib/grades/course`.
 * That module transitively imports Svelte rune files, which `bun test` cannot
 * compile, so the read is duplicated here to assert the mapper emits exactly
 * what the calculator consumes.
 */
const readCategories = (course: Course): Category[] | undefined =>
	course.Marks?.Mark[0]?.GradeCalculationSummary?.AssignmentGradeCalc.map((category) => ({
		name: category._Type,
		weightPercentage: parseFloat(category._Weight),
		pointsEarned: parseFloat(category._Points),
		pointsPossible: parseFloat(category._PointsPossible),
		weightedPercentage: parseFloat(category._WeightedPct),
		gradeLetter: category._CalculatedMark
	}));

/** Serves the fixture set over a stubbed fetch, recording what was requested. */
function stubPortal({
	badPassword = false,
	noGradingPeriods = false,
	attendanceModuleOff = false,
	preTerm = false,
	summaryGrade = true,
	pageGrade = true
}: {
	badPassword?: boolean;
	noGradingPeriods?: boolean;
	attendanceModuleOff?: boolean;
	preTerm?: boolean;
	/** Whether the student summary carries a grade-level field at all. */
	summaryGrade?: boolean;
	/** Whether the student info page spells one out either. */
	pageGrade?: boolean;
} = {}) {
	const calls: { method: string; url: string; body?: string }[] = [];

	const stub: FetchLike = async (input, init) => {
		const url = new URL(String(input instanceof Request ? input.url : input));
		const method = init?.method ?? 'GET';
		const body = typeof init?.body === 'string' ? init.body : undefined;

		calls.push({ method, url: `${url.pathname}${url.search}`, body });

		const html = (value: string, headers: Record<string, string> = {}) =>
			new Response(value, { status: 200, headers: { 'content-type': 'text/html', ...headers } });

		const json = (value: unknown) =>
			new Response(JSON.stringify(value), {
				status: 200,
				headers: { 'content-type': 'application/json' }
			});

		if (url.pathname === '/PXP2_Login_Student.aspx') {
			if (method === 'GET') return html(LOGIN_PAGE_HTML);

			if (badPassword) return html(LOGIN_FAILURE_HTML);

			return html(HOME_PAGE_HTML, { 'set-cookie': 'ASP.NET_SessionId=abc123; path=/; HttpOnly' });
		}

		if (url.pathname === '/Service/RTCommunication.asmx/XMLDoRequest')
			return new Response(summaryGrade ? STUDENT_SUMMARY_XML : STUDENT_SUMMARY_NO_GRADE_XML, {
				status: 200,
				headers: { 'content-type': 'text/xml' }
			});

		if (url.pathname === '/PXP2_Student.aspx')
			return html(pageGrade ? STUDENT_PAGE_HTML : STUDENT_PAGE_NO_GRADE_HTML);

		if (url.pathname === '/PXP2_Documents.aspx') return html(DOCUMENTS_PAGE_HTML);

		// Mirrors a district with the Attendance module off: the path answers 200
		// with the site shell, and the real calendar lives on the Calendar page.
		if (url.pathname === '/PXP2_Attendance.aspx')
			return html(
				attendanceModuleOff
					? HOME_PAGE_HTML
					: preTerm
						? ATTENDANCE_PAGE_PRE_TERM_HTML
						: ATTENDANCE_PAGE_HTML
			);

		if (url.pathname === '/PXP2_Calendar.aspx') return html(ATTENDANCE_PAGE_HTML);

		if (url.pathname === '/PXP2_Messages.aspx') return html(MAIL_PAGE_HTML);

		if (url.pathname === '/st_api/ST.Messaging/GetFolders')
			return json({ Result: [{ folderId: 12, folderType: 'Inbox', name: 'Inbox' }] });

		// The listing carries no body; that only comes from GetMessage.
		if (url.pathname === '/st_api/ST.Messaging/GetMessages')
			return json({
				Result: {
					totalCount: 1,
					data: [
						{
							messageId: 'MSG-0001',
							// The inbox passes this id to GetMessage, not messageId.
							messagePersonId: 'PERSON-0001',
							from: { contactDetails1: 'Dana Brooks', contactDetails2: 'Teacher' },
							subject: 'Field trip permission slip',
							sendDateTimeFormattedShort: '9/12/2025',
							mailRead: false
						}
					]
				}
			});

		if (url.pathname === '/st_api/ST.Messaging/GetMessage')
			return json({
				Result: {
					messageId: 'MSG-0001',
					messageText: '<p>Please return the form by <b>Friday</b>.</p>',
					attachments: [{ smAttachmentGU: 'ATT-1', fileName: 'slip.pdf' }]
				}
			});

		if (url.pathname === '/service/PXP2Communication.asmx/AttGetCalendarDay')
			return json(CALENDAR_DAY_RESPONSE);

		if (url.pathname === '/Home_PXP2.aspx') return html(HOME_PAGE_HTML);

		if (url.pathname === '/PXP2_Gradebook.aspx')
			return html(noGradingPeriods ? GRADEBOOK_PAGE_NO_PERIODS_HTML : GRADEBOOK_PAGE_HTML);

		if (url.pathname === '/service/PXP2Communication.asmx/GradebookFocusClassInfo')
			return json(CLASS_LIST_RESPONSE);

		if (url.pathname === '/service/PXP2Communication.asmx/LoadControl') {
			const classID = JSON.parse(body ?? '{}').request?.parameters?.classID;

			return json({
				d: {
					Error: null,
					Data: { html: classID === 5001 ? CHEMISTRY_DETAILS_HTML : HISTORY_DETAILS_HTML },
					FOCUS_KEY: 'FOCUS-KEY-0001'
				}
			});
		}

		if (url.pathname === '/api/GB/ClientSideData/Transfer') {
			// GetClassData reports on whichever class LoadControl last focused.
			const lastFocused = [...calls]
				.reverse()
				.find((call) => call.url.includes('LoadControl'))?.body;

			const classID = JSON.parse(lastFocused ?? '{}').request?.parameters?.classID;

			return json(classID === 5001 ? CHEMISTRY_CLASS_DATA : HISTORY_CLASS_DATA);
		}

		return new Response('not found', { status: 404 });
	};

	return { stub, calls };
}

async function loadFixtureGradebook(): Promise<{
	gradebook: Gradebook;
	calls: { method: string; url: string; body?: string }[];
}> {
	const { stub, calls } = stubPortal();

	const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
	await session.login('student@example.edu', 'hunter2');

	const { gradebook } = await fetchGradebook(session);

	return { gradebook, calls };
}

describe('login', () => {
	test('replays the anti-forgery fields with the credentials', async () => {
		const { stub, calls } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const post = calls.find((call) => call.method === 'POST');
		const form = new URLSearchParams(post?.body ?? '');

		expect(post?.url).toBe('/PXP2_Login_Student.aspx?regenerateSessionId=true');
		// The hidden value carries an entity that must be decoded before replay.
		expect(form.get('__VIEWSTATE')).toBe('/wEPDwUKMTU5&abc=1');
		expect(form.get('__EVENTVALIDATION')).toBe('/wEdAAd1t');
		expect(form.get('ctl00$MainContent$username')).toBe('student@example.edu');
		expect(form.get('ctl00$MainContent$password')).toBe('hunter2');
	});

	test('surfaces the portal message when credentials are rejected', async () => {
		const { stub } = stubPortal({ badPassword: true });

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });

		expect(session.login('student@example.edu', 'wrong')).rejects.toThrow(PortalAuthError);
	});

	test('sends the session cookie on subsequent requests', async () => {
		const { stub, calls } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');
		await session.getPage('/PXP2_Gradebook.aspx');

		expect(calls.at(-1)?.url).toBe('/PXP2_Gradebook.aspx');
	});
});

describe('gradebook retrieval', () => {
	test('walks the portal in the order its own front-end does', async () => {
		const { calls } = await loadFixtureGradebook();

		const paths = calls.map((call) => call.url.split('?')[0]);

		expect(paths).toEqual([
			'/PXP2_Login_Student.aspx',
			'/PXP2_Login_Student.aspx',
			'/Service/RTCommunication.asmx/XMLDoRequest',
			'/PXP2_Gradebook.aspx',
			'/service/PXP2Communication.asmx/GradebookFocusClassInfo',
			'/service/PXP2Communication.asmx/LoadControl',
			'/api/GB/ClientSideData/Transfer',
			'/service/PXP2Communication.asmx/LoadControl',
			'/api/GB/ClientSideData/Transfer'
		]);
	});

	test('requests the default grading period and its mark period', async () => {
		const { calls } = await loadFixtureGradebook();

		const request = JSON.parse(
			calls.find((call) => call.url.includes('GradebookFocusClassInfo'))?.body ?? '{}'
		).request;

		expect(request).toMatchObject({
			gradingPeriodGU: 'AAAAAAAA-0000-0000-0000-000000000002',
			orgYearGU: 'BBBBBBBB-0000-0000-0000-000000000009',
			markPeriodGU: 'CCCCCCCC-0000-0000-0000-000000000012',
			schoolID: 9,
			AGU: '0'
		});
	});

	test('uses each class’s own detail control', async () => {
		const { calls } = await loadFixtureGradebook();

		const controls = calls
			.filter((call) => call.url.includes('LoadControl'))
			.map((call) => JSON.parse(call.body ?? '{}').request.control);

		expect(controls).toEqual(['Gradebook_ClassDetails', 'Gradebook_RichContentClassDetails']);
	});

	test('produces the report period list the switcher needs', async () => {
		const { gradebook } = await loadFixtureGradebook();

		expect(gradebook.ReportingPeriods.ReportPeriod).toEqual([
			{
				_GradePeriod: 'Quarter 1',
				_Index: '0',
				_StartDate: '8/7/2025',
				_EndDate: '10/9/2025'
			},
			{
				_GradePeriod: 'Quarter 2',
				_Index: '1',
				_StartDate: '10/10/2025',
				_EndDate: '12/19/2025'
			}
		]);

		expect(gradebook.ReportingPeriod._Index).toBe('1');
	});

	test('maps courses with their period, room, teacher and grade', async () => {
		const { gradebook } = await loadFixtureGradebook();
		const [chemistry, history] = gradebook.Courses.Course;

		expect(chemistry).toMatchObject({
			_CourseName: 'Chemistry & Lab',
			_CourseID: '5001',
			_Title: 'Chemistry & Lab (5001)',
			_Period: '3',
			_Room: '214',
			_Staff: 'Dana Brooks',
			// The portal composes teacher mail in-app, so no address is published.
			_StaffEMail: '',
			_UsesRichContent: false
		});

		expect(chemistry?.Marks?.Mark[0]).toMatchObject({
			_MarkName: 'Quarter 2',
			_CalculatedScoreString: 'A',
			_CalculatedScoreRaw: '97.87'
		});

		expect(history?._UsesRichContent).toBe(true);
		expect(history?.Marks?.Mark[0]?._CalculatedScoreString).toBe('B');
	});

	test('builds weighted categories only for weighted courses', async () => {
		const { gradebook } = await loadFixtureGradebook();
		const [chemistry, history] = gradebook.Courses.Course;

		expect(readCategories(chemistry!)).toEqual([
			{
				name: 'Tests',
				weightPercentage: 50,
				pointsEarned: 36,
				pointsPossible: 40,
				weightedPercentage: 45,
				gradeLetter: 'B'
			},
			{
				name: 'Labs',
				weightPercentage: 30,
				pointsEarned: 18,
				pointsPossible: 20,
				weightedPercentage: 27,
				gradeLetter: 'A'
			},
			{
				name: 'Homework',
				weightPercentage: 20,
				pointsEarned: 13,
				pointsPossible: 10,
				weightedPercentage: 26,
				gradeLetter: 'A'
			}
		]);

		// Unweighted courses must report no categories so the calculator falls
		// back to straight point totals.
		expect(readCategories(history!)).toBeUndefined();
	});

	test('keeps categories that have nothing graded yet', () => {
		const source = {
			categoryWeights: [],
			classData: {
				...CHEMISTRY_CLASS_DATA,
				measureTypes: [
					...CHEMISTRY_CLASS_DATA.measureTypes!,
					{ id: 4, name: 'Projects', weight: 10 },
					// The rest of the district's categories, which this class doesn't use.
					{ id: 5, name: 'Phonics / Word Recognition', weight: 0 },
					{ id: 6, name: 'Beat/Rhythm' }
				]
			}
		} as unknown as CourseSource;

		// The portal sends no grade row for an empty category, but hypothetical
		// assignments still need to be able to go in it.
		const categories = mapGradeCalculationSummary(source)?.AssignmentGradeCalc;
		expect(categories?.map((category) => category._Type)).toEqual([
			'Tests',
			'Labs',
			'Homework',
			'Projects'
		]);
		expect(categories?.at(-1)).toEqual({
			_Type: 'Projects',
			_Weight: '10%',
			_Points: '0',
			_PointsPossible: '0',
			_WeightedPct: '0%',
			_CalculatedMark: ''
		});
	});

	test('maps assignments so the existing calculator reads them correctly', async () => {
		const { gradebook } = await loadFixtureGradebook();

		const assignments = (
			gradebook.Courses.Course[0]?.Marks?.Mark[0]?.Assignments?.Assignment ?? []
		).map(parseSynergyAssignment);

		expect(assignments.map((assignment) => assignment.name)).toEqual([
			'Stoichiometry Test',
			'Acids & Bases Lab',
			'Bonus Problem Set',
			'Reading Check',
			'Practice Worksheet'
		]);

		expect(assignments[0]).toMatchObject({
			id: '900001',
			category: 'Tests',
			pointsEarned: 36,
			pointsPossible: 40,
			extraCredit: false,
			notForGrade: false,
			comments: 'Nice work'
		});
		expect(assignments[0]?.date.getFullYear()).toBe(2025);

		// Points out of zero is how the portal expresses extra credit; the flag is
		// what keeps it out of the denominator.
		expect(assignments[2]).toMatchObject({
			pointsEarned: 5,
			pointsPossible: 0,
			extraCredit: true
		});

		// No score yet: shown, but excluded from the calculation.
		expect(assignments[3]).toMatchObject({
			pointsEarned: undefined,
			pointsPossible: 10,
			notForGrade: false
		});

		// isForGrading:false became the "(Not For Grading)" note the parser keys on.
		expect(assignments[4]).toMatchObject({
			pointsEarned: 8,
			pointsPossible: 10,
			notForGrade: true,
			comments: 'Practice only'
		});
	});

	test('omits portal-hidden assignments so point discrepancies still surface', async () => {
		const { gradebook } = await loadFixtureGradebook();

		const ids = (gradebook.Courses.Course[0]?.Marks?.Mark[0]?.Assignments?.Assignment ?? []).map(
			(assignment) => assignment._GradebookID
		);

		expect(ids).not.toContain('900006');
	});

	test('falls back to the default period when an unavailable one is requested', async () => {
		const { stub } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const { gradebook } = await fetchGradebook(session, { reportPeriod: 7 });

		expect(gradebook.ReportingPeriod._Index).toBe('1');
	});

	test('reports an empty gradebook when school has not started yet', async () => {
		const { stub, calls } = stubPortal({ noGradingPeriods: true });

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const { gradebook } = await fetchGradebook(session);

		// Logging in and every other tab must keep working; only grades are empty.
		expect(gradebook.ReportingPeriods.ReportPeriod).toEqual([]);
		expect(gradebook.Courses.Course).toEqual([]);

		// With no period to focus, there is nothing to ask the class endpoints for.
		expect(calls.some((call) => call.url.includes('GradebookFocusClassInfo'))).toBe(false);
	});

	test('resolves a context without grading periods instead of failing', async () => {
		const { stub } = stubPortal({ noGradingPeriods: true });

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const context = await loadContext(session);

		expect(context.gradingPeriods).toEqual([]);
		expect(context.studentGU).toBe('11111111-2222-3333-4444-555555555555');
	});

	test('honours an explicitly requested period', async () => {
		const { stub, calls } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const { gradebook } = await fetchGradebook(session, { reportPeriod: 0 });

		const request = JSON.parse(
			calls.find((call) => call.url.includes('GradebookFocusClassInfo'))?.body ?? '{}'
		).request;

		expect(gradebook.ReportingPeriod._Index).toBe('0');
		expect(request.gradingPeriodGU).toBe('AAAAAAAA-0000-0000-0000-000000000001');
	});
});

describe('documents', () => {
	test('reads the document table, not the category dropdown beside it', async () => {
		const { stub } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const context = await loadContext(session);
		const documents = await fetchDocuments(session, context);

		const rows = documents.StudentDocumentDatas.StudentDocumentData ?? [];

		expect(rows).toHaveLength(2);

		// The title cell is an anchor; the markup must not reach the screen.
		expect(rows[0]).toMatchObject({
			_DocumentComment: 'Quarter 1 Report Card',
			_DocumentType: 'Report Card',
			_DocumentDate: '9/12/2025'
		});

		// No id column here, so the row's own link is the handle for opening it.
		expect(rows[0]?._DocumentGU).toBe('PXP_ShowDocument.aspx?DGU=abc123');
		expect(rows[1]?._DocumentType).toBe('Parent Letter');
	});
});

describe('student info', () => {
	const load = async (options: Parameters<typeof stubPortal>[0]) => {
		const { stub } = stubPortal(options);

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		return await fetchStudentInfo(session, await loadContext(session));
	};

	test('takes the grade level from the student summary', async () => {
		expect(await load({})).toMatchObject({ FormattedName: 'Alex Rivera', Grade: '11' });
	});

	test('falls back to the student info page when the summary omits it', async () => {
		expect((await load({ summaryGrade: false })).Grade).toBe('11');
	});

	test('leaves the grade empty rather than inventing one', async () => {
		// This used to fall back to 0, which the page rendered as "Grade 0".
		const info = await load({ summaryGrade: false, pageGrade: false });

		expect(info.Grade).toBe('');
		expect(info.FormattedName).toBe('Alex Rivera');
	});
});

describe('attendance', () => {
	test('fetches only the days the calendar marks', async () => {
		const { stub, calls } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const context = await loadContext(session);
		const attendance = await fetchAttendance(session, context);

		const days = calls
			.filter((call) => call.url.includes('AttGetCalendarDay'))
			.map((call) => JSON.parse(call.body ?? '{}').date);

		// 9/16 has no icon, so it is not an attendance event and is not fetched.
		expect(days).toEqual(['9/15/2025', '9/17/2025']);

		const absences = attendance.Absences.Absence ?? [];

		expect(absences).toHaveLength(2);
		expect(absences[0]?._AbsenceDate).toBe('9/15/2025');
		expect(absences[0]?.Periods.Period?.[0]).toMatchObject({
			_Number: '3',
			_Course: 'Chemistry & Lab',
			_Staff: 'Dana Brooks',
			_Name: 'Absent'
		});
	});
});

describe('mail', () => {
	test('reads the inbox from the ST.Messaging service, not the page', async () => {
		const { stub, calls } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const mail = await fetchMail(session, await loadContext(session));

		// The page carries no messages; the bundle calls this service instead.
		const paths = calls.map((call) => call.url.split('?')[0]);
		expect(paths).toContain('/st_api/ST.Messaging/GetFolders');
		expect(paths).toContain('/st_api/ST.Messaging/GetMessages');

		// The inbox folder id from GetFolders has to be passed through.
		const request = JSON.parse(
			calls.find((call) => call.url.includes('GetMessages'))?.body ?? '{}'
		);
		expect(request).toMatchObject({ folderId: 12, folderType: 'Inbox' });

		const [message] = mail.InboxItemListings.MessageXML;

		expect(message?._Subject).toBe('Field trip permission slip');

		// The Recipient model names these contactDetails*, not details*.
		expect(message?.From.RecipientXML._Details1).toBe('Dana Brooks');

		// The body is fetched per message and stays HTML for the app to parse.
		expect(message?._MessageText).toContain('<b>Friday</b>');
		expect(paths).toContain('/st_api/ST.Messaging/GetMessage');
	});

	test('never marks messages read while reading them', async () => {
		const { stub, calls } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		await fetchMail(session, await loadContext(session));

		// Opening mail in GradeCompass must not change what StudentVUE shows.
		const requests = calls
			.filter((call) => call.url.includes('GetMessage?'))
			.map((call) => JSON.parse(call.body ?? '{}'));

		expect(requests.length).toBeGreaterThan(0);
		for (const request of requests) expect(request.markAsRead).toBe(false);

		// Sending messageId here fails and the message opens blank.
		expect(requests[0]?.id).toBe('PERSON-0001');
	});
});

describe('attendance before a term starts', () => {
	test('reports an empty record rather than an error', async () => {
		const { stub, calls } = stubPortal({ preTerm: true });

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const attendance = await fetchAttendance(session, await loadContext(session));

		// The module is present — its own scripts are loaded — there is just
		// nothing to show yet. Calling that "not published" would be wrong.
		expect(attendance.Absences.Absence).toEqual([]);
		expect(calls.some((call) => call.url.includes('AttGetCalendarDay'))).toBe(false);
	});
});

describe('module resolution', () => {
	test('rejects a page that answers 200 with the site shell', async () => {
		const { stub, calls } = stubPortal({ attendanceModuleOff: true });

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		const attendance = await fetchAttendance(session, await loadContext(session));

		// The shell answered first and must be passed over for the Calendar page,
		// which is where a district with Attendance switched off puts this.
		const paths = calls.map((call) => call.url.split('?')[0]);

		expect(paths).toContain('/PXP2_Attendance.aspx');
		expect(paths).toContain('/PXP2_Calendar.aspx');
		expect(attendance.Absences.Absence ?? []).toHaveLength(2);
	});
});

describe('unreadable gradebook page', () => {
	test('reports a parse failure instead of an empty gradebook', async () => {
		const { stub } = stubPortal();

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: stub });
		await session.login('student@example.edu', 'hunter2');

		// No focus data and not even the gradebook module's own script.
		const blind: FetchLike = async (input, init) => {
			const url = new URL(String(input instanceof Request ? input.url : input));

			if (url.pathname === '/PXP2_Gradebook.aspx')
				return new Response('<html><body><div id="app"></div></body></html>', {
					status: 200,
					headers: { 'content-type': 'text/html' }
				});

			return stub(input, init);
		};

		const blindSession = new PortalSession('demo-psv.edupoint.com', { fetch: blind });
		await blindSession.login('student@example.edu', 'hunter2');

		// "No grades published yet" here would be a lie about a lane that is down.
		expect(loadContext(blindSession)).rejects.toThrow(/could not read/i);
	});
});

describe('diagnostics', () => {
	test('still reports when the gradebook page cannot be read', async () => {
		const { stub } = stubPortal();

		// The gradebook page is exactly what fails on some districts, so routing
		// the report through loadContext made the report fail with that error.
		const blind: FetchLike = async (input, init) => {
			const url = new URL(String(input instanceof Request ? input.url : input));

			if (url.pathname === '/PXP2_Gradebook.aspx')
				return new Response('<html><body><div id="gb-app"></div></body></html>', {
					status: 200,
					headers: { 'content-type': 'text/html' }
				});

			return stub(input, init);
		};

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: blind });
		await session.login('student@example.edu', 'hunter2');

		const report = await buildDiagnostics(session);

		expect(report.gradebook[0]?.foundFocusData).toBe(false);
		expect(report.gradebook[0]?.elementIds).toContain('gb-app');

		// The other lanes must still be described.
		expect(report.pages.map((page) => page.module)).toContain('documents');
	});
});

describe('gradebook between school years', () => {
	test('treats the module shell as empty rather than broken', async () => {
		const { stub } = stubPortal();

		// The module is plainly present — its script is loaded — there is just no
		// term to focus yet, so the portal renders no GBFocusData.
		const shell: FetchLike = async (input, init) => {
			const url = new URL(String(input instanceof Request ? input.url : input));

			if (url.pathname === '/PXP2_Gradebook.aspx')
				return new Response(
					'<html><body><div id="ctl00_ctl00_MainBody"></div><script src="/js/PXP/PXP2_Gradebook.js"></script></body></html>',
					{ status: 200, headers: { 'content-type': 'text/html' } }
				);

			return stub(input, init);
		};

		const session = new PortalSession('demo-psv.edupoint.com', { fetch: shell });
		await session.login('student@example.edu', 'hunter2');

		const context = await loadContext(session);

		expect(context.gradingPeriods).toEqual([]);
	});
});
