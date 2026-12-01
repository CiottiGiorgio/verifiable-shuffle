import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

export default defineConfig({
	plugins: [
		sveltekit({ adapter: adapter() }),
		nodePolyfills({
			globals: {
				Buffer: true
			},
			exclude: ['module']
		})
	]
});
