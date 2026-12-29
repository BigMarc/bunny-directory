import { score } from './completeness.ts';
import type { Creator, Locale } from './types.ts';

// docs/00-seo-audit.md §C3 + docs/06 §E
export const THRESHOLDS = {
  creator: 60, // completeness
  varyingFields: 3, // docs/03 — fewer → no prose → noindex
  hub: 10, // free and new hubs, and the smallest number a title may state
  city: 10, // PLAN.md §4: one limit for city, category and combined pages
  category: 10,
  combo: 10,
  best: 20,
  country: 10, // prompts/13 — country hubs (es only in v1); higher than city: a country page with 6 creators reads as thin
} as const;

/** Hard constraints 4 and 7, plus the creator's own consent: never rendered anywhere without these. */
export function isRenderable(c: Creator): boolean {
  return Boolean(c.consent) && c.verified_adult === true && c.verification_source.trim() !== '' && c.suppressed === false;
}

/** Distinct data dimensions the prose engine can vary on. */
export function varyingFieldCount(c: Creator): number {
  const known = c.activity === 'online' || c.activity === 'recent';
  return [
    Boolean(c.city || c.country),
    c.languages.length > 0,
    c.tags.length > 0,
    Boolean(c.links.free || c.links.trial || c.links.vip),
    (c.links.socials?.length ?? 0) > 0,
    known,
  ].filter(Boolean).length;
}

export function isCreatorIndexable(c: Creator): boolean {
  return isRenderable(c) && score(c) >= THRESHOLDS.creator && varyingFieldCount(c) >= THRESHOLDS.varyingFields;
}

export const isCityHubIndexable = (indexableCreators: number): boolean => indexableCreators >= THRESHOLDS.city;
export const isCategoryHubIndexable = (indexableCreators: number): boolean => indexableCreators >= THRESHOLDS.category;
export const isBestHubIndexable = (indexableCreators: number): boolean => indexableCreators >= THRESHOLDS.best;
export const isCountryHubIndexable = (indexableCreators: number): boolean => indexableCreators >= THRESHOLDS.country;
export const isComboIndexable = (indexableCreators: number, cityIndexable: boolean, categoryIndexable: boolean): boolean =>
  indexableCreators >= THRESHOLDS.combo && cityIndexable && categoryIndexable;

// ---------------------------------------------------------------------------
// Banned patterns — docs/02-url-and-data-model.md §E. A product boundary, not a
// filter. No override flag exists and none may be added.
// ---------------------------------------------------------------------------

export const BANNED_PATTERNS: { base: string[]; byLocale: Record<Locale, string[]>; suffixTolerant: Locale[] } = {
  // Matched with exact word boundaries in EVERY locale. Never loosen this list to a stem rule:
  // it would block `kidney` on `kid`, `minority` on `minor` and `schooling` on `school`.
  base: [
    'teen', 'teenager', 'young', 'youngest', 'schoolgirl', 'school', 'student', 'pupil',
    'barely legal', 'jailbait', 'underage', 'child', 'kid', 'minor', 'lolita', 'preteen',
    'babysitter', 'daughter', 'niece', '18yo', '18 year', 'just turned',
    // plurals and irregulars — every one of these escaped until 2026-09-10 (findings §6)
    'teens', 'teenagers', 'youngster', 'youngsters', 'schoolgirls', 'schools', 'students', 'pupils',
    'barely legals', 'kids', 'minors', 'children', 'lolitas', 'preteens', 'babysitters',
    'daughters', 'nieces', '18yos', '18 years',
  ],
  byLocale: {
    en: [],
    // Analytic locales: plurals enumerated, exact boundaries kept.
    de: ['jung', 'junge', 'jungen', 'jungs', 'schülerin', 'schülerinnen', 'schulmädchen', 'teenager', 'tochter', 'töchter'],
    fr: ['jeune', 'jeunes', 'lycéenne', 'lycéennes', 'écolière', 'écolières', 'étudiante', 'étudiantes', 'fille de', 'filles de'],
    es: ['joven', 'jóvenes', 'colegiala', 'colegialas', 'estudiante', 'estudiantes', 'hija', 'hijas'],
    // Agglutinative: suffixes attach to an unchanged stem, so the dictionary form plus a letter
    // suffix reaches 19 of 20 real inflections with no false positive. The entry is `lánya`
    // ("their daughter"), NOT `lány` ("girl") — a stem on `lány` would block `lányok` and fail the
    // build on prompts/14's own home-page keyword, "onlyfans magyar lányok".
    hu: ['fiatal', 'diáklány', 'iskolás', 'lánya'],
    // Czech declension REPLACES the ending (`mladá`→`mladé`), so the dictionary form stops matching
    // and a suffix rule catches 1 of 19. Stems are worse: `mlad-` blocks `ochrana mládeže`, the
    // standard phrase for youth protection that our own compliance page must use, and `dcer-` blocks
    // `dceřiná společnost`. The forms are therefore listed explicitly.
    cs: [
      'mladá', 'mladé', 'mladou', 'mladý', 'mladí', 'mladých', 'mladým', 'mladými',
      'studentka', 'studentky', 'studentku', 'studentce', 'studentkou', 'studentek', 'studentkám', 'studentkami',
      'školačka', 'školačky', 'školačku', 'školačce', 'školačkou', 'školaček',
      'dcera', 'dcery', 'dceru', 'dceři', 'dcerou', 'dcerám', 'dcerami', 'dcer',
    ],
  },
  // Locales whose OWN list tolerates a trailing letter suffix. Never applied to `base`.
  suffixTolerant: ['hu'],
};

