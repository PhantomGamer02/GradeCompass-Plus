<script lang="ts">
	import { brand, contactEmail, repoLink, upstreamLink } from '$lib/brand';
	import { Button } from '$lib/components/ui/button';
	import GithubIcon from '@lucide/svelte/icons/github';
	import SendIcon from '@lucide/svelte/icons/send';
</script>

<svelte:head>
	<title>Feedback - {brand}</title>
</svelte:head>

<div class="m-4 mt-8 max-w-xl space-y-4">
	<h1 class="text-2xl font-bold">Reporting a problem</h1>

	{#if repoLink || contactEmail}
		<p>If you're experiencing a problem or have suggestions or feedback, please get in touch.</p>

		<div class="flex flex-col gap-4">
			{#if repoLink}
				<Button
					href="{repoLink}/issues"
					target="_blank"
					rel="noreferrer"
					variant="outline"
					class="h-auto w-fit"
				>
					<GithubIcon /> Create an issue on GitHub
				</Button>
			{/if}

			{#if contactEmail}
				<Button href="mailto:{contactEmail}" variant="outline" class="h-auto w-fit">
					<SendIcon /> Send an email
				</Button>
			{/if}
		</div>
	{:else}
		<p class="text-tertiary-foreground">
			This site is an independently run build of {brand} whose source hasn't been released yet, so it
			has no public issue tracker or contact address of its own. Until it does, report problems to whoever
			gave you the link to this site.
		</p>

		<p class="text-tertiary-foreground">
			Please don't send them to the
			<a href={upstreamLink} target="_blank" rel="noreferrer" class="underline">
				original {brand} project
			</a> — its developers didn't build this site and can't fix anything here.
		</p>
	{/if}

	<p class="text-muted-foreground text-sm">
		If a grade looks wrong, check it against your district's portal first. What it shows is
		authoritative; this site only reads from it.
	</p>
</div>
