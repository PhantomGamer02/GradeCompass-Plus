import { CACHE_VERSION, cacheOwner, LocalStorageKey, type RecordState } from '$lib';
import { acc } from '$lib/account.svelte';
import type { Absence, Attendance } from '$lib/types/Attendance';

type AttendanceState = RecordState<Attendance> & { refreshing: boolean };

export const attendanceState: AttendanceState = $state({
	loaded: false,
	refreshing: false
});

interface AttendanceCache {
	data: Attendance;
	lastRefresh: number;
	lastUpdatedDate?: string;
	owner?: string;
	version?: number;
}

let loading = false;

function localDateKey(date = new Date()): string {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
		date.getDate()
	).padStart(2, '0')}`;
}

function shiftDate(dateKey: string, days: number): string {
	const [year, month, day] = dateKey.split('-').map(Number);
	const date = new Date(year, month - 1, day);
	date.setDate(date.getDate() + days);
	return localDateKey(date);
}

function normalizedDateKey(value: string): string {
	const us = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
	if (us) return `${us[3]}-${us[1].padStart(2, '0')}-${us[2].padStart(2, '0')}`;

	const iso = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
	if (iso) return `${iso[1]}-${iso[2].padStart(2, '0')}-${iso[3].padStart(2, '0')}`;

	return value;
}

function readCache(): AttendanceCache | undefined {
	const owner = cacheOwner();
	const raw = localStorage.getItem(LocalStorageKey.attendance);
	if (!raw) return undefined;

	try {
		const cache = JSON.parse(raw) as AttendanceCache;
		if (cache.owner !== owner || cache.version !== CACHE_VERSION || !cache.data) {
			localStorage.removeItem(LocalStorageKey.attendance);
			return undefined;
		}

		return {
			...cache,
			lastUpdatedDate: cache.lastUpdatedDate ?? localDateKey(new Date(cache.lastRefresh))
		};
	} catch (error) {
		console.error(error);
		localStorage.removeItem(LocalStorageKey.attendance);
		return undefined;
	}
}

function mergeAttendance(
	cached: Attendance,
	fresh: Attendance,
	fromDate: string,
	toDate: string
): Attendance {
	const from = normalizedDateKey(fromDate);
	const to = normalizedDateKey(toDate);
	const inWindow = (record: Absence) => {
		const date = normalizedDateKey(record._AbsenceDate);
		return date >= from && date <= to;
	};
	const records = new Map<string, Absence>();

	for (const record of cached.Absences.Absence ?? []) {
		if (!inWindow(record)) records.set(record._AbsenceDate, record);
	}
	for (const record of fresh.Absences.Absence ?? []) records.set(record._AbsenceDate, record);

	return {
		...cached,
		...fresh,
		Absences: {
			Absence: [...records.values()].sort(
				(a, b) =>
					Date.parse(a._AbsenceDate) - Date.parse(b._AbsenceDate) ||
					a._AbsenceDate.localeCompare(b._AbsenceDate)
			)
		},
		_SchoolName: fresh._SchoolName || cached._SchoolName,
		_SchoolDays: [...new Set([...(cached._SchoolDays ?? []), ...(fresh._SchoolDays ?? [])])].sort(
			(a, b) => Date.parse(a) - Date.parse(b)
		),
		_HistoryWarning: fresh._HistoryWarning ?? cached._HistoryWarning,
		_SchoolDaysWarning: fresh._SchoolDaysWarning ?? cached._SchoolDaysWarning
	};
}

export const loadAttendance = async (forceRefresh = false) => {
	const { studentAccount } = acc;
	if (!studentAccount || loading) return;

	const today = localDateKey();
	const cached = readCache();
	if (cached) {
		attendanceState.data = cached.data;
		attendanceState.lastRefresh = cached.lastRefresh;
		attendanceState.loaded = true;

		if (!forceRefresh && cached.lastUpdatedDate === today) return;
	}

	loading = true;
	attendanceState.refreshing = true;
	attendanceState.error = undefined;
	if (!cached) attendanceState.loaded = false;

	// Automatic date rollover uses the seven-day window. An explicit refresh
	// must reload the complete attendance history instead.
	const fromDate =
		!forceRefresh && cached?.lastUpdatedDate
			? shiftDate(cached.lastUpdatedDate, -7)
			: undefined;

	try {
		const fresh = await studentAccount.attendance({ fromDate, toDate: today });
		const data = !forceRefresh && cached && fromDate
			? mergeAttendance(cached.data, fresh, fromDate, today)
			: fresh;
		const lastRefresh = Date.now();

		attendanceState.data = data;
		attendanceState.lastRefresh = lastRefresh;
		attendanceState.loaded = true;
		localStorage.setItem(
			LocalStorageKey.attendance,
			JSON.stringify({
				data,
				lastRefresh,
				lastUpdatedDate: today,
				owner: cacheOwner(),
				version: CACHE_VERSION
			}) satisfies AttendanceCache
		);
	} catch (error) {
		console.error(error);
		attendanceState.error = error;
		if (!cached) attendanceState.loaded = true;
	} finally {
		attendanceState.refreshing = false;
		loading = false;
	}
};
