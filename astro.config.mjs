// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// mountainino.github.io with custom apex domain: served at the root, no `base`.
export default defineConfig({
  site: 'https://mountainin.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
