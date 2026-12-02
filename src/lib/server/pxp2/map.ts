/**
 * Maps what the PXP2 portal gives us onto the `Gradebook` shape GradeCompass
 * has always consumed.
 *
 * The old SOAP service returned a single XML document with everything in it.
 * The portal spreads the same information across a page of embedded JSON, a
 * per-class HTML fragment, and a per-class JSON call — so this module is where
 * those three sources get reconciled back into one document. Keeping the
 * original shape means the grade calculator, hypothetical mode, the target
 * calculator and every component downstream keep working untouched.
 */

import type {
	AssignmentEntity,
	Course,
	GradeCalculationSummary,
	Gradebook,
	Mark,
	ReportPeriod
} from '$lib/types/Gradebook';
import { readCellValue } from './html';
import {
	formatNumber,
	normalizeDate,
	parsePointPair,
	toNumber,
	type CategoryWeight,
	type CurrentGrade
} from './parse';
import type {
	AssignmentGridRow,
	ClassData,
	ClassDataAssignment,
	CourseListing,
	FocusClass,
	FocusGradingPeriod
} from './types';

/** Everything we managed to collect about one course. */
export interface CourseSource {
	focusClass: FocusClass;
	/** Supplemental details scraped from the gradebook landing page. */
	listing?: CourseListing;
	grid: AssignmentGridRow[];
	currentGrade: CurrentGrade;
	categoryWeights: CategoryWeight[];
	classData?: ClassData;
}

export interface GradebookInput {
	gradingPeriods: FocusGradingPeriod[];
	selectedIndex: number;
	courses: CourseSource[];
	now?: Date;
}

export function mapReportPeriod(period: FocusGradingPeriod, index: number): ReportPeriod {
	return {
		_GradePeriod: period.Name?.trim() || `Report Period ${index}`,
		_Index: String(index),
		_StartDate: normalizeDate(period.StartDate ?? period.beginDate) || '',
		_EndDate: normalizeDate(period.EndDate ?? period.endDate) || ''
	};
}

export function mapGradebook({
	gradingPeriods,
	selectedIndex,
	courses,
	now = new Date()
}: GradebookInput): Gradebook {
	const reportPeriods = gradingPeriods.map(mapReportPeriod);

	// An empty period list means the portal has published nothing yet; callers
	// detect that from `ReportingPeriods` rather than from this placeholder.
	const selected =
		reportPeriods[selectedIndex] ??
		reportPeriods[0] ??
		({ _GradePeriod: '', _Index: '0', _StartDate: '', _EndDate: '' } satisfies ReportPeriod);

	return {
		ReportingPeriods: { ReportPeriod: reportPeriods },
		ReportingPeriod: selected,
		Courses: { Course: courses.map((course) => mapCourse(course, selected._GradePeriod, now)) },

		'_xmlns:xsd': 'http://www.w3.org/2001/XMLSchema',
		'_xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',

		_Type: 'Traditional',
		_ErrorMessage: '',
		_HideStandardGraphInd: false,
		_HideMarksColumnElementary: false,
		_HidePointsColumnElementary: false,
		_HidePercentSecondary: false,
		_DisplayStandardsData: false,
		_GBStandardsTabDefault: false
	};
}

export function mapCourse(source: CourseSource, markName: string, now = new Date()): Course {
	const { focusClass, listing, classData } = source;

	// The class list carries the clean name; the landing page prefixes it with
	// the period, which is read separately.
	const courseName = (focusClass.Name ?? listing?.name ?? classData?.className ?? '').trim();
	const courseID = String(focusClass.ID ?? listing?.classID ?? classData?.classId ?? '');

	return {
		Marks: { Mark: [mapMark(source, markName, now)] },

		_Period: listing?.period ?? '',
		_Title: courseID ? `${courseName} (${courseID})` : courseName,
		_CourseName: courseName,
		_CourseID: courseID,
		_Room: listing?.room ?? '',
		_Staff: (listing?.teacher ?? focusClass.TeacherName ?? '').trim(),
		_StaffEMail: listing?.teacherEmail ?? '',
		_StaffGU: '',
		_ImageType: '',
		_HighlightPercentageCutOffForProgressBar: '50',
		// The class list names the control we actually request, so it wins over
		// the looser signal scraped from the landing page.
		_UsesRichContent: focusClass.ClassDetailControl
			? focusClass.ClassDetailControl === 'Gradebook_RichContentClassDetails'
			: (listing?.usesRichContent ?? false)
	};
}

