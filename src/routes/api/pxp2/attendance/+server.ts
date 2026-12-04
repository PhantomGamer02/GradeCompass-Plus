import { handle } from '$lib/server/pxp2/endpoint';
import { fetchStudentAttendance } from '$lib/server/pxp2/attendance';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => ({
	attendance: await fetchStudentAttendance(domain, username, password, {
		fromDate: typeof body.fromDate === 'string' ? body.fromDate : undefined,
		toDate: typeof body.toDate === 'string' ? body.toDate : undefined
	})
}));
