import { describe, expect, it } from 'vitest';
import { jaccard, shingles, similarity, tokens } from './similarity.ts';

describe('tokens', () => {
  it('lowercases and splits on anything that is not a letter or digit', () => {
    expect(tokens('Hello, World! Ünïcode 42')).toEqual(['hello', 'world', 'ünïcode', '42']);
    expect(tokens('')).toEqual([]);
  });
});

describe('shingles', () => {
  it('builds overlapping 5-word shingles', () => {
    expect([...shingles('a b c d e f')]).toEqual(['a b c d e', 'b c d e f']);
  });
  it('uses a single shingle when the text is shorter than n', () => {
    expect([...shingles('a b c')]).toEqual(['a b c']);
    expect(shingles('').size).toBe(0);
  });
  it('honours n', () => {
    expect([...shingles('a b c', 2)]).toEqual(['a b', 'b c']);
  });
});

describe('jaccard', () => {
  it('is 1 for identical sets, 0 for disjoint, and sized by overlap', () => {
    expect(jaccard(new Set(['a', 'b']), new Set(['a', 'b']))).toBe(1);
    expect(jaccard(new Set(['a']), new Set(['b']))).toBe(0);
    expect(jaccard(new Set(['a', 'b', 'c']), new Set(['b', 'c', 'd']))).toBe(0.5);
  });
  it('treats two empty sets as identical and one empty set as disjoint', () => {
    expect(jaccard(new Set(), new Set())).toBe(1);
    expect(jaccard(new Set(['a']), new Set())).toBe(0);
  });
});

describe('similarity', () => {
  it('is 1 for the same text and below 1 for different text', () => {
    const a = 'Anna is a verified creator based in Berlin who posts fitness content weekly.';
    const b = 'Anna is a verified creator based in Vienna who posts cosplay content daily.';
    expect(similarity(a, a)).toBe(1);
    expect(similarity(a, b)).toBeLessThan(1);
    expect(similarity(a, b)).toBeGreaterThan(0);
  });
});
