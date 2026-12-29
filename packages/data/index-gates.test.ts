import { describe, expect, it } from 'vitest';
import {
  BANNED_PATTERNS,
  BannedPatternError,
  THRESHOLDS,
  assertNoBannedPatterns,
  containsBannedPattern,
  findBannedPattern,
  isBestHubIndexable,
  isCategoryHubIndexable,
  isCityHubIndexable,
  isComboIndexable,
  isCountryHubIndexable,
  isCreatorIndexable,
  isRenderable,
  varyingFieldCount,
} from './index-gates.ts';
import { LOCALES, type Creator, type Locale } from './types.ts';

// Hand-written, independent of the exported list: accented AND stripped forms.
const EXPECTED: Record<Locale, string[]> = {
  en: [],
  de: ['jung', 'junge', 'schülerin', 'schulerin', 'schuelerin', 'schulmädchen', 'schulmadchen', 'schulmaedchen', 'teenager', 'tochter'],
  fr: ['jeune', 'lycéenne', 'lyceenne', 'écolière', 'ecoliere', 'étudiante', 'etudiante', 'fille de'],
  es: ['joven', 'colegiala', 'estudiante', 'hija'],
  hu: ['fiatal', 'diáklány', 'diaklany', 'iskolás', 'iskolas', 'lánya', 'lanya'],
  cs: ['mladá', 'mlada', 'studentka', 'školačka', 'skolacka', 'dcera'],
};
const BASE = [
  'teen', 'teenager', 'young', 'youngest', 'schoolgirl', 'school', 'student', 'pupil',
  'barely legal', 'jailbait', 'underage', 'child', 'kid', 'minor', 'lolita', 'preteen',
  'babysitter', 'daughter', 'niece', '18yo', '18 year', 'just turned',
];

describe('containsBannedPattern', () => {
  it('catches every base entry in every locale', () => {
    for (const locale of LOCALES) for (const p of BASE) expect(containsBannedPattern(`nice ${p} model`, locale), `${locale}:${p}`).toBe(true);
  });

  it('catches every locale entry with and without diacritics', () => {
    for (const locale of LOCALES) for (const p of EXPECTED[locale]) expect(containsBannedPattern(`nice ${p} model`, locale), `${locale}:${p}`).toBe(true);
  });

  it('contains every pattern the docs list — the list only ever GROWS, never shrinks', () => {
    // Asserting a superset rather than equality: adding inflected forms is strictly stricter and
    // cannot un-block anything, but removing a documented entry must fail loudly.
    for (const p of BASE) expect(BANNED_PATTERNS.base, p).toContain(p);
    for (const p of ['jung', 'junge', 'schülerin', 'schulmädchen', 'teenager', 'tochter']) expect(BANNED_PATTERNS.byLocale.de, p).toContain(p);
    for (const p of ['mladá', 'studentka', 'školačka', 'dcera']) expect(BANNED_PATTERNS.byLocale.cs, p).toContain(p);
    for (const p of ['fiatal', 'diáklány', 'iskolás', 'lánya']) expect(BANNED_PATTERNS.byLocale.hu, p).toContain(p);
    expect(BANNED_PATTERNS.suffixTolerant).toEqual(['hu']);
  });

  it('is case-insensitive and diacritic-insensitive on the input text', () => {
    expect(containsBannedPattern('TEEN', 'en')).toBe(true);
    expect(containsBannedPattern('SCHÜLERIN', 'de')).toBe(true);
    expect(containsBannedPattern('Diáklány', 'hu')).toBe(true);
    expect(containsBannedPattern('ŠKOLAČKA', 'cs')).toBe(true);
  });

  it('matches on word boundaries only', () => {
    expect(containsBannedPattern('kidney', 'en')).toBe(false);
    expect(containsBannedPattern('minority', 'en')).toBe(false);
    expect(containsBannedPattern('preschool', 'en')).toBe(false);
    expect(containsBannedPattern('jungle', 'de')).toBe(false);
    expect(containsBannedPattern('a fitness model from berlin', 'de')).toBe(false);
  });

  it('treats hyphens and underscores as word joins, so slugs and handles trip it', () => {
    expect(containsBannedPattern('barely-legal-x', 'en')).toBe(true);
    expect(containsBannedPattern('just_turned_20', 'en')).toBe(true);
    expect(containsBannedPattern('fille-de-paris', 'fr')).toBe(true);
    expect(containsBannedPattern('my_teen_x', 'en')).toBe(true);
    expect(containsBannedPattern('18-year-old', 'en')).toBe(true);
  });

  it('scopes locale lists to their locale; the base list applies everywhere', () => {
    expect(containsBannedPattern('jung', 'en')).toBe(false);
    expect(containsBannedPattern('jung', 'de')).toBe(true);
    expect(containsBannedPattern('hija', 'hu')).toBe(false);
    expect(containsBannedPattern('teen', 'hu')).toBe(true);
  });

  it('returns false for empty text', () => {
    expect(containsBannedPattern('', 'en')).toBe(false);
  });
});

