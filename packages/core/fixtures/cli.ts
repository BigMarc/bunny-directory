// `node packages/core/fixtures/cli.ts hu [count]` → data/creators.hu.json (synthetic; see snapshot.ts).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fixtureSnapshot, type FixtureLocale } from './snapshot.ts';

const locale = (process.argv[2] ?? 'hu') as FixtureLocale;
const count = Number(process.argv[3] ?? 48);
const dir = fileURLToPath(new URL('../../../data/', import.meta.url));
mkdirSync(dir, { recursive: true });
const file = join(dir, `creators.${locale}.json`);
const snapshot = fixtureSnapshot(locale, count);
writeFileSync(file, JSON.stringify(snapshot, null, 2));
console.log(`${file}: ${snapshot.length} synthetic creators (fixture, not production data)`);
