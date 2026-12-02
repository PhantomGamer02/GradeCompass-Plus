import { loadRecord, LocalStorageKey, type RecordState } from '$lib';
import { acc } from '$lib/account.svelte';
import type { CourseHistory } from '$lib/types/CourseHistory';

export const courseHistoryState: RecordState<CourseHistory> = $state({ loaded: false });

export const loadCourseHistory = async (forceRefresh = false) => {
	const { studentAccount } = acc;
	if (!studentAccount) return;

	await loadRecord(
		courseHistoryState,
		() => studentAccount.courseHistory(),
		LocalStorageKey.courseHistory,
		// Past years do not change.
		1000 * 60 * 60 * 24 * 7,
		forceRefresh
	);
};
