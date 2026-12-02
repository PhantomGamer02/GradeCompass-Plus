/**
 * Past years' final marks.
 *
 * Unlike everything else in this folder these are not SOAP shapes — the old
 * mobile API had no course-history method. They describe what the portal's
 * Course History page publishes: a final mark per course per term, with no
 * assignments behind it, so none of the grade-calculation machinery applies.
 */

export interface CourseHistory {
	terms: CourseHistoryTerm[];
}

export interface CourseHistoryTerm {
	/** ex: '2025-2026' or 'Semester 2'; whatever the portal groups by. */
	name: string;
	courses: CourseHistoryCourse[];
}

export interface CourseHistoryCourse {
	name: string;
	/** Final letter mark, ex: 'A-'. */
	mark: string;
	period?: string;
	percent?: string;
	credit?: string;
	school?: string;
}
