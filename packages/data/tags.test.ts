import { describe, expect, it } from 'vitest';
import { TAGS, isTag } from './tags.ts';

describe('tags', () => {
  it('is the docs/02 §E whitelist, 22 ids, no duplicates', () => {
    expect(TAGS).toHaveLength(22);
    expect(new Set(TAGS).size).toBe(22);
  });
  it('isTag accepts whitelist ids only', () => {
    expect(isTag('blonde')).toBe(true);
    expect(isTag('Blonde')).toBe(false);
    expect(isTag('teen')).toBe(false);
  });
});
