# Lunaciro site

Coming-soon landing page for [Lunaciro](https://lunaciro.com): independent games and creative tools. Built with Vite, React and TypeScript, deployed to GitHub Pages.

## Commands

Requires Node 22+ and [pnpm](https://pnpm.io).

| Command             | What it does                   |
| ------------------- | ------------------------------ |
| `pnpm install`      | Install dependencies           |
| `pnpm dev`          | Start the dev server           |
| `pnpm build`        | Typecheck and build to `dist/` |
| `pnpm preview`      | Serve the production build     |
| `pnpm lint`         | ESLint                         |
| `pnpm format`       | Prettier (write)               |
| `pnpm format:check` | Prettier (check)               |
| `pnpm typecheck`    | `tsc -b`                       |
| `pnpm test`         | Vitest                         |

## Layout

```
index.html              SEO / Open Graph tags, <noscript> fallback
public/                 static files served as-is: assets/, CNAME, manifest, icons
src/site.config.ts      site URL, GitHub link, contact email, Substack subscribe URL
src/styles/             tokens.css (brand variables, Jost fonts), base.css
src/components/         Header, Intro, SignupForm, Footer, PlanetBackdrop
docs/                   adding-a-page.md, design spec and implementation plan
```

## Deploying

Pushes to `main` run `.github/workflows/deploy.yml` (lint, format check, typecheck, test, build, deploy). Pull requests run `ci.yml`.

One-time setup, **before the first merge to `main`**:

1. Repo **Settings → Pages → Source: GitHub Actions**. Pages may currently be set to serve the `main` branch directly. Merging before switching would publish the raw source, which is a blank page.
2. Make sure `src/site.config.ts` has no `[PLACEHOLDER]` values left, or the first deploy fails its test step.
3. **Settings → Pages → Custom domain: `lunaciro.com`**. GitHub ignores `public/CNAME` for Actions deploys, so the domain must be set here. The file is harmless to keep.
4. Point DNS for `lunaciro.com` at GitHub Pages and enable "Enforce HTTPS".

## Before going live

- `src/site.config.ts` holds the GitHub link and contact email. The deploy workflow fails its test step if either goes back to a `[PLACEHOLDER]` value.
- Try the signup form once on the live site. It is a plain form that sends the email to `https://lunaciro.substack.com/subscribe?email=...`, so confirm Substack pre-fills the address on its subscribe page.
- After deploying, test the share preview with a link-preview tool. It uses `public/assets/social/og-image.png`.

## Brand

Assets live in `public/assets/`:

- `logo/` SVG logos (text outlined, no font needed) and `logo/png/` transparent exports.
- `banner/` Luna & Ciro constellation art and a 1920x1080 hero image (no text).
- `social/og-image.png` 1200x630 link preview.
- `icons/` favicon, apple-touch-icon, 192/512 and maskable 512.

Logo variants:

- `on-dark`: gold crescent, ivory star and text. Primary logo, for navy or dark backgrounds.
- `on-light`: navy crescent and text, deep-gold star. For white or light backgrounds.
- `gold`: all soft gold, for a single-colour look on dark backgrounds.

Shapes: `mark` (crescent + star), `logo-horizontal`, `logo-stacked`, `wordmark` (text only).

| Name                          | Hex       |
| ----------------------------- | --------- |
| Deep Navy                     | `#0B0F1B` |
| Slate Blue                    | `#2A3348` |
| Muted Lavender                | `#726B9A` |
| Light lavender (text)         | `#C9C3DA` |
| Warm Ivory                    | `#F6E6C8` |
| Soft Gold                     | `#D2B57E` |
| Deep Gold (light backgrounds) | `#A8843F` |

Typeface: Jost (SIL Open Font License 1.1), self-hosted. Headlines use weight 300 with wide letter spacing (0.22em for the hero, 0.42em in the logo).
