/** Shapes returned by the PXP2 portal's own JSON endpoints. */

/** `PXP.GBFocusData`, embedded in PXP2_Gradebook.aspx. */
export interface FocusData {
	Schools?: FocusSchool[];
}

export interface FocusSchool {
	SchoolID?: number | string;
	SchoolId?: number | string;
	SchoolName?: string;
	GradingPeriods?: FocusGradingPeriod[];
}

export interface FocusGradingPeriod {
	Name?: string;
	GU?: string;
	Gu?: string;
	OrgYearGU?: string;
	OrgYearGu?: string;
	MarkPeriods?: { GU?: string; Gu?: string }[];
	defaultFocus?: boolean;
	GroupName?: string;
	StartDate?: string;
	EndDate?: string;
	beginDate?: string;
	endDate?: string;
}

/** The portal's standard ASMX envelope. */
export interface PxpResponse<T> {
	d?: {
		__type?: string;
		Error?: { Message?: string } | string | null;
		Data?: T;
		DataType?: string;
		FOCUS_KEY?: string;
	};
}

export interface FocusClassInfoData {
	Classes?: FocusClass[];
	Subjects?: unknown[];
	IsSubjectView?: boolean;
}

export interface FocusClass {
	Name?: string;
	TeacherName?: string;
	ID?: number;
	/** 'Gradebook_ClassDetails' | 'Gradebook_RichContentClassDetails' */
	ClassDetailControl?: string;
	IsStandardsAvailable?: boolean;
}

export interface LoadControlData {
	html?: string;
}

/** `genericdata.classdata-GetClassData`, scoped to the session's focused class. */
export interface ClassData {
	classId?: number;
	className?: string;
	gradingPeriodId?: number;
	GradingPeriodName?: string;
	isAssignmentWeightingOn?: boolean;
	markType?: string;
	percentageRoundingOn?: boolean;
	percentageRoundingPlaces?: number;
	limitScoresToMaxValue?: boolean;
	students?: ClassDataStudent[];
	gradeBookScoreTypes?: { id?: number; name?: string; max?: number; min?: number }[];
	reportCardScoreTypes?: { id?: number; score?: string; minimumValue?: number }[];
	measureTypes?: MeasureType[];
	assignments?: ClassDataAssignment[];
	measureTypeGrades?: MeasureTypeGrade[];
	classGrades?: ClassGrade[];
}

export interface ClassDataStudent {
	id?: number;
	name?: string;
	calculatedMark?: string;
	manualMark?: string;
	percentage?: number;
}

export interface MeasureType {
	id?: number;
	name?: string;
	weight?: number;
	dropScores?: number;
}

export interface MeasureTypeGrade {
	measureTypeId?: number;
	measureTypeWeight?: number;
	assignmentCount?: number;
	points?: number;
	pointsPossible?: number;
	calculatedMark?: string;
	maxValue?: number;
}

export interface ClassGrade {
	assignmentCount?: number;
	points?: number;
	pointsPossible?: number;
	totalWeightedPercentage?: number;
	totalAssignmentWeight?: number;
	calculatedMark?: string;
	manualMark?: string;
	maxValue?: number;
}

export interface ClassDataAssignment {
	resultID?: number;
	studentId?: number;
	measureTypeId?: number;
	gradeBookId?: number;
	gradeBookScoreTypeId?: number;
	gradingPeriodId?: number;
	dropScoreText?: string;
	publicNote?: string;
	privateNote?: string;
	hideInPortal?: boolean;
	unit?: string;
	category?: string;
	pointsPossible?: number;
	score?: string;
	originalScore?: string;
	excused?: boolean;
	maxValue?: number;
	maxScore?: string;
	dueDate?: string;
	isForGrading?: boolean;
	isGradeBookMissingMark?: boolean;
	penaltyPct?: number;
}

/** A course card on PXP2_Gradebook.aspx, which carries period/room/email. */
export interface CourseListing {
	classID?: number;
	name?: string;
	period?: string;
	room?: string;
	teacher?: string;
	teacherEmail?: string;
	usesRichContent?: boolean;
}

/** A row of the assignments grid embedded in the class-details HTML. */
export interface AssignmentGridRow {
	gradeBookId?: string;
	studentId?: string;
	Teacher?: string;
	Date?: string;
	DueDate?: string;
	/** JSON string whose `value` is the assignment title. */
	GBAssignment?: string;
	GBAssignmentType?: string;
	/** JSON string whose `value` is e.g. "36 out of 36.0000". */
	GBScore?: string;
	GBScoreType?: string;
	/** e.g. "36.00/36.0000" */
	GBPoints?: string;
	GBNotes?: string;
	GBDropBox?: string;
	GBResources?: string;
	[key: string]: unknown;
}

/** `PXP_Get_StudentSummary` via RTCommunication. */
export interface StudentSummary {
	personGU?: string;
	students?: SummaryStudent[];
}

export interface SummaryStudent {
	name?: string;
	photo?: string;
	sisNumber?: string;
	studentGU?: string;
	schoolName?: string;
	agu?: string;
	currentSchoolYear?: string;
	grade?: string;
	counselorName?: string;
	counselorEmail?: string;
	birthDate?: string;
	homeAddress?: string;
	phone?: string;
	email?: string;
}
