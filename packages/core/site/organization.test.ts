import { describe, expect, it } from 'vitest';
import { organizationConfig } from './organization.ts';

describe('organizationConfig', () => {
  it('derives one entity from the apex origin, so every locale gets the same @id, url and name', () => {
    const en = organizationConfig('https://x.test', {});
    const de = organizationConfig('https://x.test/de', {});
    const hu = organizationConfig('https://x.test/hu/', {});
    expect(en).toEqual({ id: 'https://x.test/#organization', name: 'Operator not named yet', url: 'https://x.test/' });
    expect(de).toEqual(en);
    expect(hu).toEqual(en);
  });

  it('takes name, url and sameAs from env when set', () => {
    expect(organizationConfig('https://x.test/fr', { ORG_NAME: 'Operator LLC', ORG_URL: 'https://operator.test/', ORG_SAME_AS: ' https://t.me/x , https://ig.test/x,, ' })).toEqual({
      id: 'https://operator.test/#organization', name: 'Operator LLC', url: 'https://operator.test/', sameAs: ['https://t.me/x', 'https://ig.test/x'],
    });
    expect(organizationConfig('https://x.test', { ORG_SAME_AS: ' , ' })).not.toHaveProperty('sameAs');
  });

  it('refuses a public host without an operator name or a contact address', () => {
    const host = 'https://directory.example';
    expect(() => organizationConfig(host, {})).toThrow(/ORG_NAME and CONTACT_EMAIL missing/);
    expect(() => organizationConfig(host, { ORG_NAME: ' ', CONTACT_EMAIL: 'a@b.test' })).toThrow(/^ORG_NAME missing/);
    expect(() => organizationConfig(host, { ORG_NAME: 'Operator LLC' })).toThrow(/^CONTACT_EMAIL missing/);
    const named = { ORG_NAME: 'Operator LLC', CONTACT_EMAIL: 'a@b.test' };
    expect(() => organizationConfig(host, named)).toThrow(/ORG_ADDRESS/);
    expect(() => organizationConfig(host, { ...named, ORG_ADDRESS: 'Sample' })).toThrow(/CREATOR_RELATIONSHIP/);
    expect(organizationConfig(host, { ...named, ORG_ADDRESS: 'Sample', CREATOR_RELATIONSHIP: 'Test only' }).name).toBe('Operator LLC');
    expect(organizationConfig('http://localhost:4321', {}).name).toBe('Operator not named yet');
  });
});
