// Prompt 02 acceptance criteria as tests: suppression, shrink guard, adapter isolation, image idempotency,
// slug stability, the verified checkmygirls mapping, the RSC fallback, and the trigger/manifest ordering.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LOCALES, type Creator } from '@directory/data';
import * as checkmygirls from './adapters/checkmygirls.ts';
import * as hoppybunny from './adapters/hoppybunny.ts';
import { buildManifest, manifestKey, shrinkGuard, snapshotKey } from './emit.ts';
import { imageKey, processImage } from './images.ts';
import { fetchWithRetry, triggerRedeploys, type Env, type Fetch, type Store } from './io.ts';
import { assignLocales, assignSlug, bannedFilter, merge, slugFor, verifyAdult, type ValidDraft } from './normalise.ts';
import { SLUG_HISTORY_KEY, run, type Adapter } from './pipeline.ts';
import { suppressionKey } from './suppress.ts';

// Exercise the two export shapes and RSC escaping without any production records or photos.
const IMAGE = await sharp({ create: { width: 96, height: 128, channels: 3, background: '#444' } }).withMetadata().jpeg().toBuffer();
const CMG = ['sample.test', 'blank.test', 'tags.test', 'four.test', 'five.test', 'six.test', 'seven.test'].map((username, i) => ({
  username, name: 'Example', bio: 'A [sample] bio.', verified: true, country: i === 1 ? '' : 'US', city: i === 1 ? '' : 'Washington',
  languages: i === 1 ? [] : ['English'], activityStatus: i === 1 ? '' : 'recently_active', createdAt: '2026-07-15', updatedAt: '2026-07-19',
  creatorTags: i === 2 ? ['petite', 'blonde', 'girl-next-door'] : ['curvy'], images: [{ id: 'test-image' }],
  freeOfUrl: `https://onlyfans.com/${username}/trial/test-token`, paidOfUrl: `https://onlyfans.com/${username}/c7`,
}));
const FLIGHT = '0:' + JSON.stringify({ creators: CMG }) + '\n1:[]';
const HB = CMG.map(c => ({
  displayName: c.name, slug: c.username.replace('.', '-'), verified: true, country: c.country, city: c.city, languages: c.languages,
  activityStatus: c.activityStatus, sourceUpdatedAt: c.updatedAt, images: [{ url: 'https://img.test/test-image' }],
  destinations: [{ sourceKey: 'paid', url: c.paidOfUrl }, { sourceKey: 'free', url: c.freeOfUrl }],
}));
// Constraint 4 is operator-supplied, never inferred from a payload (normalise.ts adultVerification).
const ADULT: Env = { ADULT_VERIFICATION_SOURCE: 'checkmygirls:manual' };
const imageResponse = (): Response => new Response(new Uint8Array(IMAGE));

type MemStore = Store & { files: Map<string, Buffer>; puts: string[] };
function memoryStore(): MemStore {
  const files = new Map<string, Buffer>();
  const puts: string[] = [];
  return {
    files,
    puts,
    async get(key) {
      return files.get(key) ?? null;
    },
    async put(key, body) {
      files.set(key, typeof body === 'string' ? Buffer.from(body) : body);
      puts.push(key);
    },
    async exists(key) {
      return files.has(key);
    },
  };
}
const json = <T>(store: MemStore, key: string): T => JSON.parse(store.files.get(key)!.toString('utf8')) as T;
const imagePuts = (store: MemStore): string[] => store.puts.filter((k) => k.startsWith('images/') && k !== 'images/manifest.json');

const draft = (over: Partial<ValidDraft> = {}): ValidDraft => ({
  platform: 'onlyfans',
  handle: 'anna',
  name: 'Anna',
  verified_adult: true,
  verification_source: 'test',
  consent: '2026-01-01',
  city_ok: true,
  photo_ok: true,
  languages: ['hu'],
  tags: ['blonde', 'fit'],
  links: { free: `https://onlyfans.com/${over.handle ?? 'anna'}` },
  city: 'Budapest',
  country: 'HU',
  bio: 'A bio that is comfortably longer than forty characters.',
  activity: 'recent',
  image_sources: [{ url: 'https://img.test/anna.jpg', primary: true }],
  first_seen: '2026-01-01',
  last_verified: '2026-02-01',
  ...over,
});

