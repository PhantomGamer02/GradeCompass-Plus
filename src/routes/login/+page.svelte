<script lang="ts">
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { LocalStorageKey } from '$lib';
	import { acc, loadStudentAccount } from '$lib/account.svelte';
	import { brand } from '$lib/brand';
	import LoadingBanner from '$lib/components/LoadingBanner.svelte';
	import * as Alert from '$lib/components/ui/alert';
	import { Button } from '$lib/components/ui/button';
	import * as Dialog from '$lib/components/ui/dialog';
	import * as Field from '$lib/components/ui/field';
	import { Input } from '$lib/components/ui/input';
	import { Label } from '$lib/components/ui/label';
	import { StudentAccount } from '$lib/synergy';
	import AlertCircleIcon from '@lucide/svelte/icons/alert-circle';
	import InfoIcon from '@lucide/svelte/icons/info';
	import LogInIcon from '@lucide/svelte/icons/log-in';
	import { fly } from 'svelte/transition';

	if (browser && localStorage.getItem(LocalStorageKey.token) !== null) {
		if (!acc.studentAccount) loadStudentAccount();

		void goto('/grades');
	}

	let username: string = $state('');
	let password: string = $state('');
	let domain: string = $state('');

	let loginError: string | undefined = $state();

	let loggingIn = $state(false);

	async function login(event: SubmitEvent) {
		event.preventDefault();

		if (loggingIn) return;
		loggingIn = true;

		const loginAccount = new StudentAccount(domain, username, password);

		try {
			await loginAccount.checkLogin();
		} catch (error) {
			loggingIn = false;

			loginError = error instanceof Error ? error.message : String(error);
			return;
		}

		acc.studentAccount = loginAccount;

		localStorage.setItem(LocalStorageKey.token, JSON.stringify({ username, password, domain }));

		loggingIn = false;

		void goto('/grades');
	}

	let pastedUrl = $state('');
	const convertedDomain = $derived.by(() => {
		try {
			const url = new URL(pastedUrl);
			return url.host;
		} catch {
			return undefined;
		}
	});

	function findDomain() {
		if (convertedDomain === undefined) return;
		domain = convertedDomain;
		domainDialogOpen = false;
	}
	let domainDialogOpen = $state(false);
	function openDomainDialog() {
		domainDialogOpen = true;
	}
</script>

<svelte:head>
	<title>Log In - {brand}</title>
</svelte:head>

{#if loggingIn}
	<LoadingBanner>Logging you in...</LoadingBanner>
{/if}

{#if loginError}
	<div in:fly={{ y: -50, duration: 200 }} class="fixed top-0 left-0 flex w-full justify-center p-4">
		<Alert.Root variant="destructive" class="w-fit">
			<AlertCircleIcon />
			<Alert.Title>Couldn't log in</Alert.Title>
			<Alert.Description>{loginError}</Alert.Description>
		</Alert.Root>
	</div>
{/if}

<div class="flex min-h-screen flex-col">
	<main class="flex grow items-center justify-center">
		<form onsubmit={login} class="m-4 flex w-full max-w-md flex-col gap-4">
			<div class="mb-4 flex flex-col items-center gap-2">
					<img src="/logo.png" class="h-8 w-8" alt={brand} />

				<h1 class="text-xl font-bold">
					Log in to {brand.replace(/ Plus$/, '')}
					<span class="bg-gradient-to-r from-[#8c52ff] via-[#a855f7] to-[#c084fc] bg-clip-text text-transparent">
						Plus
					</span>
				</h1>

			</div>

			<div class="relative">
				<Field.Group>
					<Field.Field>
						<Field.Label for="username">StudentVUE Username</Field.Label>
						<Input
							id="username"
							type="text"
							bind:value={username}
							placeholder="student@school.net"
							autocomplete="username"
							required
						/>
					</Field.Field>

					<Field.Field>
						<Field.Label for="password">StudentVUE Password</Field.Label>
						<Input
							type="password"
							id="password"
							bind:value={password}
							autocomplete="current-password"
							required
						/>
						<Field.Description>
							This site signs in to your district's portal on your behalf. Your credentials are
							relayed to your district and are not stored on its server.
							<a href="/privacy" class="underline">Details</a>
						</Field.Description>
					</Field.Field>

					<Field.Field>
						<Field.Label for="domain">StudentVUE Domain</Field.Label>

						<Alert.Root>
							<InfoIcon />
							<Alert.Title class="line-clamp-none">
								{brand} can
								<button onclick={openDomainDialog} class="underline">
									find your domain for you
								</button>.
							</Alert.Title>
						</Alert.Root>

						<Input
							type="text"
							id="domain"
							placeholder="[your-district]-psv.edupoint.com"
							autocomplete="on"
							autocorrect="off"
							bind:value={domain}
							required
						/>
					</Field.Field>

					<Dialog.Root bind:open={domainDialogOpen}>
						<Dialog.Content>
							<form onsubmit={findDomain} class="space-y-4">
								<Label for="pastedUrl">Paste any link to your district's web portal</Label>

								<div class="flex gap-2">
									<Input
										id="pastedUrl"
										type="url"
										placeholder="https://[your-district]-psv.edupoint.com/Home_PXP2.aspx"
										bind:value={pastedUrl}
										required
									/>
									<Button type="submit" disabled={convertedDomain === undefined}>Submit</Button>
								</div>
							</form>
						</Dialog.Content>
					</Dialog.Root>

					<Field.Field>
						<Button type="submit" class="w-full">
							<LogInIcon class="h-4 w-4" /> Log in
						</Button>
					</Field.Field>
				</Field.Group>
			</div>
		</form>
	</main>
</div>
