/**
 * Authenticated session against a district's StudentVUE (PXP2) web portal.
 *
 * The mobile SOAP service (`PXPCommunication.asmx`) began refusing every
 * student-data method in July 2026 with "This app is deprecated. To continue,
 * please download StudentVUE (New)." (error D5518-00). The retirement is
 * mobile-only — the browser portal is unaffected — so we speak the portal's own
 * protocol instead: an ASP.NET WebForms login followed by the JSON-over-HTTP
 * endpoints the portal's client-side JavaScript calls.
 *
 * Unlike the SOAP service, the portal sets no permissive CORS headers and
 * authenticates with session cookies, so this has to run server-side.
 */

import { extractHiddenInputs, stripTags } from './html';

const DEFAULT_TIMEOUT_MS = 25_000;
const MAX_REDIRECTS = 5;

const LOGIN_PATH = '/PXP2_Login_Student.aspx';

/** A browser-shaped UA; the portal serves a degraded page to unknown clients. */
const USER_AGENT =
	'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36';

const BROWSER_HEADERS: Record<string, string> = {
	'User-Agent': USER_AGENT,
	Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
	'Accept-Language': 'en-US,en;q=0.9'
};

const JSON_HEADERS: Record<string, string> = {
	'User-Agent': USER_AGENT,
	Accept: 'application/json, text/javascript, */*; q=0.01',
	'Content-Type': 'application/json; charset=utf-8',
	'X-Requested-With': 'XMLHttpRequest'
};

export class PortalError extends Error {
	readonly status: number;

	constructor(message: string, status = 502, options?: ErrorOptions) {
		super(message, options);
		this.name = 'PortalError';
		this.status = status;
	}
}

/** Thrown when the portal rejects the credentials, as opposed to failing. */
export class PortalAuthError extends PortalError {
	constructor(message = 'Incorrect username, password, or domain') {
		super(message, 401);
		this.name = 'PortalAuthError';
	}
}

