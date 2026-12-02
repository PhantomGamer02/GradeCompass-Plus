import { buildDiagnostics } from '$lib/server/pxp2/diagnose';
import { handle } from '$lib/server/pxp2/endpoint';
import { withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

/**
 * Reports the structure of this district's portal pages so the attendance,
 * documents and mail readers can be corrected. Emits no student data — see
 * `buildDiagnostics`.
 */
export const POST: RequestHandler = handle(
	async ({ domain, username, password }) =>
		await withSession({ domain, username, password }, async (session) => ({
			report: await buildDiagnostics(session)
		}))
);
