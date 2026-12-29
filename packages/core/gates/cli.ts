// `pnpm verify` — docs/05-qa-gates.md §A. Exits non-zero on any violation. No warnings-only mode.
//
// Repo-wide: gate 22 (domain literal) and the CSS budget of gate 17 on the source stylesheet.
// Per locale with a built dist/: gates 1–7, 9–21. Cross-locale: gate 8.
// Each locale must export { locale, siteUrl, siteName, requiredPages } from locales/<code>/site.config.ts.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { loadSnapshot } from '../site/load.ts';
import type { Locale } from '@directory/data/types.ts';
import { extractPage, pathToUrl, type PageRecord } from './extract.ts';
import { foreignPatterns, type ForbiddenPattern } from '@directory/data/copy/foreign.ts';
import { buildOriginMismatch, findHardcodedDomain, gate8, parseHreflangPartners, runGates, type Violation } from './gates.ts';

const root = process.cwd();
const SKIP_DIRS = new Set(['node_modules', 'dist', 'coverage', '.astro', '.git']);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const read = (file: string): string => readFileSync(file, 'utf8');
const gz = (file: string): number => gzipSync(readFileSync(file)).length;

/** The rented domain's label, from SITE_URL (env, else .env.example). Never written down anywhere else. */
function forbiddenLabel(): string {
  const fromEnv = process.env.SITE_URL;
  const fromExample = read(join(root, '.env.example')).match(/^SITE_URL=(\S+)/m)?.[1];
  const siteUrl = fromEnv ?? fromExample;
  if (!siteUrl) throw new Error('SITE_URL missing from env and .env.example');
  return new URL(siteUrl).hostname.split('.')[0]!;
}

const violations: Violation[] = [];
const mismatches: string[] = [];

// --- gate 22 ---------------------------------------------------------------
const SCAN_DIRS = ['packages', 'locales', 'railway'].filter((d) => existsSync(join(root, d)));
// The planning files name the site by its domain. They are not built into any page.
const EXCLUDED = new Set(['.env.example', 'README.md', 'CLAUDE.md', 'BRIEF.md', 'SITE-PROMPT.md', 'PLAN.md', 'AUDIT.md', 'MARC-OK.md', 'REPORT.md', 'BLOCKED.md']);
const rootFiles = readdirSync(root).filter((n) => !EXCLUDED.has(n) && statSync(join(root, n)).isFile());
const scanFiles = [...rootFiles.map((n) => join(root, n)), ...SCAN_DIRS.flatMap((d) => walk(join(root, d)))];
violations.push(...findHardcodedDomain(scanFiles.map((f) => ({ path: relative(root, f), content: read(f) })), forbiddenLabel()));

// --- CSS budget on the source stylesheet (upper bound of the built one) -------
const cssSource = join(root, 'packages/core/styles/site.css');
const cssSourceGz = existsSync(cssSource) ? gz(cssSource) : 0;

// --- per-locale dist ---------------------------------------------------------
const allPages: PageRecord[] = [];
const localesDir = join(root, 'locales');
// Optional locale filter: `node packages/core/gates/cli.ts fr` checks one locale's dist. With no argument every built
// locale is checked, which is what a release build does — gate 8 (hreflang symmetry) is only meaningful across all of them.
const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const built = (existsSync(localesDir) ? readdirSync(localesDir).filter((code) => existsSync(join(localesDir, code, 'dist'))) : []).filter((code) => only.length === 0 || only.includes(code));
if (only.length > 0 && built.length === 0) throw new Error(`no built dist for ${only.join(', ')} — run the locale build first`);

// SITE_URL is a per-service variable carrying that locale's base path (docs/04), but this process imports
// all six configs, so one ambient value cannot describe them. Give each locale its own before its config is
// imported, taken from HREFLANG_PARTNERS — the same map the network needs for hreflang to be correct at all.
// With no partner entry the variable is left untouched, so the "SITE_URL unset, each config uses its own
// default" convention keeps working unchanged.
const partnerRoots = parseHreflangPartners(process.env.HREFLANG_PARTNERS);
const ambientSiteUrl = process.env.SITE_URL;