const adapter = (records: ValidDraft[] | Error): Adapter => ({
  fetchRaw: async () => {
    if (records instanceof Error) throw records;
    return records;
  },
  toCreator: (r) => r as ValidDraft,
});

type HarnessOptions = { a?: ValidDraft[] | Error; b?: ValidDraft[]; suppression?: string[]; env?: Record<string, string>; fetchFn?: Fetch; store?: MemStore };
function harness(opts: HarnessOptions = {}) {
  const store = opts.store ?? memoryStore();
  const suppressionFile = join(mkdtempSync(join(tmpdir(), 'ingest-')), 'suppression.json');
  writeFileSync(suppressionFile, JSON.stringify(opts.suppression ?? []));
  const fetches: string[] = [];
  const base: Fetch = opts.fetchFn ?? (async () => imageResponse());
  const fetchFn: Fetch = (url, init) => {
    fetches.push(url);
    return base(url, init);
  };
  const adapters = { a: adapter(opts.a ?? []), b: adapter(opts.b ?? []) };
  return { store, fetches, run: (sources = adapters) => run({ env: opts.env ?? {}, fetchFn, store, suppressionFile, dryRun: false }, sources) };
}

afterEach(() => vi.restoreAllMocks());
const quiet = (): ReturnType<typeof vi.spyOn> => vi.spyOn(console, 'error').mockImplementation(() => {});

describe('suppression', () => {
  it('uses a stable removal key and rejects malformed suppression hashes', async () => {
    expect(suppressionKey('onlyfans', 'aNna')).toBe(suppressionKey('onlyfans', 'anna'));
    await expect(harness({ a: [draft()], suppression: ['invalid'] }).run()).rejects.toThrow(/sha256/);
  });
  it('a suppressed handle present in both sources appears in no snapshot', async () => {
    const h = harness({ a: [draft()], b: [draft({ global: true })], suppression: [suppressionKey('onlyfans', 'anna')] });
    const { stats } = await h.run();
    expect(stats['dropped.suppressed']).toBe(1);
    for (const l of LOCALES) expect(json<Creator[]>(h.store, snapshotKey(l))).toEqual([]);
  });
});

describe('shrink guard', () => {
  it('aborts on >20% shrink before writing, exactly 20% passes', async () => {
    const store = memoryStore();
    const ten = Array.from({ length: 10 }, (_, i) => draft({ handle: `h${i}`, name: `Name ${i}` }));
    await harness({ b: ten, store }).run();
    expect(json<Creator[]>(store, snapshotKey('hu'))).toHaveLength(10);
    await expect(harness({ b: ten.slice(0, 7), store }).run()).rejects.toThrow(/shrank from 10 to 7/);
    expect(json<Creator[]>(store, snapshotKey('hu'))).toHaveLength(10);
    await harness({ b: ten.slice(0, 8), store }).run();
    expect(json<Creator[]>(store, snapshotKey('hu'))).toHaveLength(8);
  });
  it('unit', () => {
    expect(() => shrinkGuard(10, 7)).toThrow();
    expect(() => shrinkGuard(10, 8)).not.toThrow();
    expect(() => shrinkGuard(null, 0)).not.toThrow();
    expect(() => shrinkGuard(0, 0)).not.toThrow();
  });
});

describe('adapter isolation', () => {
  it('source A throwing still produces a snapshot from source B', async () => {
    quiet();
    const h = harness({ a: new Error('boom'), b: [draft()] });
    const { stats } = await h.run();
    expect(stats['fetch.a.raw']).toBe(0);
    expect(json<Creator[]>(h.store, snapshotKey('hu')).map((c) => c.handle)).toEqual(['anna']);
  });
});

