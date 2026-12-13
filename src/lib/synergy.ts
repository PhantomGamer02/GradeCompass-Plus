/**
 * Client-side interface to a student portal account.
 *
 * GradeCompass used to talk to StudentVUE's mobile SOAP service
 * (`PXPCommunication.asmx`) straight from the browser. In July 2026 Edupoint
 * gated every student-data method on that service behind the rewritten mobile
 * apps — it now answers `RT_ERROR "This app is deprecated. To continue, please
 * download StudentVUE (New)." Error code: D5518-00` for every account.
 *
 * The browser portal was explicitly unaffected by that change, so GradeCompass
 * now speaks the portal's protocol instead. The portal authenticates with
 * session cookies and sends no CORS headers, which a browser cannot work with,
 * so those requests are relayed through this app's own server routes. Your
 * credentials are forwarded to your district and are not stored by the relay.
 */

import type { Attendance } from '$lib/types/Attendance';
import type { AttendanceDetailPeriod } from '$lib/types/Attendance';
import type { Documents } from '$lib/types/Documents';
import type { MailData } from '$lib/types/MailData';
import type { StudentInfo } from '$lib/types/StudentInfo';
import type { Attachment } from './types/Attachment';
import type { Gradebook } from './types/Gradebook';
import type { ReportCard, ReportCardNotFound } from './types/ReportCard';

/** Raised when the portal (or the relay) rejects a request. */
export class PortalRequestError extends Error {
	readonly status: number;

	constructor(message: string, status: number, options?: ErrorOptions) {
		super(message, options);
		this.name = 'PortalRequestError';
		this.status = status;
	}

	/** True when the credentials themselves were rejected. */
	get isAuthError() {
		return this.status === 401;
	}
}

interface Credentials {
	domain: string;
	username: string;
	password: string;
}

export interface ScheduleDay {
	date: string;
	schoolName: string;
	notScheduled: boolean;
	periods: AttendanceDetailPeriod[];
}

/** Strips a pasted portal URL down to the bare host. */
export function domainFromUrl(url: string): string | undefined {
	try {
		return new URL(url.includes('://') ? url : `https://${url}`).hostname || undefined;
	} catch {
		return undefined;
	}
}

export class StudentAccount {
	domain: string;
	userID: string;
	password: string;

	constructor(domain: string, userID: string, password: string) {
		this.domain = domain;
		this.userID = userID;
		this.password = password;
	}

	get credentials(): Credentials {
		return {
			domain: this.domain,
			username: this.userID,
			password: this.password
		};
	}

	/** POSTs to a relay route, unwrapping its error envelope. */
	private async request<T>(endpoint: string, params: Record<string, unknown> = {}): Promise<T> {
		let response: Response;

		try {
			response = await fetch(`/api/pxp2/${endpoint}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...this.credentials, ...params })
			});
		} catch (error) {
			throw new PortalRequestError(
				'Could not reach GradeCompass. Check your internet connection.',
				0,
				{ cause: error }
			);
		}

		let payload: unknown;
		try {
			payload = await response.json();
		} catch {
			payload = undefined;
		}

		if (!response.ok) {
			const message =
				(payload as { error?: string } | undefined)?.error ??
				`The portal request failed (HTTP ${response.status})`;

			throw new PortalRequestError(message, response.status);
		}

		return payload as T;
	}

	/** Verifies the credentials without loading any student data. */
	async checkLogin(): Promise<void> {
		await this.request('login');
	}

	/**
	 * Retrieves one report period. When the requested period is unavailable the
	 * portal falls back to the current one, which the caller detects by reading
	 * the returned `ReportingPeriod._Index`.
	 */
	async gradebook(reportPeriod?: number): Promise<Gradebook> {
		const { gradebook } = await this.request<{ gradebook: Gradebook }>('gradebook', {
			reportPeriod
		});

		return gradebook;
	}

	async attendance(options: { fromDate?: string; toDate?: string } = {}): Promise<Attendance> {
		const { attendance } = await this.request<{ attendance: Attendance }>('attendance', options);
		return attendance;
	}

	async schedule(date: string): Promise<ScheduleDay> {
		const { schedule } = await this.request<{ schedule: ScheduleDay }>('schedule', { date });
		return schedule;
	}

	async studentInfo(): Promise<StudentInfo> {
		const { studentInfo } = await this.request<{ studentInfo: StudentInfo }>('studentinfo');
		return studentInfo;
	}

	async documents(): Promise<Documents> {
		const { documents } = await this.request<{ documents: Documents }>('documents');
		return documents;
	}

	async reportCard(documentGU: string): Promise<ReportCard | ReportCardNotFound> {
		const { document } = await this.request<{ document: ReportCard | ReportCardNotFound }>(
			'document',
			{ documentGU }
		);

		return document;
	}

	async mailData(): Promise<MailData> {
		const { mailData } = await this.request<{ mailData: MailData }>('mail');
		return mailData;
	}

	async attachment(attachmentGU: string): Promise<Attachment> {
		const { attachment } = await this.request<{ attachment: Attachment }>('attachment', {
			attachmentGU
		});

		return attachment;
	}
}
