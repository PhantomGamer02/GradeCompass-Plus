import { PortalError } from '$lib/server/pxp2/client';
import { handle } from '$lib/server/pxp2/endpoint';
import { fetchAttachment } from '$lib/server/pxp2/lanes';
import { withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => {
	const { attachmentGU } = body;
	if (typeof attachmentGU !== 'string') throw new PortalError('Missing attachmentGU', 400);

	return await withSession({ domain, username, password }, async (session) => ({
		attachment: await fetchAttachment(session, attachmentGU)
	}));
});
