import { existsSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';

describe('site.css', () => {
  it('stays within the 14 KB gzipped budget and loads only fonts from this repository', () => {
    const css = readFileSync(new URL('./site.css', import.meta.url));
    expect(gzipSync(css).length).toBeLessThanOrEqual(14 * 1024);
    expect(css.toString()).not.toMatch(/@import|https?:\/\/(?!www\.w3\.org\/2000\/svg)/);
    const fonts = [...css.toString().matchAll(/url\((\.\/fonts\/[^)]+)\)/g)].map((m) => m[1]!);
    expect(fonts).toHaveLength(4);
    for (const f of fonts) expect(existsSync(new URL(f, import.meta.url)), f).toBe(true);
  });
});
