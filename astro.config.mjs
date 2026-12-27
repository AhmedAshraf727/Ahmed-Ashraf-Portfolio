import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Defaults match the current GitHub Pages address. For a custom domain, set
// SITE_URL=https://example.com and BASE_PATH=/ when building.
const site = process.env.SITE_URL ?? 'https://ahmedashraf727.github.io';
const base = process.env.BASE_PATH ?? '/Ahmed-Ashraf-Portfolio';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
