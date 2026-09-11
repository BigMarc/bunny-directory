import { describe, expect, it } from 'vitest';
import { score } from './completeness.ts';
import type { Creator } from './types.ts';

const full: Partial<Creator> = {
  name: 'Elisabeth',
  handle: 'eelisabeth',
  images: [{ hash: 'abc', w: 640, h: 853, primary: true }],
  links: { free: 'https://example.com/free', socials: [{ platform: 'instagram', url: 'https://example.com/i' }] },
  city: 'Berlin',
  tags: ['blonde', 'fit'],
  bio: 'A bio that is comfortably longer than forty characters in total.',
  activity: 'online',
};

describe('score', () => {
  it('scores an empty record 0', () => {
    expect(score({})).toBe(0);
  });

  it('scores a fully populated record 100', () => {
    expect(score(full)).toBe(100);
  });

  it('gives 30 for one usable image and nothing for an unusable one', () => {
    expect(score({ images: [{ hash: 'a', w: 320, h: 427, primary: true }] })).toBe(30);
    expect(score({ images: [{ hash: '', w: 320, h: 427, primary: true }] })).toBe(0);
    expect(score({ images: [{ hash: 'a', w: 0, h: 427, primary: true }] })).toBe(0);
    expect(score({ images: [{ hash: 'a', w: 320, h: 0, primary: true }] })).toBe(0);
  });

  it('gives 15 for name AND handle, nothing for either alone', () => {
    expect(score({ name: 'A', handle: 'a' })).toBe(15);
    expect(score({ name: 'A' })).toBe(0);
    expect(score({ handle: 'a' })).toBe(0);
    expect(score({ name: ' ', handle: 'a' })).toBe(0);
  });

  it('gives 15 for any outbound link type', () => {
    expect(score({ links: { free: 'x' } })).toBe(15);
    expect(score({ links: { trial: 'x' } })).toBe(15);
    expect(score({ links: { vip: 'x' } })).toBe(15);
    expect(score({ links: { free: 'x', trial: 'y', vip: 'z' } })).toBe(15);
    expect(score({ links: {} })).toBe(0);
  });

  it('gives 12 for city', () => {
    expect(score({ city: 'Berlin' })).toBe(12);
    expect(score({ city: '' })).toBe(0);
  });

  it('gives 10 for two or more tags', () => {
    expect(score({ tags: ['a', 'b'] })).toBe(10);
    expect(score({ tags: ['a'] })).toBe(0);
  });

  it('gives 10 for a bio of at least 40 chars', () => {
    expect(score({ bio: 'x'.repeat(40) })).toBe(10);
    expect(score({ bio: 'x'.repeat(39) })).toBe(0);
  });

  it('gives 5 for a social link', () => {
    expect(score({ links: { socials: [{ platform: 'x', url: 'y' }] } })).toBe(5);
    expect(score({ links: { socials: [] } })).toBe(0);
  });

  it('gives 3 for known activity only', () => {
    expect(score({ activity: 'online' })).toBe(3);
    expect(score({ activity: 'recent' })).toBe(3);
    expect(score({ activity: 'unknown' })).toBe(0);
  });
});
