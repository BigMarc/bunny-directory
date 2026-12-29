// Regression guard for the French decks (prompts/12): ASCII slugs with the accents kept on display labels, full tag
// coverage, gate-21-clean title patterns, French-only prose, and the legal set FR is required to ship.
import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '@directory/data/index-gates.ts';
import { slugify } from '@directory/data/slug.ts';
import { TAGS } from '@directory/data/tags.ts';
import { categories } from '../../../locales/fr/categories.ts';
import { cities } from '../../../locales/fr/cities.ts';
import { copy } from '../../../locales/fr/copy.ts';
import { keywords } from '../../../locales/fr/keywords.ts';
import { statics } from '../../../locales/fr/legal.ts';
import { buildArticles } from '../../../locales/fr/magazine.ts';
import { LEGAL_SLUGS, requiredPages } from '../../../locales/fr/site.config.ts';
import { fitDescription } from './model.ts';

const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const brandTokens = fold(copy.siteName).split(/\s+/).filter((w) => w.length >= 4);
const repeats = (title: string): string[] => brandTokens.filter((t) => fold(title).split(/[^\p{L}\p{N}]+/u).filter((w) => w === t).length > 1);
const ASCII_SLUG = /^[a-z0-9-]+$/;

describe('FR city deck', () => {
  it('slugs are the ASCII transliteration of the label, which keeps its accents (Genève → geneve, Montréal → montreal)', () => {
    for (const c of cities) {
      expect(c.slug, c.label).toBe(slugify(c.label));
      expect(c.slug, c.label).toMatch(ASCII_SLUG);
    }
    expect(cities.find((c) => c.label === 'Genève')?.slug).toBe('geneve');
    expect(cities.find((c) => c.label === 'Montréal')?.slug).toBe('montreal');
    expect(cities.find((c) => c.label === 'Liège')?.slug).toBe('liege');
    expect(cities.find((c) => c.label === 'Québec')?.slug).toBe('quebec');
  });

  it('covers the four francophone markets with a hand-authored locative and demonym, all slugs unique', () => {
    expect(cities).toHaveLength(24);
    expect(new Set(cities.map((c) => c.slug)).size).toBe(24);
    for (const c of cities) {
      expect(c.locative, c.label).toBe(`à ${c.label}`); // every city in this deck takes "à"; a deck entry needing "au"/"en" must be authored, not generated
      expect(c.adjective, c.label).toBe(c.adjective.toLowerCase());
      expect(c.adjective.endsWith('es'), c.label).toBe(true); // feminine plural, agreeing with "créatrices"
    }
    for (const label of ['Paris', 'Bruxelles', 'Genève', 'Montréal']) expect(cities.some((c) => c.label === label), label).toBe(true);
    expect(cities.find((c) => c.label === 'Nice')?.adjective).toBe('niçoises');
  });
});

describe('FR category deck', () => {
  it('covers every canonical tag exactly once, with ASCII slugs', () => {
    expect(categories.map((c) => c.id).sort()).toEqual([...TAGS].sort());
    for (const c of categories) {
      expect(c.slug, c.label).toBe(slugify(c.label));
      expect(c.slug, c.label).toMatch(ASCII_SLUG);
    }
    expect(categories.find((c) => c.id === 'tattooed')?.label).toBe('Tatouée');
    expect(categories.find((c) => c.id === 'tattooed')?.slug).toBe('tatouee');
    expect(categories.find((c) => c.id === 'girl-next-door')?.slug).toBe('fille-d-a-cote');
  });

  it('no label or slug trips the French banned list', () => {
    for (const c of categories) {
      expect(containsBannedPattern(c.label, 'fr'), c.label).toBe(false);
      expect(containsBannedPattern(c.slug, 'fr'), c.slug).toBe(false);
    }
    for (const c of cities) expect(containsBannedPattern(`${c.label} ${c.slug} ${c.locative} ${c.adjective}`, 'fr'), c.label).toBe(false);
  });
});

