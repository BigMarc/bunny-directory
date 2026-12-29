// Regression guard for the Czech decks (prompts/15): transliterated slugs, hand-authored locatives,
// full tag coverage, gate-21-clean title patterns, and pluralCs on every count that reaches a page.
import { describe, expect, it } from 'vitest';
import { slugify } from '@directory/data/slug.ts';
import { TAGS } from '@directory/data/tags.ts';
import { categories } from '../../../locales/cs/categories.ts';
import { cities } from '../../../locales/cs/cities.ts';
import { CATEGORY, aktivnichOdkazu, clanku, copy, mest, modelek, pluralCs, profilu, uctu } from '../../../locales/cs/copy.ts';
import { keywords } from '../../../locales/cs/keywords.ts';
import { forbiddenPatterns } from '../../../locales/cs/site.config.ts';

const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const brandTokens = fold(copy.siteName).split(/\s+/).filter((w) => w.length >= 4);
const repeats = (title: string): string[] => brandTokens.filter((t) => fold(title).split(/[^\p{L}\p{N}]+/u).filter((w) => w === t).length > 1);

describe('CS city deck', () => {
  it('slugs are the transliteration of the label (Plzeň → plzen, České Budějovice → ceske-budejovice)', () => {
    for (const c of cities) expect(c.slug, c.label).toBe(slugify(c.label));
    expect(cities.find((c) => c.label === 'Plzeň')?.slug).toBe('plzen');
    expect(cities.find((c) => c.label === 'České Budějovice')?.slug).toBe('ceske-budejovice');
    expect(cities.find((c) => c.label === 'Ústí nad Labem')?.slug).toBe('usti-nad-labem');
    expect(new Set(cities.map((c) => c.slug)).size).toBe(cities.length);
  });

  it('carries a hand-authored locative with its preposition and an agreeing adjective for all 18 cities', () => {
    expect(cities).toHaveLength(18);
    for (const c of cities) {
      // The preposition is part of the stored form because it vocalises: "v Praze" but "ve Zlíně".
      expect(c.locative, c.label).toMatch(/^ve? /);
      // Never a naive concatenation, except for the one genuinely indeclinable label (Ústí nad Labem).
      if (c.label !== 'Ústí nad Labem') expect(c.locative, c.label).not.toBe(`v ${c.label}`);
      expect(c.adjective, c.label).toBe(c.adjective.toLowerCase());
      expect(c.adjective, c.label).toMatch(/é$/); // …and the adjective agrees with feminine plural "modelky"
    }
    // Ústí nad Labem is the one indeclinable label: the case shows on the preposition alone.
    expect(cities.find((c) => c.label === 'Ústí nad Labem')?.locative).toBe('v Ústí nad Labem');
    expect(cities.find((c) => c.label === 'Zlín')?.locative).toBe('ve Zlíně');
    expect(cities.find((c) => c.label === 'Praha')?.locative).toBe('v Praze');
    expect(cities.find((c) => c.label === 'Plzeň')?.locative).toBe('v Plzni');
    expect(cities.find((c) => c.label === 'Brno')?.adjective).toBe('brněnské');
  });

  it('includes the Slovak cities that convert on Czech-language pages (prompts/15 countries CZ+SK)', () => {
    expect(cities.map((c) => c.label)).toEqual(expect.arrayContaining(['Bratislava', 'Košice']));
  });
});

describe('CS category deck', () => {
  it('covers every canonical tag exactly once, with ASCII slugs, a feminine plural and a blurb', () => {
    expect(categories.map((c) => c.id).sort()).toEqual([...TAGS].sort());
    for (const c of categories) {
      expect(c.slug, c.label).toBe(slugify(c.label));
      expect(CATEGORY[c.id]?.plural, c.id).toBeTruthy();
      expect(CATEGORY[c.id]?.blurb.length ?? 0, c.id).toBeGreaterThan(20);
    }
    expect(CATEGORY.blonde?.plural).toBe('Blondýnky');
    expect(categories.find((c) => c.id === 'goth')?.slug).toBe('goticka');
  });
});

