import { describe, expect, it } from 'vitest';
import { hashToInt, sha256 } from '../hash.ts';
import { containsBannedPattern } from '../index-gates.ts';
import { similarity } from '../similarity.ts';
import type { Creator, Locale } from '../types.ts';
import { BLOCKS, buildCreatorProse, buildSlots, decks, pickVariant, wordCount } from './index.ts';
import { en } from './en.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'c-1', slug: 'anna-anna', name: 'Anna', handle: 'anna_x', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [{ hash: 'h', w: 640, h: 853, primary: true }],
  first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['en'], completeness: 0, ...over,
});

const full = make({
  city: 'Berlin', country: 'DE', languages: ['de', 'en'], tags: ['blonde', 'fit', 'tattooed'],
  links: { free: 'f', trial: 't', vip: 'v', socials: [{ platform: 'instagram', url: 'i' }, { platform: 'x', url: 'x' }] },
  activity: 'online',
});

// The six varying dimensions (index-gates.varyingFieldCount) as fixture patches.
const DIMS: Record<string, Partial<Creator>> = {
  place: { city: 'Berlin', country: 'DE' },
  languages: { languages: ['de'] },
  tags: { tags: ['fit'] },
  links: { links: { free: 'f' } },
  socials: { links: { socials: [{ platform: 'instagram', url: 'i' }] } },
  activity: { activity: 'recent' },
};

describe('buildCreatorProse', () => {
  it('produces at least 150 words for a fully populated creator, using the real fields', () => {
    const prose = buildCreatorProse(full, 'en')!;
    expect(wordCount(prose)).toBeGreaterThanOrEqual(150);
    expect(prose).toContain('Anna');
    expect(prose).toContain('Berlin');
    expect(prose).toContain('tattooed');
    expect(prose).toContain('OnlyFans');
  });

  it('returns null for a creator with fewer than three varying fields', () => {
    expect(buildCreatorProse(make({ city: 'Berlin', tags: ['fit'] }), 'en')).toBeNull();
    expect(buildCreatorProse(make({}), 'en')).toBeNull();
  });

  it('clears 150 words for every combination of exactly three varying fields', () => {
    const keys = Object.keys(DIMS);
    for (let a = 0; a < keys.length; a++)
      for (let b = a + 1; b < keys.length; b++)
        for (let c = b + 1; c < keys.length; c++) {
          const patch = { ...DIMS[keys[a]!], ...DIMS[keys[b]!], ...DIMS[keys[c]!] };
          // links + socials both live under `links`; merge them rather than overwrite
          if (keys.slice(a).includes('links') && keys.slice(a).includes('socials') && 'links' in patch) {
            patch.links = { ...DIMS.links!.links, ...DIMS.socials!.links };
          }
          const prose = buildCreatorProse(make(patch), 'en');
          expect(prose, `${keys[a]}+${keys[b]}+${keys[c]}`).not.toBeNull();
          expect(wordCount(prose!), `${keys[a]}+${keys[b]}+${keys[c]}`).toBeGreaterThanOrEqual(150);
        }
  });

  it('is deterministic', () => {
    expect(buildCreatorProse(full, 'en')).toBe(buildCreatorProse({ ...full }, 'en'));
  });

  it('keeps two creators that differ only in city, tags and link types under 80% 5-gram similarity', () => {
    const other = { ...full, city: 'Vienna', country: 'AT', tags: ['curvy', 'goth'], links: { vip: 'v', socials: full.links.socials } };
    const sim = similarity(buildCreatorProse(full, 'en')!, buildCreatorProse(other, 'en')!);
    expect(sim).toBeLessThan(0.8);
  });

  it('keeps two otherwise identical creators with different ids well under 80%', () => {
    const sim = similarity(buildCreatorProse(full, 'en')!, buildCreatorProse({ ...full, id: 'c-2' }, 'en')!);
    expect(sim).toBeLessThan(0.8);
  });

  it('never emits a banned pattern, for any variant', () => {
    for (let i = 0; i < 200; i++) {
      const prose = buildCreatorProse({ ...full, id: `seed-${i}` }, 'en')!;
      expect(containsBannedPattern(prose, 'en'), prose).toBe(false);
    }
  });

  it('throws for a locale without an authored deck', () => {
    expect(() => buildCreatorProse(full, 'xx' as Locale)).toThrow(/no copy deck/); // every real locale now has a deck
  });
});

describe('pickVariant', () => {
  it('selects variants[hashToInt(sha256(id + block)) % length]', () => {
    const variants = ['a', 'b', 'c', 'd', 'e'];
    const expected = variants[hashToInt(sha256('c-1opening')) % 5];
    expect(pickVariant(variants, 'c-1', 'opening')).toBe(expected);
  });
});

describe('buildSlots', () => {
  it('bakes display strings from real fields', () => {
    const s = buildSlots(full, en);
    expect(s.place).toBe('Berlin, Germany');
    expect(s.languageList).toBe('German and English');
    expect(s.tagList).toBe('blonde, fit and tattooed');
    expect(s.linkPhrase).toBe('a free page, a trial and a paid page');
    expect(s.socialList).toBe('Instagram and X');
    expect(s.listedSince).toBe('March 2026');
    expect(s.verifiedOn).toBe('August 2026');
    expect(s.tenurePhrase).toBe('five months');
    expect(s.platform).toBe('OnlyFans');
  });

  it('handles country-only, city-only, single items and unknown activity', () => {
    const s = buildSlots(make({ country: 'AT', languages: ['fr'], tags: ['milf'], links: { trial: 't' }, first_seen: '2026-08-01' }), en);
    expect(s.place).toBe('Austria');
    expect(s.languageList).toBe('French');
    expect(s.tagList).toBe('MILF');
    expect(s.linkPhrase).toBe('a trial');
    expect(s.tenurePhrase).toBe('less than a month');
    expect(s.activityPhrase).toBe(en.activityPhrases.unknown);
    expect(buildSlots(make({ city: 'Graz' }), en).place).toBe('Graz');
    expect(buildSlots(make({ activity: 'recent' }), en).activityPhrase).toBe(en.activityPhrases.recent);
    expect(buildSlots(make({ first_seen: '2025-07-01' }), en).tenurePhrase).toBe('13 months');
    expect(buildSlots(make({ first_seen: '2026-07-01' }), en).tenurePhrase).toBe('a month');
    expect(buildSlots(make({ tags: ['unknown-tag'] }), en).tagList).toBe('unknown-tag');
    expect(buildSlots(make({ links: { socials: [{ platform: 'mysite', url: 'u' }] } }), en).socialList).toBe('Mysite');
    expect(buildSlots(make({ first_seen: '2026-12-01' }), en).tenurePhrase).toBe('less than a month'); // clamped, never negative
  });
});

describe('deck', () => {
  it('ships 12 English variants per block and every variant renders a non-empty string', () => {
    const s = buildSlots(full, en);
    for (const block of BLOCKS) {
      expect(en.blocks[block], block).toHaveLength(12);
      for (const v of en.blocks[block]) expect(v(s).trim().length).toBeGreaterThan(20);
    }
  });
  it('registers every authored deck', () => {
    expect(Object.keys(decks)).toEqual(expect.arrayContaining(['en', 'hu', 'fr'] satisfies Locale[]));
  });
});
