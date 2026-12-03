/**
 * Synthetic portal responses shaped exactly like the real ones.
 *
 * Field names, nesting and the double-encoded grid cells mirror traffic
 * captured from a live PXP2 portal; the values are invented so no real student
 * data lives in this repository.
 */

import type { ClassData } from '$lib/server/pxp2/types';

export const LOGIN_PAGE_HTML = `<!DOCTYPE html><html><body>
<form method="post" action="./PXP2_Login_Student.aspx?regenerateSessionId=True" id="form1">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwUKMTU5&amp;abc=1" />
<input type="hidden" name="__VIEWSTATEGENERATOR" id="__VIEWSTATEGENERATOR" value="C2EE9ABB" />
<input type="hidden" name="__EVENTVALIDATION" id="__EVENTVALIDATION" value="/wEdAAd1t" />
<input name="ctl00$MainContent$username" type="text" id="ctl00_MainContent_username" />
<input name="ctl00$MainContent$password" type="password" id="ctl00_MainContent_password" />
<input type="submit" name="ctl00$MainContent$Submit1" value="Login" id="ctl00_MainContent_Submit1" />
</form></body></html>`;

export const LOGIN_FAILURE_HTML = LOGIN_PAGE_HTML.replace(
	'<form',
	'<div id="ctl00_MainContent_ERROR">The user name or password is incorrect.</div><form'
);

/**
 * The module menu, in the markup a real portal serves: absolute hrefs, an
 * `AGU` query param, and the label in `data-desc`. Note that Synergy Mail is
 * served as `PXP2_Messages.aspx` here, which is why the page names are read
 * from this menu rather than assumed.
 */
const navLink = (page: string, desc: string) =>
	`<a class="list-group-item" role="listitem" href="https://demo-psv.edupoint.com/${page}?AGU=0" data-desc="${desc}"><span class="desc">${desc}</span></a>`;

export const HOME_PAGE_HTML = `<!DOCTYPE html><html><body><div id="Home_PXP2">Welcome</div>
<div class="list-group">
${navLink('Home_PXP2.aspx', 'Home')}
${navLink('PXP2_Messages.aspx', 'Synergy Mail')}
${navLink('PXP2_Calendar.aspx', 'Calendar')}
${navLink('PXP2_Attendance.aspx', 'Attendance')}
${navLink('PXP2_Gradebook.aspx', 'Grade Book')}
${navLink('PXP2_ReportCard.aspx', 'Report Card')}
${navLink('PXP2_Student.aspx', 'Student Info')}
${navLink('PXP2_Documents.aspx', 'Documents')}
</div></body></html>`;

export const STUDENT_SUMMARY_XML = `<?xml version="1.0" encoding="utf-8"?>
<JSON_RESPONSE><![CDATA[{"personGU":"11111111-2222-3333-4444-555555555555","showRecentAssignments":true,"students":[{"name":"Alex Rivera","photo":"Photos/11/photo.PNG","sisNumber":"9900123","studentGU":"11111111-2222-3333-4444-555555555555","schoolName":"GradeCompass High School","agu":"0","grade":"11"}]}]]></JSON_RESPONSE>`;

/** A district whose summary simply has no grade-level field. */
export const STUDENT_SUMMARY_NO_GRADE_XML = STUDENT_SUMMARY_XML.replace(',"grade":"11"', '');

/** The student info page, which spells the grade level out in a label. */
export const STUDENT_PAGE_HTML = `<!doctype html><html><body>
<div class="student-info">
  <div class="form-group"><label class="control-label">Name</label><div class="value">Alex Rivera</div></div>
  <div class="form-group"><label class="control-label">Grade</label><div class="value">11</div></div>
  <div class="form-group"><label class="control-label">Counselor</label><div class="value">Pat Nguyen</div></div>
</div>
</body></html>`;

/** The same page from a district that does not publish a grade level at all. */
export const STUDENT_PAGE_NO_GRADE_HTML = `<!doctype html><html><body>
<div class="student-info">
  <div class="form-group"><label class="control-label">Name</label><div class="value">Alex Rivera</div></div>
</div>
</body></html>`;

