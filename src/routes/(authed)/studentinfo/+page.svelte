<script lang="ts">
	import { LocalStorageKey } from '$lib';
	import { acc } from '$lib/account.svelte';
	import { brand } from '$lib/brand';
	import LoadingStatusBanner from '$lib/components/LoadingStatusBanner.svelte';
	import RecordLoadError from '$lib/components/RecordLoadError.svelte';
	import RefreshIndicator from '$lib/components/RefreshIndicator.svelte';
	import * as Accordion from '$lib/components/ui/accordion';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import * as Table from '$lib/components/ui/table';
	import { Textarea } from '$lib/components/ui/textarea';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import { loadStudentInfo, studentInfoState } from './studentInfo.svelte';

	loadStudentInfo();

	/**
	 * The portal does not always publish a grade level, and districts word it
	 * either way ("11" or "Grade 11"). Undefined when there is none to show —
	 * this line used to read "Grade 0" whenever the portal omitted it.
	 */
	const gradeLabel = $derived.by(() => {
		const grade = String(studentInfoState.data?.Grade ?? '').trim();
		if (!grade || grade === '0') return undefined;

		return /^grade\b/i.test(grade) ? grade : `Grade ${grade}`;
	});

	const dataSources = Object.values(LocalStorageKey);

	let diagnostics: string | undefined = $state();
	let diagnosticsError: string | undefined = $state();
	let diagnosing = $state(false);

	/** Asks the relay to describe this district's portal layout. */
	async function runDiagnostics() {
		const account = acc.studentAccount;
		if (!account || diagnosing) return;

		diagnosing = true;
		diagnostics = undefined;
		diagnosticsError = undefined;

		try {
			const response = await fetch('/api/pxp2/diagnose', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					domain: account.domain,
					username: account.userID,
					password: account.password
				})
			});

			const payload = await response.json();

			if (!response.ok) throw new Error(payload?.error ?? `HTTP ${response.status}`);

			diagnostics = JSON.stringify(payload.report, null, 2);
		} catch (error) {
			diagnosticsError = error instanceof Error ? error.message : String(error);
		} finally {
			diagnosing = false;
		}
	}

	function copyDiagnostics() {
		if (diagnostics) void navigator.clipboard.writeText(diagnostics);
	}

	async function copy(key: string) {
		const data = localStorage.getItem(key);
		if (data === null) {
			alert('Not found');
			return;
		}

		await navigator.clipboard.writeText(data);
	}

	async function paste(key: string) {
		const text = await navigator.clipboard.readText();

		try {
			JSON.parse(text);
		} catch {
			alert('Invalid JSON');
			return;
		}

		localStorage.setItem(key, text);
	}

	const remove = (key: string) => localStorage.removeItem(key);

	let showPassword = $state(false);
	function togglePassword() {
		showPassword = !showPassword;
	}

	function copyUsername() {
		if (!acc.studentAccount) return;
		navigator.clipboard.writeText(acc.studentAccount.userID);
	}
	function copyPassword() {
		if (!acc.studentAccount) return;
		navigator.clipboard.writeText(acc.studentAccount.password);
	}
	function copyDomain() {
		if (!acc.studentAccount) return;
		navigator.clipboard.writeText(acc.studentAccount.domain);
	}
</script>

<svelte:head>
	<title>Student Info - {brand}</title>
</svelte:head>