const BLOCKED_HOST =
	/^(localhost$|127\.|10\.|192\.168\.|169\.254\.|0\.|::1$|\[|172\.(1[6-9]|2\d|3[01])\.)/i;

/**
 * Normalises user-supplied domains and refuses anything that would turn this
 * proxy into an SSRF gadget against private address space.
 */
export function normalizeDomain(input: string): string {
	const domain = input
		.trim()
		.replace(/^[a-z]+:\/\//i, '')
		.replace(/\/.*$/, '')
		.replace(/:\d+$/, '')
		.toLowerCase();

	const valid =
		domain.length > 0 &&
		domain.length <= 253 &&
		domain.includes('.') &&
		/^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(domain) &&
		!BLOCKED_HOST.test(domain) &&
		!/^\d+\.\d+\.\d+\.\d+$/.test(domain);

	if (!valid) throw new PortalError(`"${input}" is not a valid portal domain`, 400);

	return domain;
}

class CookieJar {
	private readonly cookies = new Map<string, string>();

	update(headers: Headers) {
		for (const cookie of readSetCookies(headers)) {
			const pair = cookie.split(';', 1)[0] ?? '';
			const separator = pair.indexOf('=');
			if (separator <= 0) continue;

			const name = pair.slice(0, separator).trim();
			const value = pair.slice(separator + 1).trim();

			if (value) this.cookies.set(name, value);
			else this.cookies.delete(name);
		}
	}

	header(): string | undefined {
		if (this.cookies.size === 0) return undefined;
		return [...this.cookies].map(([name, value]) => `${name}=${value}`).join('; ');
	}

	has(name: string) {
		return this.cookies.has(name);
	}
}

/** `Headers.getSetCookie` exists on Node 20+; the split is a defensive fallback. */
function readSetCookies(headers: Headers): string[] {
	if (typeof headers.getSetCookie === 'function') return headers.getSetCookie();

	const raw = headers.get('set-cookie');
	if (!raw) return [];

	return raw.split(/,(?=\s*[^;,=\s]+=)/g);
}

/** Only the call signature is needed, which keeps stubs easy to write. */
export type FetchLike = (input: URL | RequestInfo, init?: RequestInit) => Promise<Response>;

export interface PortalSessionOptions {
	/** Injected in tests so the whole flow can run against fixtures. */
	fetch?: FetchLike;
	timeoutMs?: number;
}

export class PortalSession {
	readonly domain: string;
	readonly origin: string;

	private readonly jar = new CookieJar();
	private readonly requestFetch: FetchLike;
	private readonly timeoutMs: number;

	constructor(domain: string, options: PortalSessionOptions = {}) {
		this.domain = normalizeDomain(domain);
		this.origin = `https://${this.domain}`;
		this.requestFetch = options.fetch ?? fetch;
		this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
	}

	/**
	 * Issues a request against the portal, carrying the cookie jar and following
	 * redirects manually so we can keep collecting `Set-Cookie` along the way.
	 */
	async request(path: string, init: RequestInit = {}, followRedirects = true): Promise<Response> {
		let url = new URL(path, this.origin);
		let method = init.method ?? 'GET';
		let body = init.body;

		for (let redirect = 0; redirect <= MAX_REDIRECTS; redirect++) {
			if (url.origin !== this.origin)
				throw new PortalError('The portal attempted a cross-origin redirect');

			const headers = new Headers(init.headers);
			const cookie = this.jar.header();
			if (cookie) headers.set('cookie', cookie);

			let response: Response;
			try {
				response = await this.requestFetch(url, {
					...init,
					method,
					body,
					headers,
					redirect: 'manual',
					signal: AbortSignal.timeout(this.timeoutMs)
				});
			} catch (error) {
				if (error instanceof DOMException && error.name === 'TimeoutError')
					throw new PortalError(`${this.domain} timed out`, 504, { cause: error });

				throw new PortalError(`Could not reach ${this.domain}`, 502, { cause: error });
			}

			this.jar.update(response.headers);

			const location = response.headers.get('location');
			const isRedirect = response.status >= 300 && response.status < 400 && location;

			if (!followRedirects || !isRedirect) return response;

			url = new URL(location, url);

			// 303, and 301/302 after a POST, degrade to GET per fetch semantics.
			if (response.status === 303 || (response.status !== 307 && response.status !== 308)) {
				method = 'GET';
				body = undefined;
			}
		}

		throw new PortalError('The portal redirected too many times');
	}

	/** GET an HTML page. */
	async getPage(path: string): Promise<string> {
		const response = await this.request(path, { headers: BROWSER_HEADERS });

		if (!response.ok)
			throw new PortalError(`${this.domain} returned HTTP ${response.status} for ${path}`);

		return await response.text();
	}

	/** GETs a portal file (photo, report card PDF) as base64. */
	async getBase64(path: string, referer = '/PXP2_Student.aspx'): Promise<string | undefined> {
		const response = await this.request(path, {
			headers: {
				'User-Agent': USER_AGENT,
				Accept: 'application/pdf,application/octet-stream,image/*,*/*;q=0.8',
				Referer: `${this.origin}${referer}`
			}
		});

		if (!response.ok) return undefined;

		const bytes = new Uint8Array(await response.arrayBuffer());
		if (bytes.length === 0) return undefined;

		// An expired session answers with the login page instead of the file.
		if (bytes[0] === 0x3c) return undefined;

		return Buffer.from(bytes).toString('base64');
	}

	/**
	 * POST to one of the portal's JSON endpoints. `extraHeaders` carries the
	 * portal-specific headers (`AGU`, `FOCUS_KEY`, `CURRENT_WEB_PORTAL`).
	 */
	async postJson<T>(
		path: string,
		payload: unknown,
		extraHeaders: Record<string, string> = {}
	): Promise<T> {
		const response = await this.request(path, {
			method: 'POST',
			headers: {
				...JSON_HEADERS,
				Referer: `${this.origin}/PXP2_Gradebook.aspx`,
				...extraHeaders
			},
			body: JSON.stringify(payload)
		});

		if (!response.ok)
			throw new PortalError(`${this.domain} returned HTTP ${response.status} for ${path}`);

		const text = await response.text();

		try {
			return JSON.parse(text) as T;
		} catch (error) {
			// A session that has expired serves the login page instead of JSON.
			if (looksLikeLoginPage(text)) throw new PortalAuthError('The portal session expired');

			throw new PortalError(`${this.domain} returned an unreadable response for ${path}`, 502, {
				cause: error
			});
		}
	}

	/** POST an `application/x-www-form-urlencoded` body, returning raw text. */
	async postForm(path: string, form: URLSearchParams | string): Promise<string> {
		const response = await this.request(path, {
			method: 'POST',
			headers: {
				...BROWSER_HEADERS,
				Accept: '*/*',
				'Content-Type': 'application/x-www-form-urlencoded',
				'X-Requested-With': 'XMLHttpRequest'
			},
			body: String(form)
		});

		if (!response.ok)
			throw new PortalError(`${this.domain} returned HTTP ${response.status} for ${path}`);

		return await response.text();
	}

	/**
	 * Performs the WebForms login: fetch the page for its anti-forgery fields,
	 * then post them back alongside the credentials.
	 */
	async login(username: string, password: string): Promise<void> {
		const loginPage = await this.getPage(LOGIN_PATH);

		const form = new URLSearchParams();

		// Replay every hidden field (__VIEWSTATE, __VIEWSTATEGENERATOR,
		// __EVENTVALIDATION and any district additions) exactly as served.
		for (const [name, value] of Object.entries(extractHiddenInputs(loginPage)))
			form.set(name, value);

		if (!form.has('__VIEWSTATE') && !form.has('__EVENTVALIDATION'))
			throw new PortalError(
				`${this.domain} did not serve a recognizable StudentVUE login page. Check the domain.`,
				400
			);

		form.set('ctl00$MainContent$username', username);
		form.set('ctl00$MainContent$password', password);
		form.set('ctl00$MainContent$Submit1', 'Login');

		const response = await this.request(`${LOGIN_PATH}?regenerateSessionId=true`, {
			method: 'POST',
			headers: {
				...BROWSER_HEADERS,
				'Content-Type': 'application/x-www-form-urlencoded',
				Referer: `${this.origin}${LOGIN_PATH}`
			},
			body: String(form)
		});

		if (!response.ok)
			throw new PortalError(`${this.domain} returned HTTP ${response.status} during login`);

		const html = await response.text();

		// A successful login leaves the login form behind; a failed one redraws it.
		if (looksLikeLoginPage(html)) throw new PortalAuthError(readLoginError(html));

		if (!this.jar.has('ASP.NET_SessionId') && !this.jar.header())
			throw new PortalError(`${this.domain} did not issue a session cookie`);
	}
}

/** True when the HTML still contains the login form's username input. */
export function looksLikeLoginPage(html: string): boolean {
	return (
		/id=["']ctl00_MainContent_username["']/i.test(html) ||
		/name=["']ctl00\$MainContent\$username["']/i.test(html)
	);
}

/** Surfaces the portal's own rejection message when it gives us one. */
function readLoginError(html: string): string {
	const patterns = [
		/<[^>]*id=["']ctl00_MainContent_ERROR["'][^>]*>([\s\S]{0,400}?)<\/[a-z]+>/i,
		/<[^>]*class=["'][^"']*validation-summary-errors[^"']*["'][^>]*>([\s\S]{0,400}?)<\/div>/i,
		/<[^>]*class=["'][^"']*login-error[^"']*["'][^>]*>([\s\S]{0,400}?)<\/div>/i
	];

	for (const pattern of patterns) {
		const message = stripTags(html.match(pattern)?.[1] ?? '');
		if (message) return message;
	}

	return 'Incorrect username, password, or domain';
}
