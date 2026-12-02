/**
 * Shared plumbing for the /api/pxp2 routes.
 *
 * These routes are a stateless relay: credentials arrive with each request, are
 * used to talk to the district's portal, and are never stored or logged. They
 * exist only because the portal — unlike the retired SOAP service — sets no
 * CORS headers and authenticates with cookies, so the browser cannot call it
 * directly.
 */

import { json } from '@sveltejs/kit';
import { PortalError, normalizeDomain } from './client';
import type { Credentials } from './sessions';

export interface PortalRequest extends Credentials {
	body: Record<string, unknown>;
}

/** Reads and validates the credential envelope every route expects. */
export async function readPortalRequest(request: Request): Promise<PortalRequest> {
	let body: unknown;

	try {
		body = await request.json();
	} catch {
		throw new PortalError('Malformed request body', 400);
	}

	if (typeof body !== 'object' || body === null)
		throw new PortalError('Malformed request body', 400);

	const { domain, username, password } = body as Record<string, unknown>;

	if (typeof domain !== 'string' || typeof username !== 'string' || typeof password !== 'string')
		throw new PortalError('Missing domain, username, or password', 400);

	if (!username || !password) throw new PortalError('Missing username or password', 400);

	return {
		domain: normalizeDomain(domain),
		username,
		password,
		body: body as Record<string, unknown>
	};
}

/** Converts a thrown error into the JSON error shape the client understands. */
export function errorResponse(error: unknown): Response {
	if (error instanceof PortalError) return json({ error: error.message }, { status: error.status });

	console.error('Portal request failed:', error);

	return json({ error: 'Could not reach the student portal' }, { status: 502 });
}

/** Wraps a route handler so every failure comes back as structured JSON. */
export const handle =
	<T>(work: (request: PortalRequest) => Promise<T>) =>
	async ({ request }: { request: Request }): Promise<Response> => {
		try {
			return json((await work(await readPortalRequest(request))) as Record<string, unknown>);
		} catch (error) {
			return errorResponse(error);
		}
	};
