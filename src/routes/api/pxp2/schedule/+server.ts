import { handle } from '$lib/server/pxp2/endpoint';
import { PortalError } from '$lib/server/pxp2/client';
import { fetchPortalSchedule } from '$lib/server/pxp2/lanes';
import { resolveContext, withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => {
	if (typeof body.date !== 'string' || !body.date) {
		throw new PortalError('A schedule date is required.', 400);
	}

	return {
		schedule: await withSession({ domain, username, password }, async (session, entry) =>
			fetchPortalSchedule(session, await resolveContext(session, entry), body.date as string)
		)
	};
});
