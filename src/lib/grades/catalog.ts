import { CACHE_VERSION, cacheOwner, LocalStorageKey } from '$lib';
import { acc } from '$lib/account.svelte';
import type { Gradebook, ReportPeriod } from '$lib/types/Gradebook';

export interface GradebookRecord {
	gradebook: Gradebook;
	lastRefresh: number;
}

interface GradebookCatalogLocalStorageCache {
	recordCache: (null | GradebookRecord)[];
	defaultIndex: number;
	overrideIndex: number | null;
	/** Which account these grades belong to; see `cacheOwner`. */
	owner?: string;
	/** See `CACHE_VERSION`. */
	version?: number;
}

export interface GradebookCatalog {
	recordCache: (undefined | GradebookRecord)[];
	defaultIndex: number;
	overrideIndex?: number;
	loadingIndex?: number;
	receivingData?: boolean;
	canonicalReportPeriodEntries?: ReportPeriod[];
}

export function getGradebookCatalogFromLocalStorage() {
	const cacheStr = localStorage.getItem(LocalStorageKey.gradebook);
	if (cacheStr === null) return undefined;

	const cache: GradebookCatalogLocalStorageCache = JSON.parse(cacheStr);

	// Grades cached under another account (most often the demo) must never be
	// shown to this one.
	if (cache.owner !== cacheOwner() || cache.version !== CACHE_VERSION) {
		localStorage.removeItem(LocalStorageKey.gradebook);
		return undefined;
	}

	const defaultRecord = cache.recordCache[cache.defaultIndex];

	const canonicalReportPeriodEntries = defaultRecord?.gradebook.ReportingPeriods.ReportPeriod;

	const gradebookCatalog: GradebookCatalog = {
		recordCache: cache.recordCache.map((record) => record ?? undefined),
		defaultIndex: cache.defaultIndex,
		overrideIndex: cache.overrideIndex ?? undefined,
		canonicalReportPeriodEntries
	};
	return gradebookCatalog;
}

export function saveGradebookCatalogToLocalStorage(gradebookCatalog: GradebookCatalog) {
	const cache: GradebookCatalogLocalStorageCache = {
		recordCache: gradebookCatalog.recordCache.map((record) => record ?? null),
		defaultIndex: gradebookCatalog.defaultIndex,
		overrideIndex: gradebookCatalog.overrideIndex ?? null,
		owner: cacheOwner(),
		version: CACHE_VERSION
	};

	localStorage.setItem(LocalStorageKey.gradebook, JSON.stringify(cache));
}

export async function getGradebookRecord(onReceivingData?: () => void, reportPeriod?: number) {
	const { studentAccount } = acc;
	if (!studentAccount) throw new Error('Cannot get gradebook: student account not loaded');

	const gradebook = await studentAccount.gradebook(reportPeriod);

	onReceivingData?.();

	const record: GradebookRecord = {
		gradebook,
		lastRefresh: Date.now()
	};
	return record;
}

export async function getInitialGradebookCatalog() {
	const defaultGradebookRecord = await getGradebookRecord();

	const defaultGradebook = defaultGradebookRecord.gradebook;

	const canonicalReportPeriodEntries = defaultGradebook.ReportingPeriods.ReportPeriod;

	const reportingPeriods: (undefined | GradebookRecord)[] = Array(
		canonicalReportPeriodEntries.length
	).fill(undefined);

	const defaultIndex = parseInt(defaultGradebook.ReportingPeriod._Index);

	reportingPeriods[defaultIndex] = defaultGradebookRecord;

	const gradebookCatalog: GradebookCatalog = {
		recordCache: reportingPeriods,
		defaultIndex,
		canonicalReportPeriodEntries
	};
	return gradebookCatalog;
}

/**
 * How long stored grades are used before being refetched.
 *
 * Refetching is not cheap — it walks every course — so this is long enough that
 * moving between pages does not keep paying for it. The refresh button on the
 * grades page forces an update whenever it is actually wanted.
 */
const cacheExpirationTime = 1000 * 60 * 30;

export const gradebookRefreshNeeded = (record: GradebookRecord) =>
	Date.now() - record.lastRefresh > cacheExpirationTime;
