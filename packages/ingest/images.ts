// Prompt 02 stage 8. All image work happens here, never in a site build.
// download → auto-orient + strip EXIF → 320/640/960 → AVIF + WebP → store as images/<hash>-<w>.<ext>
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { WIDTHS } from '@directory/core/images/picture.ts';
import type { Creator } from '@directory/data';
import { fetchWithRetry, log, readJson, writeJson, type Fetch, type Store } from './io.ts';
import type { Draft, ImageSource } from './normalise.ts';

export type Rendition = { hash: string; w: number; h: number };
/** Source URL → rendition. Lives in the store so a second run touches nothing that already exists. */
export type ImageManifest = Record<string, Rendition>;
export const IMAGE_MANIFEST_KEY = 'images/manifest.json';
export const imageKey = (hash: string, width: number, ext: 'avif' | 'webp'): string => `images/${hash}-${width}.${ext}`;

export async function processImage(bytes: Buffer, store: Store): Promise<Rendition> {
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 16);
  const meta = await sharp(bytes).metadata();
  const swap = (meta.orientation ?? 1) >= 5; // EXIF orientations 5–8 are rotated 90°
  const w = swap ? meta.height : meta.width;
  const h = swap ? meta.width : meta.height;
  if (!w || !h) throw new Error('no dimensions');
  for (const width of WIDTHS) {
    // .rotate() applies the EXIF orientation; without .withMetadata() sharp writes no EXIF at all.
    const base = sharp(bytes).rotate().resize({ width, withoutEnlargement: true });
    await store.put(imageKey(hash, width, 'avif'), await base.clone().avif({ quality: 55 }).toBuffer(), 'image/avif');
    await store.put(imageKey(hash, width, 'webp'), await base.clone().webp({ quality: 78 }).toBuffer(), 'image/webp');
  }
  return { hash, w, h };
}

export type ImageStats = { processed: number; skipped: number; failed: number };

// ponytail: sequential. Chunk with Promise.all(4) if a run outgrows the 6 h cron window.
export async function processImages(sources: ImageSource[], store: Store, fetchFn: Fetch): Promise<{ manifest: ImageManifest; stats: ImageStats }> {
  const manifest = (await readJson<ImageManifest>(store, IMAGE_MANIFEST_KEY)) ?? {};
  const stats: ImageStats = { processed: 0, skipped: 0, failed: 0 };
  for (const url of new Set(sources.map((s) => s.url))) {
    const known = manifest[url];
    if (known && (await store.exists(imageKey(known.hash, WIDTHS[0], 'avif')))) {
      stats.skipped++;
      continue;
    }
    try {
      const res = await fetchWithRetry(url, {}, fetchFn);
      manifest[url] = await processImage(Buffer.from(await res.arrayBuffer()), store);
      stats.processed++;
    } catch (e) {
      stats.failed++;
      log.error(`image ${url}: ${(e as Error).message}`);
    }
  }
  await writeJson(store, IMAGE_MANIFEST_KEY, manifest);
  return { manifest, stats };
}

/** The draft's processed images, exactly one primary. Sources that failed are simply absent. */
export function imagesFor(d: Draft, manifest: ImageManifest): Creator['images'] {
  const images = (d.image_sources ?? []).flatMap((s) => {
    const r = manifest[s.url];
    return r ? [{ ...r, primary: s.primary }] : [];
  });
  if (images.length && !images.some((i) => i.primary)) images[0]!.primary = true;
  let seen = false;
  for (const i of images) {
    if (i.primary && seen) i.primary = false;
    seen ||= i.primary;
  }
  return images;
}
