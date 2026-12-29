// docs/02 §F + hard constraint 7. data/suppression.json is read-only for ingest: never rebuilt, never cleared.
import { readFileSync } from 'node:fs';
import { sha256 } from '@directory/data';
import type { ValidDraft } from './normalise.ts';

export const suppressionKey = (platform: string, handle: string): string => sha256(`${platform}:${handle}`);

export function loadSuppression(file: string): Set<string> {
  const list = JSON.parse(readFileSync(file, 'utf8')) as unknown;
  if (!Array.isArray(list) || list.some((h) => typeof h !== 'string')) throw new Error(`${file} must be a JSON array of sha256 strings`);
  return new Set(list as string[]);
}

export const suppress = (drafts: ValidDraft[], suppression: Set<string>): ValidDraft[] =>
  drafts.filter((d) => !suppression.has(suppressionKey(d.platform, d.handle)));
