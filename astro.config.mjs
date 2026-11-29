// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
const site = new URL(process.env.SITE_URL ?? 'https://cetakin.id').href;

export default defineConfig({
	site,
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});
