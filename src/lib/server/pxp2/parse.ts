/**
 * Pure parsers for the portal's HTML pages. Kept free of network access so the
 * whole extraction path can be exercised against fixtures.
 */

import {
	decodeEntities,
	extractBalanced,
	parseJsonAfterMarker,
	readAttribute,
	stripTags
} from './html';
import type {
	AssignmentGridRow,
	CourseListing,
	FocusData,
	FocusGradingPeriod,
	StudentSummary
} from './types';

/** Lifts `PXP.GBFocusData = {...};` out of PXP2_Gradebook.aspx. */
export function parseFocusData(html: string): FocusData | undefined {
	return (
		parseJsonAfterMarker<FocusData>(html, 'PXP.GBFocusData') ??
		parseJsonAfterMarker<FocusData>(html, 'GBFocusData')
	);
}

export type GridRow = Record<string, unknown>;

/**
 * Lifts a DevExpress grid's `dataSource` array out of a portal page. Every PXP2
 * tab renders its table this way, so the gradebook, attendance and documents
 * pages all come back through here.
 *
 * `gridName` names the grid whose bootstrap script to prefer, and `hasColumn`
 * confirms we found the right table rather than a sidebar widget's.
 */
export function parseGridRows(
	html: string,
	gridName?: string,
	hasColumn: (row: GridRow) => boolean = () => true
): GridRow[] {
	const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(
		(match) => match[1] ?? ''
	);

	const named = gridName ? scripts.filter((script) => script.includes(gridName)) : [];
	const others = scripts.filter((script) => !named.includes(script));

	for (const candidate of [...named, ...others, html]) {
		for (const rows of dataSources(candidate)) {
			const parsed = rows.filter(
				(row): row is GridRow => typeof row === 'object' && row !== null && !Array.isArray(row)
			);

			if (parsed.length > 0 && parsed.some(hasColumn)) return parsed;
		}
	}

	return [];
}

/**
 * Every `dataSource` array in a block, in order.
 *
 * A page routinely declares more than one — a filter dropdown's options are
 * often emitted before the table itself — so stopping at the first match reads
 * the wrong grid and concludes the page is unreadable.
 */
export function* dataSources(source: string): Generator<unknown[]> {
	let searchFrom = 0;

	for (;;) {
		const marker = source.indexOf('"dataSource"', searchFrom);
		if (marker < 0) return;

		searchFrom = marker + '"dataSource"'.length;

		const start = source.indexOf('[', searchFrom);
		if (start < 0) return;

		// Only an array literal directly after the key counts; anything else is
		// a computed data source and its brackets belong to other code.
		if (!/^\s*:\s*$/.test(source.slice(searchFrom, start))) continue;

		const raw = extractBalanced(source, start);
		if (raw === undefined) continue;

		try {
			const parsed: unknown = JSON.parse(raw);
			if (Array.isArray(parsed)) yield parsed;
		} catch {
			// Not JSON (a function reference, or trailing script) — keep scanning.
		}
	}
}

/** The assignments table on a class-details fragment. */
export const parseAssignmentGrid = (html: string): AssignmentGridRow[] =>
	parseGridRows(
		html,
		'AssignmentsGrid',
		(row) => 'GBAssignment' in row || 'gradeBookId' in row
	) as AssignmentGridRow[];

export interface CurrentGrade {
	mark?: string;
	percentage?: number;
}