function mapMark(source: CourseSource, markName: string, now: Date): Mark {
	const { classData, currentGrade } = source;

	const classGrade = classData?.classGrades?.[0];
	const student = classData?.students?.[0];

	const letter =
		currentGrade.mark ??
		classGrade?.calculatedMark ??
		classGrade?.manualMark ??
		student?.calculatedMark ??
		'';

	const percentage =
		currentGrade.percentage ??
		student?.percentage ??
		(classData?.isAssignmentWeightingOn
			? classGrade?.totalWeightedPercentage
			: percentageOf(classGrade?.points, classGrade?.pointsPossible));

	const assignments = mapAssignments(source, now);

	return {
		StandardViews: null,
		GradeCalculationSummary: mapGradeCalculationSummary(source),
		Assignments: assignments.length > 0 ? { Assignment: assignments } : null,
		AssignmentsSinceLastAccess: null,

		_MarkName: markName,
		_ShortMarkName: markName,
		_CalculatedScoreString: letter,
		_CalculatedScoreRaw: percentage === undefined ? '' : formatNumber(percentage)
	};
}

function percentageOf(points?: number, possible?: number): number | undefined {
	if (points === undefined || !possible) return undefined;
	return (points / possible) * 100;
}

/**
 * Builds the weighted-category breakdown. Categories only drive grade
 * calculation when the teacher turned weighting on; otherwise the course is a
 * straight points total and this must stay null so the calculator says so.
 */
export function mapGradeCalculationSummary(source: CourseSource): GradeCalculationSummary | null {
	const { classData, categoryWeights } = source;

	if (classData && classData.isAssignmentWeightingOn === false) return null;

	const measureTypes = classData?.measureTypes ?? [];
	const measureTypeGrades = classData?.measureTypeGrades ?? [];

	if (measureTypes.length > 0) {
		const gradesByType = new Map(measureTypeGrades.map((grade) => [grade.measureTypeId, grade]));

		// The portal only sends a grade row once a category has something graded
		// in it, so an empty category has to come from `measureTypes` for
		// hypothetical assignments to be placed in it. That list is the whole
		// district's, though; only the class's own categories carry a weight.
		const categories = measureTypes
			.map((type) => {
				const name = type.name?.trim() ?? '';
				if (!name) return null;

				const grade = gradesByType.get(type.id);
				if (grade === undefined && !((type.weight ?? 0) > 0)) return null;

				const weight = grade?.measureTypeWeight ?? type.weight ?? 0;
				const points = grade?.points ?? 0;
				const pointsPossible = grade?.pointsPossible ?? 0;

				return {
					_Type: name,
					_Weight: `${formatNumber(weight)}%`,
					_Points: formatNumber(points),
					_PointsPossible: formatNumber(pointsPossible),
					_WeightedPct: `${formatNumber(weightedContribution(points, pointsPossible, weight))}%`,
					_CalculatedMark: grade?.calculatedMark ?? ''
				};
			})
			.filter((category) => category !== null);

		return categories.length > 0 ? { AssignmentGradeCalc: categories } : null;
	}

	// Fallback: the chart the portal renders when it does not serve class JSON.
	if (categoryWeights.length > 0) {
		return {
			AssignmentGradeCalc: categoryWeights.map((category) => ({
				_Type: category.category,
				_Weight: `${formatNumber(category.weight ?? 0)}%`,
				_Points: formatNumber(category.pointsEarned ?? 0),
				_PointsPossible: formatNumber(category.pointsPossible ?? 0),
				_WeightedPct: `${formatNumber(
					weightedContribution(category.pointsEarned, category.pointsPossible, category.weight)
				)}%`,
				_CalculatedMark: ''
			}))
		};
	}

	return null;
}

function weightedContribution(points?: number, possible?: number, weight?: number): number {
	if (!possible || weight === undefined) return 0;
	return ((points ?? 0) / possible) * weight;
}

/**
 * Merges the grid rows (titles, display strings) with the class JSON (numbers,
 * flags). Either source alone is enough to produce a usable assignment.
 */
export function mapAssignments(source: CourseSource, now: Date): AssignmentEntity[] {
	const { grid, classData } = source;

	const dataByID = new Map<string, ClassDataAssignment>();
	for (const assignment of classData?.assignments ?? []) {
		const id = assignment.gradeBookId;
		if (id !== undefined) dataByID.set(String(id), assignment);
	}

	const scoreTypeNames = new Map(
		(classData?.gradeBookScoreTypes ?? []).map((type) => [type.id, type.name ?? ''])
	);

	const seen = new Set<string>();
	const assignments: AssignmentEntity[] = [];

	for (const row of grid) {
		const id = String(row.gradeBookId ?? '').trim();
		if (!id) continue;

		seen.add(id);

		const data = dataByID.get(id);
		if (data?.hideInPortal) continue;

		assignments.push(mapAssignment(id, row, data, scoreTypeNames, now));
	}

	// Anything the JSON knows about but the grid did not render.
	for (const [id, data] of dataByID) {
		if (seen.has(id) || data.hideInPortal) continue;

		assignments.push(mapAssignment(id, undefined, data, scoreTypeNames, now));
	}

	return assignments;
}

