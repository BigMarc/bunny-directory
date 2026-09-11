// Pure stages: validate → merge → verify-adult → banned-filter → locales → slugs → finalise. No I/O except log.
import { LOCALES, assertNoBannedPatterns, fold, isTag, score, sha256, type Creator, type Locale } from '@directory/data';
import { slugify } from '@directory/data/slug.ts';
import { log } from './io.ts';

export type ImageSource = { url: string; primary: boolean };
/** What an adapter returns: docs/02 §C `Partial<Creator>`, with image *sources* — hashes exist only after images.ts ran. */
export type Draft = Partial<Omit<Creator, 'images'>> & { image_sources?: ImageSource[] };
export type ValidDraft = Draft & Required<Pick<Draft, 'platform' | 'handle' | 'name'>>;

const PLATFORMS = new Set<string>(['onlyfans', 'fansly', 'other']);

// --- field helpers shared by adapters ----------------------------------------
export const str = (v: unknown): string | undefined => (typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined);
export const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
/** Source bio: tags out, whitespace collapsed. Never used verbatim as a meta description (docs/03). */
export const cleanText = (v: unknown): string | undefined => str(typeof v === 'string' ? v.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ') : undefined);
export const isoDate = (v: unknown): string | undefined => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v) ? v.slice(0, 10) : undefined);
export const isoCountry = (v: unknown): string | undefined => (typeof v === 'string' && /^[a-z]{2}$/i.test(v.trim()) ? v.trim().toUpperCase() : undefined);
export const isoLanguages = (v: unknown): string[] => [...new Set(strings(v).map((l) => l.trim().toLowerCase()).filter((l) => /^[a-z]{2}$/.test(l)))];
/** Free-text tags → canonical whitelist IDs, everything else dropped (docs/02 §E). */
export const canonicalTags = (raw: unknown): string[] => [...new Set(strings(raw).map((t) => fold(t).trim().replace(/[\s_]+/g, '-')).filter(isTag))];
export const platformOf = (url: string | undefined): Creator['platform'] =>
  url?.includes('fansly.com') ? 'fansly' : url?.includes('onlyfans.com') ? 'onlyfans' : 'other';

export const isValid = (d: Draft): d is ValidDraft =>
  typeof d.platform === 'string' && PLATFORMS.has(d.platform) && typeof d.handle === 'string' && d.handle !== '' && typeof d.name === 'string' && d.name !== '';

export const keyOf = (d: ValidDraft): string => `${d.platform}:${d.handle}`;
export const idFor = (d: ValidDraft): string => sha256(`${d.platform}${d.handle}`); // docs/02 §B: sha256(platform+handle)

// --- merge (docs/02 §C): join on platform+handle, richer record wins, links unioned, dates min/max ------
const draftScore = (d: Draft): number => score({ ...d, images: (d.image_sources ?? []).map((s) => ({ hash: 'pending', w: 1, h: 1, primary: s.primary })) });
const defined = <T extends object>(o: T): Partial<T> => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;
const union = (a: string[] | undefined, b: string[] | undefined): string[] => [...new Set([...(a ?? []), ...(b ?? [])])];
const earliest = (a?: string, b?: string): string | undefined => (a && b ? (a < b ? a : b) : (a ?? b));
const latest = (a?: string, b?: string): string | undefined => (a && b ? (a > b ? a : b) : (a ?? b));

function mergePair(a: ValidDraft, b: ValidDraft): ValidDraft {
  const [win, lose] = draftScore(a) >= draftScore(b) ? [a, b] : [b, a];
  const links: Creator['links'] = { ...lose.links, ...defined(win.links ?? {}) };
  const socials = [...new Map([...(lose.links?.socials ?? []), ...(win.links?.socials ?? [])].map((s) => [s.url, s])).values()];
  if (socials.length) links.socials = socials;
  else delete links.socials;
  return {
    ...lose,
    ...defined(win),
    links,
    languages: union(lose.languages, win.languages),
    tags: union(lose.tags, win.tags),
    image_sources: win.image_sources?.length ? win.image_sources : lose.image_sources,
    first_seen: earliest(a.first_seen, b.first_seen),
    last_verified: latest(a.last_verified, b.last_verified),
    ...(a.global || b.global ? { global: true } : {}),
  };
}

