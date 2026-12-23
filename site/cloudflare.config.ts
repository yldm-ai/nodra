// The Worker configuration, which replaces wrangler.jsonc: since
// @cloudflare/vite-plugin 2 the plugin reads this file instead of a Wrangler
// configuration file, and `vite build` writes a Build Output Specification
// directory (.cloudflare/output) that `cf deploy --prebuilt` uploads, where
// `wrangler deploy` read dist/.
import type { CloudflareConfig } from '@cloudflare/vite-plugin';

export default {
	worker: {
		name: 'nodra-site',
		compatibilityDate: '2026-06-20',
		compatibilityFlags: ['nodejs_compat'],
		entrypoint: '@tanstack/react-start/server-entry',
		// https://nodra.yldm.ai, a custom domain of the yldm.ai zone. Naming it
		// also keeps the Worker off its workers.dev URL, as the route did.
		domains: ['nodra.yldm.ai'],
		observability: { enabled: true },
	},
} satisfies CloudflareConfig;
