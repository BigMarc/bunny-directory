// The run, in prompt 02 order: fetch → merge → suppress → verify-adult → banned-filter → images → score +
// assign-locales (finalise) → emit → hash-diff → trigger. Completeness is scored after images because
// docs/02 §D awards 30 points for a usable image and a usable image is one this run actually processed.
import { LOCALES, isCreatorIndexable, publicRecord, score, type Creator, type Locale } from '@directory/data';
import * as checkmygirls from './adapters/checkmygirls.ts';
import * as hoppybunny from './adapters/hoppybunny.ts';
import { commitManifests, emit, readManifests, shrinkGuard } from './emit.ts';
import { imagesFor, processImages } from './images.ts';
import { log, readJson, serviceFor, triggerRedeploys, writeJson, type Env, type Fetch, type Store } from './io.ts';
import { assignSlug, bannedFilter, finalise, idFor, isValid, keyOf, merge, slugFor, verifyAdult, type Draft, type SlugHistory, type ValidDraft } from './normalise.ts';
import { loadSuppression, suppress, suppressionKey } from './suppress.ts';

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
  const conflicts = new Set<string>();
  for (const [name, adapter] of Object.entries(adapters)) {
    let raws: unknown[] = [];
    try {
      raws = await adapter.fetchRaw(o.env, o.fetchFn);
    } catch (e) {
      log.error(`source ${name} failed: ${(e as Error).message} — continuing without it`);
    }
    let valid = 0;
    const seen = new Set<string>();
    for (const raw of raws) {
      let d: Draft | null = null;
      try {
        d = adapter.toCreator(raw, o.env);
      } catch (e) {
        log.error(`source ${name}: record rejected: ${(e as Error).message}`);
      }
      if (d && isValid(d)) {
        // One source must not resolve conflicting permissions by row order.
        const key = keyOf(d).toLowerCase();
        if (seen.has(key) || d.suppressed) conflicts.add(key);
        seen.add(key);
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
  const suppression = loadSuppression(o.suppressionFile);
  const unsuppressed = suppress(merged, suppression).filter((d) => !suppression.has(suppressionKey(d.platform, d.handle.toLowerCase())));
  stats['dropped.suppressed'] = merged.length - unsuppressed.length;
  const adult = verifyAdult(unsuppressed);
  stats['dropped.unverified'] = unsuppressed.length - adult.length;
  const clean = bannedFilter(adult);
  stats['dropped.banned'] = adult.length - clean.length;

  // Only the consenting source can identify the approved photo, city and checked destinations.
  // A richer second source may supply tags and dates, but cannot inherit those permissions.
  const agreed = new Map(verifyAdult(drafts).filter((d) => d.consent).map((d) => [keyOf(d), d]));
  const history = (await readJson<SlugHistory>(o.store, SLUG_HISTORY_KEY)) ?? {};
  const today = o.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);
  const eligible = clean.flatMap((d) => {
    const source = agreed.get(keyOf(d));
    if (!source || conflicts.has(keyOf(d).toLowerCase()) || !source.last_verified) return [];
    const slug = assignSlug(idFor(source), slugFor(source), history);
    const record = finalise({ ...source, tags: d.tags, first_seen: d.first_seen, last_verified: d.last_verified }, [], slug);
    const creator = publicRecord(record, today);
    if (!creator) return [];
    if (!creator.languages.includes('en')) creator.locales = creator.locales.filter((l) => l !== 'en');
    const images = source.photo_ok === true ? source.image_sources ?? [] : [];
    const primary = images.find((i) => i.primary) ?? images[0];
    return [{ creator, image_sources: primary ? [primary] : [] }];
  });
  stats['dropped.permissionsOrLinks'] = clean.length - eligible.length;
  const { manifest, stats: img } = await processImages(eligible.flatMap((d) => d.image_sources), o.store, o.fetchFn);
  Object.assign(stats, { 'images.processed': img.processed, 'images.skipped': img.skipped, 'images.failed': img.failed });

  const creators = eligible.map(({ creator, image_sources }) => {
    creator.images = imagesFor({ image_sources }, manifest);
    creator.completeness = score(creator);
    return creator;
  });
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