const GRADING_PERIODS = [
	{
		Name: 'Quarter 1',
		GU: 'AAAAAAAA-0000-0000-0000-000000000001',
		OrgYearGU: 'BBBBBBBB-0000-0000-0000-000000000009',
		MarkPeriods: [{ GU: 'CCCCCCCC-0000-0000-0000-000000000011' }],
		GroupName: 'Regular',
		StartDate: '8/7/2025',
		EndDate: '10/9/2025',
		defaultFocus: false
	},
	{
		Name: 'Quarter 2',
		GU: 'AAAAAAAA-0000-0000-0000-000000000002',
		OrgYearGU: 'BBBBBBBB-0000-0000-0000-000000000009',
		MarkPeriods: [{ GU: 'CCCCCCCC-0000-0000-0000-000000000012' }],
		GroupName: 'Regular',
		StartDate: '10/10/2025',
		EndDate: '12/19/2025',
		defaultFocus: true
	}
];

/**
 * Mirrors the real page: the class id lives in `data-guid`, the period is
 * prefixed onto the course title, the room is a "Room: 214" label, and the
 * teacher link goes through the portal's compose dialog rather than a mailto:.
 */
const courseCard = (
	classID: number,
	period: number,
	title: string,
	teacher: string,
	room: string,
	control: string
) => `<div class="row gb-class-header gb-class-row flexbox horizontal" data-guid="${classID}">
  <div scope="row">
    <button type="button" class="btn btn-link course-title" data-focus='${JSON.stringify({
			LoadParams: { ControlName: control, HideHeader: false },
			FocusArgs: { classID, schoolID: 9, studentGU: 'gu', AGU: '0' }
		})}' data-action="GB.LoadControl">${period}: ${title}</button>
  </div>
  <div class=''>
    <div class="teacher hide-for-screen">${teacher}</div>
    <span class="teacher hide-for-print"><a href='javascript:SMApp.composeEx({ to: [{RecipientList: 0, GU: "abc"}] })'>${teacher}</a></span>
    <div class="teacher-room hide-for-print">Room: ${room}</div>
  </div>
</div>
<div class="row gb-class-row" data-guid="${classID}" data-mark-gu="mp-${classID}">
  <button type="button" class="btn btn-link course-markperiod" data-action="GB.LoadControl">Quarter 2</button>
</div>`;

export const GRADEBOOK_PAGE_HTML = `<!DOCTYPE html><html><body>
${courseCard(5001, 3, 'Chemistry &amp; Lab', 'Dana Brooks', '214', 'Gradebook_ClassDetails')}
${courseCard(5002, 5, 'World History', 'Sam Okafor', '108', 'Gradebook_RichContentClassDetails')}
<script type="text/javascript">
PXP.GBFocusData = ${JSON.stringify({
	CanShowCourseContent: true,
	Schools: [
		{
			SchoolID: 9,
			SchoolName: 'GradeCompass High School',
			GradingPeriods: GRADING_PERIODS
		}
	]
})};
PXP.GBCurrentFocus = {"FocusArgs":{"classID":5001}};
</script>
</body></html>`;

/**
 * What the portal serves between school years: the page loads and the account
 * is fine, but the school has opened no grading periods.
 */
export const GRADEBOOK_PAGE_NO_PERIODS_HTML = `<!DOCTYPE html><html><body>
<script type="text/javascript">
PXP.GBFocusData = ${JSON.stringify({
	CanShowCourseContent: true,
	Schools: [{ SchoolID: 9, SchoolName: 'GradeCompass High School', GradingPeriods: [] }]
})};
</script>
</body></html>`;

/**
 * The documents page as a real district serves it: a category dropdown's
 * options come first as an inline `dataSource`, and the actual document table
 * is a second one further down. Picking the first found the dropdown.
 */
export const DOCUMENTS_PAGE_HTML = `<!DOCTYPE html><html><body>
<div id="ctl00_ctl00_MainContent_PXPMainContent_DocumentsGrid"></div>
<div id="ctl00_ctl00_MainContent_PXPMainContent_AttendanceLetterGrid"></div>
<script>
// Both data sources live in one block, the dropdown first — reading only the
// first one found the dropdown and reported the page as unreadable.
$('#CategoryFilter').dxSelectBox({${JSON.stringify({
	dataSource: [
		{ Value: 'ALL', Desc: 'All' },
		{ Value: 'RC', Desc: 'Report Card' }
	]
}).slice(1, -1)}});

$('#DocumentsGrid').dxDataGrid(${JSON.stringify({
	columns: [{ dataField: 'DocumentUploadDate' }],
	dataSource: [
		{
			DocumentUploadDate: '9/12/2025',
			// Cells are rendered markup; the anchor is also the only link to the file.
			DocumentTitle:
				'<a target="_blank" href="PXP_ShowDocument.aspx?DGU=abc123">Quarter 1 Report Card</a>',
			DocumentCategory: 'Report Card'
		},
		{
			DocumentUploadDate: '10/03/2025',
			DocumentTitle:
				'<a target="_blank" href="PXP_ShowDocument.aspx?DGU=def456">Math Placement Letter</a>',
			DocumentCategory: 'Parent Letter'
		}
	]
})});
</script>
<a href="javascript:PXP.ViewDocument('AAAAAAAA-1111-2222-3333-444444444444')">Quarter 1 Report Card</a>
<a href="javascript:PXP.ViewDocument('BBBBBBBB-1111-2222-3333-444444444444')">Math Placement Letter</a>
</body></html>`;

