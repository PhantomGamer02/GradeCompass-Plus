import { PortalError } from '$lib/server/pxp2/client';
import { handle } from '$lib/server/pxp2/endpoint';
import { fetchDocumentContent } from '$lib/server/pxp2/lanes';
import { withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => {
	const { documentGU } = body;
	if (typeof documentGU !== 'string') throw new PortalError('Missing documentGU', 400);

	return await withSession({ domain, username, password }, async (session) => ({
		document: await fetchDocumentContent(session, documentGU)
	}));
});
