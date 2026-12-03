<script lang="ts">
	import { brand, repoLink, upstreamLink } from '$lib/brand';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
</script>

<svelte:head>
	<title>Privacy - {brand}</title>
</svelte:head>

<div class="flex min-h-screen flex-col items-center">
	<main class="flex grow items-center">
		<Card.Root class="m-4 max-w-xl">
			<Card.Header>
				<Card.Title>Privacy, and who runs this site</Card.Title>
			</Card.Header>

			<Card.Content class="text-tertiary-foreground space-y-4">
				<p class="text-secondary-foreground">Who runs this</p>

				<p>
					This site is an independently operated build of
					<a href={upstreamLink} target="_blank" rel="noreferrer" class="underline">
						the open-source GradeCompass project
					</a>. It is run by an individual, not by that project's developers, not by your school
					district, and not by Edupoint. Nothing here is official, and no one involved with
					StudentVUE has reviewed or approved it.
				</p>

				<p>
					That matters for this page specifically: the assurances below describe how the code
					running on this server behaves. They are worth exactly as much as your trust in the person
					running it.
				</p>

				<p class="text-secondary-foreground">Why there is a server at all</p>

				<p>
					The original GradeCompass sent your username and password from your own device straight to your district's
					student portal, and no request touched an intermediate server. In July 2026 Edupoint retired
					the mobile service that made this possible. The replacement that still works, your district's
					web portal, authenticates with session cookies and does not permit browsers to call it from
					another website. A browser physically cannot make those requests, so this build relays them
					through its own server.
				</p>

				<p class="text-secondary-foreground">What that means</p>

				<p>
					When this site loads your grades, your username, password, and district domain are sent to
					this site's server, which signs in to your district's portal on your behalf and passes the
					result back to your device.
				</p>

				<p>
					This is a real reduction in privacy compared to how GradeCompass originally worked, and it is not
					something that can be engineered around. It is stated plainly here so you can decide whether
					you are comfortable with it.
				</p>

				<p class="text-secondary-foreground">What this site does not do</p>

				<p>
					There are no accounts and no database. Your credentials are held in memory only for as
					long as a request takes, and are never written to disk, never logged, and never sent
					anywhere other than your own district's portal.
				</p>

				<p>
					To avoid signing in again on every page, the server keeps your portal session cookie in
					memory for up to half an hour, filed under an irreversible fingerprint of your login
					rather than the login itself. It is discarded after that, and whenever the server
					restarts.
				</p>

				<p>
					Your grades themselves are stored only in your own browser, and the grade calculations run
					entirely on your device.
				</p>

				<p class="text-secondary-foreground">If you would rather not trust this server</p>

				{#if repoLink}
					<p>
						This build's source is
						<a href={repoLink} target="_blank" rel="noreferrer" class="underline">published</a>, so
						you can read it, or run your own copy — in which case the relay is a machine you control
						and your credentials never reach this server at all.
					</p>
				{:else}
					<p>
						This build's source has not been released yet, so for now you cannot check any of the
						above for yourself or host your own copy. The original project it is based on is open
						source and can be
						<a href={upstreamLink} target="_blank" rel="noreferrer" class="underline">
							read and self-hosted
						</a>, but that code is not what is running here.
					</p>

					<p>
						If handing your portal login to a server you cannot inspect is not acceptable to you — a
						reasonable position — use your district's portal directly instead.
					</p>
				{/if}

				<p class="text-secondary-foreground">The longer version</p>

				<p>
					Everything above is the summary. If you want to see exactly where your username and
					password travel, what your browser stores and for how long, who else is technically on the
					path, and where this arrangement is weakest, it is all written out.
				</p>

				<p class="text-secondary-foreground">Reporting a problem</p>

				<p>
					There is no public issue tracker or support address yet; one will follow when the source
					is released. Until then, report problems to whoever gave you the link to this site.
				</p>
			</Card.Content>

			<Card.Footer>
				<Button href="/privacy/data" variant="outline" class="h-auto w-full py-3 whitespace-normal">
					See exactly how your data moves <ArrowRightIcon />
				</Button>
			</Card.Footer>
		</Card.Root>
	</main>
</div>
