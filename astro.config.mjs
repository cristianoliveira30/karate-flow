// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Public address, used by canonical links, the sitemap and link previews. SITE_URL changes it at build time.
  site: process.env.SITE_URL || 'https://thekarateflow.com',
  i18n: {
    locales: ['en', 'pt'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
