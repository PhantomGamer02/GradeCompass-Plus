import { PortalAuthError } from '$lib/server/pxp2/client';
import { handle } from '$lib/server/pxp2/endpoint';
import { resolveContext, withSession } from '$lib/server/pxp2/sessions';
import type { RequestHandler } from './$types';

export const prerender = false;

/**
 * Verifies credentials. Signing in to the portal is the actual check, so
 * anything that goes wrong afterwards must not block the login — a school
 * between terms publishes no grading periods, and a district can have the
 * gradebook module switched off entirely, but the account is still valid and
 * every other tab still works.
 */
export const POST: RequestHandler = handle(
	async ({ domain, username, password }) =>
		await withSession({ domain, username, password }, async (session, entry) => {
			try {
				const context = await resolveContext(session, entry);

				return {
					ok: true,
					student: context.summary?.students?.[0]?.name ?? '',
					school: context.summary?.students?.[0]?.schoolName ?? '',
					hasGrades: context.gradingPeriods.length > 0
				};
			} catch (error) {
				if (error instanceof PortalAuthError) throw error;

				return { ok: true, student: '', school: '', hasGrades: false };
			}
		})
);
