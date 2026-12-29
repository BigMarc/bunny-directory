// Gate 23 input (prompts/12 acceptance): literal fragments of every OTHER locale's prose deck, so a rendered site can be
// checked for copy that leaked in from another language. Pure: decks in, patterns out.
//
// Fragments are matched as normalised text rather than as regexes: a build compares ~900 fragments against three fields
// on every page, and a folded-string `includes` is about eighty times cheaper than the equivalent regex union while
// giving the same word-boundary semantics (both haystack and needle are word sequences padded with spaces).
import { fold } from '../index-gates.ts';
import type { Locale } from '../types.ts';
import { BLOCKS, decks, type Deck, type Slots } from './index.ts';

// Slot sentinel: a character that never occurs in authored copy and is not a word character, so every filled slot ends a
// word run. A plain space would not do — it is also the ordinary word separator.
const S = '\u0000';
const SENTINEL_SLOTS: Slots = {
  name: S, handle: S, platform: S, place: S, languageList: S, languageCount: 0, tagList: S, tagCount: 0, firstTag: S, linkPhrase: S, linkDetail: S, linkCount: 0,
  socialList: S, socialCount: 0, activityPhrase: S, listedSince: S, verifiedOn: S, tenurePhrase: S,
};

const words = (text: string): string[] => text.split(/[^\p{L}\p{N}]+/u).filter((w) => w !== '');

/** Lower-cased, diacritic-free word sequence padded with spaces, so `includes` can only match on word boundaries. */
export const normalise = (text: string): string => ` ${words(fold(text)).join(' ')} `;

/** The first `take` words of every run of at least `minWords` words between slots, across every variant, link detail and activity phrase. */
export function deckFragments(deck: Deck, minWords = 4, take = 8): string[] {
  const texts = [...BLOCKS.flatMap((b) => deck.blocks[b].map((v) => v(SENTINEL_SLOTS))), ...Object.values(deck.linkDetail), ...Object.values(deck.activityPhrases)];
  const out = new Set<string>();
  for (const text of texts) {
    for (const piece of text.split(S)) {
      const w = words(piece);
      if (w.length >= minWords) out.add(w.slice(0, take).join(' '));
    }
  }
  return [...out];
}

/** `text` is matched with `normalise(...).includes(text)`; `re` is tested against the raw field. Locales supply `re` patterns from site.config.ts. */
export type ForbiddenPattern = { text: string; why: string } | { re: RegExp; why: string };

/** Fragments of every registered deck except `locale`'s own, as normalised-text patterns. */
export function foreignPatterns(locale: Locale): ForbiddenPattern[] {
  const out: ForbiddenPattern[] = [];
  for (const deck of Object.values(decks)) {
    if (deck.locale === locale) continue;
    for (const fragment of deckFragments(deck)) out.push({ text: normalise(fragment), why: `copy deck "${deck.locale}": "${fragment}"` });
  }
  return out;
}
