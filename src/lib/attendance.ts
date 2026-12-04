import type { Absence, Period } from '$lib/types/Attendance';

export type AttendanceStatus =
	| 'Present'
	| 'Excused'
	| 'Unexcused'
	| 'Tardy'
	| 'Activity'
	| 'Not Scheduled'
	| 'Unknown';

export const attendanceDayStatuses: AttendanceStatus[] = [
	'Present',
	'Excused',
	'Unexcused',
	'Tardy',
	'Activity',
	'Not Scheduled',
	'Unknown'
];

export const attendanceEventStatuses: AttendanceStatus[] = [
	'Excused',
	'Unexcused',
	'Tardy',
	'Activity',
	'Unknown'
];

export function classifyAttendanceStatus(values: (string | undefined)[]): AttendanceStatus {
	const text = values.filter(Boolean).join(' ').toLowerCase();

	if (!text) return 'Unknown';
	if (/not\s+scheduled|non-instructional/.test(text)) return 'Not Scheduled';
	if (/unexcused|non\s*ada|icon[_-]?unexcused/.test(text)) return 'Unexcused';
	if (/tardy|\blate\b|icon[_-]?tardy/.test(text)) return 'Tardy';
	if (
		/activity|field trip|school\s*related|icon[_-]?activity|data-type[^a-z]*act\b/.test(text)
	)
		return 'Activity';
	if (/excused|medical|dent|illness|sickness|school pass|court|relig|icon[_-]?excused/.test(text))
		return 'Excused';
	if (/present|icon[_-]?present/.test(text)) return 'Present';
	if (/absent|absence/.test(text)) return 'Unexcused';

	return 'Unknown';
}

export function attendancePeriodStatus(period: Period) {
	return classifyAttendanceStatus([period._Name, period._Reason, period._IconName]);
}

export function attendanceDayStatus(absence: Absence, periods: Period[]): AttendanceStatus {
	const values = [
		absence._Reason,
		absence._Note,
		absence._DailyIconName,
		absence._CodeAllDayReasonType,
		absence._CodeAllDayDescription,
		...periods
			.filter((period) => attendancePeriodStatus(period) !== 'Not Scheduled')
			.flatMap((period) => [period._Name, period._Reason, period._IconName])
	];
	const status = classifyAttendanceStatus(values);
	if (status !== 'Unknown') return status;
	if (periods.length > 0 && periods.every((period) => attendancePeriodStatus(period) === 'Not Scheduled'))
		return 'Not Scheduled';
	if (periods.length > 0 && periods.every((period) => attendancePeriodStatus(period) === 'Unknown'))
		return 'Present';
	return 'Unknown';
}
