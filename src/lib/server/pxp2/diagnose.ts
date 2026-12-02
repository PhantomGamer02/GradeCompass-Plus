/**
 * Structural report on a district's portal pages.
 *
 * The attendance, documents and mail readers guess at grid column names,
 * because no capture of those pages was available while they were written. This
 * reports the shape of what a real portal serves so those guesses can be
 * replaced with facts.
 *
 * It deliberately emits **no student data**: only page names, element ids,
 * column names, row counts, and table header labels. Values are never included,
 * and the report is safe to paste into a bug report.
 */

import { looksLikeLoginPage, type PortalSession } from './client';
import { fetchStudentSummary, type PortalContext } from './gradebook';
import { stripTags } from './html';
import { MODULE_PAGES, fetchRemoteGridRows, loadNavigation, type ModuleName } from './lanes';
import {
	dataSources,
	findNavPath,
	parseFocusData,
	parseGridRows,
	parseRemoteDataStores,
	referencedPages
} from './parse';

export interface GridReport {
	/** Element ids of grid containers found on the page. */
	gridIds: string[];
	/** Whether a DevExpress `dataSource` array was present. */
	foundDataSource: boolean;
	rowCount: number;
	/** Column names of the first row — field names only, never values. */
	columns: string[];
	/** Columns whose value is a JSON object with a nested `value` key. */
	wrappedColumns: string[];
}

export interface PageReport {
	module: string;
	/** Every path tried, in order. */
	tried: string[];
	path?: string;
	ok: boolean;
	title?: string;
	htmlLength?: number;
	isLoginPage?: boolean;
	grid?: GridReport;
	/** Every inline dataSource on the page, since pages carry several. */
	dataSources?: { index: number; columns: string[] }[];
	/** Grids that fetch their rows over AJAX instead of inlining them. */
	remoteStores?: { dataSourceType: string; gridParameterKeys: string[] | string }[];
	/** Rows actually returned by the first matching remote store. */
	remoteProbe?: {
		dataSourceType: string;
		ok: boolean;
		rowCount?: number;
		columns?: string[];
		error?: string;
	};
	/** How the page loads data when it carries none inline. */
	scripting?: {
		scriptSrcs: string[];
		pxpGlobals: string[];
		endpoints: string[];
		widgets: string[];
	};
	/** Visible `<th>` labels, which name the columns in human terms. */
	tableHeaders?: string[];
	error?: string;
}

export interface GradebookReport {
	path: string;
	ok: boolean;
	htmlLength?: number;
	isLoginPage?: boolean;
	foundFocusData: boolean;
	/** Top-level keys of `PXP.GBFocusData`, to catch a renamed container. */
	focusDataKeys?: string[];
	schoolCount?: number;
	schools?: {
		hasSchoolID: boolean;
		gradingPeriodCount: number;
		/** Period names such as "MP1"; not personal data. */
		periodNames: string[];
		defaultFocusIndex: number;
		/** Distinct org years offered, which is how prior years show up. */
		orgYearCount: number;
	}[];
	courseCardCount?: number;
	/** Every inline dataSource, as on the module pages. */
	dataSources?: { index: number; columns: string[] }[];
	remoteStores?: { dataSourceType: string; gridParameterKeys: string[] | string }[];
	scripting?: {
		scriptSrcs: string[];
		pxpGlobals: string[];
		endpoints: string[];
		widgets: string[];
	};
	/** Element ids on the page, which name the app's mount points. */
	elementIds?: string[];
	/** Structural markers this code looks for, and whether each was present. */
	markers?: Record<string, boolean>;
	error?: string;
}

export interface DiagnosticsReport {
	generatedAt: string;
	/**
	 * Field names `PXP_Get_StudentSummary` returned — names only, never values.
	 *
	 * Districts spell these differently and omit some entirely, which is how the
	 * student info page ended up with no grade level to show. Reporting the keys
	 * makes that answerable without anyone pasting their own details anywhere.
	 */
	studentSummary: { ok: boolean; studentCount: number; fields: string[] };
	home: {
		path: string;
		ok: boolean;
		title?: string;
		htmlLength?: number;
		isLoginPage?: boolean;
		anchorCount?: number;
		/** Every `*.aspx` page the home page mentions. */
		referencedPages?: string[];
		error?: string;
	};
	navigation: { name: string; page: string }[];
	/** The gradebook page, probed with and without a studentGU. */
	gradebook: GradebookReport[];
	pages: PageReport[];
}

