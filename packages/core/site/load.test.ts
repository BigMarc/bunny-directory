import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it, vi } from 'vitest';
import { sha256 } from '@directory/data/hash.ts';
import { fixtureSnapshot } from '../fixtures/snapshot.ts';
import { loadSnapshot } from './load.ts';

it('projects only eligible English records and rejects unsafe snapshots before rendering', () => {
  const dir = mkdtempSync(join(tmpdir(), 'directory-'));
  try {
    vi.stubEnv('BUILD_DATE', '2026-12-29').stubEnv('SITE_URL', 'http://localhost').stubEnv('FIXTURES', undefined).stubEnv('SNAPSHOT_DIR', dir);
    const snapshot = (rows: unknown[]) => {
      writeFileSync(join(dir, 'creators.en.json'), JSON.stringify(rows));
      return loadSnapshot('en').snapshot;
    };
    const [a, b] = fixtureSnapshot('en', 2);
    expect(snapshot([a]).length).toBe(1);
    expect(snapshot([{ ...a, country: 'US', languages: [] }])).toEqual([]);
    expect(snapshot([{ ...a, country: 'GB', languages: ['es'] }])).toEqual([]);
    expect(snapshot([{ ...a, languages: 'en' }])).toEqual([]);
    expect(() => snapshot([{ ...a, slug: 'management' }])).toThrow('conflicts');
    expect(snapshot([{ ...a, locales: ['de'] }])).toEqual([]);
    expect(snapshot([{ ...a, consent: undefined }])).toEqual([]);
    expect(snapshot([{ ...a, verified_adult: false }])).toEqual([]);
    expect(snapshot([{ ...a, name: 'Student' }])).toEqual([]);
    expect(() => snapshot([{ ...a, tags: ['teen'] }])).toThrow('Prohibited tag');
    for (const collision of [{ id: a!.id }, { slug: a!.slug }, { handle: a!.handle.toUpperCase() }]) {
      expect(() => snapshot([a, { ...b, ...collision, consent: undefined }])).toThrow('Duplicate');
    }
    vi.stubEnv('FIXTURES', '1');
    expect(() => snapshot([{ ...a, verification_source: 'mock-source' }])).toThrow('fixture mode');
    expect(snapshot([])).toEqual([]);
    vi.stubEnv('FIXTURES', undefined);
    const file = join(dir, 'suppression.json');
    writeFileSync(file, JSON.stringify([sha256(`${a!.platform}:${a!.handle}`)]));
    expect(snapshot([{ ...a, handle: a!.handle.toUpperCase() }])).toEqual([]);
    writeFileSync(file, JSON.stringify([sha256(`${a!.platform}:${a!.handle.toUpperCase()}`)]));
    expect(snapshot([a])).toEqual([]);
    writeFileSync(file, '["invalid"]');
    expect(() => snapshot([a])).toThrow('Invalid suppression list');
    vi.stubEnv('SITE_URL', 'https://directory.example');
    expect(() => snapshot([a])).toThrow('Synthetic listings');
    vi.stubEnv('FIXTURES', '1');
    expect(() => snapshot([])).toThrow('Synthetic listings');
  } finally {
    vi.unstubAllEnvs();
    rmSync(dir, { recursive: true, force: true });
  }
});