{#if !studentInfoState.loaded}
	<LoadingStatusBanner title="Loading student info..." />
{/if}

{#if studentInfoState.lastRefresh !== undefined}
	<RefreshIndicator
		canRefresh={studentInfoState.loaded}
		lastRefresh={studentInfoState.lastRefresh}
		refresh={() => loadStudentInfo(true)}
	/>
{/if}

<RecordLoadError state={studentInfoState} what="your student info" />

<div class="m-4 flex flex-wrap justify-center gap-4">
	{#if studentInfoState.data}
		<Card.Root class="w-sm max-w-full">
			<Card.Header>
				<Card.Title>Student Information</Card.Title>
			</Card.Header>

			<Card.Content class="flex h-full items-center justify-between gap-6">
				<div class="space-y-2">
					<p>{studentInfoState.data.FormattedName}</p>
					<p class="text-muted-foreground">{studentInfoState.data.PermID}</p>
					{#if gradeLabel}
						<p class="text-muted-foreground">{gradeLabel}</p>
					{/if}
					{#if studentInfoState.data.Gender}
						<p class="text-muted-foreground">{studentInfoState.data.Gender}</p>
					{/if}
				</div>

				<!-- Portal photos vary wildly in resolution, so cap the rendered size
					 rather than letting the intrinsic dimensions drive the card. -->
				<img
					src="data:image/png;base64,{studentInfoState.data.Photo}"
					class="max-h-40 w-auto max-w-32 shrink-0 rounded-sm object-contain"
					alt="Student Portrait"
				/>
			</Card.Content>
		</Card.Root>
	{/if}

	{#if acc.studentAccount}
		<Card.Root class="w-sm max-w-full">
			<Card.Header>
				<Card.Title>Login Information</Card.Title>
				<Card.Description>Stored on-device</Card.Description>
			</Card.Header>

			<Card.Content>
				<dl>
					<dt>Username</dt>
					<dd class="flex items-center justify-end gap-2">
						{acc.studentAccount.userID}
						<Button onclick={copyUsername} variant="outline" size="icon-sm" title="Copy username">
							<CopyIcon />
						</Button>
					</dd>
					<dt>Password</dt>
					<dd class="flex items-center justify-end gap-2">
						<span class="{showPassword ? '' : 'blur select-none'} transition-all">
							{#if showPassword}
								{acc.studentAccount.password}
							{:else}
								#Wa5$^yB%4R#6K^C
							{/if}
						</span>
						{#if !showPassword}
							<Button
								onclick={togglePassword}
								variant="outline"
								size="icon-sm"
								title="Show password"
							>
								<EyeIcon />
							</Button>
						{/if}
						<Button onclick={copyPassword} variant="outline" size="icon-sm" title="Copy password">
							<CopyIcon />
						</Button>
					</dd>
					<dt>Domain</dt>
					<dd class="flex items-center justify-end gap-2">
						{acc.studentAccount.domain}
						<Button onclick={copyDomain} variant="outline" size="icon-sm" title="Copy domain">
							<CopyIcon />
						</Button>
					</dd>
				</dl>
			</Card.Content>
		</Card.Root>
	{/if}
</div>

<Accordion.Root type="single" class="mx-auto w-fit">
	<Accordion.Item>
		<Accordion.Trigger>Developer Tools</Accordion.Trigger>

		<Accordion.Content class="space-y-4">
			<Table.Root>
				<Table.Body>
					{#each dataSources as dataSource (dataSource)}
						<Table.Row>
							<Table.Cell>{dataSource}</Table.Cell>
							{@render toolButton('Copy', () => void copy(dataSource))}
							{@render toolButton('Paste', () => void paste(dataSource))}
							{@render toolButton('Delete', () => remove(dataSource))}
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>

			<div class="space-y-2">
				<p class="text-muted-foreground text-sm">
					If Attendance, Documents, or Mail aren't loading, this reports how your district's portal
					lays out those pages so the reader can be fixed. It includes page names and column names
					only — no grades, names, or other personal data.
				</p>

				<div class="flex items-center gap-2">
					<Button variant="outline" onclick={runDiagnostics} disabled={diagnosing}>
						{diagnosing ? 'Checking portal...' : 'Check portal layout'}
					</Button>

					{#if diagnostics}
						<Button variant="outline" onclick={copyDiagnostics}>Copy report</Button>
					{/if}
				</div>

				{#if diagnosticsError}
					<p class="text-destructive text-sm">{diagnosticsError}</p>
				{/if}

				{#if diagnostics}
					<Textarea value={diagnostics} class="h-64 font-mono text-xs" readonly />
				{/if}
			</div>
		</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>

{#snippet toolButton(name: string, func: () => void)}
	<Table.Cell>
		<Button variant="outline" onclick={func}>{name}</Button>
	</Table.Cell>
{/snippet}
