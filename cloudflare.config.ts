import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	worker: {
		name: 'pebblegrid',
		compatibilityDate: '2026-12-17',
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
			DB: bindings.d1({
				name: 'pebblegrid',
				id: 'f62cd275-5343-4dff-b15d-c4fc03fae970',
				dev: { remote: true },
			}),
		},
		observability: {
			enabled: true,
		},
	},
});
