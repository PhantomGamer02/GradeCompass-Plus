<script lang="ts">
	import type { RecordState } from '$lib';
	import * as Alert from '$lib/components/ui/alert';
	import AlertCircleIcon from '@lucide/svelte/icons/alert-circle';

	interface Props {
		/** The record whose last refresh may have failed. */
		state: RecordState<unknown>;
		/** What failed to load, lowercase: "documents", "your mail". */
		what: string;
	}

	let { state, what }: Props = $props();

	const message = $derived(
		state.error instanceof Error ? state.error.message : String(state.error ?? '')
	);

	// Anything still on screen came from an earlier successful load.
	const showingStale = $derived(state.data !== undefined);
</script>

{#if state.error !== undefined}
	<div class="m-4 flex justify-center">
		<Alert.Root variant="destructive" class="w-full max-w-3xl">
			<AlertCircleIcon />
			<Alert.Title>Couldn't load {what}.</Alert.Title>
			<Alert.Description>
				{message}
				{#if showingStale}
					<p>What's shown below was loaded earlier and may be out of date.</p>
				{/if}
			</Alert.Description>
		</Alert.Root>
	</div>
{/if}
