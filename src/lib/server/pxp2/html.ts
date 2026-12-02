/**
 * Minimal HTML/JSON scraping helpers for the PXP2 web portal.
 *
 * The portal is classic ASP.NET WebForms and embeds most of its data as JSON
 * literals inside `<script>` tags, so a full DOM parser buys us very little.
 * These helpers do the two things we actually need: pull hidden form fields out
 * of a page, and lift a balanced JSON literal out of a script body.
 */

const namedEntities: Record<string, string> = {
	amp: '&',
	lt: '<',
	gt: '>',
	quot: '"',
	apos: "'",
	nbsp: ' '
};

const fromCodePoint = (code: number) => {
	if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return undefined;
	try {
		return String.fromCodePoint(code);
	} catch {
		return undefined;
	}
};

/** Decodes the named and numeric entities the portal actually emits. */
export function decodeEntities(value: string): string {
	return value.replace(/&(#[xX][0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (match, entity: string) => {
		if (entity[0] === '#') {
			const hex = entity[1] === 'x' || entity[1] === 'X';
			const code = Number.parseInt(hex ? entity.slice(2) : entity.slice(1), hex ? 16 : 10);
			return fromCodePoint(code) ?? match;
		}
		return namedEntities[entity.toLowerCase()] ?? match;
	});
}

/** Collapses an HTML fragment down to its visible text. */
export const stripTags = (html: string): string =>
	decodeEntities(html.replace(/<[^>]*>/g, ' '))
		.replace(/\s+/g, ' ')
		.trim();

/**
 * Returns the balanced `{...}` or `[...]` literal beginning at `startIndex`,
 * skipping over brackets that appear inside string literals.
 */
export function extractBalanced(source: string, startIndex: number): string | undefined {
	const open = source[startIndex];
	const close = open === '{' ? '}' : open === '[' ? ']' : undefined;
	if (!close) return undefined;

	let depth = 0;
	let inString = false;
	let escaped = false;

	for (let index = startIndex; index < source.length; index++) {
		const character = source[index];

		if (inString) {
			if (escaped) escaped = false;
			else if (character === '\\') escaped = true;
			else if (character === '"') inString = false;
			continue;
		}

		if (character === '"') inString = true;
		else if (character === open) depth++;
		else if (character === close && --depth === 0) return source.slice(startIndex, index + 1);
	}

	return undefined;
}

/**
 * Finds `marker` in `source` and parses the JSON literal that follows it.
 * Retries at later occurrences of the marker if the first one does not parse,
 * which matters because the portal mentions some of these names in comments.
 */
export function parseJsonAfterMarker<T>(
	source: string,
	marker: string,
	bracket: '{' | '[' = '{'
): T | undefined {
	let searchFrom = 0;

	for (;;) {
		const markerIndex = source.indexOf(marker, searchFrom);
		if (markerIndex < 0) return undefined;

		searchFrom = markerIndex + marker.length;

		const start = source.indexOf(bracket, searchFrom);
		if (start < 0) return undefined;

		const raw = extractBalanced(source, start);
		if (raw !== undefined) {
			try {
				return JSON.parse(raw) as T;
			} catch {
				// Not the literal we wanted — keep looking.
			}
		}
	}
}

/** Reads every `<input type="hidden">` on the page into a name/value map. */
export function extractHiddenInputs(html: string): Record<string, string> {
	const inputs: Record<string, string> = {};

	for (const match of html.matchAll(/<input\b[^>]*>/gi)) {
		const tag = match[0];
		if (!/\btype\s*=\s*["']?hidden\b/i.test(tag)) continue;

		const name = readAttribute(tag, 'name');
		if (!name) continue;

		inputs[name] = readAttribute(tag, 'value') ?? '';
	}

	return inputs;
}

/** Reads a single attribute off a start tag, handling both quote styles. */
export function readAttribute(tag: string, attribute: string): string | undefined {
	const pattern = new RegExp(`\\b${attribute}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i');
	const match = tag.match(pattern);
	if (!match) return undefined;
	return decodeEntities(match[2] ?? match[3] ?? '');
}

/**
 * Some portal grid cells hold a JSON object serialised into a string, whose
 * `value` key carries the display text (assignment titles arrive this way).
 */
export function readCellValue(cell: unknown): string | undefined {
	if (typeof cell !== 'string') return undefined;

	const trimmed = cell.trim();
	if (!trimmed) return undefined;

	if (trimmed.startsWith('{')) {
		try {
			const parsed: unknown = JSON.parse(trimmed);
			if (parsed && typeof parsed === 'object' && 'value' in parsed) {
				const value = (parsed as { value?: unknown }).value;
				if (typeof value === 'string') return decodeEntities(value).trim();
			}
			return undefined;
		} catch {
			return undefined;
		}
	}

	return decodeEntities(trimmed);
}