describe('FR title patterns (gate 21)', () => {
  const city = cities[0]!;
  const cat = categories[0]!;
  const hub = { count: 9, indexableCount: 9, freeCount: 3, trialCount: 2, topTags: ['Blonde'], topCities: ['Paris'], year: 2026, variant: 0, hrefs: { method: '/m/', free: '/f/', trials: '/t/', best: '/b/', new: '/n/', home: '/' } };

  it('never repeat a site-name token, so "OnlyFans" and "gratuites" appear at most once', () => {
    const titles = [
      keywords.home.title(48, 2026), keywords.city.title(city, 4, 2026), keywords.category.title(cat, 6, 2026),
      keywords.combo.title({ ...hub, city, category: cat, hrefs: { ...hub.hrefs, city: '/c/', category: '/k/' } }),
      keywords.free.title(28, 2026), keywords.trials.title(26, 2026), keywords.new.title(48, 2026), keywords.best.title(30, 2026), keywords.magazine.title(2026),
      keywords.creator.title({ name: 'Léa', handle: 'lea_paris', platform: null, place: 'Paris' }),
      keywords.creator.title({ name: 'Léa', handle: 'lea_paris', platform: 'Fansly', place: undefined }),
      ...buildArticles({ cities: [], categories: [] }).map((a) => keywords.brand(a.title)),
      ...statics.map((p) => keywords.brand(p.title)),
    ];
    for (const t of titles) expect(repeats(t), t).toEqual([]);
  });

  it('keeps the brand suffix on entity-led titles and drops it where the phrase is already in the title (docs/06 §D)', () => {
    expect(keywords.creator.title({ name: 'Léa', handle: 'lea_paris', platform: null, place: 'Paris' })).toBe('Léa (@lea_paris) — Paris | Créatrices OnlyFans Gratuites');
    expect(keywords.home.title(48, 2026)).toBe('OnlyFans Français — 48 créatrices à découvrir (2026)');
    expect(keywords.city.title(city, 4, 2026)).toBe('OnlyFans Paris — 4 créatrices à Paris (2026)');
    expect(keywords.best.title(30, 2026)).toBe('Meilleures créatrices OnlyFans — Top 30 (2026)');
    for (const t of [keywords.home.title(48, 2026), keywords.free.title(28, 2026), keywords.best.title(30, 2026)]) expect(t).not.toContain('|');
  });

  it('agrees singular and plural, so a one-creator hub does not read as a plural', () => {
    expect(keywords.city.title(city, 1, 2026)).toContain('1 créatrice à');
    expect(keywords.city.title(city, 2, 2026)).toContain('2 créatrices à');
    expect(keywords.free.title(1, 2026)).toContain('1 compte gratuit');
    expect(keywords.free.title(9, 2026)).toContain('9 comptes gratuits');
  });

  it('every description pattern fits the 120–160 window gate 6 enforces', () => {
    const city2 = { ...hub, city, combos: ['Blonde'] };
    const cat2 = { ...hub, category: cat, combos: ['Paris'] };
    const parts = [
      keywords.home.description(48), keywords.city.description(city2), keywords.category.description(cat2),
      keywords.combo.description({ ...hub, city, category: cat, hrefs: { ...hub.hrefs, city: '/c/', category: '/k/' } }),
      keywords.free.description(hub), keywords.trials.description(hub), keywords.new.description({ ...hub, from: 'mars 2026', to: 'août 2026' }),
      keywords.best.description({ ...hub, shown: 30, cities: ['Paris'], categories: ['Blonde'] }), keywords.magazine.description(4),
      keywords.creator.description({ name: 'Léa', platform: 'onlyfans', place: 'Paris', tags: ['Blonde', 'Fitness'], links: ['free', 'trial'], verified: 'août 2026' }),
      // The thinnest creator that can still be indexable: a page needs three varying fields to get prose at all,
      // and gate 6 only reads indexable pages, so a creator with no place, tags or links is out of scope here.
      keywords.creator.description({ name: 'Léa', platform: 'fansly', place: undefined, tags: ['Blonde'], links: ['vip'], verified: 'août 2026' }),
    ];
    for (const p of parts) {
      const fitted = fitDescription([...p, copy.descriptionPad]);
      expect(fitted.length, fitted).toBeGreaterThanOrEqual(120);
      expect(fitted.length, fitted).toBeLessThanOrEqual(160);
    }
  });

  // fitDescription only hard-trims when no prefix of the sentences lands in the window, and the result is a
  // description cut mid-sentence with an ellipsis. It passes gate 6 on length, so only this test catches it.
  it('never hard-trims a description, across every count, city, category and creator shape', () => {
    const fits = (parts: string[]): string => fitDescription([...parts, copy.descriptionPad]);
    const cases: string[][] = [];
    for (const city of cities) for (const count of [1, 6, 24, 120]) cases.push(keywords.city.description({ ...hub, count, city, combos: [] }));
    for (const category of categories) {
      for (const count of [1, 9, 40]) {
        cases.push(keywords.category.description({ ...hub, count, category, combos: [] }));
        cases.push(keywords.category.description({ ...hub, count, topCities: [], category, combos: [] }));
      }
      cases.push(keywords.combo.description({ ...hub, count: 5, city, category, hrefs: { ...hub.hrefs, city: '/c/', category: '/k/' } }));
    }
    for (const count of [1, 12, 138]) {
      cases.push(keywords.home.description(count), keywords.free.description({ ...hub, count }), keywords.trials.description({ ...hub, count }));
      cases.push(keywords.new.description({ ...hub, count, from: 'mars 2026', to: 'août 2026' }));
      cases.push(keywords.best.description({ ...hub, count, shown: count, cities: ['Paris'], categories: ['Blonde'] }));
    }
    // Creator shapes: every combination of place, tag count and link set, with a short and a long name.
    for (const name of ['Eva', 'Marie-Charlotte'])
      for (const place of [undefined, 'Paris', 'Montréal'])
        for (const tags of [[], ['Blonde'], ['Blonde', 'Fitness'], ['Blonde', 'Fitness', 'Fille d’à côté']])
          for (const links of [[], ['free'], ['vip'], ['free', 'trial'], ['free', 'trial', 'vip']] as ('free' | 'trial' | 'vip')[][])
            for (const platform of ['onlyfans', 'fansly', 'other'] as const) cases.push(keywords.creator.description({ name, platform, place, tags, links, verified: 'août 2026' }));

    for (const parts of cases) {
      const fitted = fits(parts);
      expect(fitted.endsWith('…'), fitted).toBe(false);
      expect(fitted.length, fitted).toBeLessThanOrEqual(160);
    }
  });
});

