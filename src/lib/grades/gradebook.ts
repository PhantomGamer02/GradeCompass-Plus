import { gradebookState } from './catalog.svelte';

export function getActiveGradebook() {
	const { gradebookCatalog } = gradebookState;
	if (!gradebookCatalog) return;

	const index = gradebookCatalog.overrideIndex ?? gradebookCatalog.defaultIndex;

	return gradebookCatalog.recordCache[index]?.gradebook;
}
