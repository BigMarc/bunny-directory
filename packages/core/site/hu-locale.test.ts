// Regression guard for the Hungarian decks (prompts/14): transliterated slugs, hand-authored inflections,
// full tag coverage, gate-21-clean title patterns, and the description fitter.
import { describe, expect, it } from 'vitest';
import { slugify } from '@directory/data/slug.ts';
import { LOCALES } from '@directory/data/types.ts';
import { fixtureSnapshot } from '../fixtures/snapshot.ts';
import { TAGS } from '@directory/data/tags.ts';
import { categories } from '../../../locales/hu/categories.ts';
import { cities } from '../../../locales/hu/cities.ts';
import { copy } from '../../../locales/hu/copy.ts';
import { keywords } from '../../../locales/hu/keywords.ts';
import { articles } from '../../../locales/hu/magazine.ts';
import { statics } from '../../../locales/hu/legal.ts';
import { config } from '../../../locales/hu/site.config.ts';
import { slugs } from '../../../locales/hu/slugs.ts';
import { createSite, fitDescription } from './model.ts';

const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const brandTokens = fold(copy.siteName).split(/\s+/).filter((w) => w.length >= 4);
const repeats = (title: string): string[] => brandTokens.filter((t) => fold(title).split(/[^\p{L}\p{N}]+/u).filter((w) => w === t).length > 1);

describe('HU city deck', () => {
  it('slugs are the transliteration of the label (Győr → gyor, Nyíregyháza → nyiregyhaza)', () => {
    for (const c of cities) expect(c.slug, c.label).toBe(slugify(c.label));
    expect(cities.find((c) => c.label === 'Győr')?.slug).toBe('gyor');
    expect(cities.find((c) => c.label === 'Nyíregyháza')?.slug).toBe('nyiregyhaza');
  });
  it('carries a hand-authored locative and adjective for all 20 cities, never a naive concatenation', () => {
    expect(cities).toHaveLength(20);
    for (const c of cities) {
      expect(c.locative.startsWith(c.label.slice(0, 3)), c.label).toBe(true);
      expect(c.locative, c.label).not.toBe(c.label);
      expect(c.adjective, c.label).toBe(c.adjective.toLowerCase());
    }
    expect(cities.find((c) => c.label === 'Pécs')?.locative).toBe('Pécsett');
    expect(cities.find((c) => c.label === 'Eger')?.adjective).toBe('egri');
    expect(new Set(cities.map((c) => c.slug)).size).toBe(20);
  });
});

describe('HU category deck', () => {
  it('covers every canonical tag exactly once with ASCII slugs and a blurb', () => {
    expect(categories.map((c) => c.id).sort()).toEqual([...TAGS].sort());
    for (const c of categories) {
      expect(c.slug).toBe(slugify(c.label));
      expect(c.blurb?.length ?? 0).toBeGreaterThan(20);
    }
  });
});

describe('HU title patterns (gate 21)', () => {
  const city = cities[5]!;
  const cat = categories[0]!;
  it('never repeat a site-name token', () => {
    const hub = { count: 9, indexableCount: 9, freeCount: 3, trialCount: 2, topTags: ['Szőke'], topCities: ['Győr'], year: 2026, variant: 0, hrefs: { method: '/m/', free: '/f/', trials: '/t/', best: '/b/', new: '/n/', home: '/' } };
    const titles = [
      keywords.home.title(48, 2026), keywords.city.title(city, 4, 2026), keywords.category.title(cat, 6, 2026),
      keywords.combo.title({ ...hub, city, category: cat, hrefs: { ...hub.hrefs, city: '/c/', category: '/k/' } }),
      keywords.free.title(28, 2026), keywords.trials.title(26, 2026), keywords.new.title(48, 2026), keywords.best.title(30, 2026), keywords.magazine.title(2026),
      keywords.creator.title({ name: 'Vivien', handle: 'vivien_k', platform: null, place: 'Győr' }),
      keywords.creator.title({ name: 'Vivien', handle: 'vivien_k', platform: 'Fansly', place: undefined }),
      keywords.brand('Magyar OnlyFans modellek keresése: így találod meg, akit keresel'), keywords.brand('Adatvédelmi tájékoztató'),
    ];
    for (const t of titles) expect(repeats(t), t).toEqual([]);
    expect(keywords.city.title(city, 4, 2026)).toBe('OnlyFans Győr — 4 modell Győrben (2026)');
    expect(keywords.creator.title({ name: 'Vivien', handle: 'vivien_k', platform: null, place: 'Győr' })).toBe('Vivien (@vivien_k) — Győr | Ingyenes OnlyFans Modellek');
    expect(keywords.brand('Adatvédelmi tájékoztató')).toBe('Adatvédelmi tájékoztató | Ingyenes OnlyFans Modellek');
  });
  it('keeps acronyms upper-case in the creator description', () => {
    const d = keywords.creator.description({ name: 'Vivien', platform: 'onlyfans', place: 'Győr', tags: ['Szőke', 'MILF'], links: ['trial', 'vip'], verified: '2026. augusztus' });
    expect(d).toEqual(['Vivien az OnlyFansen, Győr, szőke, MILF.', 'Ingyenes próba és VIP oldal egy helyen.', 'Ellenőrizve: 2026. augusztus.']);
  });
});

