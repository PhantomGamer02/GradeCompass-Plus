<script lang="ts">
	import { dev } from '$app/environment';
	import { LocalStorageKey } from '$lib';
	import * as Alert from '$lib/components/ui/alert';

	interface Props {
		error: unknown;
		reset: () => void;
	}

	const { error, reset }: Props = $props();

	let viewError = $state(dev);

	function toggleViewError() {
		viewError = !viewError;
	}

	/**
	 * Last resort for a failure that survives a refresh.
	 *
	 * Records are cached on-device, so data bad enough to break a page keeps
	 * breaking it every time that page loads — including, once the sidebar is
	 * involved, every other page. Clearing the cache leaves the login intact.
	 */
	function clearCachedData() {
		for (const key of Object.values(LocalStorageKey))
			if (key !== LocalStorageKey.token) localStorage.removeItem(key);

		location.reload();
	}

	function signOut() {
		localStorage.clear();
		location.assign('/login');
	}
</script>

<div class="flex min-h-screen w-full items-center justify-center p-2">
	<Alert.Root variant="destructive" class="w-fit gap-y-2">
		<Alert.Title>Something went wrong.</Alert.Title>

		<Alert.Description class="space-y-2">
			<p>
				Try <button onclick={reset} class="underline">refreshing</button> the page. If that doesn't
				help, <button onclick={clearCachedData} class="underline">clear saved data</button> and
				reload, or <button onclick={signOut} class="underline">sign out</button>. If the problem
				persists, see
				<a href="/feedback" class="underline" data-sveltekit-reload>reporting a problem</a>.
			</p>

			<button class="text-muted-foreground text-xs underline" onclick={toggleViewError}>
				{viewError ? 'Hide' : 'Show'} error details
			</button>

			{#if viewError}
				<p class="font-mono wrap-break-word">
					{error instanceof Error ? error.message : String(error)}
				</p>
			{/if}
		</Alert.Description>
	</Alert.Root>
</div>
