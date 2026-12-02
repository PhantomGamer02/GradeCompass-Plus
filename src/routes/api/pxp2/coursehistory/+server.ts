import { handle } from '$lib/server/pxp2/endpoint';
import { fetchCourseHistory } from '$lib/server/pxp2/lanes';
import { resolveContext, withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

export const POST: RequestHandler = handle(
	async ({ domain, username, password }) =>
		await withSession({ domain, username, password }, async (session, entry) => ({
			courseHistory: await fetchCourseHistory(session, await resolveContext(session, entry))
		}))
);
