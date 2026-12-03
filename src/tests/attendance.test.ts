import {
	attendanceDayStatus,
	attendancePeriodStatus,
	classifyAttendanceStatus
} from '$lib/attendance';
import { fetchStudentAttendance } from '$lib/server/pxp2/attendance';
import type { FetchLike } from '$lib/server/pxp2/client';
import type { Absence, Period } from '$lib/types/Attendance';
import { describe, expect, test } from 'bun:test';

const period = (name: string, iconName = '') =>
	({
		_Number: '2',
		_Name: name,
		_Reason: '',
		_Course: 'Biology',
		_Staff: '',
		_StaffEMail: '',
		_IconName: iconName,
		_SchoolName: '',
		_StaffGU: '',
		_OrgYearGU: ''
	}) satisfies Period;

const absence = (description = '') =>
	({
		Periods: { Period: [] },
		_AbsenceDate: '9/16/2025',
		_Reason: '',
		_Note: '',
		_DailyIconName: '',
		_CodeAllDayReasonType: '',
		_CodeAllDayDescription: description
	}) satisfies Absence;

describe('attendance status', () => {
	test('distinguishes excused, unexcused, tardy, and activity marks', () => {
		expect(attendancePeriodStatus(period('Absent', 'icon_excused.gif'))).toBe('Excused');
		expect(attendancePeriodStatus(period('Absent', 'icon_unexcused.gif'))).toBe('Unexcused');
		expect(attendancePeriodStatus(period('Tardy'))).toBe('Tardy');
		expect(attendancePeriodStatus(period('Tardy Excused'))).toBe('Tardy');
		expect(attendancePeriodStatus(period('Field Trip'))).toBe('Activity');
		expect(attendancePeriodStatus(period('School Related', 'fa att-icon" data-type="ACT'))).toBe(
			'Activity'
		);
	});

	test('does not infer present when the portal returns no attendance status', () => {
		expect(attendanceDayStatus(absence(), [])).toBe('Unknown');
		expect(attendanceDayStatus(absence('Not Scheduled'), [])).toBe('Not Scheduled');
		expect(
			attendanceDayStatus(absence('Field Trip'), [
				period('Not Scheduled'),
				period('Field Trip')
			])
		).toBe('Activity');
	});

	test('does not treat an unrecognized event as present', () => {
		expect(classifyAttendanceStatus(['Attendance mark pending'])).toBe('Unknown');
	});
});

describe('StudentVUE mobile attendance API', () => {
	test('authenticates and maps current and past daily/period records', async () => {
		const calls: { url: string; headers: Headers; body: Record<string, unknown> }[] = [];
		const stub: FetchLike = async (input, init) => {
			const body = JSON.parse(String(init?.body)) as {
				arguments: { request: string };
			};
			calls.push({
				url: String(input),
				headers: new Headers(init?.headers),
				body: JSON.parse(body.arguments.request)
			});

			if (String(input).endsWith('/AttemptLogin'))
				return Response.json({ access_token: 'test-token' });
			if (String(input).endsWith('/GetStudentAttendanceList'))
				return Response.json({
					error: null,
					data: {
						dailyAttendance: [
							{
								attendanceDate: '2025-09-16',
								attendanceReason: 'Illness',
								attendanceStatus: 'Excused'
							}
						],
						periodAttendance: [
							{
								attendanceDate: '2025-09-16',
								periodNumber: 2,
								attendanceStatus: 'Tardy',
								reasonDescription: 'Late arrival'
							}
						]
					}
				});
			return Response.json({
				error: null,
				data: {
					dailyAttendance: [
						{
							attendanceDate: '2025-05-20',
							attendanceStatus: 'Unexcused'
						}
					],
					periodAttendance: []
				}
			});
		};

		const attendance = await fetchStudentAttendance(
			'demo-psv.edupoint.com',
			'student',
			'password',
			{ fetch: stub }
		);
		const absences = attendance.Absences.Absence ?? [];

		expect(calls.map((call) => call.url.split('/').pop())).toEqual([
			'AttemptLogin',
			'GetStudentAttendanceList',
			'GetStudentPastAttendanceData'
		]);
		expect(calls[0]?.headers.get('Authorization')).toBe(
			`Basic ${Buffer.from('student:password').toString('base64')}`
		);
		expect(calls[0]?.headers.get('User-Agent')).toBe('ksoap');
		expect(calls[0]?.headers.get('AppNameOSAndVersion')).toBe(
			'StudentVUE|Android|1.9.16'
		);
		expect(calls[0]?.body).toEqual({
			userID: null,
			password: null,
			userType: 'Student'
		});
		expect(calls[1]?.headers.get('Authorization')).toBe('Bearer test-token');
		expect(calls[1]?.body).toEqual({ childIntID: 0 });
		expect(calls[2]?.headers.get('Authorization')).toBe('Bearer test-token');
		expect(calls[2]?.body).toEqual({ childIntID: 0 });
		expect(absences).toHaveLength(2);
		expect(absences.find((day) => day._AbsenceDate === '9/16/2025')).toMatchObject({
			_Reason: 'Illness',
			_CodeAllDayDescription: 'Illness',
			Details: {
				Periods: [{ _Number: '2', _Name: 'Tardy', _Reason: 'Late arrival' }]
			}
		});
		expect(absences.find((day) => day._AbsenceDate === '5/20/2025')).toMatchObject({
			_Reason: '',
			_CodeAllDayDescription: 'Unexcused'
		});
	});

	test('keeps current attendance when past data fails and does not invent attendance', async () => {
		const stub: FetchLike = async (input) => {
			const url = String(input);
			if (url.endsWith('/AttemptLogin')) return Response.json({ access_token: 'test-token' });
			if (url.endsWith('/GetStudentAttendanceList'))
				return Response.json({
					error: null,
					data: { dailyAttendance: [], periodAttendance: [] }
				});
			return new Response('unavailable', { status: 503 });
		};

		const attendance = await fetchStudentAttendance(
			'demo-psv.edupoint.com',
			'student',
			'password',
			{ fetch: stub }
		);

		expect(attendance.Absences.Absence).toEqual([]);
		expect(attendance._HistoryWarning).toContain('HTTP 503');
	});
});
