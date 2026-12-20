export interface SiteConfig {
  url: string;
  githubUrl: string;
  contactEmail: string;
  substack: { subscribeUrl: string };
}

export const siteConfig: SiteConfig = {
  url: 'https://lunaciro.com',
  githubUrl: 'https://github.com/lunaciro',
  contactEmail: 'hello@lunaciro.com',
  substack: {
    // The signup form submits the visitor's email here (GET ?email=...).
    subscribeUrl: 'https://lunaciro.substack.com/subscribe',
  },
};
