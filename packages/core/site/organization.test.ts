import { describe, expect, it } from 'vitest';
import { ORG_NAME_PLACEHOLDER, organizationConfig } from './organization.ts';

describe('organizationConfig', () => {
  it('derives one entity from the apex origin, so every locale gets the same @id, url and name', () => {
    const en = organizationConfig('https://x.test', {});
    const de = organizationConfig('https://x.test/de', {});
    const hu = organizationConfig('https://x.test/hu/', {});
    expect(en).toEqual({ id: 'https://x.test/#organization', name: ORG_NAME_PLACEHOLDER, url: 'https://x.test/' });
    expect(de).toEqual(en);
    expect(hu).toEqual(en);
  });

  it('takes name, url and sameAs from env when set', () => {
    expect(organizationConfig('https://x.test/fr', { ORG_NAME: 'Operator LLC', ORG_URL: 'https://operator.test/', ORG_SAME_AS: ' https://t.me/x , https://ig.test/x,, ' })).toEqual({
      id: 'https://operator.test/#organization', name: 'Operator LLC', url: 'https://operator.test/', sameAs: ['https://t.me/x', 'https://ig.test/x'],
    });
    expect(organizationConfig('https://x.test', { ORG_SAME_AS: ' , ' })).not.toHaveProperty('sameAs');
  });

  it('never falls back to a locale-specific name', () => {
    expect(ORG_NAME_PLACEHOLDER).toMatch(/ORG_NAME/);
  });
});
