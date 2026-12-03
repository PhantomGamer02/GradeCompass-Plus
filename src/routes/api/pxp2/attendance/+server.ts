import { handle } from '$lib/server/pxp2/endpoint';
import { fetchStudentAttendance } from '$lib/server/pxp2/attendance';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password }) => ({
	attendance: await fetchStudentAttendance(domain, username, password)
}));
