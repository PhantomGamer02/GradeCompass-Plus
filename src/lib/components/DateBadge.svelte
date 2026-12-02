<script lang="ts">
	import { fullDateFormatter, getRelativeTime, isValidDate, shortDateFormatter } from '$lib';
	import { Badge } from '$lib/components/ui/badge';

	interface Props {
		date: Date;
		/** Shown when the portal's date could not be parsed. */
		fallback?: string;
	}
	let { date, fallback = '' }: Props = $props();

	// Portal dates are free-form strings and are not always parseable. Formatting
	// an invalid Date throws, which would take down the whole page.
	const valid = $derived(isValidDate(date));
</script>

{#if valid}
	<Badge
		id="date-{date.getTime()}"
		variant="secondary"
		title="{fullDateFormatter.format(date)} ({getRelativeTime(date)})"
	>
		{shortDateFormatter.format(date)}
	</Badge>
{:else if fallback}
	<Badge variant="secondary">{fallback}</Badge>
{/if}