/**
 * The mail page as a district serves it: cell values are rendered markup, not
 * plain strings, so the subject arrives wrapped in an anchor.
 */
export const MAIL_PAGE_HTML = `<!DOCTYPE html><html><body>
<div id="InboxGrid"></div>
<script>
$('#InboxGrid').dxDataGrid(${JSON.stringify({
	dataSource: [
		{
			SMMessageGU: 'MSG-0001',
			Subject:
				'<a target="_blank" href="PXP_ShowDocument.aspx?id=1">Field trip permission slip</a>',
			From: '<span class="sender">Dana Brooks</span>',
			SendDateTime: '9/12/2025 8:04 AM',
			MessageText: '<p>Please return the form by <b>Friday</b>.</p>'
		}
	]
})});
</script>
</body></html>`;

export const ATTENDANCE_PAGE_HTML = `<!DOCTYPE html><html><body>
<div id="attendance-root"><table class="calendar-sm"><tbody><tr>
  <td class="day" data-date="9/15/2025"><span class="inner">15</span><i class="fa att-icon" data-type="ABS"></i></td>
  <td class="day" data-date="9/16/2025"><span class="inner">16</span></td>
  <td class="day" data-date="9/17/2025"><span class="inner">17</span><i class="fa att-icon" data-type="TDY"></i></td>
</tr></tbody></table></div>
</body></html>`;

export const CALENDAR_DAY_RESPONSE = {
	d: {
		Error: null,
		Data: {
			PeriodDailySummary: {
				Schools: [
					{
						SchoolName: 'North High School',
						Terms: [
							{
								TermName: 'Semester 1',
								Rows: [
									{
										Period: '3',
										Course: 'Chemistry & Lab',
										Teacher: 'Dana Brooks',
										AttendanceStatus: 'Excused',
										ReasonDescription: 'Illness',
										Note: 'Fixture day note'
									}
								]
							}
						]
					}
				]
			},
			PeriodSummary: {
				Schools: [
					{
						SchoolName: 'North High School',
						Terms: [
							{
								Rows: [
									{
										Period: 1,
										Time: '8:15 AM',
										Sections: [
											{
												Course: 'Chemistry & Lab',
												Room: '101',
												Teacher: 'Dana Brooks',
												Reason: '',
												Note: ''
											}
										]
									}
								]
							}
						]
					}
				]
			}
		}
	}
};

export const CLASS_LIST_RESPONSE = {
	d: {
		__type: 'PXP.PXPInfo.PXPWebResponse',
		Error: null,
		Data: {
			Classes: [
				{
					Name: 'Chemistry & Lab',
					TeacherName: 'Dana Brooks',
					ID: 5001,
					Children: [],
					ClassDetailControl: 'Gradebook_ClassDetails',
					IsStandardsAvailable: false
				},
				{
					Name: 'World History',
					TeacherName: 'Sam Okafor',
					ID: 5002,
					Children: [],
					ClassDetailControl: 'Gradebook_RichContentClassDetails',
					IsStandardsAvailable: false
				}
			],
			Subjects: [],
			IsSubjectView: false
		},
		DataType: 'GradebookFocusClassInfoResponse',
		FOCUS_KEY: 'FOCUS-KEY-0001'
	}
};

/** Rebuilds a grid cell the way the portal does: JSON inside a JSON string. */
const cell = (value: string) =>
	JSON.stringify({
		href: 'javascript:',
		hrefAttributes: 'data-focus={}',
		value,
		dataType: 'Link'
	});

interface GridRowSpec {
	gradeBookId: string;
	date: string;
	title: string;
	type: string;
	displayScore: string;
	points: string;
	scoreType?: string;
	notes?: string;
	dropBox?: string;
}