describe('unprojected roster evidence', () => {
  const row = { ...HB[0], listingConsentAt: '2026-12-01T10:00:00Z', linksCheckedAt: '2026-12-20', showPhoto: true };
  const sources = (...rows: unknown[]) => ({ a: { fetchRaw: async () => rows, toCreator: hoppybunny.toCreator }, b: adapter([]) });
  const env = { ...ADULT, BUILD_DATE: '2026-12-29' };

  it('rejects contradictions before image work and never infers language from country', async () => {
    const h = harness({ env });
    for (const patch of [{ age: 17 }, { verified: false }, { listingConsentAt: '2026-12-01 revoked' },
      { listingConsentAt: '2026-11-31' }, { tags: ['teen', 'fit'] }, { languages: [] }]) {
      expect((await h.run(sources({ ...row, ...patch }))).creators).toEqual([]);
    }
    expect(h.fetches).toEqual([]);
    const { creators } = await h.run(sources({ ...row, age: 18, linksCheckedAt: '2026-12-20-invalid' }));
    expect(creators[0]?.locales).toEqual(['en']);
    expect(creators[0]?.links).toEqual({ vip: CMG[0]!.paidOfUrl });
    expect(json<Creator[]>(h.store, snapshotKey('es'))).toEqual([]);
  });

  it('honours an explicit deactivation alongside a duplicate and when the last account leaves', async () => {
    const h = harness({ env });
    const removed = { ...row, active: false };
    expect((await h.run(sources(row))).creators[0]?.links.trial).toBe(CMG[0]!.freeOfUrl);
    await h.run(sources(removed));
    expect(json<Creator[]>(h.store, snapshotKey('en'))).toEqual([]);
    expect((await h.run(sources(removed, row))).creators).toEqual([]);
    expect((await h.run(sources(row, removed))).creators).toEqual([]);
    await expect(h.run(sources())).rejects.toThrow(/shrank/);
  });
});

describe('images', () => {
  it('rejects unsafe and undated records before the first image fetch', async () => {
    quiet();
    const h = harness({ a: [
      draft({ handle: 'clash' }),
      draft({ handle: 'Clash', consent: undefined }),
      draft({ handle: 'source', verification_source: undefined }),
      draft({ handle: 'no-date', last_verified: undefined }),
      draft({ handle: 'expired', links: { trial: 'https://onlyfans.com/expired/trial/offer' }, links_checked: '2026-01-01' }),
      draft({ handle: 'hidden', suppressed: true } as unknown as ValidDraft),
      draft({ handle: 'blocked', bio: 'Teen' }),
      draft({ handle: 'example', links: { free: 'https://onlyfans.com.invalid/example' } }),
    ] });
    expect((await h.run()).creators).toEqual([]);
    expect(h.fetches).toEqual([]);
  });
  it('never fetches or reuses a withdrawn photo, or a more complete source’s unchecked trial', async () => {
    const store = memoryStore();
    await harness({ a: [draft()], store }).run();
    const another = draft({ consent: undefined, links: { trial: 'https://onlyfans.com/anna/trial/missing' } });
    const hidden = harness({ a: [draft({ photo_ok: false, city_ok: false, links_checked: '2026-12-29' })], b: [another], store });
    const { creators } = await hidden.run();
    expect(hidden.fetches).toEqual([]);
    expect(creators[0]?.images).toEqual([]);
    expect(creators[0]?.city).toBeUndefined();
    expect(creators[0]?.links.trial).toBeUndefined();
    const gone = harness({ a: [draft({ consent: undefined })], b: [another], store });
    await gone.run();
    expect(gone.fetches).toEqual([]);
    for (const locale of LOCALES) expect(json<Creator[]>(store, snapshotKey(locale))).toEqual([]);
  });
  it('second run downloads and uploads nothing', async () => {
    const store = memoryStore();
    const first = harness({ b: [draft()], store });
    await first.run();
    expect(first.fetches).toEqual(['https://img.test/anna.jpg']);
    expect(imagePuts(store)).toHaveLength(6);
    store.puts.length = 0;
    const second = harness({ b: [draft()], store });
    const { stats } = await second.run();
    expect(second.fetches).toEqual([]);
    expect(imagePuts(store)).toEqual([]);
    expect(stats['images.skipped']).toBe(1);
  });
  it('strips EXIF and emits 320/640/960 AVIF + WebP named by content hash', async () => {
    expect((await sharp(IMAGE).metadata()).exif).toBeDefined();
    const store = memoryStore();
    const r = await processImage(IMAGE, store);
    expect(r).toMatchObject({ w: 96, h: 128 });
    expect(r.hash).toMatch(/^[0-9a-f]{16}$/);
    const expected = [320, 640, 960].flatMap((w) => [imageKey(r.hash, w, 'avif'), imageKey(r.hash, w, 'webp')]);
    expect([...store.files.keys()].sort()).toEqual(expected.sort());
    const out = await sharp(store.files.get(imageKey(r.hash, 320, 'webp'))!).metadata();
    expect(out.exif).toBeUndefined();
    expect(out.width).toBe(96);
  });
  it('a failed image drops the image, not the creator', async () => {
    quiet();
    const h = harness({ b: [draft()], fetchFn: async () => new Response('nope', { status: 404 }) });
    const { stats, creators } = await h.run();
    expect(stats['images.failed']).toBe(1);
    expect(creators[0]!.images).toEqual([]);
    expect(creators[0]!.completeness).toBe(62); // no image, social link or unverifiable activity points
  });
});

