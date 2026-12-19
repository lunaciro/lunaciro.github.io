import { describe, expect, it } from 'vitest';
import { buildSubstackEmbedUrl, siteConfig } from './site.config';

declare const process: { env: Record<string, string | undefined> };

describe('buildSubstackEmbedUrl', () => {
  it('returns transparent and light params for the defaults', () => {
    expect(buildSubstackEmbedUrl(siteConfig.substack)).toBe(
      'https://lunaciro.substack.com/embed?transparent=1&light=1',
    );
  });

  it('omits light when light is false', () => {
    const url = buildSubstackEmbedUrl({ ...siteConfig.substack, light: false });
    expect(url).toBe('https://lunaciro.substack.com/embed?transparent=1');
  });

  it('omits transparent when transparent is false', () => {
    const url = buildSubstackEmbedUrl({ ...siteConfig.substack, transparent: false });
    expect(url).toBe('https://lunaciro.substack.com/embed?light=1');
  });
});

describe('siteConfig placeholders', () => {
  it.skipIf(process.env.CI_REQUIRE_REAL_CONFIG !== '1')(
    'has real values when CI_REQUIRE_REAL_CONFIG=1',
    () => {
      const json = JSON.stringify(siteConfig);
      expect(json).not.toContain('[YOUR-ORG]');
      expect(json).not.toContain('[CONTACT EMAIL]');
    },
  );
});
