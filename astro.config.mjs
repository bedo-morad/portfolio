import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Absolute production origin. Canonical URLs, Open Graph URLs, and the
  // sitemap all derive from this, so it must match the deployed host exactly.
  site: 'https://abdalrahman.tech',
  output: 'static',
  outDir: './dist',
  trailingSlash: 'always',
  // Retain HTML-aware whitespace handling rather than Astro 7's JSX default.
  compressHTML: true,
  integrations: [sitemap()],
});