describe('pluralCs', () => {
  it('is singular for 1, nominative plural for 2–4 and genitive plural for 0 and 5+', () => {
    const forms = ['modelka', 'modelky', 'modelek'] as const;
    expect([0, 1, 2, 3, 4, 5, 11, 21, 100].map((n) => pluralCs(n, ...forms))).toEqual([
      'modelek', 'modelka', 'modelky', 'modelky', 'modelky', 'modelek', 'modelek', 'modelek', 'modelek',
    ]);
    expect([modelek(1), modelek(3), modelek(7)]).toEqual(['1 modelka', '3 modelky', '7 modelek']);
    expect([profilu(1), profilu(4), profilu(5)]).toEqual(['1 profil', '4 profily', '5 profilů']);
    expect([uctu(1), uctu(2), uctu(26)]).toEqual(['1 účet', '2 účty', '26 účtů']);
    expect([mest(1), mest(3), mest(13)]).toEqual(['1 město', '3 města', '13 měst']);
    expect([clanku(1), clanku(3), clanku(9)]).toEqual(['1 článek', '3 články', '9 článků']);
    // The adjective agrees too, not just the noun.
    expect([aktivnichOdkazu(1), aktivnichOdkazu(3), aktivnichOdkazu(20)]).toEqual(['1 aktivní odkaz', '3 aktivní odkazy', '20 aktivních odkazů']);
  });

  it('the gate-24 patterns catch every wrong form and clear every right one, including a year before a noun', () => {
    const hit = (text: string): boolean => forbiddenPatterns.some((f) => f.re.test(text));
    for (const bad of ['5 modelka', '0 modelky', '1 modelky', '1 modelek', '3 modelek', '12 profil', '2 profilů', '26 účet', '1 města']) {
      expect(hit(bad), bad).toBe(true);
    }
    for (const good of ['1 modelka', '3 modelky', '7 modelek', '0 modelek', '4 profily', '26 účtů', 'ze srpna 2026 účet', '2026 profil', '20 aktivních odkazů']) {
      expect(hit(good), good).toBe(false);
    }
  });
});

describe('CS title patterns (gate 21: a ≥4-char site-name token at most once)', () => {
  const city = cities.find((c) => c.label === 'Plzeň')!;
  const cat = categories[0]!;
  const hub = { count: 9, indexableCount: 9, freeCount: 3, trialCount: 2, topTags: ['Blondýnka'], topCities: ['Praha'], year: 2026, variant: 0, hrefs: { method: '/m/', free: '/f/', trials: '/t/', best: '/b/', new: '/n/', home: '/' } };
  it('never repeat "onlyfans", "modelky" or "zdarma"', () => {
    const titles = [
      keywords.home.title(48, 2026), keywords.city.title(city, 4, 2026), keywords.category.title(cat, 6, 2026),
      keywords.combo.title({ ...hub, city, category: cat, hrefs: { ...hub.hrefs, city: '/c/', category: '/k/' } }),
      keywords.free.title(26, 2026), keywords.trials.title(20, 2026), keywords.new.title(48, 2026), keywords.best.title(30, 2026), keywords.magazine.title(2026),
      keywords.creator.title({ name: 'Tereza', handle: 'tereza_k', platform: null, place: 'Plzeň' }),
      keywords.brand('Jak najít české OnlyFans modelky: vyhledávání, které opravdu funguje'), keywords.brand('Ochrana osobních údajů'),
    ];
    for (const t of titles) expect(repeats(t), t).toEqual([]);
  });
  it('render as natural Czech, with the count agreeing and the city in the locative', () => {
    expect(keywords.city.title(city, 4, 2026)).toBe('OnlyFans Plzeň — 4 modelky v Plzni (2026)');
    expect(keywords.city.title(city, 1, 2026)).toBe('OnlyFans Plzeň — 1 modelka v Plzni (2026)');
    expect(keywords.category.title(cat, 6, 2026)).toBe('Blondýnky na OnlyFans — 6 profilů (2026)');
    // "zdarma" is in the site name, so the free hub cannot repeat it (the CS analogue of the EN collision in docs/investigations).
    expect(keywords.free.title(26, 2026)).toBe('OnlyFans zdarma — 26 účtů bez placení (2026)');
    expect(keywords.trials.title(20, 2026)).toBe('OnlyFans zkušební verze — 20 aktivních odkazů (2026)');
    expect(keywords.creator.title({ name: 'Tereza', handle: 'tereza_k', platform: null, place: 'Plzeň' })).toBe('Tereza (@tereza_k) — Plzeň | OnlyFans Modelky Zdarma');
    expect(keywords.brand('Ochrana osobních údajů')).toBe('Ochrana osobních údajů | OnlyFans Modelky Zdarma');
  });

  it('names the real platform in the creator description and keeps acronyms upper-case', () => {
    const d = (platform: 'onlyfans' | 'fansly' | 'other') =>
      keywords.creator.description({ name: 'Tereza', platform, place: 'Plzeň', tags: ['Blondýnka', 'MILF'], links: ['trial', 'vip'], verified: 'srpna 2026' });
    expect(d('onlyfans')).toEqual(['Tereza na OnlyFans, Plzeň, blondýnka, MILF.', 'Zkušební přístup a VIP stránka na jednom místě.', 'Ověřeno: srpna 2026.']);
    expect(d('fansly')[0]).toBe('Tereza na Fansly, Plzeň, blondýnka, MILF.');
    expect(d('other')[0]).toBe('Tereza na vlastní platformě, Plzeň, blondýnka, MILF.');
  });
});
