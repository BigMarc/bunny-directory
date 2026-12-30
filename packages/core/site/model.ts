// The whole site as data: snapshot + decks in, every page's view model + sitemap inventory out. Pure.
// Locale route files only pick a view by kind and render the matching template.
import { bestRanking } from '@directory/data/best.ts';
import { buildCreatorProse, decks, pickVariant } from '@directory/data/copy/index.ts';
import { buildFacets, sortCreators, type FacetEntry } from '@directory/data/facets.ts';
import { hashToInt, isSuppressed, sha256 } from '@directory/data/hash.ts';
import { fold, isBestHubIndexable, isCategoryHubIndexable, isCityHubIndexable, isCountryHubIndexable, isCreatorIndexable, isRenderable, THRESHOLDS } from '@directory/data/index-gates.ts';
import { relatedCreators } from '@directory/data/related.ts';
import { LOCALES, type Creator, type LinkType, type Locale } from '@directory/data/types.ts';
import { CARD_SIZES, EAGER_CARDS, imageUrl, largestRendition, srcset } from '../images/picture.ts';
import { buildAlternates, type Alternate } from '../seo/hreflang.ts';
import { article as articleLd, breadcrumbList, collectionPage, faqPage, itemList, organization, profilePage, website, type JsonLdNode } from '../seo/jsonld/index.ts';
import { PENDING_OPERATOR } from './organization.ts';
import { SLUG_TABLE } from './slug-table.ts';
import type {
  ArticleView, BestSlots, Card, CityEntry, ComboSlots, CountryEntry, CountrySlots, CreatorView, Crumb, Facet, Faq, FaqBlock, Head, HomeView, HubKind, HubSlots, HubView,
  MagazineView, MainData, Pager, Row, Site, SiteInput, SitemapItem,
} from './types.ts';

export const PAGE_SIZE = 48;
export const NEW_CAP = 60;
export const BEST_CAP = 30;
export const MAIN_SIZES = '(max-width: 40em) 7.5rem, 18rem';
const LINK_TYPES: LinkType[] = ['free', 'trial', 'vip'];