describe('FR legal set', () => {
  it('ships every page prompts/12 requires, and site.config exposes them to gate 20', () => {
    expect(statics.map((p) => p.slug)).toEqual([...LEGAL_SLUGS]);
    expect(requiredPages).toEqual(statics.map((p) => `${p.slug}/`));
    expect(statics.some((p) => p.slug === 'mentions-legales'), 'mandatory under LCEN art. 6-III').toBe(true);
  });

  it('every page carries a footer label, a fitting description and internal links, and trips no banned pattern', () => {
    for (const p of statics) {
      expect(p.footerLabel.length, p.slug).toBeGreaterThan(2);
      expect(p.description.length, p.slug).toBeGreaterThanOrEqual(120);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
      expect((p.body.match(/<a /g) ?? []).length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.body).not.toContain('<h1');
      expect(containsBannedPattern(`${p.title} ${p.description} ${p.h1} ${p.body}`, 'fr'), p.slug).toBe(false);
    }
  });
});

describe('FR magazine', () => {
  const hubs = { cities: [{ label: 'Paris', href: '/fr/ville/paris/' }, { label: 'Lyon', href: '/fr/ville/lyon/' }], categories: [{ label: 'Blonde', href: '/fr/categorie/blonde/' }] };

  it('ships the four launch articles, each long enough with at least four internal links', () => {
    const articles = buildArticles(hubs);
    expect(articles.map((a) => a.slug)).toEqual([
      'trouver-createurs-onlyfans-france', 'onlyfans-gratuit-comment-ca-marche', 'onlyfans-anonymat-paiement-confidentialite', 'createurs-onlyfans-par-ville',
    ]);
    for (const a of articles) {
      const words = a.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
      expect(words, a.slug).toBeGreaterThanOrEqual(750);
      expect((a.body.match(/<a /g) ?? []).length, a.slug).toBeGreaterThanOrEqual(4);
      expect(a.description.length, a.slug).toBeGreaterThanOrEqual(120);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(160);
      expect(containsBannedPattern(`${a.title} ${a.description} ${a.excerpt} ${a.body}`, 'fr'), a.slug).toBe(false);
      expect(a.body).not.toContain('<h1');
    }
  });

  it('links only hubs this build emits, so an empty inventory produces no dead city or category links', () => {
    const hrefs = (as: { body: string }[]): string[] => as.flatMap((a) => [...a.body.matchAll(/href="([^"]+)"/g)].map((m) => m[1]!));
    const empty = hrefs(buildArticles({ cities: [], categories: [] }));
    expect(empty.filter((href) => href.includes('/ville/') || href.includes('/categorie/'))).toEqual([]);
    expect(hrefs(buildArticles(hubs))).toContain('/fr/ville/paris/');
    for (const href of [...empty, ...hrefs(buildArticles(hubs))]) expect(href.endsWith('/'), href).toBe(true);
  });
});