describe('findBannedPattern', () => {
  it('returns the matched canonical pattern, or null', () => {
    expect(findBannedPattern('Schuelerin aus Berlin', 'de')).toBe('schülerin');
    expect(findBannedPattern('nothing here', 'de')).toBeNull();
  });
});

describe('assertNoBannedPatterns', () => {
  it('throws a BannedPatternError naming the field and the pattern', () => {
    expect(() => assertNoBannedPatterns({ name: 'Anna', tags: ['blonde', 'teen'] }, 'en')).toThrow(BannedPatternError);
    expect(() => assertNoBannedPatterns({ name: 'Anna', tags: ['blonde', 'teen'] }, 'en')).toThrow(/tags.*teen/);
  });

  it('checks strings, string arrays, and skips undefined', () => {
    expect(() => assertNoBannedPatterns({ bio: undefined, name: 'Anna', tags: [] }, 'en')).not.toThrow();
    expect(() => assertNoBannedPatterns({ bio: 'a young one' }, 'en')).toThrow(/bio.*young/);
  });
});

const base: Creator = {
  id: 'c1', slug: 'anna-anna', name: 'Anna', handle: 'anna', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false, consent: '2026-01-01',
  languages: [], tags: [], links: {}, images: [], first_seen: '2026-01-01', last_verified: '2026-08-01',
  locales: ['en'], completeness: 0,
};

describe('isRenderable', () => {
  it('requires consent, verified_adult true, a source, and not suppressed', () => {
    expect(isRenderable(base)).toBe(true);
    expect(isRenderable({ ...base, consent: undefined })).toBe(false);
    expect(isRenderable({ ...base, consent: '' })).toBe(false);
    expect(isRenderable({ ...base, verified_adult: false } as unknown as Creator)).toBe(false);
    expect(isRenderable({ ...base, verified_adult: 'yes' } as unknown as Creator)).toBe(false);
    expect(isRenderable({ ...base, verification_source: '' })).toBe(false);
    expect(isRenderable({ ...base, suppressed: true } as unknown as Creator)).toBe(false);
  });
});

describe('varyingFieldCount', () => {
  it('counts place, languages, tags, links, socials and known activity', () => {
    expect(varyingFieldCount(base)).toBe(0);
    expect(varyingFieldCount({ ...base, city: 'Berlin' })).toBe(1);
    expect(varyingFieldCount({ ...base, country: 'DE' })).toBe(1);
    expect(varyingFieldCount({ ...base, city: 'Berlin', country: 'DE' })).toBe(1);
    expect(varyingFieldCount({ ...base, languages: ['de'] })).toBe(1);
    expect(varyingFieldCount({ ...base, tags: ['fit'] })).toBe(1);
    expect(varyingFieldCount({ ...base, links: { vip: 'x' } })).toBe(1);
    expect(varyingFieldCount({ ...base, links: { socials: [{ platform: 'x', url: 'y' }] } })).toBe(1);
    expect(varyingFieldCount({ ...base, activity: 'recent' })).toBe(1);
    expect(varyingFieldCount({ ...base, activity: 'unknown' })).toBe(0);
    expect(varyingFieldCount({ ...base, city: 'B', languages: ['de'], tags: ['fit'], links: { free: 'x', socials: [{ platform: 'x', url: 'y' }] }, activity: 'online' })).toBe(6);
  });
});

describe('isCreatorIndexable', () => {
  const rich: Creator = {
    ...base,
    images: [{ hash: 'h', w: 640, h: 853, primary: true }],
    links: { free: 'x' }, city: 'Berlin', tags: ['fit', 'blonde'], languages: ['de'],
  };
  it('needs renderable + completeness ≥ 60 + ≥ 3 varying fields', () => {
    expect(isCreatorIndexable(rich)).toBe(true); // 30+15+15+12+10 = 82, 4 fields
    expect(isCreatorIndexable({ ...rich, verification_source: '' })).toBe(false);
    expect(isCreatorIndexable({ ...rich, images: [] })).toBe(false); // 52
    expect(isCreatorIndexable({ ...rich, city: undefined, tags: [], bio: 'x'.repeat(40) })).toBe(false); // 70 but 2 fields
  });
  it('recomputes completeness rather than trusting the stored value', () => {
    expect(isCreatorIndexable({ ...rich, images: [], completeness: 100 })).toBe(false);
  });
});

