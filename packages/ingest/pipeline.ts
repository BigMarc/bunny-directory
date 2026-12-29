// The run, in prompt 02 order: fetch → merge → suppress → verify-adult → banned-filter → images → score +
// assign-locales (finalise) → emit → hash-diff → trigger. Completeness is scored after images because
// docs/02 §D awards 30 points for a usable image and a usable image is one this run actually processed.
import { LOCALES, containsBannedPattern, isCreatorIndexable, publicRecord, score, type Creator, type Locale } from '@directory/data';
import * as checkmygirls from './adapters/checkmygirls.ts';
import * as hoppybunny from './adapters/hoppybunny.ts';
import { commitManifests, emit, readManifests, shrinkGuard } from './emit.ts';
import { imagesFor, processImages } from './images.ts';
import { log, readJson, serviceFor, triggerRedeploys, writeJson, type Env, type Fetch, type Store } from './io.ts';
import { assignSlug, bannedFilter, finalise, idFor, isValid, keyOf, merge, slugFor, verifyAdult, type Draft, type SlugHistory, type ValidDraft } from './normalise.ts';
import { loadSuppression, suppress } from './suppress.ts';

export const SLUG_HISTORY_KEY = 'slug-history.json';
const RAILWAY_PROJECT_ID = '811d434f-32b6-4d4a-853f-0d29b758808d'; // docs/04

export type Adapter = { fetchRaw(env: Env, fetchFn: Fetch): Promise<unknown[]>; toCreator(raw: unknown, env: Env): Draft | null };
export const ADAPTERS: Record<string, Adapter> = { hoppybunny, checkmygirls };

export type RunOptions = { env: Env; fetchFn: Fetch; store: Store; suppressionFile: string; dryRun: boolean };
export type Stats = Record<string, number>;

// Check the evidence before an adapter's date prefix or tag whitelist can hide a contradiction.
function validDate(value: unknown): boolean {
  return typeof value === 'string' && /^\d{4}-\d\d-\d\d(?:T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d))?$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value.slice(0, 10)).toISOString().startsWith(value.slice(0, 10));
}

export async function run(o: RunOptions, adapters: Record<string, Adapter> = ADAPTERS): Promise<{ stats: Stats; changed: Locale[]; creators: Creator[] }> {
  const stats: Stats = {};

  // 1 fetch — a failing source logs and yields []; it never aborts the run.
  const drafts: ValidDraft[] = [];
  const conflicts = new Set<string>();
  const inactive = new Set<string>();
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
        const withdrawn = hoppybunny.inactiveKey(raw);
        if (withdrawn) inactive.add(withdrawn);
      } catch (e) {
        log.error(`source ${name}: record rejected: ${(e as Error).message}`);
      }
      if (d && isValid(d)) {
        // One source must not resolve conflicting permissions by row order.
        const key = keyOf(d).toLowerCase();
        const row = (raw ?? {}) as Partial<hoppybunny.BinkSyncRecord & checkmygirls.CheckMyGirlsRecord>;
        const tags = [row.tags, row.creatorTags, row.hairColor, row.vibe, row.build].flat().join('|');
        if (seen.has(key) || d.suppressed || row.active === false ||
            (row.age != null && (!Number.isInteger(row.age) || row.age < 18)) ||
            [row.listingConsentAt, row.sourceUpdatedAt, row.createdAt, row.updatedAt].some((v) => v != null && !validDate(v)) ||
            LOCALES.some((l) => containsBannedPattern(tags, l))) conflicts.add(key);
        seen.add(key);
        drafts.push(row.linksCheckedAt != null && !validDate(row.linksCheckedAt) ? { ...d, links_checked: undefined } : d);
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
  // The guard detects missing rows. Explicitly deactivated accounts are still present in the export.
  const total = new Set([...merged.map((d) => keyOf(d).toLowerCase()), ...inactive]).size;
  shrinkGuard(previousTotal < 0 ? null : previousTotal, total);

  // 3–5 suppress, verify-adult, banned-filter
  const suppression = loadSuppression(o.suppressionFile);
  const unsuppressed = suppress(merged, suppression).filter((d) => !inactive.has(keyOf(d).toLowerCase()));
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
    creator.locales = creator.locales.filter((l) => creator.languages.includes(l));
    if (!creator.locales.length) return [];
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
  const { manifests, changed } = await emit(o.store, creators, total, previous);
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
