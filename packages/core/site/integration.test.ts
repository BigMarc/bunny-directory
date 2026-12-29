import { describe, expect, it } from 'vitest';
import { buildOutputs, previousManifestPath } from './integration.ts';

describe('previousManifestPath (freshness)', () => {
  it('prefers a durable directory over dist/, because Railway builds from a fresh clone', () => {
    // dist/ never survives a container rebuild, so reading the previous manifest from there makes
    // every URL look new, losing the last known change dates.
    expect(previousManifestPath('/app/dist', { MANIFEST_DIR: '/data/manifests' }, 'hu')).toBe('/data/manifests/_manifest.hu.json');
    expect(previousManifestPath('/app/dist', { SNAPSHOT_DIR: '/data/snapshots' }, 'hu')).toBe('/data/snapshots/_manifest.hu.json');
  });

  it('MANIFEST_DIR wins over SNAPSHOT_DIR', () => {
    expect(previousManifestPath('/app/dist', { MANIFEST_DIR: '/a', SNAPSHOT_DIR: '/b' }, 'de')).toBe('/a/_manifest.de.json');
  });

  it('falls back to dist/ when neither is set, which is the local-run behaviour', () => {
    expect(previousManifestPath('/app/dist', {}, 'hu')).toBe('/app/dist/_manifest.json');
  });
});

describe('buildOutputs lastmod', () => {
  const items = [{ group: 'creators', loc: 'https://x.test/a/', hash: 'h1' }];

  it('uses only sourced dates on a fresh build and keeps undated URLs in the change list', () => {
    const article = { group: 'magazine', loc: 'https://x.test/article/', hash: 'h2', modified: '2026-12-29' };
    const siteUrl = 'https://x.test';
    const first = buildOutputs({ items: [...items, article], prev: {}, siteUrl, today: '2026-12-30' });
    expect(first.files[0]!.content).toContain('<url><loc>https://x.test/a/</loc></url>');
    expect(first.files[1]!.content).toContain('<lastmod>2026-12-29</lastmod>');
    const corrected = buildOutputs({ items: [article], prev: { [article.loc]: { hash: 'old' } }, siteUrl, today: '2026-12-31' });
    expect(corrected.manifest[article.loc]?.lastmod).toBe(article.modified);
    expect(first.changed).toEqual(['https://x.test/a/', article.loc]);
    const second = buildOutputs({ items, prev: first.manifest, siteUrl, today: '2026-12-31' });
    expect(second.files[0]!.content).toEqual(first.files[0]!.content);
    expect(second.files[1]!.content).not.toMatch(/lastmod|magazine/);
    expect(second.changed).toEqual([]);
  });

  it('keeps the previous lastmod when the content hash is unchanged', () => {
    const prev = { 'https://x.test/a/': { hash: 'h1', lastmod: '2026-05-01' } };
    const out = buildOutputs({ items, prev, siteUrl: 'https://x.test', today: '2026-09-11' });
    expect(out.manifest['https://x.test/a/']?.lastmod).toBe('2026-05-01');
    expect(out.changed).toEqual([]);
  });

  it('bumps it only when the hash really changed', () => {
    const prev = { 'https://x.test/a/': { hash: 'OLD', lastmod: '2026-05-01' } };
    const out = buildOutputs({ items, prev, siteUrl: 'https://x.test', today: '2026-09-11' });
    expect(out.manifest['https://x.test/a/']?.lastmod).toBe('2026-09-11');
    expect(out.changed).toEqual(['https://x.test/a/']);
  });
});
