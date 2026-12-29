// The run, in prompt 02 order: fetch → merge → suppress → verify-adult → banned-filter → images → score +
// assign-locales (finalise) → emit → hash-diff → trigger. Completeness is scored after images because
// docs/02 §D awards 30 points for a usable image and a usable image is one this run actually processed.
import { LOCALES, isCreatorIndexable, type Creator, type Locale } from '@directory/data';
import * as checkmygirls from './adapters/checkmygirls.ts';
import * as hoppybunny from './adapters/hoppybunny.ts';
import { commitManifests, emit, readManifests, shrinkGuard } from './emit.ts';
import { imagesFor, processImages } from './images.ts';
import { log, readJson, serviceFor, triggerRedeploys, writeJson, type Env, type Fetch, type Store } from './io.ts';
import { assignSlug, bannedFilter, finalise, idFor, isValid, merge, slugFor, verifyAdult, type Draft, type SlugHistory, type ValidDraft } from './normalise.ts';
import { loadSuppression, suppress } from './suppress.ts';

export const SLUG_HISTORY_KEY = 'slug-history.json';
const RAILWAY_PROJECT_ID = '811d434f-32b6-4d4a-853f-0d29b758808d'; // docs/04

export type Adapter = { fetchRaw(env: Env, fetchFn: Fetch): Promise<unknown[]>; toCreator(raw: unknown, env: Env): Draft | null };
export const ADAPTERS: Record<string, Adapter> = { hoppybunny, checkmygirls };

export type RunOptions = { env: Env; fetchFn: Fetch; store: Store; suppressionFile: string; dryRun: boolean };
export type Stats = Record<string, number>;

export async function run(o: RunOptions, adapters: Record<string, Adapter> = ADAPTERS): Promise<{ stats: Stats; changed: Locale[]; creators: Creator[] }> {
  const stats: Stats = {};

  // 1 fetch — a failing source logs and yields []; it never aborts the run.
  const drafts: ValidDraft[] = [];
  for (const [name, adapter] of Object.entries(adapters)) {
    let raws: unknown[] = [];
    try {
      raws = await adapter.fetchRaw(o.env, o.fetchFn);
    } catch (e) {
      log.error(`source ${name} failed: ${(e as Error).message} — continuing without it`);
    }
    let valid = 0;
    for (const raw of raws) {
      let d: Draft | null = null;
      try {
        d = adapter.toCreator(raw, o.env);
      } catch (e) {
        log.error(`source ${name}: record rejected: ${(e as Error).message}`);
      }
      if (d && isValid(d)) {
        drafts.push(d);
        valid++;
      }
    }
    stats[`fetch.${name}.raw`] = raws.length;
    stats[`fetch.${name}.invalid`] = raws.length - valid;
  }

  // 2 merge + the 20 % shrink guard, before anything is written
  const merged = merge(drafts);
  stats.merged = merged.length;
  const previous = await readManifests(o.store);
  const previousTotal = Math.max(-1, ...Object.values(previous).map((m) => m?.total ?? -1));
  shrinkGuard(previousTotal < 0 ? null : previousTotal, merged.length);

  // 3–5 suppress, verify-adult, banned-filter
  const unsuppressed = suppress(merged, loadSuppression(o.suppressionFile));
  stats['dropped.suppressed'] = merged.length - unsuppressed.length;
  const adult = verifyAdult(unsuppressed);
  stats['dropped.unverified'] = unsuppressed.length - adult.length;
  const clean = bannedFilter(adult);
  stats['dropped.banned'] = adult.length - clean.length;

  // 8 images
  const { manifest, stats: img } = await processImages(clean.flatMap((d) => d.image_sources ?? []), o.store, o.fetchFn);
  Object.assign(stats, { 'images.processed': img.processed, 'images.skipped': img.skipped, 'images.failed': img.failed });

  // 6–7 score + locales, with immutable slugs
  const history = (await readJson<SlugHistory>(o.store, SLUG_HISTORY_KEY)) ?? {};
  const creators = clean.map((d) => finalise(d, imagesFor(d, manifest), assignSlug(idFor(d), slugFor(d), history)));
  stats.creators = creators.length;
  stats.indexable = creators.filter(isCreatorIndexable).length;
  stats['locale.none'] = creators.filter((c) => c.locales.length === 0).length;
  for (const l of LOCALES) stats[`locale.${l}`] = creators.filter((c) => c.locales.includes(l)).length;

  // 9–10 emit, hash-diff, trigger; manifests commit only for locales that were (or need not be) redeployed
  const { manifests, changed } = await emit(o.store, creators, merged.length, previous);
  await writeJson(o.store, SLUG_HISTORY_KEY, history);
  const unchanged = LOCALES.filter((l) => !changed.includes(l));
  await commitManifests(o.store, manifests, unchanged);
  const token = o.env.RAILWAY_API_TOKEN;
  const service = o.env.RAILWAY_SERVICE;
  const names = (ls: Locale[]): string => [...new Set(ls.map((l) => serviceFor(l, service)))].join(', ');
  if (changed.length === 0) {
    log.info('no locale changed — nothing to redeploy');
  } else if (o.dryRun || !token) {
    log.info(`${o.dryRun ? 'dry-run' : 'RAILWAY_API_TOKEN unset'}: would redeploy ${names(changed)}`);
    await commitManifests(o.store, manifests, changed);
  } else {
    const cfg = { token, projectId: o.env.RAILWAY_PROJECT_ID ?? RAILWAY_PROJECT_ID, environment: o.env.RAILWAY_ENVIRONMENT ?? 'production', service };
    const triggered = await triggerRedeploys(changed, cfg, o.fetchFn);
    await commitManifests(o.store, manifests, triggered);
    log.info(`redeploy triggered: ${names(triggered) || 'none'}`);
  }
  return { stats, changed, creators };
}
