# Lunaciro site scaffold: design

Status: approved by Christina (stack choice: React + pnpm).

## Intent

Turn the static "coming soon" design package (`lunaciro-site.zip`: one `index.html`, inline CSS, brand assets) into a maintainable TypeScript + Vite + React repo, deployed to GitHub Pages at lunaciro.com. The result should be easy to extend with more pages, games and tools later.

## Goals

- Pixel-faithful port of the existing page.
- Strict TypeScript, linted and formatted, with CI and automatic Pages deploys.
- Clear seams for growth: design tokens, components, a single site config.

## Non-goals

- No new pages, routing, CMS or backend yet.
- No redesign.

## Constraints

- Static hosting on GitHub Pages; repo `lunaciro.github.io` serves from the domain root, so Vite `base` is `/`. Custom domain via `public/CNAME`.
- pnpm for package management; Node 22+.
- Brand: Deep Navy #0B0F1B, Warm Ivory #F6E6C8, Soft Gold #D2B57E, light lavender #C9C3DA; Jost 300/400 self-hosted.

## Approaches considered

1. Vanilla TS + Vite multi-page: smallest, but Christina chose React for growth.
2. **React + Vite SPA (chosen):** components for the page sections, easy to add tools/games later.
3. Static-site framework (Astro): good fit for content sites, but not requested.

## Design (decided)

- Vite + React 19 + TypeScript (strict), single entry, no router yet. When routing is added, use a `404.html` SPA fallback for Pages.
- `src/site.config.ts`: site URL, GitHub URL, contact email, Substack embed URL/options.
- `src/styles/`: `tokens.css` (brand CSS variables, Jost `@font-face`), `base.css`, component styles (CSS modules or co-located CSS).
- `src/components/`: `Header`, `Intro`, `SignupEmbed`, `Footer`, `PlanetBackdrop`.
- `public/`: assets, fonts, icons, `site.webmanifest`, `favicon.ico`, `CNAME`, `robots.txt`.
- `index.html`: all SEO/OG/Twitter/icon/manifest meta tags carried over from the original.
- Tooling: ESLint (typescript-eslint, react-hooks), Prettier, Vitest + Testing Library.
- CI (GitHub Actions): lint, typecheck, test, build on PRs; deploy to Pages from `main`.
- Docs: README (brand notes carried over), short guide for adding a page.

## Left to the builder

- Exact CSS organisation (modules vs plain files), as long as tokens stay centralised.
- Test selection: smoke tests for the components that read `site.config`.
- Placeholders `[YOUR-ORG]` / `[CONTACT EMAIL]` stay in `site.config.ts` with a clear TODO until real values are supplied.
- Substack `light=1` is a config option, since the original README flags readability risk on navy.
