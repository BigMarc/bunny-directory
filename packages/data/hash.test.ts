import { describe, expect, it } from 'vitest';
import { hashToInt, sha256 } from './hash.ts';

describe('sha256', () => {
  it('returns the hex digest', () => {
    expect(sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });
});

describe('hashToInt', () => {
  it('maps the first 8 hex chars to an unsigned 32-bit int', () => {
    expect(hashToInt('ffffffff00')).toBe(4294967295);
    expect(hashToInt('00000000ff')).toBe(0);
    expect(hashToInt('0000002a')).toBe(42);
  });
});
