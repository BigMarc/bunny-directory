// View models the templates render. Everything here is plain data (plus the pager's hrefFor), built once by model.ts.
import type { Creator, LinkType, Locale } from '@directory/data/types.ts';
import type { Alternate } from '../seo/hreflang.ts';
import type { JsonLdNode } from '../seo/jsonld/index.ts';
import type { SlugMap } from './slug-table.ts';

export type SiteConfig = {
  locale: Locale;
  hreflang: string; // <html lang> and the hreflang code
  ogLocale: string; // e.g. hu_HU
  siteUrl: string; // absolute locale root, no trailing slash, e.g. https://host/hu
  siteName: string;
  partners: Partial<Record<Locale, string>>; // locale → absolute root with trailing slash; only built locales
  imageBase: string; // absolute base of the ingest image renditions
  org: { id: string; name: string; url: string; sameAs?: string[] }; // ONE entity across all locales (docs/06 §C)
  contactEmail?: string;
  open?: boolean; // false = every page is noindex and the sitemap is empty (until launch)
  noindex?: string[]; // page directories that stay noindex when the site is open
  indexNowKey?: string;
  today: string; // ISO date, injected once per build
  year: number;
};

// Hand-authored per locale (docs/01). Hungarian needs the inflected forms stored, never generated (prompts/14).
// `country` (ISO) files a creator by city AND country; `name` is the raw city string to match when the label is
// disambiguated ("Córdoba" for "Córdoba (Argentina)", prompts/13). Both optional; default = match on label.
export type CityEntry = { label: string; slug: string; locative: string; adjective: string; country?: string; name?: string };
export type CategoryEntry = { id: string; label: string; slug: string; blurb?: string; hidden?: boolean /* out of every category nav, still a URL (es: latina) */; plural?: string /* inflected form for "{n} creadoras {plural}" phrasing; falls back to the label */ };
// Country hubs (prompts/13, es only in v1): the gentilicio is the H1 and head keyword, not the country name.
export type CountryEntry = { code: string; label: string; slug: string; gentilicio: string; locative: string; blurb?: string };

export type Faq = { q: string; a: string };
export type Article = { slug: string; title: string; description: string; excerpt: string; published: string; modified: string; author: string; authorHref?: string; body: string };
export type StaticPage = { slug: string; title: string; description: string; h1: string; body: string; footerLabel: string; nav?: string /* label in the header menu; absent = footer only */ };

export type Head = {
  title: string;
  description: string;
  canonical: string;
  alternates: Alternate[];
  robots: 'index' | 'noindex';
  nofollow?: boolean;
  jsonld: JsonLdNode[];
  og: { siteName: string; locale: string; type?: 'website' | 'profile' | 'article'; image?: string };
  lcp?: { href: string; imagesrcset?: string; imagesizes?: string; type?: string };
  prev?: string;
  next?: string;
};
export type MainData = { template: string; count?: number; page?: number; parents?: string };
export type Card = {
  example?: boolean;
  href: string; name: string; handle: string; city?: string; tags: string[]; links: { free?: string; trial?: string; vip?: string };
  image?: { hash: string; w: number; h: number }; imageBase: string; alt: string; labels: Record<LinkType, string>;
  meta?: string; // platform and the date the links were last opened
};
export type Crumb = { href?: string; label: string };
export type Facet = { heading: string; items: { href: string; label: string; count?: number }[] };
export type Pager = { current: number; total: number; hrefFor: (page: number) => string; labels: { nav: string; prev: string; next: string; current: string } };
export type FaqBlock = { heading: string; items: Faq[] };

type PageBase = { path: string; url: string; segment: string | undefined; indexable: boolean; head: Head; main: MainData; crumbs: Crumb[] };

