import { describe, expect, it } from 'vitest';
import { siteConfig } from './site.config';

declare const process: { env: Record<string, string | undefined> };

describe('siteConfig', () => {
  it('points the subscribe form at the lunaciro Substack', () => {
    expect(siteConfig.substack.subscribeUrl).toBe('https://lunaciro.substack.com/subscribe');
  });

  it.skipIf(process.env.CI_REQUIRE_REAL_CONFIG !== '1')(
    'has real values when CI_REQUIRE_REAL_CONFIG=1',
    () => {
      const json = JSON.stringify(siteConfig);
      expect(json).not.toContain('[YOUR-ORG]');
      expect(json).not.toContain('[CONTACT EMAIL]');
    },
  );
});