const gridRow = (spec: GridRowSpec) => ({
	gradeBookId: spec.gradeBookId,
	studentId: '4242',
	Teacher: 'Dana Brooks',
	Date: spec.date,
	googleAssignmentLink: JSON.stringify({ googleAssignmentVisible: false }),
	GBAssignment: cell(spec.title),
	GBAssignmentType: spec.type,
	GBResources: '0',
	GBSubject: '',
	GBScore: cell(spec.displayScore),
	GBScoreType: spec.scoreType ?? 'Raw Score',
	GBPoints: spec.points,
	GBNotes: spec.notes ?? '',
	GBDropBox: spec.dropBox ?? ''
});

const CHEMISTRY_ROWS = [
	gridRow({
		gradeBookId: '900001',
		date: '11/20/25',
		title: 'Stoichiometry Test',
		type: 'Tests',
		displayScore: '36 out of 40.0000',
		points: '36.00/40.0000'
	}),
	gridRow({
		gradeBookId: '900002',
		date: '11/12/25',
		// Entity-encoded on the wire; issue #220 was this rendering as "&amp;".
		title: 'Acids &amp; Bases Lab',
		type: 'Labs',
		displayScore: '18 out of 20.0000',
		points: '18.00/20.0000'
	}),
	gridRow({
		gradeBookId: '900003',
		date: '11/05/25',
		title: 'Bonus Problem Set',
		type: 'Homework',
		displayScore: '5 out of 0.0000',
		points: '5.00/0.0000'
	}),
	gridRow({
		gradeBookId: '900004',
		date: '11/01/25',
		title: 'Reading Check',
		type: 'Homework',
		displayScore: 'Not Graded',
		points: '10 Points Possible'
	}),
	gridRow({
		gradeBookId: '900005',
		date: '10/28/25',
		title: 'Practice Worksheet',
		type: 'Homework',
		displayScore: '8 out of 10.0000',
		points: '8.00/10.0000'
	})
];

/** Wraps grid rows in the DevExpress bootstrap script the portal emits. */
export const classDetailsHtml = (
	rows: unknown[],
	{ mark = 'A', score = '97.87' }: { mark?: string; score?: string } = {}
) => `<div class="gb-class-details">
<div class="pull-left">
  <div id="current-grade"><div class="mark">${mark}</div><div class="score">${score}%</div></div>
  <div id="what-if-grade"><div class="mark">N/A</div><div class="score">N/A</div></div>
</div>
<div id="assignment-details"><div id="AssignmentsGrid"></div>
<script type="text/javascript">
$(document).ready(function () {
  $('#AssignmentsGrid').dxDataGrid(PXP.DevExpress.ExtendGridConfiguration(${JSON.stringify({
		columns: [{ caption: 'Date', dataField: 'Date' }],
		paging: { enabled: true, pageSize: 100 },
		dataSource: rows
	})}));
});
</script></div></div>`;

export const CHEMISTRY_DETAILS_HTML = classDetailsHtml(CHEMISTRY_ROWS);

export const HISTORY_DETAILS_HTML = classDetailsHtml(
	[
		gridRow({
			gradeBookId: '910001',
			date: '11/18/25',
			title: 'Essay Draft',
			type: 'Writing',
			displayScore: '17 out of 20.0000',
			points: '17.00/20.0000'
		})
	],
	{ mark: 'B', score: '85' }
);

