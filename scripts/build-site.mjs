// One Railway service, six locales, one dist/ (docs/investigations/single-service-deploy.md).
//
// Every locale build reads a single SITE_URL from env, so they run one at a time with the
// right value derived from the origin. Each locale emits a FLAT dist/ (see the comment in
// railway/Caddyfile.router), so nesting it under its prefix is what makes /de/stadt/ resolve.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { loadSnapshot } from '../packages/core/site/load.ts';
import { LOCAL_HOST } from '../packages/core/site/organization.ts';
import { WIDTHS } from '../packages/core/images/picture.ts';

// pnpm runs Astro from the locale directory. Use the same snapshot for its HTML and our images.
if (process.env.SNAPSHOT_DIR) process.env.SNAPSHOT_DIR = resolve(process.env.SNAPSHOT_DIR);
const data = process.env.SNAPSHOT_DIR ?? 'data';

// Snapshots are not in git, so the build is where the roster is pulled. RAILWAY_API_TOKEN is deliberately
// absent from this service: with it set, an ingest running inside the build would redeploy the service it is
// building, forever. Data therefore refreshes on deploy — a cron service is what makes it refresh on a clock.
if (process.env.FIXTURES !== '1' && !process.env.SNAPSHOT_DIR && (process.env.SOURCE_HOPPYBUNNY_TOKEN || process.env.SOURCE_CHECKMYGIRLS_API)) {
  execFileSync('node', ['packages/ingest/cli.ts'], { stdio: 'inherit', env: { ...process.env, RAILWAY_API_TOKEN: '' } });
}

// English only since 2026-12-29 (PLAN.md §3). LOCALES=en,de,… brings one back once its texts are rewritten.
// en must come first: it owns the root and must not clobber a prefix.
const ALL = (process.env.LOCALES ?? 'en').split(',').map((l) => l.trim());
const origin = (process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '');
const urlFor = (l) => (l === 'en' ? origin : `${origin}/${l}`);

// A locale with no creators has nothing to rank for: its hubs are all empty, and its magazine links
// at city and category pages the build would not serve (gate 18). Skip it entirely rather than ship a
// hollow tree. EN always builds — it owns the root, robots.txt and the host-level files.
const count = (l) => (existsSync(join(data, `creators.${l}.json`)) ? JSON.parse(readFileSync(join(data, `creators.${l}.json`), 'utf8')).length : 0);
const LOCALES = ALL.filter((l) => l === 'en' || count(l) > 0 || process.env.FIXTURES === '1');
const skipped = ALL.filter((l) => !LOCALES.includes(l));
if (skipped.length) console.log(`[build-site] skipping ${skipped.join(', ')}: no creators in this snapshot`);

// hreflang names only the locales that are actually built (locales/<code>/site.config.ts partners()).
const partners = LOCALES.map((l) => `${l}:${urlFor(l)}/`).join(',');

const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const locale of LOCALES) {
  // A missing snapshot is a hard failure in packages/core/site/load.ts. FIXTURES=1 fills it with
  // synthetic creators so the service can boot before the ingest is wired — never for a live index.
  if (!existsSync(join(data, `creators.${locale}.json`))) {
    if (process.env.SNAPSHOT_DIR || process.env.FIXTURES !== '1') throw new Error(`${data}/creators.${locale}.json missing — run the ingest, or set FIXTURES=1 for synthetic data`);
    execFileSync('node', ['packages/core/fixtures/cli.ts', locale], { stdio: 'inherit' });
  }

  // The image cache also holds private source URLs and old renditions. Ship only a visible primary photo.
  const { snapshot } = loadSnapshot(locale);
  if (!process.env.IMAGE_BASE_URL) for (const creator of snapshot) {
    const photo = creator.images.find((i) => i.primary) ?? creator.images[0];
    if (!photo) continue;
    const source = creator.verification_source.startsWith('fixture:') ? 'packages/core/fixtures/images' : join(data, 'images');
    for (const width of WIDTHS) for (const ext of ['avif', 'webp']) {
      const file = `${photo.hash}-${width}.${ext}`;
      const dest = join(out, 'img', file);
      if (!existsSync(dest)) cpSync(join(source, file), dest);
    }
  }

  // SITE_NAME is per locale (docs/06 §C) and each locale's copy.ts already holds its own, so it is
  // never inherited across builds: only an explicit SITE_NAME_DE style override is passed through.
  const env = { ...process.env, SITE_URL: urlFor(locale), HREFLANG_PARTNERS: partners };
  const name = process.env[`SITE_NAME_${locale.toUpperCase()}`];
  if (name) env.SITE_NAME = name;
  else delete env.SITE_NAME;

  execFileSync('pnpm', ['--filter', `./locales/${locale}`, 'build'], { stdio: 'inherit', env });
  // Keep the build diff and private hash manifest in the locale build, outside the served tree.
  cpSync(join('locales', locale, 'dist'), locale === 'en' ? out : join(out, locale), {
    recursive: true, filter: (file) => !['_manifest.json', '_indexnow.json'].includes(basename(file)),
  });
}

// Docker also copies the raw cache into /srv/img. Refuse a public build that would bypass the allowlist.
if (!LOCAL_HOST.test(new URL(origin).hostname) && existsSync('data/images') &&
    readdirSync('data/images').some((file) => !existsSync(join(out, 'img', file)))) {
  throw new Error('Public packaging would expose private cache files. Serve only dist/img.');
}

console.log(`\n[build-site] ${LOCALES.join(', ')} merged into ${out}/ at ${origin}`);