describe('fitDescription', () => {
  it('stops once inside 120–160, cuts an overflowing part at a clause, and only hard-trims as a last resort', () => {
    const a = 'A'.repeat(70);
    expect(fitDescription([a, 'B'.repeat(60), 'C'.repeat(20)])).toBe(`${a} ${'B'.repeat(60)}`);
    expect(fitDescription([a, `${'B'.repeat(40)}, ${'C'.repeat(40)}, ${'D'.repeat(20)}`])).toBe(`${a} ${'B'.repeat(40)}, ${'C'.repeat(40)}.`);
    expect(fitDescription(['x'.repeat(200)])).toHaveLength(160);
    expect(fitDescription(['x'.repeat(200)]).endsWith('…')).toBe(true);
    expect(fitDescription(['short'])).toBe('short');
  });
});

describe('cross-locale alternates (docs/03, CLAUDE.md Definition of Done)', () => {
  const partners = Object.fromEntries(LOCALES.map((l) => [l, `https://x.test/${l === 'en' ? '' : `${l}/`}`])) as Record<string, string>;
  const site = createSite({
    config: { ...config, siteUrl: 'https://x.test/hu', partners, today: '2026-09-10', year: 2026 },
    copy, keywords, slugs, cities, categories, articles, statics,
    snapshot: fixtureSnapshot('hu', 48), suppression: new Set(),
  });
  const alts = (url: string): string[] => {
    const page = [site.home, site.magazine, ...site.hubs, ...site.creators, ...site.statics, ...site.articles].find((p) => p.url.endsWith(url));
    return page!.head.alternates.map((a) => a.hreflang);
  };
  const FULL = [...LOCALES, 'x-default'];

  it('gives every page family that exists in all six locales the full cluster', () => {
    for (const u of ['/hu/', `/${slugs.free}/`, `/${slugs.trials}/`, `/${slugs.new}/`, `/${slugs.best}/`, `/${slugs.magazine}/`, `/${slugs.method}/`, `/${slugs.removal}/`]) {
      expect(alts(u), u).toEqual(FULL);
    }
  });

  it('keeps locale-invented pages self-only, because an alternate must point at a URL that exists', () => {
    // Legal pages outside the slug table, magazine articles, and city/category hubs have no counterpart URL in another locale.
    for (const u of ['/adatvedelem/', '/dmca/', '/kapcsolat/', `/${slugs.magazine}/${articles[0]!.slug}/`, `/${slugs.city}/budapest/`]) {
      expect(alts(u), u).toEqual(['hu', 'x-default']);
    }
  });

  it('gives a creator only the locales that creator is in (docs/03: three locales → three alternates, not six)', () => {
    // The fixture is single-locale by design, so the shared-creator case is constructed here rather than stumbled on.
    const snapshot = fixtureSnapshot('hu', 48);
    const shared = { ...snapshot[0]!, locales: ['hu', 'en', 'de'] };
    const withTwin = createSite({
      config: { ...config, siteUrl: 'https://x.test/hu', partners, today: '2026-09-10', year: 2026 },
      copy, keywords, slugs, cities, categories, articles, statics,
      snapshot: [shared, ...snapshot.slice(1)], suppression: new Set(),
    });
    const twin = withTwin.creators.find((c) => c.segment === shared.slug)!;
    expect(twin.head.alternates.map((a) => a.hreflang)).toEqual(['en', 'de', 'hu', 'x-default']);
    expect(twin.head.alternates.find((a) => a.hreflang === 'de')!.href).toBe(`https://x.test/de/models/${shared.slug}/`);
    const solo = withTwin.creators.find((c) => c.indexable && c.segment !== shared.slug)!;
    expect(solo.head.alternates.map((a) => a.hreflang)).toEqual(['hu', 'x-default']);
  });

  it('points x-default at English and every alternate at that locale own slug', () => {
    const page = site.hubs.find((h) => h.kind === 'free')!;
    const byLang = Object.fromEntries(page.head.alternates.map((a) => [a.hreflang, a.href]));
    expect(byLang['x-default']).toBe(byLang.en);
    expect(byLang.en).toBe('https://x.test/free-onlyfans/');
    expect(byLang.cs).toBe('https://x.test/cs/onlyfans-zdarma/');
    expect(byLang.hu).toBe('https://x.test/hu/ingyenes-onlyfans/');
  });
});