/** Field names of the first row, plus which ones wrap their text in JSON. */
function describeGrid(html: string): GridReport {
	const rows = parseGridRows(html);
	const first = rows[0] ?? {};

	const columns = Object.keys(first);

	const wrappedColumns = columns.filter((column) => {
		const value = first[column];
		return (
			typeof value === 'string' && value.trimStart().startsWith('{') && value.includes('"value"')
		);
	});

	return {
		gridIds: [...html.matchAll(/id=["']([A-Za-z0-9_-]*[Gg]rid)["']/g)].map(
			(match) => match[1] ?? ''
		),
		foundDataSource: html.includes('"dataSource"'),
		rowCount: rows.length,
		columns,
		wrappedColumns
	};
}

/**
 * Columns of every inline `dataSource` on the page, not just the first.
 *
 * A page can carry several — a dropdown's options sit alongside the real table
 * — and reporting only the first one named the wrong grid's columns.
 */
function describeAllDataSources(html: string): { index: number; columns: string[] }[] {
	const sources: { index: number; columns: string[] }[] = [];

	let index = 0;

	for (const rows of dataSources(html)) {
		const first = rows.find((row) => typeof row === 'object' && row !== null);

		if (first) sources.push({ index, columns: Object.keys(first as Record<string, unknown>) });

		if (++index >= 12) break;
	}

	return sources;
}

/** Remote grids: their server-side data source names and parameter keys. */
function describeRemoteStores(html: string) {
	return parseRemoteDataStores(html).map((store) => ({
		dataSourceType: store.dataSourceType,
		gridParameterKeys:
			store.gridParameters && typeof store.gridParameters === 'object'
				? Object.keys(store.gridParameters as Record<string, unknown>)
				: typeof store.gridParameters
	}));
}

/**
 * How a page that carries no rows of its own gets its data.
 *
 * Mail and attendance render entirely client-side on some districts, with no
 * grid and no remote store in the markup, so the loading mechanism has to be
 * identified from the scripts and endpoints the page references.
 */
function describeScripting(html: string) {
	const scriptSrcs = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)]
		.map((match) => (match[1] ?? '').split('/').pop()?.split('?')[0] ?? '')
		.filter(Boolean);

	// Names only — these are code identifiers, never values.
	const pxpGlobals = [...html.matchAll(/\bPXP\.([A-Za-z0-9_]{2,40})\s*=/g)].map(
		(match) => match[1] ?? ''
	);

	const endpoints = [
		...html.matchAll(/([A-Za-z0-9_]+\.asmx\/[A-Za-z0-9_]+)/g),
		...html.matchAll(/(Transfer\?action=[A-Za-z0-9._-]+)/g),
		...html.matchAll(/\/(api\/[A-Za-z0-9._/-]{3,60})/g)
	].map((match) => match[1] ?? '');

	const widgets = [...html.matchAll(/\.(dx[A-Z][A-Za-z]+)\s*\(/g)].map((match) => match[1] ?? '');

	return {
		scriptSrcs: [...new Set(scriptSrcs)].slice(0, 30),
		pxpGlobals: [...new Set(pxpGlobals)].slice(0, 40),
		endpoints: [...new Set(endpoints)].slice(0, 30),
		widgets: [...new Set(widgets)].slice(0, 20)
	};
}

/** Header labels, capped and de-duplicated; these are column names, not data. */
function describeHeaders(html: string): string[] {
	const headers = [...html.matchAll(/<th\b[^>]*>([\s\S]{0,200}?)<\/th>/gi)]
		.map((match) => stripTags(match[1] ?? ''))
		.filter((text) => text.length > 0 && text.length < 60);

	return [...new Set(headers)].slice(0, 30);
}

const pageTitle = (html: string) =>
	stripTags(html.match(/<title\b[^>]*>([\s\S]{0,200}?)<\/title>/i)?.[1] ?? '');

/** Actually calls the first remote store, so the row shape is known. */
async function probeRemoteStore(
	session: PortalSession,
	context: PortalContext,
	html: string
): Promise<PageReport['remoteProbe']> {
	const store = parseRemoteDataStores(html)[0];
	if (!store) return undefined;

	try {
		const rows = await fetchRemoteGridRows(session, context, store);

		return {
			dataSourceType: store.dataSourceType,
			ok: true,
			rowCount: rows.length,
			columns: Object.keys(rows[0] ?? {})
		};
	} catch (error) {
		return {
			dataSourceType: store.dataSourceType,
			ok: false,
			error: error instanceof Error ? error.message : String(error)
		};
	}
}

/**
 * Reports what the gradebook page actually offers.
 *
 * The report-period switcher lists exactly what `PXP.GBFocusData` contains, so
 * an empty switcher means either the portal published nothing or that structure
 * was not understood. Those need telling apart, and the page is probed both
 * with and without a `studentGU` because the parameter can change what renders.
 */
async function probeGradebook(
	session: PortalSession,
	studentGU: string,
	agu: string
): Promise<GradebookReport[]> {
	const query = new URLSearchParams({ AGU: agu });

	const paths = [`/PXP2_Gradebook.aspx?${query}`];
	if (studentGU) paths.unshift(`/PXP2_Gradebook.aspx?${query}&studentGU=${studentGU}`);

	const reports: GradebookReport[] = [];

	for (const path of paths) {
		try {
			const html = await session.getPage(path);
			const focusData = parseFocusData(html);

			reports.push({
				// Report the shape of the URL, never the student's own id.
				path: path.replace(/studentGU=[^&]*/i, 'studentGU=<redacted>'),
				ok: true,
				htmlLength: html.length,
				isLoginPage: looksLikeLoginPage(html),
				foundFocusData: focusData !== undefined,
				focusDataKeys: focusData ? Object.keys(focusData) : undefined,
				schoolCount: focusData?.Schools?.length ?? 0,
				schools: (focusData?.Schools ?? []).map((school) => {
					const periods = school.GradingPeriods ?? [];

					return {
						hasSchoolID: (school.SchoolID ?? school.SchoolId) !== undefined,
						gradingPeriodCount: periods.length,
						periodNames: periods.map((period) => period.Name ?? '').slice(0, 20),
						defaultFocusIndex: periods.findIndex((period) => period.defaultFocus === true),
						orgYearCount: new Set(
							periods.map((period) => period.OrgYearGU ?? period.OrgYearGu ?? '')
						).size
					};
				}),
				courseCardCount: (html.match(/gb-class-header/g) ?? []).length,
				dataSources: describeAllDataSources(html),
				remoteStores: describeRemoteStores(html),
				scripting: describeScripting(html),
				elementIds: [
					...new Set(
						[...html.matchAll(/\bid=["']([A-Za-z][A-Za-z0-9_-]{2,60})["']/g)].map(
							(match) => match[1] ?? ''
						)
					)
				].slice(0, 60),
				markers: {
					GBFocusData: /GBFocusData/i.test(html),
					gbClass: /gb-class/i.test(html),
					dxDataGrid: /dxDataGrid/i.test(html),
					clientSideData: /ClientSideData/i.test(html),
					focusArgs: /FocusArgs/i.test(html),
					gradebookApp: /gbapp|GB\.LoadControl|PXP\.GB/i.test(html)
				}
			});
		} catch (error) {
			reports.push({
				path,
				ok: false,
				foundFocusData: false,
				error: error instanceof Error ? error.message : String(error)
			});
		}
	}

	return reports;
}

/** Tries every candidate path for a module and reports the first that loads. */
async function probe(
	session: PortalSession,
	context: PortalContext,
	module: ModuleName,
	navPath: string | undefined
): Promise<PageReport> {
	const tried = [...new Set([navPath, ...MODULE_PAGES[module].defaults])].filter(
		(path): path is string => typeof path === 'string'
	);

	let lastError = '';

	for (const path of tried) {
		try {
			const html = await session.getPage(path);

			return {
				module,
				tried,
				path,
				ok: true,
				title: pageTitle(html),
				htmlLength: html.length,
				isLoginPage: looksLikeLoginPage(html),
				grid: describeGrid(html),
				dataSources: describeAllDataSources(html),
				remoteStores: describeRemoteStores(html),
				remoteProbe: await probeRemoteStore(session, context, html),
				scripting: describeScripting(html),
				tableHeaders: describeHeaders(html)
			};
		} catch (error) {
			lastError = error instanceof Error ? error.message : String(error);
		}
	}

	return { module, tried, ok: false, error: lastError || 'no candidate path responded' };
}

/**
 * Builds its own minimal context rather than resolving the real one.
 *
 * A diagnostic must not depend on the code path it exists to diagnose: reading
 * the gradebook page is exactly what fails, and routing this through
 * `loadContext` made the report itself fail with that same error.
 */
export async function buildDiagnostics(session: PortalSession): Promise<DiagnosticsReport> {
	const summary = await fetchStudentSummary(session).catch(() => undefined);
	const student = summary?.students?.[0];

	const context = {
		studentGU: student?.studentGU ?? summary?.personGU ?? '',
		agu: student?.agu ?? '0',
		schoolID: '',
		gradingPeriods: [],
		defaultIndex: 0,
		gradebookHtml: ''
	} as PortalContext;

	const homePath = '/Home_PXP2.aspx?AGU=0';

	const home: DiagnosticsReport['home'] = { path: homePath, ok: false };

	try {
		const html = await session.getPage(homePath);

		home.ok = true;
		home.title = pageTitle(html);
		home.htmlLength = html.length;
		home.isLoginPage = looksLikeLoginPage(html);
		home.anchorCount = (html.match(/<a\b/gi) ?? []).length;
		home.referencedPages = referencedPages(html);
	} catch (error) {
		home.error = error instanceof Error ? error.message : String(error);
	}

	const nav = await loadNavigation(session, context).catch(() => []);

	const pages: PageReport[] = [];

	for (const module of Object.keys(MODULE_PAGES) as ModuleName[])
		pages.push(
			await probe(session, context, module, findNavPath(nav, [...MODULE_PAGES[module].match]))
		);

	return {
		generatedAt: new Date().toISOString(),
		studentSummary: {
			ok: summary !== undefined,
			studentCount: summary?.students?.length ?? 0,
			fields: Object.keys(student ?? {}).sort()
		},
		home,
		gradebook: await probeGradebook(session, context.studentGU, context.agu),
		// Page names only — menu labels can carry a student's name on some
		// districts, so the link text is not reported.
		navigation: nav.map((link) => ({
			name: /[A-Za-z]/.test(link.name) && link.name.length < 40 ? link.name : '',
			page: link.path.split('?')[0]?.split('/').pop() ?? ''
		})),
		pages
	};
}
