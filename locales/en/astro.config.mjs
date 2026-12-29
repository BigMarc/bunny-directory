// Static build of the English locale. EN sits at the host root (docs/06 §A), so base is "/" and this is the one build
// that serves host-level files: robots.txt listing every built locale's sitemap index (docs/investigations/
// core-engine-findings.md §1; SeznamBot named for CS, prompts/15) and the Seznam Webmaster verification file when set.
import { defineConfig } from 'astro/config';
import { directoryIntegration } from '@directory/core/site/integration.ts';
import { buildRobotsTxt } from '@directory/core/sitemap/index.ts';
import { llmsTxt } from './legal.ts';
import { site } from './src/site.ts';
import { protectComparison } from './comparison.mjs';

// ponytail: the site model is built here and again inside the page build (two module graphs). Deterministic, so harmless.
const root = new URL(site.config.siteUrl);
const seznam = process.env.SEZNAM_WMT_CODE?.trim();
const extraFiles = [
  { path: 'llms.txt', content: llmsTxt(site) },
  { path: 'robots.txt', content: buildRobotsTxt({ sitemapIndexUrls: Object.values(site.config.partners).map((r) => `${r}sitemap-index.xml`), userAgents: ['*', 'SeznamBot'] }) },
  ...(seznam ? [{ path: `seznam-wmt-${seznam}.txt`, content: seznam }] : []),
];

export default defineConfig({
  site: root.origin,
  base: root.pathname,
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [
    directoryIntegration({ locale: site.config.locale, items: site.sitemap, siteUrl: site.config.siteUrl, today: site.config.today, indexNowKey: site.config.indexNowKey, extraFiles }),
    { name: 'comparison-age-notice', hooks: { 'astro:build:done': protectComparison } },
  ],
});
