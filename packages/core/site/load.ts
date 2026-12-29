// The only I/O in the site layer: read the ingest snapshot and the suppression list for one locale.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { publicRecord } from '@directory/data/public-record.ts';
import type { Creator, Locale } from '@directory/data/types.ts';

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
  const today = process.env.BUILD_DATE ?? new Date().toISOString();
  // Everything a page or a gate sees goes through publicRecord first, so a city or photo without permission never reaches a template.
  const snapshot = (JSON.parse(readFileSync(file, 'utf8')) as Creator[]).flatMap((c) => publicRecord(c, today) ?? []);
  const suppressionFile = join(dataDir, 'suppression.json');
  const suppression = new Set(existsSync(suppressionFile) ? (JSON.parse(readFileSync(suppressionFile, 'utf8')) as string[]) : []);
  return { snapshot, suppression };
}