/** Reads the `#current-grade` pill the portal renders above the grid. */
export function parseCurrentGrade(html: string): CurrentGrade {
	const block = html.match(/id=["']current-grade["'][\s\S]{0,600}/i)?.[0];
	if (!block) return {};

	const mark = stripTags(
		block.match(/class=["'][^"']*\bmark\b[^"']*["'][^>]*>([\s\S]{0,80}?)</i)?.[1] ?? ''
	);
	const scoreText = stripTags(
		block.match(/class=["'][^"']*\bscore\b[^"']*["'][^>]*>([\s\S]{0,80}?)</i)?.[1] ?? ''
	);

	const percentage = Number.parseFloat(scoreText.replace('%', ''));

	return {
		mark: mark && mark !== 'N/A' ? mark : undefined,
		percentage: Number.isFinite(percentage) ? percentage : undefined
	};
}

export interface CategoryWeight {
	category: string;
	/** Percent of the final grade this category is worth. */
	weight?: number;
	/** The student's percentage within this category. */
	categoryGrade?: number;
	pointsEarned?: number;
	pointsPossible?: number;
}

/**
 * Reads the category-weighting chart's data source. Only some districts render
 * it; `GetClassData` is the authoritative source and this is the fallback.
 */
export function parseCategoryWeights(html: string): CategoryWeight[] {
	const tag = html.match(/<[^>]*\bdata-data-source\s*=\s*("[^"]*"|'[^']*')[^>]*>/i)?.[0];

	const raw = tag ? readAttribute(tag, 'data-data-source') : undefined;
	if (!raw) return [];

	let rows: unknown;
	try {
		rows = JSON.parse(raw);
	} catch {
		return [];
	}

	if (!Array.isArray(rows)) return [];

	return rows
		.filter((row): row is Record<string, unknown> => typeof row === 'object' && row !== null)
		.map((row) => ({
			category: String(row.Category ?? row.category ?? '').trim(),
			weight: toNumber(row.PctOfGrade ?? row.Weight),
			categoryGrade: toNumber(row.CategoryGrade ?? row.CurrentGrade),
			pointsEarned: toNumber(row.Points),
			pointsPossible: toNumber(row.PointsPossible)
		}))
		.filter((row) => row.category.length > 0);
}

/**
 * Reads the course cards on PXP2_Gradebook.aspx. The class list endpoint gives
 * us names and teachers, but period, room and teacher email only appear here,
 * so this is supplemental — an empty result just means those fields stay blank.
 */
export function parseCourseListings(html: string): CourseListing[] {
	if (!html) return [];

	// Each course card opens with a `gb-class-header` row carrying the class id.
	const markers = [
		...html.matchAll(/<div\b[^>]*\bclass=["'][^"']*\bgb-class-header\b[^"']*["'][^>]*>/gi)
	];

	if (markers.length === 0) return [];

	const listings: CourseListing[] = [];

	for (const [position, marker] of markers.entries()) {
		const start = marker.index ?? 0;
		const block = html.slice(start, markers[position + 1]?.index ?? html.length);

		const classID = toNumber(readAttribute(marker[0], 'data-guid')) ?? readFocusClassID(block);
		if (classID === undefined) continue;

		// Titles render with the period prefixed: "3: AP Advanced Chemistry H".
		const title = readClassText(block, 'course-title') ?? '';
		const titled = title.match(/^\s*(\d+)\s*:\s*(.+)$/);

		listings.push({
			classID,
			name: (titled?.[2] ?? title).trim() || undefined,
			period: titled?.[1],
			room: readRoom(block),
			teacher: readClassText(block, 'teacher'),
			// Teacher links go through the portal's own compose dialog rather than
			// a mailto:, so most districts expose no address here.
			teacherEmail: block.match(/mailto:([^"'?\s>]+)/i)?.[1],
			usesRichContent: /Gradebook_RichContentClassDetails/.test(block)
		});
	}

	return listings;
}

/** Rooms render as `<div class="teacher-room">Room: 302</div>`. */
function readRoom(block: string): string | undefined {
	const text = readClassText(block, 'teacher-room') ?? readClassText(block, 'room');

	return text?.replace(/^\s*room\s*:?\s*/i, '').trim() || undefined;
}

/** Pulls `classID` out of any `data-focus` payload inside a course card. */
function readFocusClassID(block: string): number | undefined {
	for (const match of block.matchAll(/data-focus\s*=\s*("[^"]*"|'[^']*')/gi)) {
		const raw = readAttribute(`<x data-focus=${match[1]}>`, 'data-focus');
		if (!raw) continue;

		const focusArgs = parseJsonAfterMarker<{ classID?: number }>(raw, '"FocusArgs"');
		const classID = focusArgs?.classID ?? toNumber(raw.match(/"classID"\s*:\s*(\d+)/)?.[1]);

		if (classID !== undefined) return classID;
	}

	return undefined;
}

/**
 * Text content of the first element carrying `className`.
 *
 * Class names are compared as whole tokens: a `\b`-style match would let
 * "teacher-room" satisfy a lookup for "teacher", which silently returns the
 * wrong field.
 */
function readClassText(block: string, className: string): string | undefined {
	for (const match of block.matchAll(/<([a-z][a-z0-9]*)\b([^>]*)>/gi)) {
		const classes = (readAttribute(`<x ${match[2] ?? ''}>`, 'class') ?? '').split(/\s+/);
		if (!classes.includes(className)) continue;

		const start = (match.index ?? 0) + match[0].length;
		const text = stripTags(block.slice(start, start + 600).split('</')[0] ?? '');

		if (text) return text;
	}

	return undefined;
}

export interface NavLink {
	name: string;
	/** Path and query, relative to the portal origin. */
	path: string;
}

/**
 * Reads the portal's own module menu off the home page.
 *
 * Page names are not uniform across districts — Synergy Mail is
 * `PXP2_Messages.aspx` on some and `PXP2_SynergyMail.aspx` on others, and a
 * district can switch a module off entirely — so the menu is the authority on
 * where each tab lives rather than a hardcoded guess.
 */
export function parseNavigation(html: string): NavLink[] {
	const links: NavLink[] = [];
	const seen = new Set<string>();

	// Every anchor to an .aspx page counts. An earlier version keyed off the
	// `list-group-item` class the menu uses on some districts and found nothing
	// on others, so the markup is not relied on at all.
	for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]{0,200}?)<\/a>/gi)) {
		const attrs = match[1] ?? '';

		const href = readAttribute(`<x ${attrs}>`, 'href');
		if (!href) continue;

		let path: string;
		try {
			// Hrefs are absolute on some districts and relative on others.
			const url = new URL(href, 'https://portal.invalid/');
			path = `${url.pathname}${url.search}`;
		} catch {
			continue;
		}

		if (!/\.aspx(\?|$)/i.test(path) || seen.has(path)) continue;
		seen.add(path);

		links.push({
			name: readAttribute(`<x ${attrs}>`, 'data-desc')?.trim() || stripTags(match[2] ?? ''),
			path
		});
	}

	return links;
}

export interface RemoteDataStore {
	/** Server-side data source name, e.g. `DocumentsDataSource`. */
	dataSourceType: string;
	/** Opaque configuration the page hands to the server verbatim. */
	gridParameters: unknown;
}

/**
 * Finds the grids that load their rows over AJAX rather than inline.
 *
 * The gradebook embeds its assignments directly in the page, but Documents,
 * Mail and Attendance declare a `PXPRemoteDataStore(dataSourceType,
 * gridParameters)` and fetch rows from `DXDataGridRequest`. Reading the page's
 * HTML alone finds nothing on those tabs, which is why they came back empty.
 */
export function parseRemoteDataStores(html: string): RemoteDataStore[] {
	const stores: RemoteDataStore[] = [];
	const seen = new Set<string>();

	for (const match of html.matchAll(/PXPRemoteDataStore\s*\(\s*(['"])([^'"]+)\1\s*,\s*/g)) {
		const dataSourceType = match[2];
		if (!dataSourceType) continue;

		// The second argument is either an object literal or a quoted JSON string.
		const start = (match.index ?? 0) + match[0].length;

		let gridParameters: unknown;

		if (html[start] === '{' || html[start] === '[') {
			const raw = extractBalanced(html, start);

			if (raw !== undefined) {
				try {
					gridParameters = JSON.parse(raw);
				} catch {
					gridParameters = raw;
				}
			}
		} else {
			const quote = html[start];

			if (quote === '"' || quote === "'") {
				const end = html.indexOf(quote, start + 1);
				if (end > start) gridParameters = html.slice(start + 1, end);
			}
		}

		const key = `${dataSourceType}:${JSON.stringify(gridParameters ?? null)}`;
		if (seen.has(key)) continue;
		seen.add(key);

		stores.push({ dataSourceType, gridParameters: gridParameters ?? {} });
	}

	return stores;
}

/**
 * The link a grid cell wraps its text in.
 *
 * Portal cells are rendered markup, so the document table's title column is an
 * anchor pointing at the file — `PXP_ShowDocument…`. That href is the only
 * reliable handle on the document; the grid publishes no id column.
 */
export function parseCellHref(value: unknown): string | undefined {
	if (typeof value !== 'string' || !value.includes('<')) return undefined;

	const href = value.match(/\bhref\s*=\s*("([^"]*)"|'([^']*)')/i);

	const target = decodeEntities(href?.[2] ?? href?.[3] ?? '').trim();

	// Anchors used purely as click handlers are not links to anything.
	if (!target || /^javascript:/i.test(target) || target === '#') return undefined;

	return target;
}

/**
 * Document handles from the documents page, in the order they are rendered.
 *
 * Some districts do not put a document id in the grid columns at all; the only
 * handle on a file is the identifier the page's own row links carry. Pairing
 * these with the grid rows by position is what makes opening a document work.
 */
export function parseDocumentKeys(html: string): string[] {
	const keys: string[] = [];
	const seen = new Set<string>();

	// Restrict to the region holding the document rows so unrelated GUIDs
	// elsewhere on the page (session ids, widget config) do not shift the order.
	const start = html.search(/DocumentsGrid|DocumentTitle/i);
	const region = start >= 0 ? html.slice(start) : html;

	for (const match of region.matchAll(
		/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi
	)) {
		const key = match[0].toUpperCase();
		if (seen.has(key)) continue;

		seen.add(key);
		keys.push(key);
	}

	return keys;
}

/** Every distinct `*.aspx` page name the HTML references, for diagnostics. */
export function referencedPages(html: string): string[] {
	const pages = [...html.matchAll(/([A-Za-z0-9_]+\.aspx)/g)].map((match) => match[1] ?? '');

	return [...new Set(pages)].sort();
}

/** Finds the menu entry whose page name matches one of `candidates`. */
export function findNavPath(nav: NavLink[], candidates: RegExp[]): string | undefined {
	for (const candidate of candidates) {
		const match = nav.find((link) => candidate.test(link.path));
		if (match) return match.path;
	}

	return undefined;
}

/** Unwraps the `<JSON_RESPONSE><![CDATA[ ... ]]>` envelope RTCommunication uses. */
export function parseStudentSummary(xml: string): StudentSummary | undefined {
	const cdata = xml.match(
		/<JSON_RESPONSE>\s*(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?\s*<\/JSON_RESPONSE>/i
	)?.[1];

	const candidate = cdata?.trim();
	if (candidate) {
		try {
			return JSON.parse(candidate) as StudentSummary;
		} catch {
			// Fall through to the marker scan below.
		}
	}

	return parseJsonAfterMarker<StudentSummary>(xml, '"personGU"') ?? undefined;
}

/** Picks the grading period the portal considers current. */
export function defaultGradingPeriodIndex(periods: FocusGradingPeriod[]): number {
	const explicit = periods.findIndex((period) => period.defaultFocus === true);
	if (explicit >= 0) return explicit;

	const regular = periods.map((period, index) => ({ period, index }));
	const lastRegular = regular.filter(({ period }) => period.GroupName === 'Regular').at(-1);

	return lastRegular?.index ?? Math.max(0, periods.length - 1);
}

export function toNumber(value: unknown): number | undefined {
	if (typeof value === 'number') return Number.isFinite(value) ? value : undefined;

	if (typeof value !== 'string') return undefined;

	const match = value.replaceAll(',', '').match(/-?\d+(?:\.\d+)?/);
	if (!match) return undefined;

	const parsed = Number.parseFloat(match[0]);
	return Number.isFinite(parsed) ? parsed : undefined;
}

/**
 * Splits the grid's point strings, which arrive as "36.00/36.0000" and
 * "36 out of 36.0000".
 */
export function parsePointPair(
	value: string | undefined
): { earned?: number; possible?: number } | undefined {
	if (!value) return undefined;

	const text = decodeEntities(value).trim();
	if (!text) return undefined;

	const parts = text.split(/\s*(?:\/|out of)\s*/i);
	if (parts.length < 2) return undefined;

	return { earned: toNumber(parts[0]), possible: toNumber(parts[1]) };
}

/** Expands the grid's two-digit years so `new Date` cannot misread them. */
export function normalizeDate(value: string | undefined): string {
	const text = value?.trim();
	if (!text) return '';

	const match = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
	if (!match) return text;

	const year = Number.parseInt(match[3] ?? '', 10);
	if (!Number.isFinite(year)) return text;

	const century = year >= 70 ? 1900 : 2000;

	return `${match[1]}/${match[2]}/${century + year}`;
}

/** Dates StudentVUE marks with an actual attendance event. */
export function parseAttendanceDates(html: string): string[] {
	const cells = [...html.matchAll(/data-date=["']([^"']+)["']/gi)];
	const dates: string[] = [];
	const seen = new Set<string>();

	for (const cell of cells) {
		const cellEnd = html.indexOf('</td>', cell.index);
		const contents = html.slice(cell.index, cellEnd < 0 ? undefined : cellEnd);
		if (!/\batt-icon\b|data-type=["'](?:ABS|TDY|EXC|ACT)/i.test(contents)) continue;

		const date = normalizeDate(cell[1]);
		if (!date || seen.has(date)) continue;
		seen.add(date);
		dates.push(date);
	}

	return dates;
}

/** Reads every calendar date, including days with no attendance event. */
export function parseAttendanceCalendarDates(html: string): string[] {
	const dates: string[] = [];
	const seen = new Set<string>();

	for (const match of html.matchAll(/data-date=["']([^"']+)["']/gi)) {
		const date = normalizeDate(match[1]);
		if (!date || seen.has(date)) continue;
		seen.add(date);
		dates.push(date);
	}

	return dates;
}

/** Reads the attendance grid rows, which some portals publish as a page global. */
export function parseAttendanceRows(html: string): GridRow[] {
	const isAttendanceRow = (row: GridRow) => {
		const columns = Object.keys(row).map((key) => key.toLowerCase());
		return (
			columns.includes('date') &&
			columns.some((key) => key === 'attalldayreason' || /^attperiods?_/.test(key))
		);
	};
	const gridRows = parseGridRows(html, 'StudentAttendanceData', isAttendanceRow);
	if (gridRows.length > 0) return gridRows.filter(isAttendanceRow);

	const global = /(?:window\.)?StudentAttendanceData\s*=/g;
	for (const match of html.matchAll(global)) {
		const start = (match.index ?? 0) + match[0].length;
		const opening = html.slice(start).search(/\S/);
		if (opening < 0) continue;

		const valueStart = start + opening;
		const raw = extractBalanced(html, valueStart);
		if (!raw) continue;

		try {
			const rows = findAttendanceRows(JSON.parse(raw), isAttendanceRow);
			if (rows.length > 0) return rows;
		} catch {
			// A non-JSON assignment is not usable attendance data.
		}
	}

	return [];
}

function findAttendanceRows(
	value: unknown,
	isAttendanceRow: (row: GridRow) => boolean,
	depth = 0
): GridRow[] {
	if (depth > 5 || value === null || typeof value !== 'object') return [];
	if (Array.isArray(value)) {
		const rows = value.filter(
			(row): row is GridRow =>
				typeof row === 'object' && row !== null && !Array.isArray(row) && isAttendanceRow(row)
		);
		if (rows.length > 0) return rows;
		return value.flatMap((entry) => findAttendanceRows(entry, isAttendanceRow, depth + 1));
	}

	return Object.values(value).flatMap((nested) =>
		findAttendanceRows(nested, isAttendanceRow, depth + 1)
	);
}

/** Formats a number the way the SOAP service did: no trailing zeros. */
export function formatNumber(value: number | undefined): string {
	if (value === undefined || !Number.isFinite(value)) return '';

	return String(Number.parseFloat(value.toFixed(4)));
}
