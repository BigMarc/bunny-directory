// locales/<code> holds configuration and copy only (docs/01). All page logic lives in packages/core.
import { defineConfig } from 'astro/config';
import { directoryIntegration } from '@directory/core/site/integration.ts';
import { site } from './src/site.ts';

const { siteUrl, today, indexNowKey } = site.config;
const url = new URL(siteUrl);

export default defineConfig({
  site: url.origin,
  base: url.pathname, // '/de' — the router proxies /de/* to this service (docs/04)
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'never' }, // one cacheable stylesheet across the whole crawl, same as the HU reference
  devToolbar: { enabled: false },
  integrations: [directoryIntegration({ locale: site.config.locale, items: site.sitemap, siteUrl, today, indexNowKey })],
});