describe('slug stability', () => {
  it('a renamed creator keeps its slug; the change is logged at error level', async () => {
    const err = quiet();
    const store = memoryStore();
    const one = await harness({ b: [draft()], store }).run();
    expect(one.creators[0]!.slug).toBe('anna-anna');
    const two = await harness({ b: [draft({ name: 'Annabel' })], store }).run();
    expect(two.creators[0]!.slug).toBe('anna-anna');
    expect(two.creators[0]!.name).toBe('Annabel');
    expect(json<Record<string, string[]>>(store, SLUG_HISTORY_KEY)).toEqual({ [one.creators[0]!.id]: ['anna-anna'] });
    expect(err.mock.calls.some(([m]) => String(m).includes('slug change suppressed'))).toBe(true);
  });
  it('transliterates and de-duplicates collisions across ids', () => {
    expect(slugFor({ name: 'Blánk Tést', handle: 'blank.test' })).toBe('blank-test-blank-test');
    const history = {};
    expect(assignSlug('id1', 'x-y', history)).toBe('x-y');
    expect(assignSlug('id2', 'x-y', history)).toBe('x-y-2');
    expect(assignSlug('id1', 'x-y', history)).toBe('x-y');
  });
});

describe('checkmygirls adapter (verified schema)', () => {
  it('maps the synthetic record', () => {
    const d = checkmygirls.toCreator(CMG[0], ADULT)!;
    expect(d).toMatchObject({
      name: 'Example', handle: 'sample.test', platform: 'onlyfans', verified_adult: true, verification_source: 'checkmygirls:manual',
      city: 'Washington', country: 'US', languages: ['en'], tags: ['curvy'], activity: 'recent', first_seen: '2026-07-15', last_verified: '2026-07-19', global: false,
    });
    expect(d.links).toEqual({ trial: 'https://onlyfans.com/sample.test/trial/test-token', vip: 'https://onlyfans.com/sample.test/c7' });
    expect(d.image_sources).toEqual([{ url: `${checkmygirls.ORIGIN}/api/images/test-image/full`, primary: true }]);
    expect(d.bio).toBe('A [sample] bio.');
  });
  it('maps every fixture record; empty strings become undefined', () => {
    const all = CMG.map((r) => checkmygirls.toCreator(r, ADULT));
    expect(all.every((d) => d !== null)).toBe(true);
    const blank = all.find((d) => d!.handle === 'blank.test')!;
    expect(blank.country).toBeUndefined();
    expect(blank.city).toBeUndefined();
    expect(blank.languages).toEqual([]);
    expect(blank.activity).toBe('unknown');
    expect(all.find((d) => d!.handle === 'tags.test')!.tags).toEqual(['petite', 'blonde', 'girl-next-door']);
  });
  it('skips unpublished and handle-less records, never throws', () => {
    expect(checkmygirls.toCreator({ ...(CMG[0] as object), status: 'draft' }, ADULT)).toBeNull();
    expect(checkmygirls.toCreator({}, ADULT)).toBeNull();
    expect(checkmygirls.toCreator(null, ADULT)).toBeNull();
    expect(checkmygirls.toCreator({ username: 'x', verified: false }, ADULT)!.verified_adult).toBeUndefined();
  });
  it('extracts the creators array from the synthetic RSC flight payload', () => {
    const list = checkmygirls.extractCreators(FLIGHT);
    expect(list).toHaveLength(7);
    expect(list.map((r) => (r as { username: string }).username)).toEqual(CMG.map((r) => (r as { username: string }).username));
    expect(() => checkmygirls.extractCreators('0:{"foo":1}')).toThrow(/changed shape/);
  });
  it('fetchRaw prefers the JSON endpoint and falls back to RSC with the RSC header', async () => {
    const calls: [string, RequestInit | undefined][] = [];
    const fetchFn: Fetch = async (url, init) => {
      calls.push([url, init]);
      return url.endsWith('/') ? new Response(FLIGHT) : new Response(JSON.stringify({ creators: CMG }));
    };
    expect(await checkmygirls.fetchRaw({ SOURCE_CHECKMYGIRLS_API: 'https://api.test/creators' }, fetchFn)).toHaveLength(7);
    quiet();
    expect(await checkmygirls.fetchRaw({}, fetchFn)).toHaveLength(7);
    expect(calls[1]![0]).toBe(`${checkmygirls.ORIGIN}/`);
    expect((calls[1]![1]!.headers as Record<string, string>).RSC).toBe('1');
  });
});

