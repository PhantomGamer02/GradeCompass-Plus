import { handle } from '$lib/server/pxp2/endpoint';
import { fetchStudentDocuments } from '$lib/server/pxp2/mobileDocuments';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password }) => ({
	documents: await fetchStudentDocuments(domain, username, password)
}));
