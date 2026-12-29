// The only I/O in the site layer: read the ingest snapshot and the suppression list for one locale.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { sha256 } from '@directory/data/hash.ts';
import { containsBannedPattern } from '@directory/data/index-gates.ts';
import { publicRecord } from '@directory/data/public-record.ts';
import type { Creator, Locale } from '@directory/data/types.ts';
import { LOCAL_HOST } from './organization.ts';

/** The workspace root (pnpm-workspace.yaml), walking up from cwd. Not import.meta.url: Astro bundles this file into dist/chunks. */
export function workspaceRoot(start = process.cwd()): string {
  let dir = start;
  while (!existsSync(join(dir, 'pnpm-workspace.yaml'))) {
    const parent = dirname(dir);
    if (parent === dir) throw new Error(`no pnpm-workspace.yaml above ${start}`);
    dir = parent;
  }
  return dir;
}

export function loadSnapshot(locale: Locale, dataDir = process.env.SNAPSHOT_DIR ?? join(workspaceRoot(), 'data')): { snapshot: Creator[]; suppression: Set<string> } {
  const file = join(dataDir, `creators.${locale}.json`);
  if (!existsSync(file)) throw new Error(`snapshot ${file} does not exist — run the ingest (or \`node packages/core/fixtures/cli.ts ${locale}\` for a synthetic one)`);
  const today = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
  const records = JSON.parse(readFileSync(file, 'utf8')) as Creator[];
  if (!LOCAL_HOST.test(new URL(process.env.SITE_URL ?? 'http://localhost').hostname) &&
      (process.env.FIXTURES === '1' || records.some((c) => /^fixture:/.test(c.verification_source)))) {
    throw new Error('Synthetic listings are only allowed in a local preview');
  }
  // An alternate snapshot must never displace the permanent removal list.
  const permanent = join(workspaceRoot(), 'data/suppression.json');
  const extra = join(dataDir, 'suppression.json');
  const suppression = new Set<string>();
  for (const path of new Set([permanent, ...(existsSync(extra) ? [extra] : [])])) {
    const hashes = JSON.parse(readFileSync(path, 'utf8')) as unknown;
    if (!Array.isArray(hashes) || hashes.some((h) => !/^[a-f0-9]{64}$/.test(h))) throw new Error(`Invalid suppression list: ${path}`);
    for (const hash of hashes) suppression.add(hash);
  }
  const snapshot: Creator[] = [];
  const seen = new Set<string>();
  for (const c of records) {
    if (c.tags.some((tag) => containsBannedPattern(tag, locale))) throw new Error('Prohibited tag in creator snapshot');
    // Two rows could disagree on consent. Never pick a winner by snapshot order.
    for (const key of [`id:${c.id}`, `slug:${c.slug}`, `${c.platform}:${c.handle.toLowerCase()}`]) {
      if (seen.has(key)) throw new Error('Duplicate creator identity in snapshot');
      seen.add(key);
    }
    if (locale === 'en' && c.slug === 'management') throw new Error('Creator slug conflicts with the management page');
    if (!Array.isArray(c.locales) || !c.locales.includes(locale) || !Array.isArray(c.languages) || (locale === 'en' && !c.languages.includes('en'))) continue;
    if ([c.handle, c.handle.toLowerCase()].some((h) => suppression.has(sha256(`${c.platform}:${h}`)))) continue;
    const record = publicRecord(c, today);
    if (!record) continue;
    if (process.env.FIXTURES === '1' && !record.verification_source.startsWith('fixture:')) throw new Error('Expected only synthetic listings in fixture mode');
    snapshot.push(record);
  }
  return { snapshot, suppression };
}
