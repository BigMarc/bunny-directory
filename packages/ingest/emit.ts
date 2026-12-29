// Prompt 02 stages 9–10: per-locale snapshot + manifest with per-entity content hashes, hash-diff.
// Snapshots are written by emit(); manifests only by commitManifests() AFTER the redeploy trigger succeeded,
// so a failed trigger is retried by the next run's diff instead of being lost.
import { LOCALES, sha256, sortCreators, type Creator, type Locale } from '@directory/data';
import { readJson, writeJson, type Store } from './io.ts';

export type Manifest = { hash: string; total: number; entities: Record<string, string> };
export type Manifests = Record<Locale, Manifest>;
export const snapshotKey = (locale: Locale): string => `creators.${locale}.json`;
export const manifestKey = (locale: Locale): string => `manifest.${locale}.json`;

export const entityHash = (c: Creator): string => sha256(JSON.stringify(c));

export function buildManifest(creators: Creator[], total: number): Manifest {
  const entities = Object.fromEntries(creators.map((c) => [c.id, entityHash(c)] as const).sort(([a], [b]) => a.localeCompare(b)));
  const hash = sha256(Object.entries(entities).map(([id, h]) => `${id}:${h}`).join('\n'));
  return { hash, total, entities };
}

/** Never write an empty snapshot over a good one: >20 % fewer merged records than last run aborts before any write. */
export function shrinkGuard(previousTotal: number | null, total: number): void {
  if (previousTotal !== null && previousTotal > 0 && total < previousTotal * 0.8) {
    throw new Error(`merged set shrank from ${previousTotal} to ${total} (more than 20%) — aborting, snapshots untouched`);
  }
}

export const readManifests = async (store: Store): Promise<Partial<Manifests>> =>
  Object.fromEntries(await Promise.all(LOCALES.map(async (l) => [l, (await readJson<Manifest>(store, manifestKey(l))) ?? undefined] as const)));

/** Writes the six snapshots; returns the new manifests and the locales whose aggregate hash changed. */
export async function emit(store: Store, creators: Creator[], total: number, previous: Partial<Manifests>): Promise<{ manifests: Manifests; changed: Locale[] }> {
  const changed: Locale[] = [];
  const manifests = {} as Manifests;
  for (const locale of LOCALES) {
    const snapshot = sortCreators(creators.filter((c) => c.locales.includes(locale)));
    manifests[locale] = buildManifest(snapshot, total);
    await writeJson(store, snapshotKey(locale), snapshot);
    if (previous[locale]?.hash !== manifests[locale].hash) changed.push(locale);
  }
  return { manifests, changed };
}

export async function commitManifests(store: Store, manifests: Manifests, locales: readonly Locale[]): Promise<void> {
  for (const locale of locales) await writeJson(store, manifestKey(locale), manifests[locale]);
}
