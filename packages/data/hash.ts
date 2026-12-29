import { createHash } from 'node:crypto';

export function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

/** First 8 hex chars as an unsigned 32-bit integer. */
export function hashToInt(hex: string): number {
  return parseInt(hex.slice(0, 8), 16) >>> 0;
}

/** Include legacy exact-case and uppercase keys when checking permanent removals. */
export function isSuppressed(hashes: Set<string>, platform: string, handle: string): boolean {
  return hashes.size > 0 && [handle.toLowerCase(), handle, handle.toUpperCase()].some((h) => hashes.has(sha256(`${platform}:${h}`)));
}
