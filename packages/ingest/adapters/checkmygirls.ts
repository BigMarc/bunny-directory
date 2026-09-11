// Source B — checkmygirls.com → creator.bink.bio (own stack). Schema VERIFIED 2026-09-10 from a live payload,
// see docs/investigations/source-schemas.md. No JSON API exists: without SOURCE_CHECKMYGIRLS_API this reads the
// Next.js RSC flight payload of the canonical host — literal JSON, but a Next.js internal. It says so at runtime.
import { fold, type Creator } from '@directory/data';
import { fetchWithRetry, log, type Env, type Fetch } from '../io.ts';
import { canonicalTags, cleanText, isoCountry, isoDate, platformOf, socialsOf, str, strings, type Draft } from '../normalise.ts';

export const ORIGIN = 'https://creator.bink.bio';

/** Observed keys only; the rest of the 36 are ignored. */
export type CheckMyGirlsRecord = {
  name: string;
  username: string;
  bio: string;
  paidOfUrl: string;
  freeOfUrl: string;
  country: string;
  city: string;
  languages: string[]; // display names: "English"
  creatorTags: string[];
  build: string;
  hairColor: string;
  vibe: string;
  activityStatus: 'online' | 'recently_active' | '' | string;
  verified: boolean;
  status: 'published' | string;
  syncSource: string;
  createdAt: string;
  updatedAt: string;
  socialLinks: unknown[]; // never observed non-empty — shape UNVERIFIED
  images: { id: string; sortOrder: number; fullWidth: number; fullHeight: number }[];
};

const LANGUAGE_CODES: Record<string, string> = {
  english: 'en', german: 'de', deutsch: 'de', french: 'fr', francais: 'fr', spanish: 'es', espanol: 'es', hungarian: 'hu', magyar: 'hu',
  czech: 'cs', cestina: 'cs', slovak: 'sk', italian: 'it', portuguese: 'pt', russian: 'ru', polish: 'pl', dutch: 'nl', ukrainian: 'uk',
  romanian: 'ro', turkish: 'tr',
};
const ACTIVITY: Record<string, Creator['activity']> = { online: 'online', recently_active: 'recent' };

/** The `creators` prop out of an RSC flight payload (or the HTML that embeds it): balanced-bracket JSON extraction. */
export function extractCreators(flight: string): unknown[] {
  const at = flight.indexOf('"creators":[{');
  if (at < 0) throw new Error('RSC payload has no "creators" prop — bink.bio changed shape');
  const start = flight.indexOf('[', at);
  let depth = 0;
  for (let i = start; i < flight.length; i++) {
    const ch = flight[i];
    if (ch === '"') {
      for (i++; i < flight.length && flight[i] !== '"'; i++) if (flight[i] === '\\') i++;
      continue;
    }
    if (ch === '[') depth++;
    else if (ch === ']' && --depth === 0) return JSON.parse(flight.slice(start, i + 1)) as unknown[];
  }
  throw new Error('unbalanced "creators" array in RSC payload');
}

const asList = (json: unknown, from: string): unknown[] => {
  const list = Array.isArray(json) ? json : (json as { creators?: unknown } | null)?.creators;
  if (!Array.isArray(list)) throw new Error(`${from}: expected a JSON array or {"creators":[…]}`);
  return list;
};

export async function fetchRaw(env: Env, fetchFn: Fetch): Promise<unknown[]> {
  const api = env.SOURCE_CHECKMYGIRLS_API;
  if (api) {
    const headers: Record<string, string> = env.SOURCE_CHECKMYGIRLS_TOKEN ? { authorization: `Bearer ${env.SOURCE_CHECKMYGIRLS_TOKEN}` } : {};
    return asList(await (await fetchWithRetry(api, { headers }, fetchFn)).json(), api);
  }
  log.error(`SOURCE_CHECKMYGIRLS_API unset — FALLBACK: reading the RSC flight payload of ${ORIGIN} (no JSON API exists; docs/investigations/source-schemas.md)`);
  const res = await fetchWithRetry(`${ORIGIN}/`, { headers: { RSC: '1', 'user-agent': 'directory-ingest/1.0' } }, fetchFn);
  return extractCreators(await res.text());
}

export function toCreator(raw: unknown): Draft | null {
  const r = (raw ?? {}) as Partial<CheckMyGirlsRecord>;
  const handle = str(r.username);
  if (!handle) return null;
  if (r.status !== undefined && r.status !== 'published') return null;

  const links: Creator['links'] = {};
  const free = str(r.freeOfUrl);
  const paid = str(r.paidOfUrl);
  if (free) links[free.includes('/trial/') ? 'trial' : 'free'] = free;
  if (paid) links.vip = paid;
  const socials = socialsOf(r.socialLinks); // UNVERIFIED shape
  if (socials.length) links.socials = socials;

  const languages = strings(r.languages).flatMap((l) => {
    const code = LANGUAGE_CODES[fold(l)];
    if (!code) log.error(`checkmygirls @${handle}: unknown language "${l}" dropped`);
    return code ? [code] : [];
  });
  const images = (Array.isArray(r.images) ? r.images : [])
    .filter((i) => str(i?.id))
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((i, idx) => ({ url: `${ORIGIN}/api/images/${i.id}/full`, primary: idx === 0 }));

  return {
    name: str(r.name),
    handle,
    platform: platformOf(free ?? paid),
    ...(r.verified === true ? { verified_adult: true as const, verification_source: `checkmygirls:${str(r.syncSource) ?? 'unknown'}` } : {}),
    bio: cleanText(r.bio),
    city: str(r.city),
    country: isoCountry(r.country),
    languages: [...new Set(languages)],
    tags: canonicalTags([...strings(r.creatorTags), r.build, r.hairColor, r.vibe]),
    links,
    image_sources: images,
    activity: ACTIVITY[str(r.activityStatus) ?? ''] ?? 'unknown',
    first_seen: isoDate(r.createdAt),
    last_verified: isoDate(r.updatedAt),
    global: false,
  };
}
