import { describe, expect, it } from 'vitest';
import { assertSymmetry, buildAlternates, checkSymmetry, type HreflangPage } from './hreflang.ts';

const urlFor = (l: string) => (l === 'en' ? 'https://x.test/creators/anna-anna/' : `https://x.test/${l}/models/anna-anna/`);

describe('buildAlternates', () => {
  it('emits one alternate per locale the entity is indexable in, plus x-default, in canonical locale order', () => {
    expect(buildAlternates({ locales: ['hu', 'en', 'de'], urlFor })).toEqual([
      { hreflang: 'en', href: 'https://x.test/creators/anna-anna/' },
      { hreflang: 'de', href: 'https://x.test/de/models/anna-anna/' },
      { hreflang: 'hu', href: 'https://x.test/hu/models/anna-anna/' },
      { hreflang: 'x-default', href: 'https://x.test/creators/anna-anna/' },
    ]);
  });

  it('falls back to the first present locale for x-default when the entity is not in EN', () => {
    expect(buildAlternates({ locales: ['cs', 'hu'], urlFor }).at(-1)).toEqual({ hreflang: 'x-default', href: 'https://x.test/hu/models/anna-anna/' });
  });

  it('honours an explicit x-default locale', () => {
    expect(buildAlternates({ locales: ['en', 'de'], urlFor, xDefault: 'de' }).at(-1)).toEqual({ hreflang: 'x-default', href: 'https://x.test/de/models/anna-anna/' });
  });

  it('returns nothing for an entity indexable nowhere', () => {
    expect(buildAlternates({ locales: [], urlFor })).toEqual([]);
  });
});

const cluster = (): HreflangPage[] => {
  const en = 'https://x.test/creators/a/';
  const de = 'https://x.test/de/models/a/';
  const alts = [{ hreflang: 'en', href: en }, { hreflang: 'de', href: de }, { hreflang: 'x-default', href: en }];
  return [
    { url: en, indexable: true, alternates: alts },
    { url: de, indexable: true, alternates: alts },
  ];
};

describe('checkSymmetry', () => {
  it('passes a symmetric cluster and pages without hreflang', () => {
    expect(checkSymmetry([...cluster(), { url: 'https://x.test/privacy/', indexable: true, alternates: [] }])).toEqual([]);
  });

  it('flags an alternate that points at a URL not in the build', () => {
    const pages = cluster();
    pages[0]!.alternates = [...pages[0]!.alternates, { hreflang: 'fr', href: 'https://x.test/fr/createurs/a/' }];
    expect(checkSymmetry(pages)).toEqual(['https://x.test/creators/a/ → hreflang fr https://x.test/fr/createurs/a/ does not exist']);
  });

  it('flags an alternate that points at a noindex page', () => {
    const pages = cluster();
    pages[1]!.indexable = false;
    pages[1]!.alternates = [];
    expect(checkSymmetry(pages)).toEqual(['https://x.test/creators/a/ → hreflang de https://x.test/de/models/a/ is noindex']);
  });

  it('flags a missing back-link (x-default alone does not count as a return link)', () => {
    const pages = cluster();
    pages[1]!.alternates = pages[1]!.alternates.filter((a) => a.hreflang !== 'en');
    expect(checkSymmetry(pages)).toEqual([
      'https://x.test/creators/a/ → hreflang de https://x.test/de/models/a/ does not link back',
      'https://x.test/de/models/a/ → x-default https://x.test/creators/a/ is not one of its language alternates',
    ]);
  });

  it('flags hreflang on a noindex page, and a missing self reference', () => {
    expect(checkSymmetry([{ url: 'https://x.test/p/', indexable: false, alternates: [{ hreflang: 'en', href: 'https://x.test/p/' }] }])).toEqual(['https://x.test/p/ is noindex but carries hreflang']);
    expect(checkSymmetry([{ url: 'https://x.test/p/', indexable: true, alternates: [{ hreflang: 'x-default', href: 'https://x.test/p/' }] }])).toEqual([
      'https://x.test/p/ → x-default https://x.test/p/ is not one of its language alternates',
      'https://x.test/p/ has no self-referencing alternate',
    ]);
  });

  it('flags an x-default that is not one of the language alternates, and duplicate codes', () => {
    const pages = cluster();
    pages[0]!.alternates = [...pages[0]!.alternates.filter((a) => a.hreflang !== 'x-default'), { hreflang: 'x-default', href: 'https://x.test/' }];
    expect(checkSymmetry(pages)).toContain('https://x.test/creators/a/ → x-default https://x.test/ is not one of its language alternates');
    const dup = cluster();
    dup[0]!.alternates = [...dup[0]!.alternates, { hreflang: 'de', href: dup[1]!.url }];
    expect(checkSymmetry(dup)).toContain('https://x.test/creators/a/ declares hreflang de more than once');
  });
});

describe('assertSymmetry', () => {
  it('throws with every problem listed', () => {
    expect(() => assertSymmetry(cluster())).not.toThrow();
    const pages = cluster();
    pages[1]!.alternates = [{ hreflang: 'x-default', href: pages[0]!.url }];
    expect(() => assertSymmetry(pages)).toThrow(/asymmetry \(3\)[\s\S]*does not link back[\s\S]*no self-referencing/);
  });
});
