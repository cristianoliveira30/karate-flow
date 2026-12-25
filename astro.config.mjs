// @ts-check
import { defineConfig } from 'astro/config';

if (!process.env.SITE_URL) console.warn('SITE_URL not set: canonical links and the sitemap point to http://localhost:8080');

export default defineConfig({
  // Public address, used by canonical links, the sitemap and link previews. Set SITE_URL at build time once there is a domain.
  site: process.env.SITE_URL || 'http://localhost:8080',
  i18n: {
    locales: ['en', 'pt'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
