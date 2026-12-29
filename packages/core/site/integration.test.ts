import { describe, expect, it } from 'vitest';
import { buildOutputs, previousManifestPath } from './integration.ts';

describe('previousManifestPath (freshness)', () => {
  it('prefers a durable directory over dist/, because Railway builds from a fresh clone', () => {
    // dist/ never survives a container rebuild, so reading the previous manifest from there makes
    // every URL look new and rewrites every <lastmod> on every deploy — docs/00 §C6 forbids exactly
    // that ("a rebuild with no data change must not bump lastmod, or the signal becomes noise").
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
