<script lang="ts">
	import * as Item from '$lib/components/ui/item';
	import { Spinner } from '$lib/components/ui/spinner';
	import NumberFlow from '@number-flow/svelte';
	import { onMount } from 'svelte';

	interface Props {
		title: string;
		status?: string;
		notice?: string;
	}

	let { title, status = 'Pending', notice = 'This may take up to 5 minutes.' }: Props = $props();
	let stopwatch = $state(0);

	onMount(() => {
		const interval = setInterval(() => {
			stopwatch += 1;
		}, 1000);

		return () => clearInterval(interval);
	});
</script>

<Item.Root
	variant="muted"
	size="sm"
	class="bg-muted/90 fixed top-6 z-30 -translate-x-1/2"
	style="left: calc(50% + var(--sidebar-content-offset, 0px) / 2);"
>
	<Item.Media><Spinner /></Item.Media>

	<Item.Content>
		<Item.Title>{title}</Item.Title>
		<Item.Description>
			{notice}
			<br />
			{status}
			<NumberFlow value={stopwatch} suffix="s" />
		</Item.Description>
	</Item.Content>
</Item.Root>