/** Lowercase, strip combining marks (NFD), so ü→u, ő→o, č→c. */
export function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/** German slug transliteration (ü→ue) so a slug like `schuelerin` also trips. */
const umlautToDigraph = (p: string): string => p.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');

type Compiled = { pattern: string; re: RegExp };

function compile(pattern: string, suffixTolerant = false): RegExp {
  const words = fold(pattern).split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  // A tolerated suffix swallows trailing letters instead of requiring a boundary after them.
  const tail = suffixTolerant ? '\\p{L}*(?![\\p{L}\\p{N}])' : '(?![\\p{L}\\p{N}])';
  return new RegExp(`(?<![\\p{L}\\p{N}])${words.join('[\\s_-]+')}${tail}`, 'u');
}

const compiledCache = new Map<Locale, Compiled[]>();

function compiledFor(locale: Locale): Compiled[] {
  let list = compiledCache.get(locale);
  if (!list) {
    list = [];
    const tolerant = BANNED_PATTERNS.suffixTolerant.includes(locale);
    const entries: [string, boolean][] = [
      ...BANNED_PATTERNS.base.map((p) => [p, false] as [string, boolean]),
      ...BANNED_PATTERNS.byLocale[locale].map((p) => [p, tolerant] as [string, boolean]),
    ];
    for (const [pattern, suffix] of entries) {
      list.push({ pattern, re: compile(pattern, suffix) });
      const digraph = umlautToDigraph(pattern);
      if (digraph !== pattern) list.push({ pattern, re: compile(digraph, suffix) });
    }
    compiledCache.set(locale, list);
  }
  return list;
}

/** The canonical banned pattern that matched, or null. */
export function findBannedPattern(text: string, locale: Locale): string | null {
  const folded = fold(text);
  for (const { pattern, re } of compiledFor(locale)) if (re.test(folded)) return pattern;
  return null;
}

export function containsBannedPattern(text: string, locale: Locale): boolean {
  return findBannedPattern(text, locale) !== null;
}

export class BannedPatternError extends Error {
  readonly field: string;
  readonly pattern: string;
  readonly value: string;
  constructor(field: string, pattern: string, value: string) {
    super(`banned pattern "${pattern}" in ${field}: ${JSON.stringify(value)}`);
    this.name = 'BannedPatternError';
    this.field = field;
    this.pattern = pattern;
    this.value = value;
  }
}

/** Throws on the first field whose value (string or string[]) contains a banned pattern. */
export function assertNoBannedPatterns(fields: Record<string, string | string[] | undefined>, locale: Locale): void {
  for (const [field, value] of Object.entries(fields)) {
    if (value === undefined) continue;
    for (const v of typeof value === 'string' ? [value] : value) {
      const hit = findBannedPattern(v, locale);
      if (hit !== null) throw new BannedPatternError(field, hit, v);
    }
  }
}
