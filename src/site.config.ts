export interface SiteConfig {
  url: string;
  githubUrl: string;
  contactEmail: string;
  substack: { baseUrl: string; transparent: boolean; light: boolean };
}

export const siteConfig: SiteConfig = {
  url: 'https://lunaciro.com',
  githubUrl: 'https://github.com/lunaciro',
  contactEmail: 'hello@lunaciro.com',
  substack: {
    baseUrl: 'https://lunaciro.substack.com/embed',
    transparent: true,
    // Substack styles the inside of the embed. If its text is hard to read on the navy
    // background, set this to false.
    light: true,
  },
};

export function buildSubstackEmbedUrl(substack: SiteConfig['substack']): string {
  const params = new URLSearchParams();
  if (substack.transparent) params.set('transparent', '1');
  if (substack.light) params.set('light', '1');
  const query = params.toString();
  return query ? `${substack.baseUrl}?${query}` : substack.baseUrl;
}
