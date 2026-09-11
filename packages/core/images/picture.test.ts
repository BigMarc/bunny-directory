import { describe, expect, it } from 'vitest';
import { WIDTHS, imageBaseFor, imageUrl, largestRendition, renditionHeight, renditions, srcset } from './picture.ts';

describe('picture helpers', () => {
  it('builds hashed rendition URLs under the image base', () => {
    expect(imageUrl('/img', 'abc123', 640, 'webp')).toBe('/img/abc123-640.webp');
    expect(imageUrl('https://cdn.test/i/', 'abc123', 320, 'avif')).toBe('https://cdn.test/i/abc123-320.avif');
  });
  it('builds a srcset over the three ingest widths for a large source', () => {
    expect(WIDTHS).toEqual([320, 640, 960]);
    expect(srcset('/img', { hash: 'h', w: 1200, h: 1600 }, 'avif')).toBe('/img/h-320.avif 320w, /img/h-640.avif 640w, /img/h-960.avif 960w');
  });

  it('never advertises a width the file does not have — the ingest does not upscale', () => {
    // A 96px source yields three files all 96px wide, named -320/-640/-960. Advertising them as
    // 320w/640w/960w makes the browser pick a "960w" candidate and get 96px: blurry, and the
    // selection is wasted. Offer the one rendition that exists, at its true width.
    expect(srcset('/img', { hash: 'h', w: 96, h: 128 }, 'webp')).toBe('/img/h-320.webp 96w');
    expect(srcset('/img', { hash: 'h', w: 500, h: 667 }, 'webp')).toBe('/img/h-320.webp 320w, /img/h-640.webp 500w');
    expect(srcset('/img', { hash: 'h', w: 320, h: 427 }, 'webp')).toBe('/img/h-320.webp 320w');
  });
});

describe('renditions', () => {
  it('caps each rendition at the source width and collapses duplicates', () => {
    expect(renditions({ w: 1200 })).toEqual([{ name: 320, actual: 320 }, { name: 640, actual: 640 }, { name: 960, actual: 960 }]);
    expect(renditions({ w: 500 })).toEqual([{ name: 320, actual: 320 }, { name: 640, actual: 500 }]);
    expect(renditions({ w: 96 })).toEqual([{ name: 320, actual: 96 }]);
  });

  it('caps a 1px source to one rendition, and treats an unknown width as "assume large"', () => {
    expect(renditions({ w: 1 })).toEqual([{ name: 320, actual: 1 }]);
    // w=0 means the record never passed completeness (score() requires w > 0), so it should not be
    // rendering at all. If it somehow does, offering the full set is the safer error: the worst case
    // is today's behaviour, whereas capping to 320 would permanently under-serve a large image.
    expect(renditions({ w: 0 })).toEqual([{ name: 320, actual: 320 }, { name: 640, actual: 640 }, { name: 960, actual: 960 }]);
  });

  it('largestRendition is what <img src> and the width/height attributes should describe', () => {
    expect(largestRendition({ w: 1200, h: 1600 })).toEqual({ name: 640, actual: 640, height: 853 });
    expect(largestRendition({ w: 96, h: 128 })).toEqual({ name: 320, actual: 96, height: 128 });
    expect(largestRendition({ w: 500, h: 667 })).toEqual({ name: 640, actual: 500, height: 667 });
  });
  it('derives the rendition height from the source aspect ratio', () => {
    expect(renditionHeight({ w: 1200, h: 1600 }, 640)).toBe(853);
    expect(renditionHeight({ w: 640, h: 853 }, 640)).toBe(853);
  });
});

describe('imageBaseFor (hosting)', () => {
  it('is ORIGIN-level, never per-locale — identical bytes must have one URL across all six locales', () => {
    const en = imageBaseFor('https://x.test', {});
    const de = imageBaseFor('https://x.test/de', {});
    const hu = imageBaseFor('https://x.test/hu/', {});
    expect(en).toBe('https://x.test/img');
    expect(de).toBe(en);
    expect(hu).toBe(en);
  });

  it('prefers IMAGE_BASE_URL, which is how production points at the CDN or bucket', () => {
    expect(imageBaseFor('https://x.test/de', { IMAGE_BASE_URL: 'https://cdn.test/i' })).toBe('https://cdn.test/i');
    expect(imageBaseFor('https://x.test/de', { IMAGE_BASE_URL: 'https://cdn.test/i/' })).toBe('https://cdn.test/i');
  });

  it('ignores an empty IMAGE_BASE_URL rather than emitting bare-slash URLs', () => {
    expect(imageBaseFor('https://x.test/de', { IMAGE_BASE_URL: '' })).toBe('https://x.test/img');
    expect(imageBaseFor('https://x.test/de', { IMAGE_BASE_URL: '   ' })).toBe('https://x.test/img');
  });

  it('keeps a non-default port, so a local preview resolves', () => {
    expect(imageBaseFor('http://localhost:4321/hu', {})).toBe('http://localhost:4321/img');
  });
});
