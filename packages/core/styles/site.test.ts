import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

describe('site.css', () => {
  it('stays within the 14 KB gzipped budget and uses no webfont', () => {
    const css = readFileSync(new URL('./site.css', import.meta.url));
    expect(gzipSync(css).length).toBeLessThanOrEqual(14 * 1024);
    expect(css.toString()).not.toMatch(/@font-face|@import|fonts\.googleapis/);
  });
});