describe('hoppybunny adapter (verified bink-sync schema)', () => {
  const OF = 'https://onlyfans.com';
  it('maps the synthetic record: destinations become links, images keep their order', () => {
    const d = hoppybunny.toCreator(HB[0], ADULT)!;
    expect(d).toMatchObject({
      name: 'Example', handle: 'sample.test', platform: 'onlyfans', verified_adult: true, verification_source: 'checkmygirls:manual',
      city: 'Washington', country: 'US', languages: ['en'], tags: [], activity: 'recent', last_verified: '2026-07-19', global: false,
    });
    expect(d.links).toEqual({ vip: `${OF}/sample.test/c7`, trial: `${OF}/sample.test/trial/test-token` });
    expect(d.image_sources).toEqual([{ url: 'https://img.test/test-image', primary: true }]);
    // The export carries no created-at, so /new/ has to fall back to last_verified in finalise().
    expect(d.first_seen).toBeUndefined();
  });

  it('reads the listing permissions, and treats a missing or odd value as no', () => {
    const raw = HB[0] as object;
    expect(hoppybunny.toCreator({ ...raw, listingConsentAt: '2026-12-01T10:00:00Z', showCity: true, showPhoto: 'yes', linksCheckedAt: '2026-12-20' }, ADULT)).toMatchObject({ consent: '2026-12-01', city_ok: true, photo_ok: undefined, links_checked: '2026-12-20' });
    const none = hoppybunny.toCreator(raw, ADULT)!;
    expect([none.consent, none.city_ok, none.photo_ok, none.links_checked]).toEqual([undefined, undefined, undefined, undefined]);
  });

  it('takes the handle from the destination URL, since the roster exports none', () => {
    const all = HB.map((r) => hoppybunny.toCreator(r, ADULT));
    expect(all.every((d) => d !== null)).toBe(true);
    // slug "blank-test" but the test handle has a dot — the URL is the only place it exists.
    expect(all.map((d) => d!.handle)).toContain('blank.test');
    // Same handles the checkmygirls adapter reports as `username`, or merge() would double every creator.
    expect(new Set(all.map((d) => d!.handle))).toEqual(new Set(CMG.map((r) => (r as { username: string }).username)));
  });

  it('falls back to the source slug when no destination yields a handle', () => {
    expect(hoppybunny.toCreator({ slug: 'nolinks', displayName: 'No Links' }, ADULT)).toMatchObject({ handle: 'nolinks', platform: 'other', tags: [], languages: [] });
    expect(hoppybunny.toCreator({ displayName: 'Nothing' }, ADULT)).toBeNull();
    expect(hoppybunny.toCreator('garbage', ADULT)).toBeNull();
  });

  it('drops creators the roster has taken offline', () => {
    expect(hoppybunny.toCreator({ ...(HB[0] as object), active: false }, ADULT)).toBeNull();
  });

  it('never asserts adult verification on its own', () => {
    // `verified` is a site badge; without an operator-supplied source nothing may render (constraint 4).
    expect(hoppybunny.toCreator(HB[0], {})!.verified_adult).toBeUndefined();
    expect(hoppybunny.toCreator({ ...(HB[0] as object), verified: false }, ADULT)!.verified_adult).toBeUndefined();
  });

  it('will not extend the platform ID check to a record that leaves the platform', () => {
    quiet();
    const elsewhere = { ...(HB[0] as object), destinations: [{ type: 'external', url: 'https://example.com/x', isPrimary: true, sortOrder: 0, sourceKey: 'paid' }] };
    const d = hoppybunny.toCreator(elsewhere, ADULT)!;
    expect(d.platform).toBe('other');
    expect(d.verified_adult).toBeUndefined();
  });

  it('takes the taxonomy columns once the export carries them', () => {
    const d = hoppybunny.toCreator({ ...(HB[0] as object), hairColor: 'blonde', vibe: '', build: 'petite' }, ADULT)!;
    expect(d.tags).toEqual(['blonde', 'petite']);
  });

  it('yields [] and logs when credentials are missing', async () => {
    const err = quiet();
    const fetchFn = vi.fn<Fetch>();
    expect(await hoppybunny.fetchRaw({}, fetchFn)).toEqual([]);
    expect(fetchFn).not.toHaveBeenCalled();
    expect(err).toHaveBeenCalled();
  });
});

