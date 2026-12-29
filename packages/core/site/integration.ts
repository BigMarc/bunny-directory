// docs/04 §Post-build hooks 1, 2 and 5: sitemaps, the IndexNow key file, and the per-URL manifest.
// lastmod comes from the previous manifest + content hash (never the clock). The IndexNow POST and the
// GSC ping are NOT done here: a Railway build is a fresh clone with no previous manifest, so a build-time
// diff would ping every URL on every deploy. The changed list is written to _indexnow.json for the deploy
// step that owns persistence (the ingest trigger flow, prompt 02).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { buildSitemapFiles, resolveLastmod, type Manifest, type SitemapEntry } from '../sitemap/index.ts';
import type { SitemapItem } from './types.ts';

export function buildOutputs(o: { items: SitemapItem[]; prev: Manifest; siteUrl: string; today: string }): { files: { path: string; content: string }[]; manifest: Manifest; changed: string[] } {
  const manifest: Manifest = {};
  const changed: string[] = [];
  const groups: Record<string, SitemapEntry[]> = {};
  for (const it of o.items) {
    const lastmod = resolveLastmod(o.prev, it.loc, it.hash, o.today);
    manifest[it.loc] = { hash: it.hash, lastmod };
    if (o.prev[it.loc]?.hash !== it.hash) changed.push(it.loc);
    (groups[it.group] ??= []).push({ loc: it.loc, lastmod, indexable: true });
  }
  const files = buildSitemapFiles({ siteUrl: o.siteUrl, groups }).map((f) => ({ path: f.path, content: f.xml }));
  files.push({ path: '_manifest.json', content: JSON.stringify(manifest) });
  files.push({ path: '_indexnow.json', content: JSON.stringify({ changed }) });
  return { files, manifest, changed };
}

/**
 * Where to read the PREVIOUS build's manifest from.
 *
 * It must outlive the container. A Railway build is a fresh clone, so `dist/` is always empty at
 * config time; reading the manifest from there makes every URL look new and rewrites every
 * `<lastmod>` on every deploy. docs/00 §C6: "a rebuild with no data change must not bump lastmod,
 * or the signal becomes noise" — and freshness is one of the nine ranking levers.
 *
 * MANIFEST_DIR is the explicit knob; SNAPSHOT_DIR is where the ingest already writes, so it is the
 * natural default. Falling back to `dist/` preserves the local-run behaviour where dist survives.
 */
export function previousManifestPath(outDir: string, env: Record<string, string | undefined>, locale: string): string {
  const durable = env.MANIFEST_DIR ?? env.SNAPSHOT_DIR;
  return durable ? join(durable, `_manifest.${locale}.json`) : join(outDir, '_manifest.json');
}

export function directoryIntegration(o: { items: SitemapItem[]; siteUrl: string; today: string; locale: string; indexNowKey?: string; extraFiles?: { path: string; content: string }[] }): AstroIntegration {
  let prev: Manifest = {};
  return {
    name: 'directory',
    hooks: {
      'astro:config:setup': ({ config, logger }) => {
        const file = previousManifestPath(fileURLToPath(config.outDir), process.env, o.locale);
        if (existsSync(file)) prev = JSON.parse(readFileSync(file, 'utf8')) as Manifest;
        else logger.warn(`no previous manifest at ${file} — every lastmod will be ${o.today}. Set MANIFEST_DIR to a durable path (docs/00 §C6).`);
      },
      'astro:build:done': ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        const { files, changed, manifest } = buildOutputs({ items: o.items, prev, siteUrl: o.siteUrl, today: o.today });
        for (const f of files) writeFileSync(join(out, f.path), f.content);
        // Persist beside the snapshot too, so the NEXT fresh clone can read it.
        const durable = previousManifestPath(out, process.env, o.locale);
        if (durable !== join(out, '_manifest.json') && existsSync(dirname(durable))) {
          writeFileSync(durable, JSON.stringify(manifest));
        }
        if (o.indexNowKey) writeFileSync(join(out, `${o.indexNowKey}.txt`), o.indexNowKey);
        for (const f of o.extraFiles ?? []) writeFileSync(join(out, f.path), f.content); // e.g. a search-engine verification file
        logger.info(`${o.items.length} sitemap URLs, ${changed.length} changed since the previous manifest`);
      },
    },
  };
}
