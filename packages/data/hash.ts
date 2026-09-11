import { createHash } from 'node:crypto';

export function sha256(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}

/** First 8 hex chars as an unsigned 32-bit integer. */
export function hashToInt(hex: string): number {
  return parseInt(hex.slice(0, 8), 16) >>> 0;
}
