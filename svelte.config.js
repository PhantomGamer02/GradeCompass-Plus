import adapterAuto from '@sveltejs/adapter-auto';
import adapterVercel from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const isVercel = process.env.VERCEL === '1';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Uses the dedicated Vercel adapter with Node 22 during Vercel builds,
		// falling back to auto-detection during local development.
		adapter: isVercel
			? adapterVercel({
					runtime: 'nodejs22.x',
					// Pinned to the district's portal, not to where students are.
					//
					// Loading one gradebook costs `1 + 2N` sequential requests from
					// this relay to the portal — roughly fifteen for a seven-course
					// schedule — because `GetClassData` reads whichever class
					// `LoadControl` last focused, so the pairs cannot overlap. The
					// browser, by contrast, makes exactly one request to the relay.
					// Every millisecond of relay-to-portal latency is therefore paid
					// about fifteen times over, and the default `iad1` was on the
					// wrong side of the country for it.
					//
					// Serverless functions take a single region on Hobby and Pro, so
					// this is a choice, not a list. Change it if the portal moves.
					regions: ['pdx1']
				})
			: adapterAuto()
	}
};

export default config;
