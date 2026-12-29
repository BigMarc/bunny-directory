import { describe, expect, it } from 'vitest';
import { containsBannedPattern } from '../index-gates.ts';
import { similarity } from '../similarity.ts';
import type { Creator } from '../types.ts';
import { cs } from './cs.ts';
import { BLOCKS, buildCreatorProse, buildSlots, wordCount } from './index.ts';

const make = (over: Partial<Creator>): Creator => ({
  id: 'cs-1', slug: 'tereza-tereza_k', name: 'Tereza', handle: 'tereza_k', platform: 'onlyfans',
  verified_adult: true, verification_source: 'agency-roster', suppressed: false,
  languages: [], tags: [], links: {}, images: [{ hash: 'h', w: 640, h: 853, primary: true }],
  first_seen: '2026-03-14', last_verified: '2026-08-02', locales: ['cs'], completeness: 0, ...over,
});

const full = make({
  city: 'Praha', country: 'CZ', languages: ['cs', 'en'], tags: ['blonde', 'fit', 'tattooed'],
  links: { free: 'f', trial: 't', vip: 'v', socials: [{ platform: 'instagram', url: 'i' }, { platform: 'x', url: 'x' }] },
  activity: 'online',
});

const DIMS: Record<string, Partial<Creator>> = {
  place: { city: 'Plzeň', country: 'CZ' },
  languages: { languages: ['cs'] },
  tags: { tags: ['fit'] },
  links: { links: { free: 'f' } },
  socials: { links: { socials: [{ platform: 'instagram', url: 'i' }] } },
  activity: { activity: 'recent' },
};

// Czech past-tense forms addressed to the reader carry gender ("mohl/mohla"); the deck must never use them.
const GENDERED_SECOND_PERSON = /\b(jsi|ses|sis|bys)\s+\p{L}+[lL][aoi]?\b|\b\p{L}+l\s+(jsi|ses|sis)\b/u;

