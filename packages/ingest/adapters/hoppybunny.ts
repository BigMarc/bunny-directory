// Source A — the CheckMyGirls / HoppyBunny master roster, read through its purpose-built export.
//
// Schema VERIFIED 2026-09-11 against the live payload of GET /api/bink-sync (7 published creators).
// Contract and the decisions it forces: docs/investigations/source-schemas.md, "Source A — hoppybunny:
// REAL schema confirmed". The endpoint is read-only, fail-closed on a shared secret, and sends
// `WHERE status = 'published'` with no paging — what it returns is the whole roster.
//
// Sources A and B are one system. This is the sanctioned export; checkmygirls.ts reads the same records
// off the public page for the hairColor / vibe / build columns the export omits. merge() joins the two
// on platform+handle, so the handle derivation below has to agree with that adapter's `username`.
import type { Creator } from '@directory/data';
import { fetchWithRetry, log, type Env, type Fetch } from '../io.ts';
import { activityOf, adultVerification, canonicalTags, cleanText, handleFromUrl, isoCountry, isoDate, languageCodes, permissionsOf, platformOf, str, strings, type Draft } from '../normalise.ts';

type OutImage = { url: string; alt: string; sortOrder: number; sourceKey: string };
type OutDestination = { type: string; url: string; isPrimary: boolean; sortOrder: number; sourceKey: string };

/** `buildMatchPayload` in the roster's lib/match-sync-out.ts. Every key observed on all 7 records. */
export type BinkSyncRecord = {
  sourceId: string;
  slug: string;
  displayName: string;
  bio: string;
  age: number | null; // always null — the roster does not export ages
  country: string;
  city: string;
  languages: string[]; // display names: "English"
  tags: string[]; // creator_tags
  hairColor?: string; // added to the export 2026-09-11; absent on older payloads
  vibe?: string;
  build?: string;
  priority: number;
  verified: boolean; // a site badge, NOT an age check — see adultVerification()
  featured: boolean;
  promoted: boolean;
  activityStatus: string;
  active: boolean; // published && activityStatus !== 'offline'
  images: OutImage[];
  destinations: OutDestination[];
  sourceUpdatedAt: string | null;
  // Not in the export yet. Until the roster sends them, no creator renders (PLAN.md question 4).
  listingConsentAt?: string; // ISO date the creator agreed to be listed on this site
  showCity?: boolean;
  showPhoto?: boolean;
  linksCheckedAt?: string; // ISO date someone last opened every destination
};

export async function fetchRaw(env: Env, fetchFn: Fetch): Promise<unknown[]> {
  const endpoint = env.SOURCE_HOPPYBUNNY_REPO;
  const token = env.SOURCE_HOPPYBUNNY_TOKEN;
  if (!endpoint || !token) {
    log.error('source hoppybunny skipped: SOURCE_HOPPYBUNNY_REPO and/or SOURCE_HOPPYBUNNY_TOKEN missing');
    return [];
  }
  // The endpoint accepts either header; x-bink-sync-secret is the documented one.
  const res = await fetchWithRetry(endpoint, { headers: { 'x-bink-sync-secret': token, authorization: `Bearer ${token}`, accept: 'application/json' } }, fetchFn);
  const json = (await res.json()) as unknown;
  const list = Array.isArray(json) ? json : (json as { creators?: unknown } | null)?.creators;
  if (!Array.isArray(list)) throw new Error(`${endpoint}: expected a JSON array or {"creators":[…]}`);
  return list;
}

/** `paid` → the paid page, `free` → a trial when the URL says so, `social:<id>` → a social profile. */
function linksOf(destinations: OutDestination[]): Creator['links'] {
  const links: Creator['links'] = {};
  const socials: { platform: string; url: string }[] = [];
  for (const d of [...destinations].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))) {
    const url = str(d?.url);
    const key = str(d?.sourceKey);
    if (url === undefined || key === undefined) continue;
    if (key === 'paid') links.vip ??= url;
    else if (key === 'free') links[url.includes('/trial/') ? 'trial' : 'free'] ??= url;
    else if (key.startsWith('social:')) socials.push({ platform: str(d.type) ?? 'external', url });
  }
  if (socials.length) links.socials = socials;
  return links;
}

// A deliberate takedown is evidence the account is gone, even if a duplicate row still says active.
export function inactiveKey(raw: unknown): string | undefined {
  const r = raw as Partial<BinkSyncRecord> | null;
  if (r?.active !== false || !Array.isArray(r.destinations)) return undefined;
  const links = linksOf(r.destinations);
  const url = links.vip ?? links.trial ?? links.free;
  const handle = handleFromUrl(url);
  const platform = platformOf(url);
  return handle && platform !== 'other' ? `${platform}:${handle}` : undefined;
}

export function toCreator(raw: unknown, env: Env): Draft | null {
  const r = (raw ?? {}) as Partial<BinkSyncRecord>;
  // `active` is the roster's own published-and-not-offline flag. Drafts are never sent at all, so a
  // false here means the creator was deliberately taken down: drop rather than render a dead page.
  if (r.active === false) return null;

  const links = linksOf(Array.isArray(r.destinations) ? r.destinations : []);
  const handle = handleFromUrl(links.vip ?? links.trial ?? links.free) ?? str(r.slug);
  if (handle === undefined) return null;

  const images = (Array.isArray(r.images) ? r.images : [])
    .filter((i) => str(i?.url) !== undefined)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((i, idx) => ({ url: i.url, primary: idx === 0 }));

  const platform = platformOf(links.vip ?? links.trial ?? links.free);
  return {
    name: str(r.displayName),
    handle,
    platform,
    ...adultVerification(r.verified, platform, env),
    ...permissionsOf(r),
    bio: cleanText(r.bio),
    city: str(r.city),
    country: isoCountry(r.country),
    languages: languageCodes(r.languages, `hoppybunny @${handle}`),
    // hair/vibe/build are separate columns on the roster, not tags. Older payloads omit them entirely and
    // the taxonomy then has to come from checkmygirls.ts via merge(); canonicalTags drops the blanks.
    tags: canonicalTags([...strings(r.tags), r.hairColor, r.vibe, r.build]),
    links,
    image_sources: images,
    activity: activityOf(r.activityStatus),
    // The export carries no created-at: only sourceUpdatedAt. finalise() falls back to last_verified,
    // so /new/ orders by when the roster last touched the record, not by when it first appeared.
    first_seen: undefined,
    last_verified: isoDate(r.sourceUpdatedAt),
    // docs/01: the agency roster is the `global: true` set. This export is exactly that roster, but it
    // carries no per-record flag, so locale assignment falls to country + languages (normalise.ts).
    global: false,
  };
}
