// UNVERIFIED SCHEMA — github.com/BigMarc/hoppybunny is private (404) and no credentials existed in the prompt 02
// session (no .env, no SOURCE_HOPPYBUNNY_* in the environment). Built against adapters/__fixtures__/hoppybunny.sample.json,
// which ASSUMES the export emits the normalised Creator fields (docs/investigations/source-schemas.md §Source A).
// Remove this banner only after a real payload replaced the fixture and the tests still pass.
import type { Creator } from '@directory/data';
import { fetchWithRetry, log, type Env, type Fetch } from '../io.ts';
import { canonicalTags, cleanText, isoCountry, isoDate, isoLanguages, platformOf, socialsOf, str, strings, type Draft } from '../normalise.ts';

const PLATFORMS = new Set(['onlyfans', 'fansly', 'other']);
const ACTIVITY = new Set(['online', 'recent', 'unknown']);

export async function fetchRaw(env: Env, fetchFn: Fetch): Promise<unknown[]> {
  const repo = env.SOURCE_HOPPYBUNNY_REPO;
  const token = env.SOURCE_HOPPYBUNNY_TOKEN;
  if (!repo || !token) {
    log.error('source hoppybunny skipped: SOURCE_HOPPYBUNNY_REPO and/or SOURCE_HOPPYBUNNY_TOKEN missing');
    return [];
  }
  // For GitHub: the raw.githubusercontent.com URL of the export, or the Contents API URL (the Accept header asks for raw).
  const res = await fetchWithRetry(repo, { headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github.raw, application/json' } }, fetchFn);
  const json = (await res.json()) as unknown;
  const list = Array.isArray(json) ? json : (json as { creators?: unknown } | null)?.creators;
  if (!Array.isArray(list)) throw new Error(`${repo}: expected a JSON array or {"creators":[…]}`);
  return list;
}

export function toCreator(raw: unknown): Draft | null {
  const r = (raw ?? {}) as Record<string, unknown>;
  const handle = str(r.handle) ?? str(r.username);
  if (!handle) return null;
  const l = (r.links ?? {}) as Record<string, unknown>;
  const links: Creator['links'] = {};
  for (const k of ['free', 'trial', 'vip'] as const) {
    const url = str(l[k]);
    if (url) links[k] = url;
  }
  const socials = socialsOf(l.socials);
  if (socials.length) links.socials = socials;
  const platform = str(r.platform);
  const source = str(r.verification_source);
  const activity = str(r.activity);
  return {
    name: str(r.name),
    handle,
    platform: platform && PLATFORMS.has(platform) ? (platform as Creator['platform']) : platformOf(links.free ?? links.trial ?? links.vip),
    ...(r.verified_adult === true && source ? { verified_adult: true as const, verification_source: source } : {}),
    bio: cleanText(r.bio),
    city: str(r.city),
    country: isoCountry(r.country),
    languages: isoLanguages(r.languages),
    tags: canonicalTags(r.tags),
    links,
    image_sources: strings(r.images).map((url, i) => ({ url, primary: i === 0 })),
    activity: activity && ACTIVITY.has(activity) ? (activity as Creator['activity']) : undefined,
    first_seen: isoDate(r.first_seen),
    last_verified: isoDate(r.last_verified),
    // docs/01: the agency roster is the `global: true` set. Flip the default if the export carries a per-record flag.
    global: typeof r.global === 'boolean' ? r.global : true,
  };
}
