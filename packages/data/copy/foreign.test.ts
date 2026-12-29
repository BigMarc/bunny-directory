import { describe, expect, it } from 'vitest';
import type { Creator, Locale } from '../types.ts';
import { en } from './en.ts';
import { deckFragments, foreignPatterns, normalise, type ForbiddenPattern } from './foreign.ts';
import { fr } from './fr.ts';
import { buildCreatorProse, decks } from './index.ts';

const full: Creator = {
  id: 'c-1', slug: 'anna-anna', name: 'Anna', handle: 'anna_x', platform: 'onlyfans', verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  city: 'Berlin', country: 'DE', languages: ['de', 'en'], tags: ['blonde', 'fit'], links: { free: 'f', trial: 't', socials: [{ platform: 'instagram', url: 'i' }] },
  images: [{ hash: 'h', w: 640, h: 853, primary: true }], activity: 'online', first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['en'], completeness: 0,
};

/** The same matching gate 23 performs, so the gate and these tests cannot drift apart. */
const match = (patterns: ForbiddenPattern[], text: string): string | undefined => {
  const hay = normalise(text);
  return patterns.find((f) => ('re' in f ? f.re.test(text) : hay.includes(f.text)))?.why;
};

describe('normalise', () => {
  it('folds case and diacritics to a space-padded word sequence, so includes can only match whole words', () => {
    expect(normalise('Vérifié en août 2026.')).toBe(' verifie en aout 2026 ');
    expect(normalise('  a—b  ')).toBe(' a b ');
    expect(normalise('')).toBe('  ');
  });
});

describe('deckFragments', () => {
  it('yields word runs between slots, capped at `take` words, deduplicated, across variants, link details and activity phrases', () => {
    const frags = deckFragments(en);
    expect(frags).toContain('This page collects the details we could verify'); // variant text
    expect(frags).toContain('The free page costs nothing to follow and'); // link detail
    expect(frags).toContain('was online at the time of our last'); // activity phrase
    expect(frags.every((f) => f.split(' ').length >= 4 && f.split(' ').length <= 8)).toBe(true);
    expect(new Set(frags).size).toBe(frags.length);
  });

  it('honours minWords and take', () => {
    expect(deckFragments(en, 4, 3).every((f) => f.split(' ').length === 3)).toBe(true);
    expect(deckFragments(en, 20).length).toBeLessThan(deckFragments(en).length); // a longer minimum run keeps fewer fragments
    expect(deckFragments(en, 60).length).toBe(0); // no authored run between slots is this long
  });
});

describe('foreignPatterns', () => {
  it('covers every registered deck except the locale own one', () => {
    const why = foreignPatterns('fr').map((p) => p.why);
    for (const l of Object.keys(decks)) expect(why.some((w) => w.startsWith(`copy deck "${l}"`)), l).toBe(l !== 'fr');
  });

  it('matches prose leaked from another deck, case- and punctuation-insensitively, but never the locale own prose', () => {
    const patterns = foreignPatterns('fr');
    expect(match(patterns, buildCreatorProse(full, 'en')!)).toMatch(/^copy deck "en"/);
    expect(match(patterns, buildCreatorProse(full, 'hu')!)).toMatch(/^copy deck "hu"/);
    expect(match(patterns, 'THIS PAGE COLLECTS THE DETAILS, WE COULD VERIFY about the account')).toMatch(/^copy deck "en"/);
    expect(match(patterns, buildCreatorProse(full, 'fr')!)).toBeUndefined();
    expect(match(patterns, `${fr.linkDetail.free} ${fr.activityPhrases.online}`)).toBeUndefined();
    expect(match(patterns, 'this page collects')).toBeUndefined(); // shorter than any fragment
    expect(match(patterns, 'xthis page collects the details we could verifyx')).toBeUndefined(); // not on word boundaries
  });

  it('never flags a locale own creator prose in its own build, for every registered deck', () => {
    for (const locale of Object.keys(decks) as Locale[]) {
      const patterns = foreignPatterns(locale);
      expect(match(patterns, buildCreatorProse({ ...full, locales: [locale] }, locale)!), locale).toBeUndefined();
    }
  });

  it('leaves regex-form patterns from a locale config to the regex arm', () => {
    const patterns: ForbiddenPattern[] = [{ re: /(?<![\p{L}\p{N}])[5-9] modelka(?![\p{L}\p{N}])/u, why: 'pluralCs' }];
    expect(match(patterns, 'najdeš tu 7 modelka celkem')).toBe('pluralCs');
    expect(match(patterns, 'najdeš tu 3 modelky celkem')).toBeUndefined();
  });
});
