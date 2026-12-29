// docs/02 §F + hard constraint 7. data/suppression.json is read-only for ingest: never rebuilt, never cleared.
import { readFileSync } from 'node:fs';
import { isSuppressed, sha256 } from '@directory/data/hash.ts';
import type { ValidDraft } from './normalise.ts';

export const suppressionKey = (platform: string, handle: string): string => sha256(`${platform}:${handle.toLowerCase()}`);

export function loadSuppression(file: string): Set<string> {
  const list = JSON.parse(readFileSync(file, 'utf8')) as unknown;
  if (!Array.isArray(list) || list.some((h) => typeof h !== 'string' || !/^[a-f0-9]{64}$/.test(h))) throw new Error(`${file} must be a JSON array of sha256 strings`);
  return new Set(list as string[]);
}

export const suppress = (drafts: ValidDraft[], suppression: Set<string>): ValidDraft[] =>
  drafts.filter((d) => !isSuppressed(suppression, d.platform, d.handle));
