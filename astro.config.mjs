// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Ganti `site` dengan domain asli sebelum deploy (dipakai untuk sitemap & meta OG).
export default defineConfig({
  site: 'https://meldandco.id',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
