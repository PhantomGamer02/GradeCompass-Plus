import { handle } from '$lib/server/pxp2/endpoint';
import { fetchGradebook } from '$lib/server/pxp2/gradebook';
import { resolveContext, withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(async ({ domain, username, password, body }) => {
	const requested = body.reportPeriod;
	const reportPeriod =
		typeof requested === 'number' && Number.isInteger(requested) ? requested : undefined;

	return await withSession({ domain, username, password }, async (session, entry) => {
		const context = await resolveContext(session, entry);

		const { gradebook } = await fetchGradebook(session, { reportPeriod, context });

		return { gradebook };
	});
});
