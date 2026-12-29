// pnpm ingest [--dry-run]
// --dry-run: fixtures only, no network, output under data/dry-run/, no redeploy.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirStore, log, openStore, type Env, type Fetch } from './io.ts';
import { run } from './pipeline.ts';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const fixtures = join(here, 'adapters', '__fixtures__');
const dryRun = process.argv.includes('--dry-run');

/** file: URLs are fixtures; every other URL is an image. Nothing else may touch the network in a dry run. */
const fixtureFetch: Fetch = async (url) =>
  url.startsWith('file:')
    ? new Response(readFileSync(fileURLToPath(url)))
    : new Response(readFileSync(join(fixtures, 'image.jpg')), { headers: { 'content-type': 'image/jpeg' } });

const env: Env = dryRun
  ? {
      SOURCE_HOPPYBUNNY_REPO: pathToFileURL(join(fixtures, 'hoppybunny.sample.json')).href,
      SOURCE_HOPPYBUNNY_TOKEN: 'fixture',
      SOURCE_CHECKMYGIRLS_API: pathToFileURL(join(fixtures, 'checkmygirls.sample.json')).href,
    }
  : process.env;

const store = dryRun
  ? dirStore(join(root, 'data', 'dry-run'))
  : openStore(process.env.SNAPSHOT_BUCKET_URL || join(root, 'data'), process.env.SNAPSHOT_BUCKET_KEY ?? '', fetch);

try {
  const { stats, changed } = await run({ env, fetchFn: dryRun ? fixtureFetch : fetch, store, suppressionFile: join(root, 'data', 'suppression.json'), dryRun });
  const width = Math.max(...Object.keys(stats).map((k) => k.length));
  for (const [k, v] of Object.entries(stats)) console.log(`  ${k.padEnd(width)}  ${v}`);
  console.log(`changed locales: ${changed.join(', ') || 'none'}`);
} catch (e) {
  log.error((e as Error).message);
  process.exit(1);
}
