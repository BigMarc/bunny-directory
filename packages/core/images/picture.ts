// Match .grid in site.css: a 6.5rem photo beside the text on phones, two to five columns above that.
export const CARD_SIZES = '(max-width: 40em) 6.5rem, (max-width: 56em) 17rem, 13rem';
export const EAGER_CARDS = 4;

// Ingest emits AVIF + WebP at these widths, named by content hash (docs/01 §Images).
export const WIDTHS = [320, 640, 960] as const;
export type ImageExt = 'avif' | 'webp';

export const imageUrl = (base: string, hash: string, width: number, ext: ImageExt): string =>
  `${base.replace(/\/+$/, '')}/${hash}-${width}.${ext}`;

export const renditionHeight = (image: { w: number; h: number }, width: number): number => Math.round((image.h * width) / image.w);

/**
 * The renditions that actually exist for a source, with the width each one really is.
 *
 * `packages/ingest/images.ts` resizes with `withoutEnlargement: true`, so a source narrower than a
 * target width is written at its own size under the target's name: a 96px source produces
 * `<hash>-320`, `-640` and `-960` that are all 96px. Advertising those as 320w/640w/960w makes the
 * browser choose a "960w" candidate and receive 96 pixels — blurry, and the whole selection wasted.
 * `name` is the filename width, `actual` is the true pixel width to advertise.
 */
export function renditions(image: { w: number }): { name: number; actual: number }[] {
  const out: { name: number; actual: number }[] = [];
  for (const name of WIDTHS) {
    const actual = image.w > 0 ? Math.min(name, image.w) : name;
    if (out.some((r) => r.actual === actual)) break; // capped: every wider name is the same file
    out.push({ name, actual });
  }
  return out;
}

/** The biggest rendition worth requesting, plus the height it will really be. What <img> should describe. */
export function largestRendition(image: { w: number; h: number }): { name: number; actual: number; height: number } {
  const list = renditions(image);
  // 640 is the card's rendering width; never request more than the source can give.
  const pick = list.find((r) => r.name === 640) ?? list[list.length - 1]!;
  return { ...pick, height: renditionHeight(image, pick.actual) };
}

export const srcset = (base: string, image: { hash: string; w: number; h?: number }, ext: ImageExt): string =>
  renditions(image).map((r) => `${imageUrl(base, image.hash, r.name, ext)} ${r.actual}w`).join(', ');



/**
 * Where the image renditions are served from. ORIGIN-level, never per-locale.
 *
 * Renditions are named by a hash of their own bytes, so the same image is byte-identical in every
 * locale. Deriving the base from a locale's SITE_URL would publish those identical bytes at six URLs
 * (`/de/img/<hash>.webp`, `/fr/img/<hash>.webp`, …), which fragments the CDN cache six ways, multiplies
 * the origin surface and defeats the point of hashing. One image, one URL.
 *
 * Production sets IMAGE_BASE_URL to the bucket or CDN (docs/01 §Images). With it unset the images are
 * expected at `<origin>/img`, which is what `railway/Caddyfile.router` serves.
 */
export function imageBaseFor(siteUrl: string, env: Record<string, string | undefined> = process.env): string {
  const configured = env.IMAGE_BASE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  return `${new URL(siteUrl).origin}/img`;
}
