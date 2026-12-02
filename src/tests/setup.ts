/**
 * Test preload.
 *
 * SvelteKit's `$app/*` modules only exist inside a Vite build, so stub the ones
 * library code touches. This lets tests exercise the real modules rather than
 * reimplementing their logic.
 */

import { mock } from 'bun:test';

mock.module('$app/environment', () => ({
	browser: false,
	building: false,
	dev: true,
	version: 'test'
}));

mock.module('$app/navigation', () => ({
	goto: async () => {},
	invalidate: async () => {},
	invalidateAll: async () => {}
}));