for (const code of built) {
  const dist = join(localesDir, code, 'dist');
  const partnerRoot = partnerRoots[code as Locale];
  if (partnerRoot !== undefined) process.env.SITE_URL = partnerRoot.replace(/\/+$/, '');
  else if (ambientSiteUrl === undefined) delete process.env.SITE_URL;
  else process.env.SITE_URL = ambientSiteUrl;
  const cfg = (await import(pathToFileURL(join(localesDir, code, 'site.config.ts')).href)) as { locale: Locale; siteUrl: string; siteName: string; requiredPages: string[]; forbiddenPatterns?: ForbiddenPattern[]; config: { open?: boolean; noindex?: string[] } };
  const snapshotFile = join(root, 'data', `creators.${code}.json`);
  if (!existsSync(snapshotFile)) throw new Error(`${code}: dist exists but ${relative(root, snapshotFile)} does not`);
  const { snapshot } = loadSnapshot(code as Locale, join(root, 'data'));
  const suppression = new Set(JSON.parse(read(join(root, 'data/suppression.json'))) as string[]);
  const files = walk(dist);
  const pages = files.filter((f) => f.endsWith('.html')).map((f) => extractPage(read(f), relative(dist, f), cfg.siteUrl));
  // Precondition: a dist built with a different SITE_URL cannot be checked. Skip it rather than emit
  // a page's worth of false gate 7/8/14 violations — and keep it out of allPages so gate 8 stays honest.
  const mismatch = buildOriginMismatch(pages, cfg.siteUrl);
  if (mismatch !== null) {
    mismatches.push(`${code}: ${mismatch}`);
    continue;
  }
  const assets = {
    cssGzipBytes: files.filter((f) => f.endsWith('.css')).reduce((n, f) => n + gz(f), 0),
    jsGzipBytes: files.filter((f) => f.endsWith('.js')).reduce((n, f) => n + gz(f), 0),
  };
  const served = new Set(files.map((f) => pathToUrl(relative(dist, f), cfg.siteUrl)));
  const locs = (xml: string): string[] => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.replace(/&amp;/g, '&'));
  const indexFile = join(dist, 'sitemap-index.xml');
  const children = existsSync(indexFile) ? locs(read(indexFile)) : [];
  const sitemapUrls: string[] = [];
  for (const child of children) {
    const file = join(dist, child.slice(cfg.siteUrl.replace(/\/+$/, '').length + 1));
    if (existsSync(file)) sitemapUrls.push(...locs(read(file)));
    else violations.push({ gate: 14, message: `sitemap-index.xml references ${child}, which is not served` });
  }
  if (!existsSync(indexFile)) violations.push({ gate: 14, message: `${code}: dist has no sitemap-index.xml` });
  violations.push(...runGates({ locale: cfg.locale, siteName: cfg.siteName, pages, snapshot, suppression, assets, siteUrl: cfg.siteUrl, served, sitemapUrls, requiredPages: cfg.requiredPages ?? [], open: cfg.config.open, noindex: cfg.config.noindex, forbidden: [...foreignPatterns(cfg.locale), ...(cfg.forbiddenPatterns ?? [])] }));
  allPages.push(...pages);
  console.log(`${code}: ${pages.length} pages, css ${assets.cssGzipBytes} B gz, js ${assets.jsGzipBytes} B gz`);
}
// A locale whose dist disagrees with its configured SITE_URL was skipped above: reporting its gate
// output would be noise, and gate 8 needs every locale present to judge symmetry at all.
if (mismatches.length > 0) {
  console.error(`\nbuild/verify SITE_URL mismatch in ${mismatches.length} locale(s) — gates not run for them:`);
  for (const m of mismatches) console.error(`  ${m}`);
  console.error('\nAll locales must be built with the SAME SITE_URL, and verify must run with that value.\nSet SITE_URL (and HREFLANG_PARTNERS) in the environment, rebuild every locale, then re-run verify.');
  console.error('Gate 8 (hreflang symmetry) is skipped: it can only judge a complete set of locales.');
} else if (only.length > 0) {
  console.error(`\ngate 8 skipped: a ${only.join('/')}-only run cannot judge hreflang, whose alternates point into the other locales.\nRun \`pnpm verify\` with no locale filter for the network check.`);
} else {
  violations.push(...gate8(allPages));
}
if (cssSourceGz > 14 * 1024) violations.push({ gate: 17, message: `source stylesheet is ${cssSourceGz} bytes gzipped (budget ${14 * 1024})` });

// --- report ------------------------------------------------------------------
const byGate = new Map<number, Violation[]>();
for (const v of violations) byGate.set(v.gate, [...(byGate.get(v.gate) ?? []), v]);
for (const [gate, list] of [...byGate].sort((a, b) => a[0] - b[0])) {
  console.error(`\ngate ${gate}: ${list.length} violation(s)`);
  for (const v of list.slice(0, 25)) console.error(`  ${v.message}`);
  if (list.length > 25) console.error(`  … and ${list.length - 25} more`);
}
console.log(`\nverify: ${built.length - mismatches.length} of ${built.length} locale(s) checked, ${allPages.length} pages, ${scanFiles.length} files scanned for gate 22, stylesheet ${cssSourceGz} B gz — ${violations.length} violation(s)`);
if (ambientSiteUrl === undefined) delete process.env.SITE_URL;
else process.env.SITE_URL = ambientSiteUrl;
process.exit(violations.length === 0 && mismatches.length === 0 ? 0 : 1);
