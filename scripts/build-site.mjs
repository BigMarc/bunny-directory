// One Railway service, six locales, one dist/ (docs/investigations/single-service-deploy.md).
//
// Every locale build reads a single SITE_URL from env, so they run one at a time with the
// right value derived from the origin. Each locale emits a FLAT dist/ (see the comment in
// railway/Caddyfile.router), so nesting it under its prefix is what makes /de/stadt/ resolve.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const LOCALES = ['en', 'de', 'fr', 'es', 'hu', 'cs']; // en first: it owns the root and must not clobber a prefix
const origin = (process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '');
const urlFor = (l) => (l === 'en' ? origin : `${origin}/${l}`);
const partners = LOCALES.map((l) => `${l}:${urlFor(l)}/`).join(',');

const out = 'dist';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

for (const locale of LOCALES) {
  // A missing snapshot is a hard failure in packages/core/site/load.ts. FIXTURES=1 fills it with
  // synthetic creators so the service can boot before the ingest is wired — never for a live index.
  if (!existsSync(join('data', `creators.${locale}.json`))) {
    if (process.env.FIXTURES !== '1') throw new Error(`data/creators.${locale}.json missing — run the ingest, or set FIXTURES=1 for synthetic data`);
    execFileSync('node', ['packages/core/fixtures/cli.ts', locale], { stdio: 'inherit' });
  }

  // SITE_NAME is per locale (docs/06 §C) and each locale's copy.ts already holds its own, so it is
  // never inherited across builds: only an explicit SITE_NAME_DE style override is passed through.
  const env = { ...process.env, SITE_URL: urlFor(locale), HREFLANG_PARTNERS: partners };
  const name = process.env[`SITE_NAME_${locale.toUpperCase()}`];
  if (name) env.SITE_NAME = name;
  else delete env.SITE_NAME;

  execFileSync('pnpm', ['--filter', `./locales/${locale}`, 'build'], { stdio: 'inherit', env });
  cpSync(join('locales', locale, 'dist'), locale === 'en' ? out : join(out, locale), { recursive: true });
}

console.log(`\n[build-site] six locales merged into ${out}/ at ${origin}`);