describe('Czech deck', () => {
  it('produces at least 150 words for a fully populated creator, from the real fields', () => {
    const prose = buildCreatorProse(full, 'cs')!;
    expect(wordCount(prose)).toBeGreaterThanOrEqual(150);
    expect(prose).toContain('Tereza');
    expect(prose).toContain('Praha');
    expect(prose).toContain('tetovaná');
    expect(prose).toContain('na OnlyFans');
  });

  it('clears 150 words for every combination of exactly three varying fields, for every seed', () => {
    const keys = Object.keys(DIMS);
    for (let a = 0; a < keys.length; a++)
      for (let b = a + 1; b < keys.length; b++)
        for (let c = b + 1; c < keys.length; c++) {
          const patch = { ...DIMS[keys[a]!], ...DIMS[keys[b]!], ...DIMS[keys[c]!] };
          if (keys.slice(a).includes('links') && keys.slice(a).includes('socials') && 'links' in patch) {
            patch.links = { ...DIMS.links!.links, ...DIMS.socials!.links };
          }
          for (let seed = 0; seed < 24; seed++) {
            const prose = buildCreatorProse(make({ ...patch, id: `cs-${seed}` }), 'cs');
            expect(prose, `${keys[a]}+${keys[b]}+${keys[c]}`).not.toBeNull();
            expect(wordCount(prose!), `${keys[a]}+${keys[b]}+${keys[c]} seed ${seed}`).toBeGreaterThanOrEqual(150);
          }
        }
  });

  it('keeps two creators that differ only in city, tags and link types under 80% 5-gram similarity', () => {
    const other = { ...full, city: 'Brno', tags: ['curvy', 'goth'], links: { vip: 'v', socials: full.links.socials } };
    expect(similarity(buildCreatorProse(full, 'cs')!, buildCreatorProse(other, 'cs')!)).toBeLessThan(0.8);
  });

  it('keeps two otherwise identical creators with different ids well under 80%', () => {
    expect(similarity(buildCreatorProse(full, 'cs')!, buildCreatorProse({ ...full, id: 'cs-2' }, 'cs')!)).toBeLessThan(0.8);
  });

  it('never emits a Czech or base banned pattern, for any variant', () => {
    for (let i = 0; i < 200; i++) {
      const prose = buildCreatorProse({ ...full, id: `seed-${i}` }, 'cs')!;
      expect(containsBannedPattern(prose, 'cs'), prose).toBe(false);
    }
  });

  it('ships the authored variant count per block, every variant renders, none genders the reader', () => {
    const s = buildSlots(full, cs);
    const counts = new Set<number>();
    for (const block of BLOCKS) {
      counts.add(cs.blocks[block].length);
      expect(cs.blocks[block].length, block).toBeGreaterThanOrEqual(12);
      for (const v of cs.blocks[block]) {
        const text = v(s);
        expect(text.trim().length).toBeGreaterThan(40);
        expect(text.charAt(0), text).toBe(text.charAt(0).toUpperCase());
        expect(text, text).not.toMatch(GENDERED_SECOND_PERSON);
      }
    }
    expect(counts.size, 'every block carries the same number of variants').toBe(1);
  });

  it('vocalises the preposition before a month starting with s or z, for every seed', () => {
    // "z srpna" / "z zari" is broken Czech; the deck must render "ze srpna" / "ze zari" (but "z brezna").
    for (const last_verified of ['2026-08-02', '2026-09-02', '2026-03-02']) {
      for (let i = 0; i < 60; i++) {
        const prose = buildCreatorProse({ ...full, id: `ze-${i}`, last_verified }, 'cs')!;
        expect(prose, prose).not.toMatch(/(^|[^\p{L}])z (srpna|z\u00e1\u0159\u00ed)/u);
      }
    }
    const august = buildCreatorProse({ ...full, id: 'ze-fixed', last_verified: '2026-08-02' }, 'cs')!;
    expect(august).toContain('srpna 2026');
  });

  it('bakes Czech display strings: genitive months, lists, tenure, platform', () => {
    const s = buildSlots(full, cs);
    expect(s.listedSince).toBe('března 2026');
    expect(s.verifiedOn).toBe('srpna 2026');
    expect(s.tenurePhrase).toBe('pět měsíců');
    expect(s.languageList).toBe('čeština a angličtina');
    expect(s.tagList).toBe('blondýnka, fitness a tetovaná');
    expect(s.linkPhrase).toBe('stránka zdarma, zkušební přístup a VIP stránka');
    expect(s.socialList).toBe('Instagram a X');
    expect(s.platform).toBe('OnlyFans');
    expect(s.place).toBe('Praha'); // homeCountry CZ: domestic creators drop the country
    expect(buildSlots(make({ city: 'Bratislava', country: 'SK' }), cs).place).toBe('Bratislava, Slovensko');
    expect(buildSlots(make({ platform: 'fansly' }), cs).platform).toBe('Fansly');
    expect(buildSlots(make({ country: 'SK' }), cs).place).toBe('Slovensko');
    expect(buildSlots(make({ first_seen: '2026-08-01' }), cs).tenurePhrase).toBe('méně než měsíc');
    expect(buildSlots(make({ first_seen: '2026-07-01' }), cs).tenurePhrase).toBe('jeden měsíc');
    expect(buildSlots(make({ first_seen: '2026-06-01' }), cs).tenurePhrase).toBe('dva měsíce');
    expect(buildSlots(make({ first_seen: '2026-04-01' }), cs).tenurePhrase).toBe('čtyři měsíce');
    expect(buildSlots(make({ first_seen: '2025-06-01' }), cs).tenurePhrase).toBe('14 měsíců');
    expect(buildSlots(make({ tags: ['milf'] }), cs).tagList).toBe('MILF');
    expect(cs.monthYear('2026-01-05')).toBe('ledna 2026');
    expect(cs.monthYear('2026-12-05')).toBe('prosince 2026');
  });
});
