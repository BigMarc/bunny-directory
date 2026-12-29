import { describe, expect, it } from 'vitest';
import { hubsOf, staticPaths } from './routes.ts';
import type { HubView, Site } from './types.ts';

const hub = (kind: HubView['kind'], segment: string | undefined) => ({ kind, segment }) as HubView;
const site = { hubs: [hub('free', undefined), hub('free', '2'), hub('city', 'budapest'), hub('combo', 'szoke/budapest')] } as unknown as Site;

describe('hubsOf', () => {
  it('filters hubs by one or more kinds, preserving order', () => {
    expect(hubsOf(site, 'free').map((h) => h.segment)).toEqual([undefined, '2']);
    expect(hubsOf(site, 'city', 'combo').map((h) => h.segment)).toEqual(['budapest', 'szoke/budapest']);
    expect(hubsOf(site, 'best')).toEqual([]);
  });
});

describe('staticPaths', () => {
  it('maps each view to { params: { [param]: segment }, props: { view } } — undefined segment is the directory index', () => {
    const views = [{ segment: undefined, x: 1 }, { segment: '2', x: 2 }];
    expect(staticPaths(views, 'page')).toEqual([
      { params: { page: undefined }, props: { view: views[0] } },
      { params: { page: '2' }, props: { view: views[1] } },
    ]);
    expect(staticPaths([{ segment: 'anna-anna' }], 'slug')).toEqual([{ params: { slug: 'anna-anna' }, props: { view: { segment: 'anna-anna' } } }]);
  });
});
