// Shared getStaticPaths helpers so every locale's route files stay identical (docs/01: logic lives in core).
// Route layout is the one in locales/hu/src/pages: one route file per URL family under the localised slug
// directory. `view.segment` is RELATIVE to that directory — undefined is the directory index, '2' is page 2,
// 'szoke/budapest' is a combo under the category directory. A single catch-all [...path] route would instead
// derive its param from view.path; do not change `segment` to a full path, it would break this layout.
import type { HubKind, HubView, Site } from './types.ts';

export type StaticPath<V> = { params: Record<string, string | undefined>; props: { view: V } };

export const hubsOf = (site: Site, ...kinds: HubKind[]): HubView[] => site.hubs.filter((h) => kinds.includes(h.kind));

/** e.g. `staticPaths(hubsOf(site, 'free'), 'page')` in `<free-slug>/[...page].astro`, `staticPaths(site.creators, 'slug')` in `<creator-slug>/[slug].astro`. */
export function staticPaths<V extends { segment: string | undefined }>(views: V[], param: string): StaticPath<V>[] {
  return views.map((view) => ({ params: { [param]: view.segment }, props: { view } }));
}