export function merge(drafts: ValidDraft[]): ValidDraft[] {
  const byKey = new Map<string, ValidDraft>();
  for (const d of drafts) {
    const k = keyOf(d);
    const prev = byKey.get(k);
    byKey.set(k, prev ? mergePair(prev, d) : d);
  }
  return [...byKey.values()];
}

// --- hard constraints 4 and 5 --------------------------------------------------
export const verifyAdult = (drafts: ValidDraft[]): ValidDraft[] =>
  drafts.filter((d) => d.verified_adult === true && typeof d.verification_source === 'string' && d.verification_source.trim() !== '');

/** A tripped record is dropped, never sanitised. Checked against every locale's list — the record has no locale yet. */
export function bannedFilter(drafts: ValidDraft[]): ValidDraft[] {
  return drafts.filter((d) => {
    for (const locale of LOCALES) {
      try {
        assertNoBannedPatterns({ name: d.name, handle: d.handle, slug: slugFor(d), bio: d.bio, tags: d.tags }, locale);
      } catch (e) {
        log.error(`dropped ${keyOf(d)}: ${(e as Error).message}`);
        return false;
      }
    }
    return true;
  });
}

// --- locales (docs/01 §Locale assignment; country sets from prompts/10–15) --------
export const LOCALE_COUNTRIES: Record<Locale, readonly string[]> = {
  en: ['US', 'GB', 'CA', 'AU', 'IE', 'NZ'],
  de: ['DE', 'AT', 'CH'],
  fr: ['FR', 'BE', 'CH', 'CA'],
  es: ['ES', 'MX', 'CO', 'AR', 'CL', 'PE', 'VE', 'EC', 'UY', 'US'], // US = US-Hispanic per prompts/13-es.md
  hu: ['HU'],
  cs: ['CZ', 'SK'],
};

export const assignLocales = (c: Pick<Creator, 'languages' | 'country' | 'global'>): Locale[] =>
  LOCALES.filter((l) => c.global === true || c.languages.includes(l) || (c.country !== undefined && LOCALE_COUNTRIES[l].includes(c.country)));

// --- slugs (docs/02 §A + prompt 02 §Slug stability) ------------------------------
export type SlugHistory = Record<string, string[]>; // creator.id → slugs, last = current, earlier = 301 sources
export const slugFor = (d: Pick<Draft, 'name' | 'handle'>): string => `${slugify(d.name ?? '')}-${slugify(d.handle ?? '')}`;

/** Immutable: a known id keeps its recorded slug; a differing computed slug is a data incident, logged, not applied. */
export function assignSlug(id: string, computed: string, history: SlugHistory): string {
  const known = history[id];
  const current = known?.at(-1);
  if (current !== undefined) {
    if (current !== computed) log.error(`slug change suppressed for ${id}: keeping "${current}", source now yields "${computed}"`);
    return current;
  }
  const taken = new Set(Object.values(history).flat());
  let slug = computed;
  for (let n = 2; taken.has(slug); n++) slug = `${computed}-${n}`;
  history[id] = [slug];
  return slug;
}

// --- finalise: fixed key order so the entity hash is stable across runs ----------
export function finalise(d: ValidDraft, images: Creator['images'], slug: string): Creator {
  const last_verified = d.last_verified ?? d.first_seen ?? new Date().toISOString().slice(0, 10);
  const base = {
    languages: d.languages ?? [],
    country: d.country,
    global: d.global,
  };
  const c: Creator = {
    id: idFor(d),
    slug,
    name: d.name,
    handle: d.handle,
    platform: d.platform,
    verified_adult: true,
    verification_source: d.verification_source ?? '',
    suppressed: false,
    bio: d.bio,
    city: d.city,
    country: d.country,
    languages: base.languages,
    tags: d.tags ?? [],
    links: d.links ?? {},
    images,
    activity: d.activity,
    first_seen: d.first_seen ?? last_verified,
    last_verified,
    locales: assignLocales(base),
    completeness: 0,
    global: d.global,
  };
  c.completeness = score(c);
  return c;
}

/** `[{platform,url}]` → socials; anything without a url is dropped. */
export const socialsOf = (v: unknown): { platform: string; url: string }[] =>
  (Array.isArray(v) ? v : []).flatMap((s) => {
    const o = (s ?? {}) as { platform?: unknown; url?: unknown };
    const url = str(o.url);
    return url ? [{ platform: str(o.platform) ?? 'other', url }] : [];
  });
