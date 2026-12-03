import { PortalAuthError, PortalError, normalizeDomain, type FetchLike } from './client';

const API_PATH = '/api/v1/mobile/PXPWebServices';
const MOBILE_USER_AGENT = 'ksoap';
const MOBILE_APP = 'StudentVUE|Android|1.9.16';
const DEFAULT_TIMEOUT_MS = 25_000;

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function property(record: JsonRecord, ...names: string[]): unknown {
	const wanted = new Set(names.map((name) => name.toLowerCase()));
	for (const [key, value] of Object.entries(record)) {
		if (!wanted.has(key.toLowerCase())) continue;
		if (isRecord(value) && 'value' in value) return value.value;
		return value;
	}
	return undefined;
}

function errorMessage(value: unknown): string | undefined {
	if (!isRecord(value)) return typeof value === 'string' && value ? value : undefined;
	const error = property(value, 'error');
	if (error === undefined || error === null || error === false || error === '') return undefined;
	if (typeof error === 'string') return error;
	if (isRecord(error)) {
		const message = property(error, 'message', 'Message', 'description');
		if (typeof message === 'string' && message) return message;
	}
	return 'StudentVUE returned an attendance API error.';
}

function responseData(value: unknown): unknown {
	if (!isRecord(value)) return undefined;
	return property(value, 'data') ?? value;
}

export interface StudentVueAttendanceResponses {
	current: unknown;
	past?: unknown;
	pastWarning?: string;
}

/** Makes server-side calls to StudentVUE's mobile JSON API. */
export class StudentVueMobileClient {
	private readonly domain: string;
	private readonly username: string;
	private readonly password: string;
	private readonly requestFetch: FetchLike;
	private readonly timeoutMs: number;
	private accessToken?: string;

	constructor(
		domain: string,
		username: string,
		password: string,
		options: { fetch?: FetchLike; timeoutMs?: number } = {}
	) {
		this.domain = normalizeDomain(domain);
		this.username = username;
		this.password = password;
		this.requestFetch = options.fetch ?? fetch;
		this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
	}

	private async post(method: string, request: JsonRecord, authorization: string): Promise<unknown> {
		const url = `https://${this.domain}${API_PATH}/${method}`;
		let response: Response;

		try {
			response = await this.requestFetch(url, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					'User-Agent': MOBILE_USER_AGENT,
					AppNameOSAndVersion: MOBILE_APP,
					Authorization: authorization
				},
				body: JSON.stringify({ arguments: { request: JSON.stringify(request) } }),
				redirect: 'manual',
				signal: AbortSignal.timeout(this.timeoutMs)
			});
		} catch (error) {
			if (error instanceof DOMException && error.name === 'TimeoutError')
				throw new PortalError(`${this.domain} timed out`, 504, { cause: error });
			throw new PortalError(`Could not reach ${this.domain}`, 502, { cause: error });
		}

		if (response.status >= 300 && response.status < 400)
			throw new PortalError(`${this.domain} redirected the StudentVUE mobile API request.`);
		if (!response.ok) {
			if (response.status === 401 || response.status === 403)
				throw new PortalAuthError('StudentVUE rejected the mobile API credentials.');
			throw new PortalError(
				`${this.domain} returned HTTP ${response.status} for ${method}`,
				response.status
			);
		}

		let payload: unknown;
		try {
			payload = JSON.parse(await response.text());
		} catch (error) {
			throw new PortalError(`${this.domain} returned invalid JSON for ${method}`, 502, {
				cause: error
			});
		}

		const message = errorMessage(payload);
		if (message) {
			if (method === 'AttemptLogin') throw new PortalAuthError(message);
			throw new PortalError(message);
		}

		return payload;
	}

	async login(): Promise<void> {
		const basic = Buffer.from(`${this.username}:${this.password}`).toString('base64');
		const payload = await this.post(
			'AttemptLogin',
			{ userID: null, password: null, userType: 'Student' },
			`Basic ${basic}`
		);
		const data = responseData(payload);
		const token =
			(isRecord(payload) && property(payload, 'access_token')) ||
			(isRecord(data) && property(data, 'access_token'));

		if (typeof token !== 'string' || !token)
			throw new PortalError('StudentVUE did not return a mobile API access token.');

		this.accessToken = token;
	}

	private async getAttendance(method: 'GetStudentAttendanceList' | 'GetStudentPastAttendanceData') {
		if (!this.accessToken) await this.login();

		const payload = await this.post(method, { childIntID: 0 }, `Bearer ${this.accessToken}`);
		const data = responseData(payload);
		if (data === undefined)
			throw new PortalError(`StudentVUE returned no data for ${method}.`);
		return data;
	}

	async attendance(): Promise<StudentVueAttendanceResponses> {
		const current = await this.getAttendance('GetStudentAttendanceList');
		try {
			return {
				current,
				past: await this.getAttendance('GetStudentPastAttendanceData')
			};
		} catch (error) {
			return {
				current,
				pastWarning:
					error instanceof Error
						? error.message
						: 'StudentVUE past attendance data could not be loaded.'
			};
		}
	}

	async documents(): Promise<unknown> {
		if (!this.accessToken) await this.login();

		const payload = await this.post(
			'GetStudentDocuments',
			{ childIntID: 0, languageCode: 'en' },
			`Bearer ${this.accessToken}`
		);
		const data = responseData(payload);
		if (data === undefined) throw new PortalError('StudentVUE returned no document data.');
		return data;
	}

	async documentContent(documentGU: string): Promise<unknown> {
		if (!this.accessToken) await this.login();

		const payload = await this.post(
			'GetStudentDocumentContent',
			{ childIntID: 0, documentGU },
			`Bearer ${this.accessToken}`
		);
		const data = responseData(payload);
		if (data === undefined) throw new PortalError('StudentVUE returned no document content.');
		return data;
	}

	async attachmentContent(attachmentGU: string): Promise<unknown> {
		if (!this.accessToken) await this.login();

		const payload = await this.post(
			'GetSynergyMailGetAttachment',
			{
				childIntID: 0,
				attachmentGU,
				smAttachmentGU: attachmentGU,
				attachmentId: attachmentGU
			},
			`Bearer ${this.accessToken}`
		);
		const data = responseData(payload);
		if (data === undefined) throw new PortalError('StudentVUE returned no attachment data.');
		return data;
	}
}
