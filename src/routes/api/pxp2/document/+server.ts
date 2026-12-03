import { PortalError } from '$lib/server/pxp2/client';
import { handle } from '$lib/server/pxp2/endpoint';
import { fetchStudentDocumentContent } from '$lib/server/pxp2/mobileDocuments';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => {
	const { documentGU } = body;
	if (typeof documentGU !== 'string') throw new PortalError('Missing documentGU', 400);

	return {
		document: await fetchStudentDocumentContent(domain, username, password, documentGU)
	};
});
