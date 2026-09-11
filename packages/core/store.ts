// The durable layer shared by ingest and every site build (docs/04): snapshots, manifests, slug history,
// image renditions, per-URL lastmod. SNAPSHOT_BUCKET_URL is a directory (default `data/`) or an https base
// that accepts GET / HEAD / PUT with a bearer token.
// ponytail: no S3 SigV4. Covers a Railway volume behind a tiny upload service or R2 behind a Worker; add
// @aws-sdk/client-s3 when writing straight to a bucket.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export type Fetch = (url: string, init?: RequestInit) => Promise<Response>;

/** 30 s timeout, 3 attempts. 4xx is final; 5xx and network errors retry with backoff. */
export async function fetchWithRetry(url: string, init: RequestInit, fetchFn: Fetch, attempts = 3, delayMs = 500): Promise<Response> {
  let last: unknown = new Error(`no attempts for ${url}`);
  for (let i = 0; i < attempts; i++) {
    if (i > 0) await new Promise((r) => setTimeout(r, delayMs * 2 ** (i - 1)));
    let res: Response;
    try {
      res = await fetchFn(url, { ...init, signal: AbortSignal.timeout(30_000) });
    } catch (e) {
      last = e;
      continue;
    }
    if (res.ok) return res;
    if (res.status < 500) throw new Error(`HTTP ${res.status} ${url}`);
    last = new Error(`HTTP ${res.status} ${url}`);
  }
  throw last;
}

export type Store = {
  get(key: string): Promise<Buffer | null>;
  put(key: string, body: Buffer | string, contentType: string): Promise<void>;
  exists(key: string): Promise<boolean>;
  /** Local directory backing this store, when there is one (site builds copy image renditions from it). */
  dir?: string;
};

export function dirStore(dir: string): Store {
  const path = (key: string): string => join(dir, key);
  return {
    dir,
    async get(key) {
      return existsSync(path(key)) ? readFileSync(path(key)) : null;
    },
    async put(key, body) {
      mkdirSync(dirname(path(key)), { recursive: true });
      writeFileSync(path(key), body);
    },
    async exists(key) {
      return existsSync(path(key));
    },
  };
}

export function httpStore(base: string, token: string, fetchFn: Fetch): Store {
  const url = (key: string): string => `${base.replace(/\/+$/, '')}/${key}`;
  const auth: Record<string, string> = token ? { authorization: `Bearer ${token}` } : {};
  return {
    async get(key) {
      const res = await fetchFn(url(key), { headers: auth, signal: AbortSignal.timeout(30_000) });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`GET ${key}: HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    },
    async put(key, body, contentType) {
      await fetchWithRetry(url(key), { method: 'PUT', headers: { ...auth, 'content-type': contentType }, body: body as unknown as BodyInit }, fetchFn);
    },
    async exists(key) {
      const res = await fetchFn(url(key), { method: 'HEAD', headers: auth, signal: AbortSignal.timeout(30_000) });
      return res.ok;
    },
  };
}

export function openStore(location: string, token: string, fetchFn: Fetch): Store {
  if (/^https?:\/\//.test(location)) return httpStore(location, token, fetchFn);
  return dirStore(location.startsWith('file:') ? fileURLToPath(location) : location);
}

export const readJson = async <T>(store: Store, key: string): Promise<T | null> => {
  const bytes = await store.get(key);
  return bytes === null ? null : (JSON.parse(bytes.toString('utf8')) as T);
};

export const writeJson = (store: Store, key: string, value: unknown): Promise<void> => store.put(key, JSON.stringify(value, null, 2) + '\n', 'application/json');
