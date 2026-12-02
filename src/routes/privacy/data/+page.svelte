<script lang="ts">
	import { brand, repoLink } from '$lib/brand';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import * as Table from '$lib/components/ui/table';
	import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left';

	/**
	 * Mirrors the real expiry times — `cacheExpirationTime` in `grades/catalog.ts`
	 * for the gradebook, and the argument each `loadRecord` call passes for the
	 * rest. Change one and change this, or the page starts quietly lying.
	 */
	const storage = [
		{ what: 'Your username, password, and district domain', how: 'Until you sign out' },
		{ what: 'Your grades and assignments', how: 'Half an hour' },
		{ what: 'Attendance and mail', how: 'An hour' },
		{ what: 'Documents', how: 'A day' },
		{ what: 'Course history', how: 'A week' },
		{ what: 'Your name, photo, and student ID', how: 'A month' },
		{ what: 'Which assignments you have already looked at', how: 'Until you sign out' }
	];
</script>

<svelte:head>
	<title>How your data moves - {brand}</title>
</svelte:head>

<div class="mx-auto max-w-3xl space-y-6 p-4 py-8">
	<div class="space-y-4">
		<Button href="/privacy" variant="ghost" size="sm" class="text-muted-foreground -ml-2">
			<ArrowLeftIcon /> Back to privacy
		</Button>

		<h1 class="text-2xl font-bold tracking-tight">How your data moves</h1>

		<p class="text-tertiary-foreground">
			The privacy page is the short version, and for most people it is enough. This page is the long
			one: every place your information travels, what each stop can see, and where the whole
			arrangement is weakest.
		</p>
	</div>

	<Card.Root>
		<Card.Header>
			<Card.Title>Three computers, and nothing else</Card.Title>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<p>Everything below is information moving between exactly three machines.</p>

			<div class="grid gap-3 sm:grid-cols-3">
				{#snippet stop(number: string, title: string, description: string)}
					<div class="bg-muted/40 space-y-1 rounded-lg border p-3">
						<p class="text-muted-foreground font-mono text-xs">{number}</p>
						<p class="text-foreground text-sm font-medium">{title}</p>
						<p class="text-xs">{description}</p>
					</div>
				{/snippet}

				{@render stop('01', 'Your device', 'The browser you are reading this in.')}
				{@render stop(
					'02',
					'This site’s server',
					'A rented server running this site. The relay in the middle.'
				)}
				{@render stop(
					'03',
					'Your district’s portal',
					'StudentVUE, run by your school on Edupoint’s software. Where every grade actually comes from.'
				)}
			</div>

			<p>
				There is no fourth stop. No {brand} account exists, there is no database of students, and your
				records are not collected anywhere for later. If a piece of information is not described on this
				page as being sent somewhere, it is not sent anywhere.
			</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Signing in, step by step</Card.Title>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<ol class="marker:text-muted-foreground list-decimal space-y-3 pl-5 marker:font-mono">
				<li>
					You type your username, password, and district domain into the login form. At this point
					none of it has left your device.
				</li>
				<li>
					Your browser sends all three to this site's server over an encrypted connection. Your
					network — school Wi-Fi, your ISP — can see that you contacted this site, but not what you
					sent.
				</li>
				<li>
					The server opens your district's login page, fills in the same form you would have filled
					in yourself, and submits it. Your district sees an ordinary browser signing in.
				</li>
				<li>
					Your district hands back a session cookie, which is what proves to the portal that you are
					signed in. The server keeps that cookie and does not pass it to your device.
				</li>
				<li>
					If your district accepted the login, the server replies "ok" — that is the entire reply,
					with no student data in it. Your browser then saves your login and moves you to the grades
					page.
				</li>
			</ol>

			<div class="space-y-2 border-l-2 pl-4">
				<p class="text-secondary-foreground text-sm">Two things worth knowing about step 3</p>
				<p class="text-sm">
					Your district's login records show the server's location, not yours. To your school it
					looks like you signed in from wherever this site is hosted, which is also true of the
					district's own login history and any alerts built on it.
				</p>
				<p class="text-sm">
					Your password is <em>used</em> there, not kept. It exists on the server for the length of that
					one request and is then gone.
				</p>
			</div>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Loading a page of grades</Card.Title>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<p>
				Every screen of real data — grades, attendance, documents, mail — is the same round trip,
				repeated:
			</p>

			<div class="text-foreground space-y-2 rounded-lg border p-4 font-mono text-xs">
				<p>your device → "here is my login, I want the gradebook"</p>
				<p class="text-muted-foreground">↓</p>
				<p>this site's server → signs in, or reuses the cookie it already has</p>
				<p class="text-muted-foreground">↓</p>
				<p>your district's portal → returns the raw page it would show you</p>
				<p class="text-muted-foreground">↓</p>
				<p>this site's server → translates it into what this app expects</p>
				<p class="text-muted-foreground">↓</p>
				<p>your device → stores it and draws the page</p>
			</div>

			<p>
				The server is a courier, not a filing cabinet. It reads your district's reply closely enough
				to convert it, hands the result to your device, and keeps no copy.
			</p>

			<p>
				Your login rides along with each of these requests, because the server holds nothing about
				you between them that would let it skip that.
			</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>What your device keeps</Card.Title>
			<Card.Description>
				Stored in your browser's own storage for this site, which no other website can read. The
				second column is how long each one is used before being fetched fresh.
			</Card.Description>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<Table.Root>
				<Table.Body>
					{#each storage as { what, how } (what)}
						<Table.Row>
							<Table.Cell class="py-2 whitespace-normal">{what}</Table.Cell>
							<Table.Cell class="text-muted-foreground py-2 text-right whitespace-nowrap">
								{how}
							</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>

			<p>
				Nothing here is a permanent record — each entry is replaced with fresh data on the schedule
				above, and the whole list is deleted the moment you sign out.
			</p>

			<div class="space-y-2 border-l-2 pl-4">
				<p class="text-secondary-foreground text-sm">Your password is stored as plain text</p>
				<p class="text-sm">
					That is what lets the app refresh your grades without asking you to log in again on every
					page. The cost is real: anyone who can use your unlocked device, and any browser extension
					you have given access to this site, can read it.
				</p>
				<p class="text-sm">
					On a shared, borrowed, or school-managed computer, sign out when you are done. That is not
					a formality here — it is the step that removes your password from that machine.
				</p>
			</div>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>What the server keeps</Card.Title>
			<Card.Description>One thing, briefly.</Card.Description>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<p>
				After signing in on your behalf, the server holds on to the session cookie your district
				issued, so the next few requests do not have to sign in all over again. That cookie is:
			</p>

			<ul class="list-disc space-y-2 pl-5">
				<li>held in memory only, never written to a disk or a database;</li>
				<li>
					filed under a fingerprint of your login rather than the login itself — a one-way scramble
					that cannot be turned back into your password;
				</li>
				<li>discarded 30 minutes after it was last used;</li>
				<li>one of at most 200, with the least recently used dropped first;</li>
				<li>gone entirely whenever the server restarts, which happens routinely.</li>
			</ul>

			<p>
				This exists for a reason beyond speed. Every sign-in writes a line in your district's login
				history, and reusing the cookie means the app is not stamping that record dozens of times an
				hour on your behalf.
			</p>

			<p>
				Signing out clears your own device immediately. It does not reach into the server's memory —
				that entry expires on its own, within half an hour.
			</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>What never leaves your device at all</Card.Title>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<p>
				Every calculation this app is actually for runs in your browser, on data already sitting
				there:
			</p>

			<ul class="list-disc space-y-2 pl-5">
				<li>
					Hypothetical Mode. Typing a made-up score to see what it would do to your grade sends
					nothing anywhere — not to this site's server, and certainly not to your school.
				</li>
				<li>The target grade calculator, category breakdowns, and every chart.</li>
				<li>Which assignments you have already looked at, and your light or dark theme.</li>
			</ul>

			<p>
				Reading your mail here is also read-only by design: messages are fetched without being
				marked as read, so opening one in this app does not change anything in StudentVUE.
			</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Who else is technically on the path</Card.Title>
			<Card.Description>The honest list, including the boring entries.</Card.Description>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<ul class="list-disc space-y-2 pl-5">
				<li>
					<span class="text-secondary-foreground">Whoever hosts this server.</span> A hosting company
					runs the machine and keeps ordinary server logs — times, addresses, which page was asked for.
					This app does not write your credentials to those logs, but the host is unavoidably a party
					to the connection.
				</li>
				<li>
					<span class="text-secondary-foreground">Google Fonts.</span> The page loads one typeface from
					Google's font service, which means your browser tells Google that it loaded a page on this site.
					No grades or login details are involved, and this is removable if it bothers you.
				</li>
				<li>
					<span class="text-secondary-foreground">Your district and Edupoint.</span> They already have
					every bit of this — it is their data, and this app only reads what the portal would have shown
					you anyway.
				</li>
				<li>
					<span class="text-secondary-foreground">Your network.</span> School Wi-Fi, or your ISP at home,
					can see that you connected to this site. The contents are encrypted.
				</li>
			</ul>

			<p>
				There is no analytics on this site, no advertising, and no trackers. An earlier version of
				this code carried a traffic-measuring script belonging to the original project; it was
				removed, because a page making the promises this one makes cannot also be quietly reporting
				visits to a third party.
			</p>
		</Card.Content>
	</Card.Root>

	<Card.Root>
		<Card.Header>
			<Card.Title>Guardrails on the relay</Card.Title>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<ul class="list-disc space-y-2 pl-5">
				<li>
					It will only talk to a real district portal. Addresses that point back at the server
					itself or into a private network are refused outright, so the relay cannot be tricked into
					fetching something it should not.
				</li>
				<li>
					If the portal tries to redirect it to a different website mid-request, it stops rather
					than following.
				</li>
				<li>A request that hangs is abandoned after 25 seconds rather than left open.</li>
				<li>
					Your credentials are only ever sent inside encrypted request bodies, never as part of a
					web address — addresses are the part most likely to end up written down in a log
					somewhere.
				</li>
			</ul>
		</Card.Content>
	</Card.Root>

	<Card.Root class="border-secondary-foreground/30">
		<Card.Header>
			<Card.Title>Where this is weakest</Card.Title>
			<Card.Description>
				The part a privacy page usually leaves out. Read this one if you read nothing else.
			</Card.Description>
		</Card.Header>

		<Card.Content class="text-tertiary-foreground space-y-4">
			<ol class="marker:text-muted-foreground list-decimal space-y-3 pl-5 marker:font-mono">
				<li>
					<span class="text-secondary-foreground">You are trusting a person, not a promise.</span>
					Everything on this page describes what the code does today. Whoever runs this server can change
					it tomorrow, and this page would not update itself.
				</li>
				<li>
					<span class="text-secondary-foreground">You cannot check any of it.</span>
					{#if repoLink}
						The source is published, so you can read it — but you would have to actually read it,
						and confirm that what is published is what is deployed.
					{:else}
						This build's source has not been released yet, so there is no way for you to verify a
						single claim here independently.
					{/if}
				</li>
				<li>
					<span class="text-secondary-foreground">The relay genuinely sees your password.</span>
					Not a technicality — it has to type it into your district's login form for you. That is the
					whole reason a server exists here, and no amount of care changes it.
				</li>
				<li>
					<span class="text-secondary-foreground"
						>Your password sits in your browser's storage.</span
					>
					In plain text, on whatever device you signed in from, until you sign out.
				</li>
				<li>
					<span class="text-secondary-foreground">Nobody has audited this.</span>
					No security review, no third party checking the claims above.
				</li>
			</ol>

			<p>
				If any of those is a dealbreaker, that is a completely reasonable place to land. Your
				district's portal shows the same grades without a middleman, and using it directly costs you
				nothing but convenience.
			</p>
		</Card.Content>

		<Card.Footer>
			<Button href="/privacy" variant="outline">
				<ArrowLeftIcon /> Back to privacy
			</Button>
		</Card.Footer>
	</Card.Root>
</div>
