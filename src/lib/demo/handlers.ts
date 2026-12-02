import type { AttachmentResult } from '$lib/types/Attachment';
import type { AttendanceResult } from '$lib/types/Attendance';
import type { DocumentsResult } from '$lib/types/Documents';
import type { GradebookResult } from '$lib/types/Gradebook';
import type { MailResult } from '$lib/types/MailData';
import type { ReportCardResult } from '$lib/types/ReportCard';
import type { StudentInfoResult } from '$lib/types/StudentInfo';
import { http, HttpResponse } from 'msw';
import { parseResult } from './xml';

import attendanceXml from './data/Attendance.xml?raw';
import gradebookXml from './data/Gradebook.xml?raw';
import studentDocumentsXml from './data/StudentDocuments.xml?raw';
import studentInfoXml from './data/StudentInfo.xml?raw';
import synergyMailDataXml from './data/SynergyMailDataXML.xml?raw';

import attachmentXml from './data/attachments/AttachmentXML.xml?raw';
import analyticsDocumentDataXml from './data/documents/analytics_DocumentData.xml?raw';
import searchconsoleDocumentDataXml from './data/documents/searchconsole_DocumentData.xml?raw';

/** The demo intercepts the relay routes, so no request ever leaves the browser. */
export const demoApiPath = '/api/pxp2';

const route = (endpoint: string) => `${demoApiPath}/${endpoint}`;

export const handlers = [
	http.post(route('login'), () => HttpResponse.json({ ok: true })),

	http.post(route('gradebook'), () =>
		HttpResponse.json({ gradebook: parseResult<GradebookResult>(gradebookXml).Gradebook })
	),

	http.post(route('coursehistory'), () =>
		HttpResponse.json({
			courseHistory: {
				terms: [
					{
						name: '2025-2026 · Semester 2',
						courses: [
							{ name: 'Spanish 1', mark: 'B', percent: '83.6', period: '1', credit: '0.5' },
							{ name: 'Algebra 2', mark: 'A-', percent: '90', period: '2', credit: '0.5' },
							{ name: 'Biology', mark: 'B+', percent: '88.2', period: '3', credit: '0.5' },
							{ name: 'World History', mark: 'A', percent: '95.1', period: '4', credit: '0.5' }
						]
					},
					{
						name: '2025-2026 · Semester 1',
						courses: [
							{ name: 'Spanish 1', mark: 'B+', percent: '87.4', period: '1', credit: '0.5' },
							{ name: 'Algebra 2', mark: 'A', percent: '94', period: '2', credit: '0.5' }
						]
					}
				]
			}
		})
	),

	http.post(route('attendance'), () =>
		HttpResponse.json({ attendance: parseResult<AttendanceResult>(attendanceXml).Attendance })
	),

	http.post(route('studentinfo'), () =>
		HttpResponse.json({ studentInfo: parseResult<StudentInfoResult>(studentInfoXml).StudentInfo })
	),

	http.post(route('documents'), () =>
		HttpResponse.json({
			documents: parseResult<DocumentsResult>(studentDocumentsXml).StudentDocuments
		})
	),

	http.post(route('document'), async ({ request }) => {
		const { documentGU } = (await request.json()) as { documentGU?: string };

		const xml =
			documentGU === '00000000-0000-0000-0000-63861389a803'
				? analyticsDocumentDataXml
				: documentGU === '00000000-0000-0000-0000-45b97a766e5c'
					? searchconsoleDocumentDataXml
					: undefined;

		if (!xml)
			return HttpResponse.json({ error: `Document ${documentGU} not found` }, { status: 404 });

		return HttpResponse.json({ document: parseResult<ReportCardResult>(xml).DocumentData });
	}),

	http.post(route('mail'), () =>
		HttpResponse.json({ mailData: parseResult<MailResult>(synergyMailDataXml).SynergyMailDataXML })
	),

	http.post(route('attachment'), () =>
		HttpResponse.json({ attachment: parseResult<AttachmentResult>(attachmentXml).AttachmentXML })
	)
];