/** Join description sentences until 120–160 chars; hard-trim at a word boundary as the last resort. */
export function fitDescription(parts: string[], min = 120, max = 160): string {
  let out = '';
  for (const p of parts) {
    const next = out ? `${out} ${p}` : p;
    if (next.length > max) break;
    out = next;
    if (out.length >= min) return out;
  }
  if (out.length >= min) return out;
  // Overflow on the next part: keep the longest clause of it (cut at ", " or "; ") that still fits, closed with a full stop.
  const next = parts.find((p) => !out.includes(p));
  if (next) {
    const room = max - (out ? out.length + 1 : 0) - 1;
    const cut = next.slice(0, room).replace(/[,;][^,;]*$/, '');
    const clause = /[,;]/.test(next.slice(0, room)) ? `${cut}.` : null;
    if (clause && (out ? `${out} ${clause}` : clause).length >= min) return out ? `${out} ${clause}` : clause;
  }
  const all = parts.join(' ');
  if (all.length <= max) return all;
  return `${all.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

function countBy<T>(items: T[], keysOf: (item: T) => string[]): Map<string, number> {
  const m = new Map<string, number>();
  for (const it of items) for (const k of keysOf(it)) m.set(k, (m.get(k) ?? 0) + 1);
  return m;
}
const top = (m: Map<string, number>, n: number, except?: string): string[] =>
  [...m].filter(([k]) => k !== except).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n).map(([k]) => k);

const hashOf = (value: unknown): string => sha256(JSON.stringify(value));

export function createSite(input: SiteInput): Site {
  const { config, copy, keywords, slugs, cities, categories, articles, statics, suppression } = input;
  const { locale, siteUrl, year, today } = config;
  const deck = decks[locale];
  if (!deck) throw new Error(`no copy deck for locale "${locale}"`);
  const root = `${siteUrl.replace(/\/+$/, '')}/`;
  const { origin } = new URL(root);

  // --- urls ----------------------------------------------------------------------------------------
  const url = (...segs: (string | number | undefined)[]): string => `${root}${segs.filter((s) => s !== undefined && s !== '').map(String).join('/')}${segs.some((s) => s !== undefined && s !== '') ? '/' : ''}`;
  const href = (u: string): string => new URL(u).pathname;
  const pathOf = (u: string): string => `${u.slice(root.length)}index.html`;
  const U = {
    home: url(),
    free: url(slugs.free),
    trials: url(slugs.trials),
    new: url(slugs.new),
    best: url(slugs.best),
    magazine: url(slugs.magazine),
    creator: (slug: string) => url(slugs.creator, slug),
    city: (slug: string, page = 1) => url(slugs.city, slug, page > 1 ? page : undefined),
    category: (slug: string, page = 1) => url(slugs.category, slug, page > 1 ? page : undefined),
    combo: (cat: string, city: string, page = 1) => url(slugs.category, cat, city, page > 1 ? page : undefined),
    country: (slug: string, page = 1) => url(slugs.country, slug, page > 1 ? page : undefined), // only called when slugs.country exists
    article: (slug: string) => url(slugs.magazine, slug),
    page: (slug: string) => url(slug),
  };
  const HREFS = { method: href(U.page(slugs.method)), free: href(U.free), trials: href(U.trials), best: href(U.best), new: href(U.new), home: href(U.home) };

  // --- pool ----------------------------------------------------------------------------------------
  const suppressed = (c: Creator): boolean => isSuppressed(suppression, c.platform, c.handle);
  const pool = sortCreators(input.snapshot.filter((c) => isRenderable(c) && !suppressed(c) && c.locales.includes(locale)));
  const preview = pool.some((c) => c.verification_source.startsWith('fixture:')) ? copy.preview : undefined;
  const previewTitle = preview && keywords.previewTitle;
  const indexableCreators = pool.filter(isCreatorIndexable);
  const cityByLabel = new Map(cities.map((c) => [c.label, c]));
  /** Deck entry for a creator's city: `name`/label match, and the country must agree when both sides state one (Córdoba AR ≠ ES). */
  const cityOf = (c: Creator): CityEntry | undefined =>
    c.city ? cities.find((e) => fold(e.name ?? e.label) === fold(c.city!) && (!e.country || !c.country || e.country === c.country)) : undefined;
  const facets = buildFacets(pool, (c) => cityOf(c)?.label);
  const categoryById = new Map(categories.map((c) => [c.id, c]));
  const cityFacets = facets.cities.filter((f) => cityByLabel.has(f.key));
  const categoryFacets = facets.categories.filter((f) => categoryById.has(f.key));
  // country hubs (prompts/13): only when the locale supplies the deck, the copy block, the keyword block and the slug
  const countryByCode = new Map((input.countries ?? []).map((c) => [c.code, c]));
  const countryHubs = Boolean(slugs.country && copy.country && keywords.country && countryByCode.size);
  // Every deck country gets a hub (noindex below the gate) so the URL set is the deck, not the day's inventory — the magazine links them all.
  const countryFacets: FacetEntry[] = countryHubs ? (input.countries ?? []).map((c) => facets.countries.find((f) => f.key === c.code) ?? { key: c.code, creators: [], indexableCount: 0, indexable: false }) : [];
  const countryOf = (code: string | undefined): CountryEntry | undefined => (code && countryFacets.some((f) => f.key === code) ? countryByCode.get(code) : undefined);
  const tagLabel = (id: string): string => categoryById.get(id)?.label ?? id;
  const region = new Intl.DisplayNames([locale], { type: 'region' });
  const language = new Intl.DisplayNames([locale], { type: 'language' });

  // --- shared builders ------------------------------------------------------------------------------
  const org = organization({ id: config.org.id, name: config.org.name, url: config.org.url, sameAs: config.org.sameAs });
  const web = website({ name: config.siteName, url: root, inLanguage: config.hreflang, publisherId: config.org.id });
  const homeCrumb: Crumb = { href: HREFS.home, label: copy.homeLabel };
  const crumbsLd = (crumbs: Crumb[], self: string): JsonLdNode => breadcrumbList(crumbs.map((c) => ({ name: c.label, url: c.href ? `${origin}${c.href}` : self })));
  const partnerLocales = LOCALES.filter((l) => config.partners[l]);
  const partnerUrl = (l: Locale, ...segs: string[]): string => `${config.partners[l]!.replace(/\/+$/, '')}/${segs.join('/')}${segs.length ? '/' : ''}`;
  const alternatesFor = (indexable: boolean, locales: Locale[], urlFor: (l: Locale) => string): Alternate[] =>
    indexable && partnerLocales.length > 1 ? buildAlternates({ locales: locales.filter((l) => partnerLocales.includes(l)), urlFor }) : [];
  const selfOnly = (indexable: boolean, self: string): Alternate[] => alternatesFor(indexable, [locale], () => self);

  const card = (c: Creator): Card => {
    const image = c.images.find((i) => i.primary) ?? c.images[0];
    return {
      example: Boolean(preview), href: href(U.creator(c.slug)), name: c.name, handle: c.handle, city: c.city, tags: c.tags.map(tagLabel), links: { free: c.links.free, trial: c.links.trial, vip: c.links.vip },
      image: image ? { hash: image.hash, w: image.w, h: image.h } : undefined, imageBase: config.imageBase, alt: copy.cardAlt(c.name, c.handle, c.city), labels: copy.linkLabels, meta: copy.cardMeta?.(c),
    };
  };
  const lcpOf = (cards: Card[]): Head['lcp'] => {
    const first = cards.slice(0, EAGER_CARDS).find((c) => c.image);
    if (!first?.image) return undefined;
    // Must match the <img> Picture renders, or the preload fetches a second, unused file.
    const best = largestRendition(first.image);
    return { href: imageUrl(config.imageBase, first.image.hash, best.name, 'avif'), imagesrcset: srcset(config.imageBase, first.image, 'avif'), imagesizes: CARD_SIZES, type: 'image/avif' };
  };
  const list = (cards: Card[], ordered = false): JsonLdNode[] => preview || !cards.length ? [] : [itemList({ items: cards.map((c) => ({ url: `${origin}${c.href}`, name: c.name })), ordered })];
  const faqBlock = (items: Faq[]): FaqBlock => ({ heading: copy.headings.faq, items });
  const describe = (parts: string[]): string => fitDescription([...parts, copy.descriptionPad, config.siteName], 120, locale === 'en' ? 155 : 160);

  const slotsFor = (creators: Creator[], key: string): HubSlots => ({
    variant: hashToInt(sha256(`${locale}:${key}`)) % 12,
    count: creators.length,
    indexableCount: creators.filter(isCreatorIndexable).length,
    freeCount: creators.filter((c) => c.links.free).length,
    trialCount: creators.filter((c) => c.links.trial).length,
    bothCount: creators.filter((c) => c.links.free && c.links.trial).length,
    topTags: top(countBy(creators, (c) => c.tags), 3).map(tagLabel),
    topCities: top(countBy(creators, (c) => { const e = cityOf(c); return e ? [e.label] : []; }), 6),
    year,
    hrefs: HREFS,
  });
  const cityFacet = (items: FacetEntry[], heading: string): Facet => ({ heading, items: items.map((f) => ({ href: href(U.city(cityByLabel.get(f.key)!.slug)), label: f.key, count: f.creators.length })) });
  const categoryFacet = (items: FacetEntry[], heading: string): Facet => ({ heading, items: items.filter((f) => !categoryById.get(f.key)!.hidden).map((f) => ({ href: href(U.category(categoryById.get(f.key)!.slug)), label: tagLabel(f.key), count: f.creators.length })) });
  const byCount = (items: FacetEntry[], n: number, except?: string): FacetEntry[] => [...items].filter((f) => f.key !== except).sort((a, b) => b.creators.length - a.creators.length || a.key.localeCompare(b.key)).slice(0, n);
  const countryFacet = (items: FacetEntry[], heading: string): Facet => ({ heading, items: items.map((f) => ({ href: href(U.country(countryByCode.get(f.key)!.slug)), label: countryByCode.get(f.key)!.label, count: f.creators.length })) });
  /** The country facet for a hub, or nothing when the locale has no country hubs (or none besides `except`). */
  const countryFacetsFor = (heading: string, except?: string): Facet[] => {
    const items = byCount(countryFacets, 6, except);
    return items.length ? [countryFacet(items, heading)] : [];
  };
  const countryCrumb = (code: string | undefined): Crumb[] => {
    const e = countryOf(code);
    return e ? [{ href: href(U.country(e.slug)), label: e.label }] : [];
  };

  // --- hubs (paginated) ----------------------------------------------------------------------------
  type HubSpec = {
    kind: HubKind; base: string; segment: string | undefined; title: string; description: string; h1: string; lead: string; note?: string; prose: string[];
    creators: Creator[]; indexable: boolean; count: number; facets: Facet[]; faq?: Faq[]; crumbs: Crumb[]; alternates: (indexable: boolean, self: string) => Alternate[];
    parents?: string; cap?: number; ordered?: boolean; cardsHeading?: string;
  };
  function hubPages(spec: HubSpec): HubView[] {
    const all = spec.cap ? spec.creators.slice(0, spec.cap) : spec.creators;
    const total = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
    const pageUrl = (n: number): string => (n > 1 ? `${spec.base}${n}/` : spec.base);
    const views: HubView[] = [];
    for (let n = 1; n <= total; n++) {
      const self = pageUrl(n);
      const cards = all.slice((n - 1) * PAGE_SIZE, n * PAGE_SIZE).map(card);
      const indexable = spec.indexable && n === 1;
      const pageLabel = copy.pager.current(n, total);
      const title = previewTitle ? previewTitle(spec.title, n) : n > 1 ? `${spec.title} – ${pageLabel}` : spec.title;
      const description = preview
        ? describe(n === 1 ? [preview, spec.title + '.'] : [preview, pageLabel + '.', spec.title + '.'])
        : n === 1 ? spec.description : describe([pageLabel + '.', spec.description]);
      const faq = n === 1 && spec.faq && spec.faq.length > 0 ? faqBlock(spec.faq) : undefined;
      const h1 = n === 1 ? spec.h1 : `${spec.h1} – ${pageLabel}`;
      const crumbs = n === 1 ? spec.crumbs : [
        ...spec.crumbs.slice(0, -1), { label: spec.crumbs.at(-1)!.label, href: href(spec.base) }, { label: pageLabel },
      ];
      const jsonld: JsonLdNode[] = [org, web, collectionPage({ url: self, name: h1, inLanguage: config.hreflang, description }), ...list(cards, spec.ordered), crumbsLd(crumbs, self)];
      if (faq && !preview && locale !== 'en') jsonld.push(faqPage(faq.items));
      const pager: Pager | undefined = total > 1 ? { current: n, total, hrefFor: (p) => href(pageUrl(p)), labels: { nav: copy.pager.nav, prev: copy.pager.prev, next: copy.pager.next, current: copy.pager.current(n, total) } } : undefined;
      // The English offer guides put several screens of checks ahead of their first grid.
      const guide = copy.offerHelp && n === 1 && (spec.kind === 'free' || spec.kind === 'trials');
      const main: MainData = { template: spec.kind, count: spec.count, page: total > 1 ? n : undefined, parents: spec.parents };
      views.push({
        kind: spec.kind, path: pathOf(self), url: self, segment: n > 1 ? [spec.segment, n].filter((x) => x !== undefined).join('/') : spec.segment, indexable,
        head: {
          title, description, canonical: self, alternates: spec.alternates(indexable, self),
          robots: indexable ? 'index' : 'noindex', jsonld, og: { siteName: config.siteName, locale: config.ogLocale }, lcp: guide ? undefined : lcpOf(cards),
          prev: n > 1 ? pageUrl(n - 1) : undefined, next: n < total ? pageUrl(n + 1) : undefined,
        },
        main, crumbs, h1, lead: spec.lead, note: n === 1 ? spec.note : undefined, prose: n === 1 ? spec.prose : [], cardsHeading: spec.cardsHeading ?? copy.headings.creators,
        cards, facets: spec.facets, faq, pager,
      });
    }
    return views;
  }

  const hubs: HubView[] = [];

  // country hubs — prompts/13 (es only in v1): between the home page and the city hubs, gentilicio as H1
  if (countryHubs) {
    const cc = copy.country!;
    for (const f of countryFacets) {
      const country = countryByCode.get(f.key)!;
      const citiesIn = byCount(cityFacets.filter((cf) => cityByLabel.get(cf.key)!.country === f.key), cityFacets.length);
      const slots: CountrySlots = { ...slotsFor(f.creators, `country:${country.slug}`), country, cities: citiesIn.map((cf) => ({ label: cf.key, count: cf.creators.length })) };
      hubs.push(...hubPages({
        kind: 'country', base: U.country(country.slug), segment: country.slug, title: keywords.country!.title(country, f.creators.length, year), description: describe(keywords.country!.description(slots)),
        h1: cc.h1(country), lead: cc.lead(slots), prose: cc.prose(slots), creators: f.creators, indexable: isCountryHubIndexable(f.indexableCount), count: f.indexableCount,
        facets: [...(citiesIn.length ? [cityFacet(citiesIn, cc.headings.cities(country))] : []), ...countryFacetsFor(cc.headings.others, f.key), categoryFacet(byCount(categoryFacets, 6), copy.headings.categories)],
        faq: cc.faq(slots), crumbs: [homeCrumb, { label: country.label }], alternates: selfOnly,
      }));
    }
  }

  // city hubs
  for (const f of cityFacets) {
    const city = cityByLabel.get(f.key)!;
    const combos = facets.combos.filter((c) => c.city === f.key && categoryById.has(c.category));
    const slots = { ...slotsFor(f.creators, `city:${city.slug}`), city, combos: combos.map((c) => tagLabel(c.category)) };
    const comboFacet: Facet = { heading: copy.headings.combosInCity(city), items: combos.map((c) => ({ href: href(U.combo(categoryById.get(c.category)!.slug, city.slug)), label: tagLabel(c.category), count: c.creators.length })) };
    hubs.push(...hubPages({
      kind: 'city', base: U.city(city.slug), segment: city.slug, title: keywords.city.title(city, f.creators.length, year), description: describe(keywords.city.description(slots)),
      h1: copy.city.h1(city), lead: copy.city.lead(slots), prose: copy.city.prose(slots), creators: f.creators, indexable: isCityHubIndexable(f.indexableCount), count: f.indexableCount,
      facets: [...(combos.length ? [comboFacet] : []), cityFacet(byCount(cityFacets, 6, f.key), copy.headings.otherCities)], faq: copy.city.faq(slots),
      crumbs: [homeCrumb, ...countryCrumb(city.country), { label: city.label }], alternates: selfOnly,
    }));
  }

  // category hubs
  for (const f of categoryFacets) {
    const category = categoryById.get(f.key)!;
    const combos = facets.combos.filter((c) => c.category === f.key && cityByLabel.has(c.city));
    const slots = { ...slotsFor(f.creators, `category:${category.slug}`), category, combos: combos.map((c) => c.city) };
    const comboFacet: Facet = { heading: copy.headings.combosInCategory(category), items: combos.map((c) => ({ href: href(U.combo(category.slug, cityByLabel.get(c.city)!.slug)), label: c.city, count: c.creators.length })) };
    hubs.push(...hubPages({
      kind: 'category', base: U.category(category.slug), segment: category.slug, title: keywords.category.title(category, f.creators.length, year), description: describe(keywords.category.description(slots)),
      h1: copy.category.h1(category), lead: copy.category.lead(slots), prose: copy.category.prose(slots), creators: f.creators, indexable: isCategoryHubIndexable(f.indexableCount), count: f.indexableCount,
      facets: [...(combos.length ? [comboFacet] : []), categoryFacet(byCount(categoryFacets, 6, f.key), copy.headings.otherCategories)], faq: copy.category.faq(slots),
      crumbs: [homeCrumb, { label: category.label }], alternates: selfOnly,
    }));
  }

  // combos — only the ones buildFacets let through (docs/03 §5: the rest must not exist as URLs)
  for (const c of facets.combos) {
    const city = cityByLabel.get(c.city);
    const category = categoryById.get(c.category);
    if (!city || !category) continue;
    const cityHref = href(U.city(city.slug));
    const categoryHref = href(U.category(category.slug));
    const slots: ComboSlots = { ...slotsFor(c.creators, `combo:${category.slug}/${city.slug}`), city, category, hrefs: { ...HREFS, city: cityHref, category: categoryHref } };
    hubs.push(...hubPages({
      kind: 'combo', base: U.combo(category.slug, city.slug), segment: `${category.slug}/${city.slug}`, title: keywords.combo.title(slots), description: describe(keywords.combo.description(slots)),
      h1: copy.combo.h1(slots), lead: copy.combo.lead(slots), prose: copy.combo.prose(slots), creators: c.creators, indexable: true, count: c.indexableCount,
      facets: [
        { heading: copy.headings.combosInCity(city), items: facets.combos.filter((o) => o.city === c.city && o.category !== c.category && categoryById.has(o.category)).map((o) => ({ href: href(U.combo(categoryById.get(o.category)!.slug, city.slug)), label: tagLabel(o.category), count: o.creators.length })) },
        { heading: copy.headings.combosInCategory(category), items: facets.combos.filter((o) => o.category === c.category && o.city !== c.city && cityByLabel.has(o.city)).map((o) => ({ href: href(U.combo(category.slug, cityByLabel.get(o.city)!.slug)), label: o.city, count: o.creators.length })) },
      ].filter((f) => f.items.length > 0),
      faq: copy.combo.faq(slots), crumbs: [homeCrumb, { href: categoryHref, label: category.label }, { label: city.label }], alternates: selfOnly, parents: `${categoryHref} ${cityHref}`,
    }));
  }

  // free / trials
  /** A page family that exists in EVERY locale under a slug-table segment: declare one alternate per built locale.
   *  Only for families the slug table maps — a page whose slug is locale-invented (most legal pages, magazine
   *  articles) stays self-only, because docs/03 forbids pointing an alternate at a URL that does not exist. */
  type SharedFamily = keyof (typeof SLUG_TABLE)['en'];
  // A segment can be absent in some locales (`country` is es-only), and an alternate must point at a URL that exists.
  const staticAlternates = (kind: SharedFamily) => (indexable: boolean) =>
    alternatesFor(indexable, partnerLocales.filter((l) => SLUG_TABLE[l][kind]), (l) => partnerUrl(l, SLUG_TABLE[l][kind]!));
  /** Reverse the slug table: a static page whose slug is a shared family gets the cluster, anything else self-only. */
  const SHARED_STATIC: Partial<Record<string, SharedFamily>> = { [slugs.method]: 'method', [slugs.removal]: 'removal' };
  for (const kind of ['free', 'trials'] as const) {
    const creators = pool.filter((c) => (kind === 'free' ? c.links.free : c.links.trial));
    const slots = slotsFor(creators, kind);
    hubs.push(...hubPages({
      kind, base: U[kind], segment: undefined, title: keywords[kind].title(creators.length, year), description: describe(keywords[kind].description(slots)),
      h1: copy[kind].h1, lead: copy[kind].lead(slots), note: copy[kind].note?.(slots), prose: copy[kind].prose(slots), creators, indexable: kind === 'trials' || creators.length >= THRESHOLDS.hub, count: creators.length,
      facets: [...countryFacetsFor(copy.country?.headings.all ?? ''), cityFacet(byCount(cityFacets, 6), copy.headings.cities), categoryFacet(byCount(categoryFacets, 6), copy.headings.categories)], faq: copy[kind].faq(slots),
      crumbs: [homeCrumb, { label: copy.nav[kind] }], alternates: staticAlternates(kind),
    }));
  }

  // new
  {
    const creators = [...pool].sort((a, b) => b.first_seen.localeCompare(a.first_seen) || a.id.localeCompare(b.id)).slice(0, NEW_CAP);
    const slots = { ...slotsFor(creators, 'new'), from: copy.monthYear(creators.at(-1)?.first_seen ?? today), to: copy.monthYear(creators[0]?.first_seen ?? today) };
    hubs.push(...hubPages({
      kind: 'new', base: U.new, segment: undefined, title: keywords.new.title(creators.length, year), description: describe(keywords.new.description(slots)),
      h1: copy.new.h1, lead: copy.new.lead(slots), prose: copy.new.prose(slots), creators, indexable: creators.length >= THRESHOLDS.hub, count: creators.length, cardsHeading: copy.headings.newest,
      facets: [...countryFacetsFor(copy.country?.headings.all ?? ''), cityFacet(byCount(cityFacets, locale === 'en' ? cityFacets.length : 6), copy.headings.cities), categoryFacet(byCount(categoryFacets, 6), copy.headings.categories)],
      crumbs: [homeCrumb, { label: copy.nav.new }], alternates: staticAlternates('new'),
    }));
  }

  // best — docs/06 §E
  {
    const ranked = bestRanking(pool, today, BEST_CAP);
    const slots: BestSlots = { ...slotsFor(ranked, 'best'), shown: ranked.length, cities: top(countBy(ranked, (c) => (c.city ? [c.city] : [])), 6), categories: top(countBy(ranked, (c) => c.tags), 6).map(tagLabel) };
    hubs.push(...hubPages({
      kind: 'best', base: U.best, segment: undefined, title: keywords.best.title(preview ? 0 : ranked.length, year), description: describe(keywords.best.description(slots)),
      h1: copy.best.h1, note: copy.best.note(slots), lead: copy.best.lead(slots), prose: copy.best.prose(slots), creators: ranked, indexable: isBestHubIndexable(indexableCreators.length), count: indexableCreators.length,
      cardsHeading: copy.headings.ranked, ordered: true,
      facets: [categoryFacet(categoryFacets, copy.headings.categories), ...countryFacetsFor(copy.country?.headings.all ?? ''), cityFacet(byCount(cityFacets, 6), copy.headings.cities)], faq: copy.best.faq(slots),
      crumbs: [homeCrumb, { label: copy.nav.best }], alternates: staticAlternates('best'),
    }));
  }

  // A paid-only listing can fall outside both capped lists and have no public city or category.
  // Provide a route from New without mixing older entries into the dated results or their ItemList.
  const homeCards = pool.slice(0, 24).map(card);
  if (copy.headings.otherEntries && pool.length > NEW_CAP) {
    const linked = new Set(homeCards.map((item) => item.href));
    for (const hub of hubs) for (const item of hub.cards) linked.add(item.href);
    const items = pool.filter((c) => !linked.has(href(U.creator(c.slug)))).map((c) => ({
      href: href(U.creator(c.slug)), label: `${c.name} (@${c.handle}) · ${copy.platform[c.platform]}`,
    }));
    if (items.length) hubs.find((h) => h.kind === 'new')!.facets.push({ heading: copy.headings.otherEntries, items });
  }

  // Keep the first-seen order across page boundaries. These links are separate from related matches.
  const byDate = new Map<string, Facet>();
  if (copy.headings.byDate) {
    const latest = hubs.filter((h) => h.kind === 'new').flatMap((h) => h.cards.map((item) => ({ item, page: href(h.url) })));
    for (const [i, { item, page }] of latest.entries()) {
      const previous = latest[i - 1]?.item;
      const next = latest[i + 1]?.item;
      byDate.set(item.href, { heading: copy.headings.byDate.heading, items: [
        ...(previous ? [{ href: previous.href, label: `${copy.headings.byDate.previous} · @${previous.handle}` }] : []),
        { href: `${page}#listings`, label: copy.headings.newest },
        ...(next ? [{ href: next.href, label: `${copy.headings.byDate.next} · @${next.handle}` }] : []),
      ] });
    }
  }

  // --- creators --------------------------------------------------------------------------------------
  const creators: CreatorView[] = pool.map((c) => {
    const self = U.creator(c.slug);
    const indexable = isCreatorIndexable(c);
    const prose = indexable ? (buildCreatorProse(c, locale) ?? '') : '';
    const city = cityOf(c);
    const country = countryOf(c.country);
    const place = c.city ?? (c.country ? (region.of(c.country) as string) : undefined);
    const image = c.images.find((i) => i.primary) ?? c.images[0];
    const links = LINK_TYPES.filter((t) => c.links[t]);
    const socials = preview ? [] : (c.links.socials ?? []).map((s) => ({ label: deck.socialLabels[s.platform] ?? s.platform.charAt(0).toUpperCase() + s.platform.slice(1), href: s.url }));
    const access = c.links.free ? 'free' : c.links.trial ? 'trials' : undefined;
    const parent = city ? { href: href(U.city(city.slug)), label: city.label }
      : locale === 'en' && access ? { href: href(U[access]), label: copy.nav[access] } : undefined;
    const crumbs: Crumb[] = [homeCrumb, ...countryCrumb(c.country), ...(parent ? [parent] : []), { label: c.name }];
    const rows: Row[] = [
      { label: copy.rows.platform, value: copy.platform[c.platform] },
      { label: copy.rows.city, value: city ? undefined : c.city, items: city ? [{ label: city.label, href: href(U.city(city.slug)) }] : undefined },
      { label: copy.rows.country, value: country || !c.country ? undefined : (region.of(c.country) as string), items: country ? [{ label: country.label, href: href(U.country(country.slug)) }] : undefined },
      { label: copy.rows.languages, value: c.languages.map((l) => language.of(l) as string).join(', ') },
      { label: copy.rows.tags, items: c.tags.filter((t) => categoryById.has(t)).map((t) => ({ label: tagLabel(t), href: href(U.category(categoryById.get(t)!.slug)) })) },
      { label: copy.rows.activity, value: c.activity && c.activity !== 'unknown' ? copy.activity[c.activity] : undefined },
      { label: copy.rows.firstSeen, value: copy.monthYear(c.first_seen) },
      { label: copy.rows.lastVerified, value: (copy.linkDate ?? copy.monthYear)(c.last_verified) },
      ...(copy.rows.linksChecked && copy.linkDate ? [{ label: copy.rows.linksChecked, value: copy.linkDate(c.links_checked) }] : []),
    ];
    const h1 = `${c.name} (@${c.handle})`;
    const account = `@${c.handle} · ${copy.platform[c.platform]}`;
    const photo = image ? imageUrl(config.imageBase, image.hash, largestRendition(image).name, 'webp') : undefined;
    const jsonld: JsonLdNode[] = [org, web];
    // Permission to list an account doesn't establish authorship, affiliation or even a single person.
    if (!preview) jsonld.push(locale === 'en'
      ? { '@type': 'WebPage', '@id': self, url: self, name: h1, inLanguage: config.hreflang, ...(photo && { image: photo }) }
      : profilePage({ url: self, name: c.name, handle: c.handle, sameAs: socials.map((s) => s.href), addressLocality: c.city, dateModified: c.last_verified, image: photo }));
    jsonld.push(crumbsLd(crumbs, self));
    return {
      path: pathOf(self), url: self, segment: c.slug, indexable,
      head: {
        title: previewTitle ? previewTitle(account) : keywords.creator.title({ name: c.name, handle: c.handle, platform: c.platform === 'onlyfans' ? null : copy.platform[c.platform], place }),
        description: preview ? describe([preview, account + '.']) : describe(keywords.creator.description({ name: c.name, handle: c.handle, platform: c.platform, place, tags: c.tags.map(tagLabel), links, verified: copy.monthYear(c.last_verified) })),
        canonical: self, alternates: alternatesFor(indexable, c.locales as Locale[], (l) => partnerUrl(l, SLUG_TABLE[l].creator, c.slug)), robots: indexable ? 'index' : 'noindex', jsonld,
        og: { siteName: config.siteName, locale: config.ogLocale, type: preview ? 'website' : 'profile', image: preview ? undefined : photo },
        lcp: image ? { href: imageUrl(config.imageBase, image.hash, largestRendition(image).name, 'avif'), imagesrcset: srcset(config.imageBase, image, 'avif'), imagesizes: MAIN_SIZES, type: 'image/avif' } : undefined,
      },
      main: { template: 'creator' }, crumbs, h1, name: c.name, image: image ? { hash: image.hash, w: image.w, h: image.h } : undefined, imageBase: config.imageBase,
      accessSummary: copy.accessSummary?.(c), byDate: byDate.get(href(self)),
      alt: copy.mainAlt(c.name, c.handle), sizes: MAIN_SIZES, links: c.links, linkLabels: copy.linkLabels, socials, socialsHeading: copy.headings.socials, rows, dataCaption: copy.headings.data,
      prose: prose ? prose.split('\n\n') : [], related: relatedCreators(c, pool).map(card), relatedHeading: copy.headings.related,
      removal: { text: copy.removal.text, href: href(U.page(slugs.removal)), label: copy.removal.label },
    };
  });

  // --- home ------------------------------------------------------------------------------------------
  const homeSlots = { ...slotsFor(pool, 'home'), cities: cityFacets.length, categories: categoryFacets.length, countries: countryFacets.length };
  const homeFaq = faqBlock(copy.home.faq(homeSlots));
  const home: HomeView = {
    path: 'index.html', url: U.home, segment: undefined, indexable: true,
    head: {
      title: previewTitle ? previewTitle(keywords.home.title(0, year)) : keywords.home.title(pool.length, year),
      description: preview ? describe([preview, keywords.home.title(0, year) + '.']) : describe(keywords.home.description(pool.length)), canonical: U.home,
      alternates: alternatesFor(true, partnerLocales, (l) => partnerUrl(l)), robots: 'index',
      jsonld: [web, org, ...list(homeCards), ...(preview || locale === 'en' ? [] : [faqPage(homeFaq.items)])], og: { siteName: config.siteName, locale: config.ogLocale }, lcp: locale === 'en' ? undefined : lcpOf(homeCards),
    },
    main: { template: 'home' }, crumbs: [], h1: copy.home.h1, lead: copy.home.lead(homeSlots), intro: copy.home.intro(homeSlots), cardsHeading: copy.headings.creators, cards: homeCards,
    sections: copy.home.sections(homeSlots), facets: [...(countryFacets.length ? [countryFacet(byCount(countryFacets, countryFacets.length), copy.country!.headings.all)] : []), cityFacet(cityFacets, copy.headings.cities), categoryFacet(categoryFacets, copy.headings.categories)], faq: homeFaq,
  };

  // --- magazine + static pages -------------------------------------------------------------------------
  const magazineCrumb: Crumb = { href: href(U.magazine), label: copy.nav.magazine };
  const articleViews: ArticleView[] = articles.map((a) => {
    const self = U.article(a.slug);
    const crumbs = [homeCrumb, magazineCrumb, { label: a.title }];
    return {
      path: pathOf(self), url: self, segment: a.slug, indexable: true,
      head: {
        title: keywords.brand(a.title), description: describe([a.description]), canonical: self, alternates: selfOnly(true, self), robots: 'index',
        jsonld: [org, web, articleLd({ url: self, headline: a.title, description: a.description, datePublished: a.published, dateModified: a.modified, authorName: a.author, authorUrl: a.authorHref && new URL(a.authorHref, root).href, publisherId: config.org.id, inLanguage: config.hreflang }), crumbsLd(crumbs, self)],
        og: { siteName: config.siteName, locale: config.ogLocale, type: 'article' },
      },
      byline: copy.magazine.published && copy.magazine.updated
        ? { author: a.author, authorHref: a.authorHref, published: a.published, modified: a.modified } : undefined,
      main: { template: 'article' }, crumbs, h1: a.title, dateline: `${a.author} · ${(copy.linkDate ?? copy.monthYear)(a.modified)}`, body: a.body,
    };
  });
  const magazine: MagazineView = {
    path: pathOf(U.magazine), url: U.magazine, segment: undefined, indexable: true,
    head: {
      title: keywords.magazine.title(year), description: describe(keywords.magazine.description(articles.length)), canonical: U.magazine, alternates: staticAlternates('magazine')(true), robots: 'index',
      jsonld: [org, web, collectionPage({ url: U.magazine, name: copy.magazine.h1, inLanguage: config.hreflang }), itemList({ items: articleViews.map((a) => ({ url: a.url, name: a.h1 })) }), crumbsLd([homeCrumb, { label: copy.nav.magazine }], U.magazine)],
      og: { siteName: config.siteName, locale: config.ogLocale },
    },
    main: { template: 'magazine' }, crumbs: [homeCrumb, { label: copy.nav.magazine }], h1: copy.magazine.h1, intro: copy.magazine.intro,
    items: articleViews.map((a, i) => ({ href: href(a.url), title: a.h1, excerpt: articles[i]!.excerpt, date: (copy.linkDate ?? copy.monthYear)(articles[i]!.modified) })),
  };
  const staticViews: ArticleView[] = statics.map((p) => {
    const self = U.page(p.slug);
    const parent = statics.find((q) => p.slug.startsWith(`${q.slug}/`));
    const crumbs: Crumb[] = [homeCrumb, ...(parent ? [{ href: href(U.page(parent.slug)), label: parent.h1 }] : []), { label: p.h1 }];
    return {
      path: pathOf(self), url: self, segment: p.slug, indexable: true,
      head: {
        title: keywords.brand(p.title), description: describe([p.description]), canonical: self,
        alternates: (SHARED_STATIC[p.slug] ? staticAlternates(SHARED_STATIC[p.slug]!) : (i: boolean) => selfOnly(i, self))(true),
        robots: 'index', jsonld: [org, web, crumbsLd(crumbs, self)], og: { siteName: config.siteName, locale: config.ogLocale },
      },
      main: { template: 'page' }, crumbs, h1: p.h1, body: p.body,
    };
  });
  const notFoundUrl = `${root}404.html`;
  const notFound: ArticleView = {
    path: '404.html', url: notFoundUrl, segment: undefined, indexable: false,
    head: { title: copy.notFound.title, description: copy.notFound.description, canonical: notFoundUrl, alternates: [], robots: 'noindex', jsonld: [org, web], og: { siteName: config.siteName, locale: config.ogLocale } },
    main: { template: '404' }, crumbs: [homeCrumb], h1: copy.notFound.h1, body: copy.notFound.body,
  };

  // --- chrome ------------------------------------------------------------------------------------------
  const chrome: Site['chrome'] = {
    header: { siteName: config.siteName, homeHref: HREFS.home, navLabel: copy.navLabel, nav: [{ href: HREFS.free, label: copy.nav.free }, { href: HREFS.trials, label: copy.nav.trials }, ...(pool.length ? [{ href: HREFS.new, label: copy.nav.new }, { href: HREFS.best, label: copy.nav.best }] : []), { href: href(U.magazine), label: copy.nav.magazine }, ...statics.flatMap((p) => (p.nav ? [{ href: href(U.page(p.slug)), label: p.nav }] : []))] },
    footer: { navLabel: copy.footerNavLabel, links: statics.map((p) => ({ href: href(U.page(p.slug)), label: p.footerLabel })), disclaimer: copy.disclaimer, copyright: config.org.name === PENDING_OPERATOR ? '' : copy.copyright(year, config.org.name) },
    age: copy.age, skip: copy.skip,
  };

  // --- closed site: nothing is offered to search engines, whatever the data gates above decided -----------
  for (const p of [home, ...hubs, ...creators, magazine, ...articleViews, ...staticViews, notFound]) {
    if (config.org.name === PENDING_OPERATOR) {
      p.head.jsonld = p.head.jsonld.filter((node) => node !== org);
      for (const node of p.head.jsonld) delete node.publisher;
    }
    if (config.open === false || config.noindex?.some((dir) => p.path === `${dir}/index.html`)) {
      p.indexable = false;
      p.head.robots = 'noindex';
      if (config.open === false) p.head.nofollow = true;
      p.head.alternates = [];
    }
  }

  // --- sitemap inventory + stats -------------------------------------------------------------------------
  const strip = (view: { head: Head }) => ({ ...view, head: { ...view.head, lcp: undefined } });
  const sitemap: SitemapItem[] = [];
  const add = (group: string, view: { url: string; indexable: boolean; head: Head }, hashSource: unknown = view, modified?: string): void => {
    if (view.indexable) sitemap.push({ group, loc: view.url, hash: hashOf(hashSource), modified });
  };
  add('static', home, strip(home));
  for (const h of hubs) add(h.kind === 'city' ? 'cities' : h.kind === 'category' ? 'categories' : h.kind === 'combo' ? 'combos' : h.kind === 'country' ? 'countries' : 'static', h, strip(h));
  for (const c of creators) add('creators', c, strip(c));
  add('magazine', magazine);
  articleViews.forEach((view, i) => add('magazine', view, view, articles[i]!.modified));
  for (const s of staticViews) add('static', s);

  const stats: Site['stats'] = {};
  const tally = (template: string, indexable: boolean): void => {
    const s = (stats[template] ??= { indexable: 0, noindex: 0 });
    if (indexable) s.indexable++;
    else s.noindex++;
  };
  tally('home', home.indexable);
  for (const h of hubs) tally(h.main.page && h.main.page > 1 ? `${h.kind}-pagination` : h.kind, h.indexable);
  for (const c of creators) tally('creator', c.indexable);
  tally('magazine', magazine.indexable);
  for (const a of articleViews) tally('article', a.indexable);
  for (const s of staticViews) tally('page', s.indexable);

  return { config, copy, preview, chrome, home, creators, hubs, magazine, articles: articleViews, statics: staticViews, notFound, sitemap, stats };
}

/** Deterministic variant choice for hub prose, seeded by the page's own key (same engine as creator prose). */
export const pick = <T>(variants: T[], key: string, block: string): T => pickVariant(variants, key, block);