describe('normalise', () => {
  it('merge: richer record wins, links unioned, first_seen oldest, last_verified newest', () => {
    const a = draft({ links: { trial: 'https://onlyfans.com/anna/trial/x' }, bio: undefined, city: undefined, first_seen: '2026-03-01', last_verified: '2026-03-05' });
    const b = draft({ name: 'Anna B', links: { free: 'https://onlyfans.com/anna', socials: [{ platform: 'x', url: 'https://x.com/anna' }] } });
    const merged = merge([a, b]);
    expect(merged).toHaveLength(1);
    const m = merged[0]!;
    expect(m.name).toBe('Anna B');
    expect(m.links).toEqual({ trial: 'https://onlyfans.com/anna/trial/x', free: 'https://onlyfans.com/anna', socials: [{ platform: 'x', url: 'https://x.com/anna' }] });
    expect(m.first_seen).toBe('2026-01-01');
    expect(m.last_verified).toBe('2026-03-05');
  });
  it('verify-adult drops anything without the literal true plus a source', () => {
    const out = verifyAdult([draft(), draft({ handle: 'b', verified_adult: undefined }), draft({ handle: 'c', verification_source: ' ' })]);
    expect(out.map((d) => d.handle)).toEqual(['anna']);
  });
  it('banned-filter drops, never sanitises, in every locale', () => {
    quiet();
    const out = bannedFilter([
      draft(),
      draft({ handle: 'b', name: 'Schülerin Anna' }),
      draft({ handle: 'c', bio: 'barely legal and other nonsense that runs long enough' }),
      draft({ handle: 'd', tags: ['fiatal'] }),
    ]);
    expect(out.map((d) => d.handle)).toEqual(['anna']);
  });
  it('assigns locales by language, country set, or global', () => {
    expect(assignLocales({ languages: [], country: 'HU' })).toEqual(['hu']);
    expect(assignLocales({ languages: ['de'], country: undefined })).toEqual(['de']);
    expect(assignLocales({ languages: ['en'], country: 'US' })).toEqual(['en', 'es']);
    expect(assignLocales({ languages: [], country: undefined, global: true })).toEqual([...LOCALES]);
    expect(assignLocales({ languages: [], country: undefined })).toEqual([]);
  });
});

