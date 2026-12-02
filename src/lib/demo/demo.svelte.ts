import { browser } from '$app/environment';
import { goto } from '$app/navigation';
import { LocalStorageKey } from '$lib';
import { acc } from '$lib/account.svelte';
import { StudentAccount } from '$lib/synergy';
import { demoApiPath } from './handlers';

export const demoMockDomain = 'demo.gradecompass.com';

/**
 * Only warn about relay requests the demo failed to mock — everything else on
 * the page (assets, Svelte's own fetches) is expected to go through.
 */
export function warnOnUnhandledPortalRequest(
	request: Request,
	print: { warning: () => void }
): void {
	if (!new URL(request.url).pathname.startsWith(demoApiPath)) return;

	print.warning();
}

/**
 * True only when the stored login is the demo's own account.
 *
 * The demo flag alone is not enough. It outlives the demo — logging in for real
 * leaves it set, and the app then shows "Exit Demo" over a real session. The
 * account the token names is the authority.
 */
export function isDemoSession(): boolean {
	if (!browser || localStorage.getItem(LocalStorageKey.demo) !== 'true') return false;

	const token = localStorage.getItem(LocalStorageKey.token);
	if (token === null) return false;

	try {
		return (JSON.parse(token) as { domain?: string }).domain === demoMockDomain;
	} catch {
		return false;
	}
}

export let demoState = $state({ enabled: isDemoSession() });

/** Drops a demo flag left behind by an earlier session. */
export function clearStaleDemoFlag() {
	if (!browser || isDemoSession()) return;

	demoState.enabled = false;
	localStorage.removeItem(LocalStorageKey.demo);
}

export async function openDemo() {
	demoState.enabled = true;
	localStorage.setItem(LocalStorageKey.demo, 'true');

	const username = 'username';
	const password = 'password';
	const domain = demoMockDomain;

	acc.studentAccount = new StudentAccount(domain, username, password);
	localStorage.setItem(LocalStorageKey.token, JSON.stringify({ username, password, domain }));

	const { worker } = await import('$lib/demo/browser');

	await worker.start({ onUnhandledRequest: warnOnUnhandledPortalRequest });

	goto('/grades');
}

/**
 * Guarantees a real session is never served demo data.
 *
 * The demo registers a service worker that answers every relay route locally.
 * It survives a page reload, so logging in without tearing it down would show
 * the demo's grades, documents and mail under a real account.
 */
export async function ensureDemoClosed() {
	if (!browser || localStorage.getItem(LocalStorageKey.demo) !== 'true') return;

	demoState.enabled = false;
	localStorage.removeItem(LocalStorageKey.demo);

	const { worker } = await import('$lib/demo/browser');
	await worker.stop();
}

export async function closeDemo() {
	demoState.enabled = false;
	localStorage.removeItem(LocalStorageKey.demo);
	localStorage.removeItem(LocalStorageKey.token);

	const { worker } = await import('$lib/demo/browser');
	await worker.stop();

	goto('/');
}
