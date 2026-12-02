<script lang="ts">
	import { brand } from '$lib/brand';
	import LoadingBanner from '$lib/components/LoadingBanner.svelte';
	import RecordLoadError from '$lib/components/RecordLoadError.svelte';
	import RefreshIndicator from '$lib/components/RefreshIndicator.svelte';
	import * as Alert from '$lib/components/ui/alert';
	import { Badge } from '$lib/components/ui/badge';
	import * as Card from '$lib/components/ui/card';
	import * as Item from '$lib/components/ui/item';
	import CircleXIcon from '@lucide/svelte/icons/circle-x';
	import { courseHistoryState, loadCourseHistory } from './courseHistory.svelte';

	loadCourseHistory();

	const terms = $derived(courseHistoryState.data?.terms ?? []);
</script>

<svelte:head>
	<title>Course History - {brand}</title>
</svelte:head>

{#if !courseHistoryState.loaded}
	<LoadingBanner>Loading course history...</LoadingBanner>
{/if}

{#if courseHistoryState.lastRefresh !== undefined}
	<RefreshIndicator
		canRefresh={courseHistoryState.loaded}
		lastRefresh={courseHistoryState.lastRefresh}
		refresh={() => loadCourseHistory(true)}
	/>
{/if}

<RecordLoadError state={courseHistoryState} what="course history" />

{#if courseHistoryState.data}
	<div class="m-4 space-y-4">
		<Alert.Root class="mx-auto w-fit">
			<Alert.Description>
				Final marks from past terms. Your district's portal does not publish the assignments behind
				them, so these cannot be opened or recalculated.
			</Alert.Description>
		</Alert.Root>

		{#if terms.length === 0}
			<Alert.Root class="mx-auto flex w-fit items-center">
				<CircleXIcon class="shrink-0" />
				No past courses were found on your district's portal.
			</Alert.Root>
		{/if}

		{#each terms as term (term.name)}
			<Card.Root class="mx-auto w-full max-w-3xl">
				<Card.Header>
					<Card.Title>{term.name}</Card.Title>
				</Card.Header>

				<Card.Content class="space-y-2">
					{#each term.courses as course, index (`${index}:${course.name}`)}
						<Item.Root variant="outline" size="sm">
							<Item.Content>
								<Item.Title class="text-base">{course.name}</Item.Title>

								{#if course.period || course.credit || course.school}
									<Item.Description class="flex flex-wrap gap-x-3">
										{#if course.period}<span>Period {course.period}</span>{/if}
										{#if course.credit}<span>{course.credit} credits</span>{/if}
										{#if course.school}<span>{course.school}</span>{/if}
									</Item.Description>
								{/if}
							</Item.Content>

							<Item.Actions>
								{#if course.percent}
									<span class="text-muted-foreground text-sm">{course.percent}%</span>
								{/if}
								{#if course.mark}
									<Badge variant="secondary" class="text-base">{course.mark}</Badge>
								{/if}
							</Item.Actions>
						</Item.Root>
					{/each}
				</Card.Content>
			</Card.Root>
		{/each}
	</div>
{/if}