export const CHEMISTRY_CLASS_DATA: ClassData = {
	classId: 5001,
	className: '(Q2) Brooks, D  Chemistry & Lab (3) SEC',
	gradingPeriodId: 302,
	GradingPeriodName: 'Quarter 2',
	isAssignmentWeightingOn: true,
	markType: 'Alpha',
	percentageRoundingOn: true,
	percentageRoundingPlaces: 2,
	students: [{ id: 4242, name: 'Alex Rivera', calculatedMark: 'A', percentage: 97.87 }],
	gradeBookScoreTypes: [
		{ id: 1, name: 'Percentage', max: 100, min: 0 },
		{ id: 2, name: 'Raw Score', max: 100, min: 0 }
	],
	measureTypes: [
		{ id: 1, name: 'Tests', weight: 50 },
		{ id: 2, name: 'Labs', weight: 30 },
		{ id: 3, name: 'Homework', weight: 20 }
	],
	measureTypeGrades: [
		{
			measureTypeId: 1,
			measureTypeWeight: 50,
			assignmentCount: 1,
			points: 36,
			pointsPossible: 40,
			calculatedMark: 'B'
		},
		{
			measureTypeId: 2,
			measureTypeWeight: 30,
			assignmentCount: 1,
			points: 18,
			pointsPossible: 20,
			calculatedMark: 'A'
		},
		{
			measureTypeId: 3,
			measureTypeWeight: 20,
			assignmentCount: 2,
			points: 13,
			pointsPossible: 10,
			calculatedMark: 'A'
		}
	],
	classGrades: [
		{
			assignmentCount: 4,
			points: 67,
			pointsPossible: 70,
			totalWeightedPercentage: 97.87,
			totalAssignmentWeight: 100,
			calculatedMark: 'A'
		}
	],
	assignments: [
		{
			resultID: 1,
			studentId: 4242,
			measureTypeId: 1,
			gradeBookId: 900001,
			gradeBookScoreTypeId: 2,
			category: 'Tests',
			pointsPossible: 40,
			score: '36',
			originalScore: '36',
			excused: false,
			maxValue: 40,
			maxScore: '40.0000',
			dueDate: '11/20/2025',
			isForGrading: true,
			publicNote: 'Nice work',
			hideInPortal: false
		},
		{
			resultID: 2,
			studentId: 4242,
			measureTypeId: 2,
			gradeBookId: 900002,
			gradeBookScoreTypeId: 2,
			category: 'Labs',
			pointsPossible: 20,
			score: '18',
			excused: false,
			maxValue: 20,
			dueDate: '11/12/2025',
			isForGrading: true,
			publicNote: '',
			hideInPortal: false
		},
		{
			resultID: 3,
			studentId: 4242,
			measureTypeId: 3,
			gradeBookId: 900003,
			gradeBookScoreTypeId: 2,
			category: 'Homework',
			pointsPossible: 0,
			score: '5',
			excused: false,
			maxValue: 0,
			dueDate: '11/5/2025',
			isForGrading: true,
			publicNote: '',
			hideInPortal: false
		},
		{
			resultID: 4,
			studentId: 4242,
			measureTypeId: 3,
			gradeBookId: 900004,
			gradeBookScoreTypeId: 2,
			category: 'Homework',
			pointsPossible: 10,
			score: '',
			excused: false,
			maxValue: 10,
			dueDate: '11/1/2025',
			isForGrading: true,
			publicNote: '',
			hideInPortal: false
		},
		{
			resultID: 5,
			studentId: 4242,
			measureTypeId: 3,
			gradeBookId: 900005,
			gradeBookScoreTypeId: 2,
			category: 'Homework',
			pointsPossible: 10,
			score: '8',
			excused: false,
			maxValue: 10,
			dueDate: '10/28/2025',
			isForGrading: false,
			publicNote: 'Practice only',
			hideInPortal: false
		},
		{
			// Hidden from the portal; drives the point-discrepancy feature.
			resultID: 6,
			studentId: 4242,
			measureTypeId: 3,
			gradeBookId: 900006,
			gradeBookScoreTypeId: 2,
			category: 'Homework',
			pointsPossible: 5,
			score: '5',
			excused: false,
			dueDate: '10/20/2025',
			isForGrading: true,
			hideInPortal: true
		}
	]
};

export const HISTORY_CLASS_DATA: ClassData = {
	classId: 5002,
	className: '(Q2) Okafor, S  World History (5) SEC',
	GradingPeriodName: 'Quarter 2',
	// Unweighted: the calculator must fall back to straight point totals.
	isAssignmentWeightingOn: false,
	students: [{ id: 4242, name: 'Alex Rivera', calculatedMark: 'B', percentage: 85 }],
	measureTypes: [{ id: 9, name: 'Writing', weight: 0 }],
	measureTypeGrades: [
		{
			measureTypeId: 9,
			measureTypeWeight: 0,
			points: 17,
			pointsPossible: 20,
			calculatedMark: 'B'
		}
	],
	classGrades: [{ points: 17, pointsPossible: 20, calculatedMark: 'B' }],
	assignments: [
		{
			resultID: 11,
			studentId: 4242,
			measureTypeId: 9,
			gradeBookId: 910001,
			category: 'Writing',
			pointsPossible: 20,
			score: '17',
			excused: false,
			maxValue: 20,
			dueDate: '11/18/2025',
			isForGrading: true,
			publicNote: '',
			hideInPortal: false
		}
	]
};

export const GRADING_PERIOD_FIXTURES = GRADING_PERIODS;
