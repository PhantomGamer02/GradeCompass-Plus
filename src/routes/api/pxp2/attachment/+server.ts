import { PortalError } from '$lib/server/pxp2/client';
import { handle } from '$lib/server/pxp2/endpoint';
import { fetchStudentAttachment } from '$lib/server/pxp2/mobileAttachments';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => {
	const { attachmentGU } = body;
	if (typeof attachmentGU !== 'string') throw new PortalError('Missing attachmentGU', 400);

	return {
		attachment: await fetchStudentAttachment(domain, username, password, attachmentGU)
	};
});
