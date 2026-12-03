import type { Attachment } from '$lib/types/Attachment';
import { StudentVueMobileClient } from './mobile';

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(record: JsonRecord, ...names: string[]): string {
	const wanted = new Set(names.map((name) => name.toLowerCase()));
	for (const [key, value] of Object.entries(record)) {
		if (!wanted.has(key.toLowerCase())) continue;
		if (typeof value === 'string' || typeof value === 'number') return String(value);
	}
	return '';
}

function findAttachment(value: unknown, depth = 0): JsonRecord | undefined {
	if (depth > 5) return undefined;
	if (Array.isArray(value)) {
		for (const item of value) {
			const found = findAttachment(item, depth + 1);
			if (found) return found;
		}
		return undefined;
	}
	if (!isRecord(value)) return undefined;

	if (text(value, 'base64Code', 'Base64Code', 'attachmentData')) return value;
	for (const nested of Object.values(value)) {
		const found = findAttachment(nested, depth + 1);
		if (found) return found;
	}
	return undefined;
}

export async function fetchStudentAttachment(
	domain: string,
	username: string,
	password: string,
	attachmentGU: string
): Promise<Attachment> {
	const client = new StudentVueMobileClient(domain, username, password);
	const data = await client.attachmentContent(attachmentGU);
	const attachment = findAttachment(data);

	if (!attachment) throw new Error('StudentVUE returned no attachment content.');

	const base64Code = text(attachment, 'base64Code', 'Base64Code', 'attachmentData');
	if (!base64Code) throw new Error('StudentVUE returned an empty attachment.');

	return {
		Base64Code: base64Code,
		'_xmlns:xsd': '',
		'_xmlns:xsi': '',
		_SmAttachmentGU: attachmentGU,
		_DocumentName: text(attachment, 'fileName', 'FileName', 'documentName', 'name') || 'Attachment'
	};
}
