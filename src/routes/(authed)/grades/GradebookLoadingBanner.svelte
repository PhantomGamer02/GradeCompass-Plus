<script lang="ts">
	import LoadingStatusBanner from '$lib/components/LoadingStatusBanner.svelte';

	interface Props {
		loadingReportPeriodName?: string;
		status: string;
	}
	let { loadingReportPeriodName, status }: Props = $props();

</script>

<LoadingStatusBanner
	title={`Loading ${loadingReportPeriodName ? `${loadingReportPeriodName} Grades` : 'Grades'}...`}
	{status}
/> 