export type HubKind = 'city' | 'category' | 'combo' | 'free' | 'trials' | 'new' | 'best' | 'country';
export type HubView = PageBase & {
  kind: HubKind; h1: string; lead?: string; note?: string; prose: string[]; cardsHeading: string; cards: Card[]; facets: Facet[]; faq?: FaqBlock; pager?: Pager;
};
export type Row = { label: string; value?: string; items?: { label: string; href: string }[] };
export type CreatorView = PageBase & {
  accessSummary?: string;
  byDate?: Facet;
  h1: string; name: string; image?: { hash: string; w: number; h: number }; imageBase: string; alt: string; sizes: string;
  links: Creator['links']; linkLabels: Record<LinkType, string>; socials: { label: string; href: string }[]; socialsHeading: string;
  rows: Row[]; dataCaption: string; prose: string[]; related: Card[]; relatedHeading: string;
  removal: { text: string; href: string; label: string };
};
export type HomeView = PageBase & {
  h1: string; lead: string; intro: string[]; cardsHeading: string; cards: Card[]; sections: { heading: string; html: string[] }[]; facets: Facet[]; faq: FaqBlock;
};
export type ArticleView = PageBase & { h1: string; dateline?: string; byline?: Pick<Article, 'author' | 'authorHref' | 'published' | 'modified'>; body: string };
export type MagazineView = PageBase & { h1: string; intro: string[]; items: { href: string; title: string; excerpt: string; date: string }[] };

export type SitemapItem = { group: string; loc: string; hash: string; modified?: string };

export type Chrome = {
  header: { siteName: string; homeHref: string; navLabel: string; nav: { href: string; label: string }[] };
  footer: { navLabel: string; links: { href: string; label: string }[]; disclaimer: string; copyright: string };
  age: { text: string; confirm: string; leave: string };
  skip: string;
};

export type Site = {
  config: SiteConfig;
  copy: SiteCopy;
  preview?: string;
  chrome: Chrome;
  home: HomeView;
  creators: CreatorView[];
  hubs: HubView[];
  magazine: MagazineView;
  articles: ArticleView[];
  statics: ArticleView[];
  notFound: ArticleView;
  sitemap: SitemapItem[];
  stats: Record<string, { indexable: number; noindex: number }>;
};

// --- copy deck contract (locales/<code>/copy.ts) — every user-facing string, HTML allowed in prose ---------------
export type HubSlots = {
  count: number; // listed creators
  indexableCount: number;
  freeCount: number;
  trialCount: number;
  bothCount?: number; // entries with both a free page and a trial
  topTags: string[]; // labels, most frequent first
  topCities: string[]; // labels, most creators first
  year: number;
  variant: number; // 0–11, deterministic per page key — copy decks pick prose openers with it (same idea as creator prose)
  hrefs: { method: string; free: string; trials: string; best: string; new: string; home: string };
};
export type CitySlots = HubSlots & { city: CityEntry; combos: string[] /* category labels with a passing combo */ };
export type CategorySlots = HubSlots & { category: CategoryEntry; combos: string[] /* city labels */ };
export type ComboSlots = HubSlots & { city: CityEntry; category: CategoryEntry; hrefs: HubSlots['hrefs'] & { city: string; category: string } };
export type NewSlots = HubSlots & { from: string; to: string /* month-year of the oldest/newest listed */ };
export type BestSlots = HubSlots & { shown: number; cities: string[]; categories: string[] };
export type HomeSlots = HubSlots & { cities: number; categories: number; countries?: number };
export type CountrySlots = HubSlots & { country: CountryEntry; cities: { label: string; count: number }[] /* deck cities in this country with creators, most first */ };

