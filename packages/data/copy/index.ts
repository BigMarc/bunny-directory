// The uniqueness engine — docs/03-page-templates.md §2.
// Deterministic: variants[hashToInt(sha256(creator.id + block)) % variants.length].

import { hashToInt, sha256 } from '../hash.ts';
import { THRESHOLDS, varyingFieldCount } from '../index-gates.ts';
import type { Creator, LinkType, Locale } from '../types.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { de } from './de.ts';
import { hu } from './hu.ts';
import { cs } from './cs.ts';

export const BLOCKS = ['opening', 'location', 'languages', 'style', 'links', 'socials', 'activity', 'closing'] as const;
export type Block = (typeof BLOCKS)[number];

/** Pre-baked display strings. Variants are plain templates over these; all branching lives in buildSlots. */
export type Slots = {
  name: string;
  handle: string;
  platform: string;
  place: string; // "Berlin, Germany" | "Berlin" | "Germany" | ""
  languageList: string; // "German and English" | ""
  languageCount: number;
  tagList: string; // "blonde, fit and tattooed" | ""
  tagCount: number;
  firstTag: string;
  linkPhrase: string; // "a free page, a trial and a VIP page" | ""
  linkDetail: string; // authored sentence for the exact link combination
  linkCount: number;
  socialList: string; // "Instagram and X" | ""
  socialCount: number;
  activityPhrase: string;
  listedSince: string; // "March 2026"
  verifiedOn: string; // "August 2026"
  tenurePhrase: string; // "five months"
};

export type Variant = (s: Slots) => string;

export type Deck = {
  locale: Locale;
  homeCountry?: string; // ISO code; when a creator is in this country and has a city, `place` is the city alone
  tagLabels: Record<string, string>;
  properTags?: string[]; // tag ids whose label keeps its capital inside a sentence
  platformLabels: Record<Creator['platform'], string>;
  linkLabels: Record<LinkType, string>;
  linkDetail: Record<string, string>; // keyed "free+trial+vip" style
  socialLabels: Record<string, string>;
  activityPhrases: Record<'online' | 'recent' | 'unknown', string>;
  list: (items: string[]) => string;
  monthYear: (iso: string) => string;
  tenure: (months: number) => string;
  blocks: Record<Block, Variant[]>;
};

export const decks: Partial<Record<Locale, Deck>> = { en, hu, fr, es, de, cs };

const LINK_TYPES: LinkType[] = ['free', 'trial', 'vip'];

function monthsBetween(fromIso: string, toIso: string): number {
  const a = new Date(fromIso);
  const b = new Date(toIso);
  return Math.max(0, (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth()));
}

/** Prose-case a label: acronyms stay upper, everything else lower. */
const proseCase = (label: string): string => (label === label.toUpperCase() ? label : label.toLowerCase());
const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export function buildSlots(c: Creator, deck: Deck): Slots {
  const region = new Intl.DisplayNames([deck.locale], { type: 'region' });
  const language = new Intl.DisplayNames([deck.locale], { type: 'language' });
  const country = c.country ? (region.of(c.country) as string) : undefined;
  const languages = c.languages.map((l) => language.of(l) as string);
  const tags = c.tags.map((t) => (deck.properTags?.includes(t) ? deck.tagLabels[t]! : proseCase(deck.tagLabels[t] ?? t)));
  const links = LINK_TYPES.filter((t) => c.links[t]);
  const socials = (c.links.socials ?? []).map((s) => deck.socialLabels[s.platform] ?? capitalize(s.platform));
  const activity = c.activity === 'online' || c.activity === 'recent' ? c.activity : 'unknown';
  return {
    name: c.name,
    handle: c.handle,
    platform: deck.platformLabels[c.platform],
    place: c.city && c.country === deck.homeCountry ? c.city : [c.city, country].filter(Boolean).join(', '),
    languageList: deck.list(languages),
    languageCount: languages.length,
    tagList: deck.list(tags),
    tagCount: tags.length,
    firstTag: tags[0] ?? '',
    linkPhrase: deck.list(links.map((t) => deck.linkLabels[t])),
    linkDetail: deck.linkDetail[links.join('+')] ?? '',
    linkCount: links.length,
    socialList: deck.list(socials),
    socialCount: socials.length,
    activityPhrase: deck.activityPhrases[activity],
    listedSince: deck.monthYear(c.first_seen),
    verifiedOn: deck.monthYear(c.last_verified),
    tenurePhrase: deck.tenure(monthsBetween(c.first_seen, c.last_verified)),
  };
}

export function pickVariant<T>(variants: T[], creatorId: string, block: string): T {
  return variants[hashToInt(sha256(creatorId + block)) % variants.length] as T;
}

/** Words = whitespace-separated runs containing at least one letter or digit. Shared with gate 10. */
export function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** ≥150 words of deterministic prose, or null when the creator has too few varying fields to describe (→ noindex). */
export function buildCreatorProse(creator: Creator, locale: Locale): string | null {
  const deck = decks[locale];
  if (!deck) throw new Error(`no copy deck for locale "${locale}"`);
  if (varyingFieldCount(creator) < THRESHOLDS.varyingFields) return null;
  const s = buildSlots(creator, deck);
  const parts: string[] = [];
  const emit = (block: Block): number => parts.push(pickVariant(deck.blocks[block], creator.id, block)(s));
  emit('opening');
  if (s.place) emit('location');
  if (s.languageCount) emit('languages');
  if (s.tagCount) emit('style');
  if (s.linkCount) emit('links');
  if (s.socialCount) emit('socials');
  emit('activity');
  emit('closing');
  return parts.join('\n\n');
}