function mapAssignment(
	id: string,
	row: AssignmentGridRow | undefined,
	data: ClassDataAssignment | undefined,
	scoreTypeNames: Map<number | undefined, string>,
	now: Date
): AssignmentEntity {
	const title = readCellValue(row?.GBAssignment) ?? '';
	const displayScore = readCellValue(row?.GBScore);

	// "36.00/36.0000" — scaled points, matching the SOAP _Point/_PointPossible pair.
	const scaled = parsePointPair(row?.GBPoints);
	// "36 out of 36.0000" — unscaled points, matching _ScoreCalValue/_ScoreMaxValue.
	const unscaled = parsePointPair(displayScore);

	const excused = data?.excused === true;

	const earned = scaled?.earned ?? toNumber(data?.score);
	const possible = scaled?.possible ?? data?.pointsPossible;

	const rawEarned = unscaled?.earned ?? toNumber(data?.originalScore ?? data?.score) ?? earned;
	const rawPossible = unscaled?.possible ?? data?.maxValue ?? possible;

	// A score can legitimately be a letter or rubric symbol, so "graded" is
	// decided by the presence of a score, not by it parsing as a number.
	const hasScore = (data?.score ?? '').toString().trim().length > 0 || scaled?.earned !== undefined;
	const graded = hasScore && !excused && earned !== undefined;

	// Extra credit is expressed as points out of zero.
	const extraCredit = graded && (possible === undefined || possible === 0);

	const category = (row?.GBAssignmentType ?? data?.category ?? '').trim();

	const date = normalizeDate(row?.Date) || normalizeDate(data?.dueDate) || '';
	const dueDate = normalizeDate(data?.dueDate) || date;

	const notes = buildNotes(data);

	return {
		Resources: null,
		Standards: null,

		_GradebookID: id,
		_Measure: title || category || 'Assignment',
		_Type: category,
		_Date: date,
		_DueDate: dueDate,

		_Score: graded ? (data?.score ?? formatNumber(earned)) : undefined,
		_DisplayScore: graded
			? (displayScore ?? `${formatNumber(rawEarned)} out of ${formatNumber(rawPossible)}`)
			: 'Not Graded',
		_ScoreCalValue: graded ? formatNumber(rawEarned) : undefined,

		...timeSincePost(date, now),

		_ScoreMaxValue: graded ? formatNumber(rawPossible) : undefined,
		_ScoreType: row?.GBScoreType ?? scoreTypeNames.get(data?.gradeBookScoreTypeId) ?? 'Raw Score',
		_Points: graded
			? extraCredit
				? `${formatNumber(earned)} / `
				: `${formatNumber(earned)} / ${formatNumber(possible)}`
			: `${formatNumber(possible)} Points Possible`,
		_Point: graded ? formatNumber(earned) : undefined,
		_PointPossible: graded ? (extraCredit ? '' : formatNumber(possible)) : undefined,

		_Notes: notes,
		_TeacherID: '',
		_StudentID: String(data?.studentId ?? ''),
		_MeasureDescription: '',

		_HasDropBox: Boolean(row?.GBDropBox),
		_DropStartDate: '',
		_DropEndDate: ''
	};
}

/**
 * The SOAP service flagged ungraded-but-listed work by prefixing its notes, and
 * the calculator still keys off that prefix.
 */
function buildNotes(data: ClassDataAssignment | undefined): string {
	const note = (data?.publicNote ?? '').trim();

	if (data?.isForGrading === false) return `(Not For Grading) ${note}`.trim();

	return note;
}

function timeSincePost(
	date: string,
	now: Date
): { _TimeSincePost: string; _TotalSecondsSincePost: string } {
	const posted = date ? new Date(date) : undefined;

	if (!posted || Number.isNaN(posted.getTime()))
		return { _TimeSincePost: '', _TotalSecondsSincePost: '0' };

	const seconds = Math.max(0, Math.floor((now.getTime() - posted.getTime()) / 1000));

	const days = Math.floor(seconds / 86400);
	const hours = Math.floor(seconds / 3600);
	const minutes = Math.floor(seconds / 60);

	const label = days > 0 ? `${days}d` : hours > 0 ? `${hours}h` : `${minutes}m`;

	return { _TimeSincePost: label, _TotalSecondsSincePost: String(seconds) };
}
