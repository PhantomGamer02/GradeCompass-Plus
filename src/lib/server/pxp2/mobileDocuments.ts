import type { Documents, StudentDocumentData } from '$lib/types/Documents';
import type { ReportCard, ReportCardNotFound } from '$lib/types/ReportCard';
import { StudentVueMobileClient } from './mobile';

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function value(record: JsonRecord, ...names: string[]): unknown {
	const wanted = new Set(names.map((name) => name.toLowerCase()));
	for (const [key, raw] of Object.entries(record)) {
		if (wanted.has(key.toLowerCase())) return raw;
	}
	return undefined;
}

function text(record: JsonRecord, ...names: string[]): string {
	const raw = value(record, ...names);
	return typeof raw === 'string' || typeof raw === 'number' ? String(raw) : '';
}

function records(raw: unknown): JsonRecord[] {
	if (Array.isArray(raw)) return raw.filter(isRecord);
	if (!isRecord(raw)) return [];
	const nested = value(raw, 'StudentDocumentData', 'documentDatas', 'documents');
	return Array.isArray(nested) ? nested.filter(isRecord) : [];
}

function namespaceFields() {
	return {
		'_xmlns:xsd': '',
		'_xmlns:xsi': ''
	};
}

export async function fetchStudentDocuments(
	domain: string,
	username: string,
	password: string
): Promise<Documents> {
	const client = new StudentVueMobileClient(domain, username, password);
	const data = await client.documents();
	const container = isRecord(value(isRecord(data) ? data : {}, 'studentDocuments'))
		? (value(data as JsonRecord, 'studentDocuments') as JsonRecord)
		: data;

	const rows = records(isRecord(container) ? value(container, 'studentDocumentDatas') : container);
	const documents: StudentDocumentData[] = rows.map((row) => ({
		_DocumentGU: text(row, 'documentGU', 'DocumentGU'),
		_DocumentFileName: text(row, 'documentFileName', 'DocumentFileName', 'fileName'),
		_DocumentDate: text(row, 'documentDate', 'DocumentDate', 'docDate'),
		_DocumentType: text(row, 'documentType', 'DocumentType', 'category') || 'Document',
		_StudentGU: text(row, 'studentGU', 'StudentGU'),
		_DocumentComment: text(row, 'documentComment', 'DocumentComment', 'notes')
	}));

	return {
		StudentDocumentDatas: { StudentDocumentData: documents },
		...namespaceFields(),
		_showDateColumn: 'true',
		_showDocNameColumn: 'true',
		_showDocCatColumn: 'true',
		_StudentGU: documents[0]?._StudentGU ?? '',
		_StudentSSY: ''
	};
}

export async function fetchStudentDocumentContent(
	domain: string,
	username: string,
	password: string,
	documentGU: string
): Promise<ReportCard | ReportCardNotFound> {
	const client = new StudentVueMobileClient(domain, username, password);
	const data = await client.documentContent(documentGU);
	const container = isRecord(value(isRecord(data) ? data : {}, 'studentAttachedDocumentData'))
		? (value(data as JsonRecord, 'studentAttachedDocumentData') as JsonRecord)
		: data;
	const row = records(isRecord(container) ? value(container, 'documentDatas') : container)[0];
	const base64Code = row ? text(row, 'base64Code', 'Base64Code') : '';

	if (!row || !base64Code) return namespaceFields();

	const fileName = text(row, 'fileName', 'FileName') || `${documentGU}.pdf`;
	const documentType = text(row, 'docType', 'documentType', 'DocType') || 'Document';

	return {
		...namespaceFields(),
		Base64Code: base64Code,
		_DocumentGU: documentGU,
		_FileName: fileName,
		_DocFileName: fileName,
		_DocType: documentType
	};
}
