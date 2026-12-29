// Static build of the Czech locale. `base` is the URL prefix the router serves us under (docs/06 §A);
// the output stays flat in dist/ (base is a URL prefix, not an output path). Mirrors locales/hu exactly.
import { defineConfig } from 'astro/config';
import { directoryIntegration } from '@directory/core/site/integration.ts';
import { site } from './src/site.ts';

// ponytail: the site model is built here and again inside the page build (two module graphs). Deterministic, so harmless.
const root = new URL(site.config.siteUrl);

export default defineConfig({
  site: root.origin,
  base: root.pathname,
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [directoryIntegration({ locale: site.config.locale, items: site.sitemap, siteUrl: site.config.siteUrl, today: site.config.today, indexNowKey: site.config.indexNowKey })],
});