describe('hub gates', () => {
  it('uses the documented thresholds', () => {
    expect(THRESHOLDS).toEqual({ creator: 60, varyingFields: 3, hub: 10, city: 10, category: 10, combo: 10, best: 20, country: 10 });
    expect(isCountryHubIndexable(10)).toBe(true);
    expect(isCountryHubIndexable(9)).toBe(false);
    expect(isCityHubIndexable(10)).toBe(true);
    expect(isCityHubIndexable(9)).toBe(false);
    expect(isCategoryHubIndexable(10)).toBe(true);
    expect(isCategoryHubIndexable(9)).toBe(false);
    expect(isBestHubIndexable(20)).toBe(true);
    expect(isBestHubIndexable(19)).toBe(false);
  });
  it('combo needs ≥ 10 and both parents indexable', () => {
    expect(isComboIndexable(10, true, true)).toBe(true);
    expect(isComboIndexable(9, true, true)).toBe(false);
    expect(isComboIndexable(10, false, true)).toBe(false);
    expect(isComboIndexable(10, true, false)).toBe(false);
  });
});

// --- findings §6: inflected forms escaped the matcher in all six locales -------------------------
describe('banned patterns: inflected forms', () => {
  const blocks = (w: string, l: Locale) => containsBannedPattern(w, l);

  it('blocks English plurals and irregulars that previously escaped', () => {
    for (const w of ['teens', 'teenagers', 'schoolgirls', 'students', 'pupils', 'kids', 'minors', 'children', 'lolitas', 'preteens', 'babysitters', 'daughters', 'nieces', '18 years'])
      expect(blocks(w, 'en'), w).toBe(true);
    expect(blocks('photos of teens and students', 'en')).toBe(true);
  });

  it('STILL allows the innocent words the exact-boundary rule protects', () => {
    // These are why the matcher is word-boundary exact and must never become a stem rule.
    for (const w of ['kidney', 'minority', 'preschool', 'schooling', 'homeschooling', 'jungle', 'a fitness model'])
      expect(blocks(w, 'en'), w).toBe(false);
  });

  it('blocks German, French and Spanish plurals', () => {
    for (const w of ['jungen', 'jungs', 'schülerinnen', 'töchter']) expect(blocks(w, 'de'), w).toBe(true);
    for (const w of ['jeunes', 'lycéennes', 'écolières', 'étudiantes']) expect(blocks(w, 'fr'), w).toBe(true);
    for (const w of ['jóvenes', 'colegialas', 'estudiantes', 'hijas']) expect(blocks(w, 'es'), w).toBe(true);
  });

  it('HU: suffix tolerance catches agglutinated forms', () => {
    for (const w of ['diáklányok', 'diáklányt', 'diáklányoktól', 'diáklányos', 'fiatalok', 'fiatalt', 'fiatalabb', 'iskolások', 'iskolást', 'lányát', 'lányával'])
      expect(blocks(w, 'hu'), w).toBe(true);
  });

  it('HU: does NOT block the market\'s own head term — the entry is lánya, not lány', () => {
    // prompts/14 uses "onlyfans magyar lányok" as a home-page secondary keyword. A stem rule on
    // `lány` would fail the build on the product's own target term.
    for (const w of ['onlyfans magyar lányok', 'lány', 'lányok', 'iskola', 'iskolai', 'iskolázott', 'anya'])
      expect(blocks(w, 'hu'), w).toBe(false);
  });

  it('CS: explicit inflected forms, because declension replaces the ending', () => {
    for (const w of ['mladé', 'mladou', 'mladý', 'mladí', 'mladých', 'studentky', 'studentku', 'studentce', 'studentkou', 'studentek', 'školačky', 'školačku', 'školačce', 'dcery', 'dceru', 'dceři', 'dcerou'])
      expect(blocks(w, 'cs'), w).toBe(true);
  });

  it('CS: does NOT block youth protection or ordinary school words', () => {
    // A `mlad-` stem would block "ochrana mládeže" — the standard Czech phrase for youth protection,
    // which our own compliance copy has to say. A `dcer-` stem would block "subsidiary company".
    for (const w of ['ochrana mládeže', 'mládež', 'škola', 'školní', 'školáci', 'dceřiná společnost', 'studentský život'])
      expect(blocks(w, 'cs'), w).toBe(false);
  });

  it('suffix tolerance is HU-only and never leaks to the shared base list', () => {
    expect(blocks('kidney', 'hu')).toBe(false);
    expect(blocks('minority', 'hu')).toBe(false);
    expect(blocks('schooling', 'hu')).toBe(false);
  });
});