export type SiteCopy = {
  siteName: string;
  toc?: string; // heading of the contents list on long pages; absent = no contents
  socialImage?: string; // path of the card shown when a page is shared, for pages without a picture of their own
  skip: string; navLabel: string; footerNavLabel: string; crumbsLabel: string; homeLabel: string;
  nav: { free: string; trials: string; new: string; best: string; magazine: string };
  disclaimer: string;
  copyright: (year: number, org: string) => string;
  age: { text: string; confirm: string; leave: string };
  linkLabels: Record<LinkType, string>;
  platform: Record<Creator['platform'], string>;
  activity: Record<'online' | 'recent' | 'unknown', string>;
  cardAlt: (name: string, handle: string, city?: string) => string;
  mainAlt: (name: string, handle: string) => string;
  cardMeta?: (c: Creator) => string;
  accessSummary?: (c: Creator) => string;
  relationship?: string;
  preview?: string;
  offerHelp?: string;
  listDate?: (iso: string) => string;
  linkDate?: (iso?: string) => string;
  monthYear: (iso: string) => string;
  descriptionPad: string; // appended when a generated description is short of 120 chars
  pager: { nav: string; prev: string; next: string; current: (n: number, total: number) => string };
  headings: { creators: string; combosInCity: (city: CityEntry) => string; combosInCategory: (c: CategoryEntry) => string; otherCities: string; otherCategories: string; cities: string; categories: string; faq: string; related: string; socials: string; data: string; ranked: string; articles: string; newest: string; otherEntries?: string; byDate?: { heading: string; previous: string; next: string } };
  rows: { platform: string; city: string; country: string; languages: string; tags: string; activity: string; firstSeen: string; lastVerified: string; linksChecked?: string };
  removal: { text: string; label: string };
  home: { h1: string; lead: (s: HomeSlots) => string; intro: (s: HomeSlots) => string[]; sections: (s: HomeSlots) => { heading: string; html: string[] }[]; faq: (s: HomeSlots) => Faq[] };
  city: { h1: (c: CityEntry) => string; lead: (s: CitySlots) => string; prose: (s: CitySlots) => string[]; faq: (s: CitySlots) => Faq[] };
  category: { h1: (c: CategoryEntry) => string; lead: (s: CategorySlots) => string; prose: (s: CategorySlots) => string[]; faq: (s: CategorySlots) => Faq[] };
  combo: { h1: (s: ComboSlots) => string; lead: (s: ComboSlots) => string; prose: (s: ComboSlots) => string[]; faq: (s: ComboSlots) => Faq[] };
  free: { h1: string; lead: (s: HubSlots) => string; note?: (s: HubSlots) => string; prose: (s: HubSlots) => string[]; faq: (s: HubSlots) => Faq[] };
  trials: { h1: string; lead: (s: HubSlots) => string; note?: (s: HubSlots) => string; prose: (s: HubSlots) => string[]; faq: (s: HubSlots) => Faq[] };
  new: { h1: string; lead: (s: NewSlots) => string; prose: (s: NewSlots) => string[] };
  best: { h1: string; note: (s: BestSlots) => string; lead: (s: BestSlots) => string; prose: (s: BestSlots) => string[]; faq: (s: BestSlots) => Faq[] };
  /** Country hubs render only when the locale supplies this block, `keywords.country` and `slugs.country`. */
  country?: {
    h1: (c: CountryEntry) => string; lead: (s: CountrySlots) => string; prose: (s: CountrySlots) => string[]; faq: (s: CountrySlots) => Faq[];
    headings: { all: string /* facet of every country hub */; cities: (c: CountryEntry) => string; others: string };
  };
  magazine: { h1: string; intro: string[]; published?: string; updated?: string };
  notFound: { title: string; h1: string; description: string; body: string };
};

export type Keywords = {
  previewTitle?: (title: string, page?: number) => string;
  brand: (title: string) => string; // appends " | siteName" unless a ≥4-char site-name token already appears (gate 21)
  home: { title: (n: number, year: number) => string; description: (n: number) => string[] };
  creator: { title: (s: { name: string; handle: string; platform: string | null; place?: string }) => string; description: (s: { name: string; handle?: string; platform: Creator['platform']; place?: string; tags: string[]; links: LinkType[]; verified: string }) => string[] };
  city: { title: (c: CityEntry, n: number, year: number) => string; description: (s: CitySlots) => string[] };
  category: { title: (c: CategoryEntry, n: number, year: number) => string; description: (s: CategorySlots) => string[] };
  combo: { title: (s: ComboSlots) => string; description: (s: ComboSlots) => string[] };
  free: { title: (n: number, year: number) => string; description: (s: HubSlots) => string[] };
  trials: { title: (n: number, year: number) => string; description: (s: HubSlots) => string[] };
  new: { title: (n: number, year: number) => string; description: (s: NewSlots) => string[] };
  best: { title: (n: number, year: number) => string; description: (s: BestSlots) => string[] };
  country?: { title: (c: CountryEntry, n: number, year: number) => string; description: (s: CountrySlots) => string[] };
  magazine: { title: (year: number) => string; description: (n: number) => string[] };
};

export type SiteInput = {
  config: SiteConfig; copy: SiteCopy; keywords: Keywords; slugs: SlugMap; cities: CityEntry[]; categories: CategoryEntry[];
  articles: Article[]; statics: StaticPage[]; snapshot: Creator[]; suppression: Set<string>;
  countries?: CountryEntry[]; // country hubs, prompts/13 — es only in v1
};