describe('emit + trigger', () => {
  it('manifest hash is order-independent and per-entity', async () => {
    const { creators } = await harness({ b: [draft(), draft({ handle: 'b', name: 'B' })] }).run();
    expect(buildManifest(creators, 2).hash).toBe(buildManifest([...creators].reverse(), 2).hash);
    expect(Object.keys(buildManifest(creators, 2).entities)).toHaveLength(2);
  });
  it('an unchanged run changes no locale; a data change touches only the affected locale', async () => {
    const store = memoryStore();
    expect((await harness({ b: [draft()], store }).run()).changed).toEqual([...LOCALES]);
    expect((await harness({ b: [draft()], store }).run()).changed).toEqual([]);
    expect((await harness({ b: [draft({ bio: 'A different bio that is also longer than forty chars.' })], store }).run()).changed).toEqual(['hu']);
  });
  it('a failed Railway trigger leaves manifests uncommitted so the next run retries', async () => {
    quiet();
    const store = memoryStore();
    const failing: Fetch = async (url) => (url.includes('railway') ? new Response('nope', { status: 401 }) : imageResponse());
    await expect(harness({ b: [draft()], store, env: { RAILWAY_API_TOKEN: 't' }, fetchFn: failing }).run()).rejects.toThrow(/HTTP 401/);
    expect(store.files.has(snapshotKey('hu'))).toBe(true);
    expect(store.files.has(manifestKey('hu'))).toBe(false);
    const retry = await harness({ b: [draft()], store }).run();
    expect(retry.changed).toEqual([...LOCALES]);
    expect(store.files.has(manifestKey('hu'))).toBe(true);
  });
  it('triggerRedeploys resolves names to ids and calls serviceInstanceRedeploy for known services only', async () => {
    quiet();
    const bodies: { query: string; variables: Record<string, string> }[] = [];
    const fetchFn: Fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body)) as { query: string; variables: Record<string, string> };
      bodies.push(body);
      const data = body.query.startsWith('query')
        ? { project: { services: { edges: [{ node: { id: 's-hu', name: 'web-hu' } }] }, environments: { edges: [{ node: { id: 'e1', name: 'production' } }] } } }
        : { serviceInstanceRedeploy: true };
      return new Response(JSON.stringify({ data }));
    };
    expect(await triggerRedeploys(['hu', 'de'], { token: 't', projectId: 'p', environment: 'production' }, fetchFn)).toEqual(['hu']);
    expect(bodies).toHaveLength(2);
    expect(bodies[1]!.query).toContain('serviceInstanceRedeploy');
    expect(bodies[1]!.variables).toEqual({ serviceId: 's-hu', environmentId: 'e1' });
  });
});

describe('fetchWithRetry', () => {
  it('retries 5xx and network errors, never 4xx', async () => {
    let n = 0;
    const flaky: Fetch = async () => (++n < 3 ? new Response('', { status: 500 }) : new Response('ok'));
    expect(await (await fetchWithRetry('https://x', {}, flaky, 3, 0)).text()).toBe('ok');
    let m = 0;
    const notFound: Fetch = async () => {
      m++;
      return new Response('', { status: 404 });
    };
    await expect(fetchWithRetry('https://x', {}, notFound, 3, 0)).rejects.toThrow(/HTTP 404/);
    expect(m).toBe(1);
    const dead: Fetch = async () => {
      throw new Error('ECONNRESET');
    };
    await expect(fetchWithRetry('https://x', {}, dead, 2, 0)).rejects.toThrow(/ECONNRESET/);
  });
});
