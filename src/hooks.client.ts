import { browser } from '$app/environment';
import {
	clearStaleDemoFlag,
	isDemoSession,
	warnOnUnhandledPortalRequest
} from '$lib/demo/demo.svelte';
import type { ClientInit } from '@sveltejs/kit';
import { writable, type Writable } from 'svelte/store';

export const installPrompt: Writable<{ prompt?: () => Promise<UserChoice> }> = writable({});

interface UserChoice {
	outcome: 'accepted' | 'dismissed';
	platform: string;
}

interface BeforeInstallPromptEvent extends Event {
	platforms: string[];
	userChoice: Promise<UserChoice>;
	prompt: () => Promise<UserChoice>;
}

export const init: ClientInit = () => {
	addEventListener('beforeinstallprompt', (e) => {
		const event = e as BeforeInstallPromptEvent;

		event.preventDefault();
		installPrompt.set({ prompt: event.prompt.bind(event) });
	});
};

// A flag left over from an earlier demo would otherwise mock a real session.
if (browser) clearStaleDemoFlag();

// https://github.com/mswjs/examples/blob/main/examples/with-svelte/src/hooks.client.ts
if (browser && isDemoSession()) {
	const { worker } = await import('$lib/demo/browser');

	// @ts-ignore
	window.demoMsw = worker;

	await worker.start({ onUnhandledRequest: warnOnUnhandledPortalRequest });
}
