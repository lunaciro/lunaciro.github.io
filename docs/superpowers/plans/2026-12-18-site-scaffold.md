# Lunaciro Site Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port the static Lunaciro coming-soon page into a Vite + React + TypeScript repo that deploys to GitHub Pages.

**Architecture:** Single-entry React SPA (no router yet). Brand tokens live in CSS variables, page sections are small components, and all site-specific values (URLs, email, Substack) live in `src/site.config.ts`. Static assets are served from `public/`. GitHub Actions runs checks on PRs and deploys `main` to Pages.

**Tech Stack:** pnpm, Vite, React 19, TypeScript (strict), ESLint (typescript-eslint, react-hooks), Prettier, Vitest + Testing Library (jsdom), GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-18-site-scaffold-design.md`

**Source design package:** extracted at `/tmp/lunaciro-extract/` (`index.html`, `assets/`, `favicon.ico`, `site.webmanifest`, `README.md`). If `/tmp` was cleared, re-extract `/Users/christinabranson/.t3/userdata/attachments/93fff171-5360-4c05-adc4-e3cf8c2c6207-b56426bb-a491-43b4-a243-5ec2e8693c03-zip.zip` into a new empty directory.

## Global Constraints

- Package manager is pnpm; commit `pnpm-lock.yaml`; set `"packageManager"` in `package.json`; Node 22+ (`engines` and `.nvmrc`).
- Vite `base` is `/`. Paths to assets are root-relative (`/assets/...`).
- TypeScript `strict: true`, plus `noUncheckedIndexedAccess`.
- Brand colors: Deep Navy `#0B0F1B`, Slate Blue `#2A3348`, Muted Lavender `#726B9A`, light lavender text `#C9C3DA`, Warm Ivory `#F6E6C8`, Soft Gold `#D2B57E`, Deep Gold `#A8843F`, faint text `#A9A3C2`.
- Font: Jost 300, 400 and 300-italic, self-hosted woff2, `font-display: swap`.
- Rendered output must visually match the original `index.html` at desktop and at the `max-width: 760px` breakpoint.
- Copy (verbatim from the original): eyebrow `GAMES · TOOLS · CREATIVE PROJECTS`; h1 `LUNACIRO`; slogan `Play freely. Build openly. Explore endlessly.`; footer `Named for Luna and Ciro, our two cats.` and `© 2026 Lunaciro LLC`; signup label `Hear when we launch`.
- Placeholders `[YOUR-ORG]` and `[CONTACT EMAIL]` are not known. Keep them only in `site.config.ts`, marked `TODO`.
- Commit after each task.

## Review Focus

- JS disabled or failing to load: the original rendered without JS; the SPA must at least show a `<noscript>` message with the tagline, and `index.html` keeps full SEO/OG meta tags.
- Placeholder values reaching production: a test fails the build if `site.config.ts` still contains `[YOUR-ORG]` or `[CONTACT EMAIL]` when `CI_REQUIRE_REAL_CONFIG=1` (set in the deploy job only).
- Substack embed `light` option: URL builder must produce `...embed?transparent=1&light=1` when on and omit `light` when off.
- Narrow screens (≤760px): backdrop shrinks, constellation art fades to opacity .45, horizontal side padding becomes 24px, and nothing causes horizontal scroll.
- Custom domain surviving deploys: `CNAME` must be present in `dist/` after build (it ships from `public/`).

---

## File Structure

```
package.json, pnpm-lock.yaml, .nvmrc, .gitignore, .prettierrc.json
eslint.config.js, tsconfig.json, tsconfig.node.json, vite.config.ts, vitest.setup.ts
index.html                      meta tags, <div id="root">, <noscript>
public/                         assets/, favicon.ico, site.webmanifest, CNAME, robots.txt
src/main.tsx                    mounts <App/>, imports styles
src/App.tsx                     composes sections
src/site.config.ts              siteConfig + buildSubstackEmbedUrl()
src/styles/tokens.css           CSS variables + @font-face
src/styles/base.css             reset, body, links, focus, .sr-only
src/components/{Header,Intro,SignupEmbed,Footer,PlanetBackdrop}.tsx
src/components/*.css            co-located styles per component
src/**/*.test.ts(x)             co-located tests
.github/workflows/ci.yml, deploy.yml
README.md, docs/adding-a-page.md
```

---

### Task 1: Project foundation and tooling

**Files:**

- Create: `package.json`, `.nvmrc`, `.gitignore`, `.prettierrc.json`, `eslint.config.js`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `vitest.setup.ts`, `src/main.tsx`, `src/App.tsx`, `src/App.test.tsx`
- Create: `index.html` (minimal for now; Task 2 fills it out)
- Copy: `/tmp/lunaciro-extract/{assets,favicon.ico,site.webmanifest}` into `public/`

**Interfaces:**

- Produces: pnpm scripts `dev`, `build` (`tsc -b && vite build`), `preview`, `lint`, `format`, `format:check`, `typecheck`, `test` (`vitest run`); `export default function App(): JSX.Element`.

- [ ] **Step 1:** Scaffold with `pnpm create vite . --template react-ts` (answer prompts to keep the existing `.git`, `README.md` is replaced later), then `corepack enable` and `pnpm install`. Add `packageManager`, `engines.node >=22`, `.nvmrc` (`22`), `"private": true`.
- [ ] **Step 2:** Add dev deps: `vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event prettier eslint-config-prettier`. Configure Vitest in `vite.config.ts` (`environment: 'jsdom'`, `setupFiles: ['./vitest.setup.ts']`, `globals: false`); `vitest.setup.ts` imports `@testing-library/jest-dom/vitest`. Set `base: '/'`.
- [ ] **Step 3:** Tighten `tsconfig` (`strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`). Keep the Vite template's ESLint flat config and add `eslint-config-prettier`. Add the scripts listed in Interfaces. `.gitignore` covers `node_modules`, `dist`, `*.local`, `.DS_Store`.
- [ ] **Step 4:** Copy assets: `cp -R /tmp/lunaciro-extract/assets /tmp/lunaciro-extract/favicon.ico /tmp/lunaciro-extract/site.webmanifest public/`. Delete the Vite template's demo assets and CSS.
- [ ] **Step 5: Write the failing test** `src/App.test.tsx`: `it('renders the Lunaciro heading')` renders `<App />` and expects `getByRole('heading', { level: 1, name: 'LUNACIRO' })`. `App` starts as a stub returning an empty fragment.
- [ ] **Step 6:** Run `pnpm test`. Expected: FAIL (heading not found).
- [ ] **Step 7:** Make `App` render `<h1>LUNACIRO</h1>`. Run `pnpm lint && pnpm typecheck && pnpm test && pnpm build`. Expected: all pass, `dist/assets/logo/...` exists.
- [ ] **Step 8: Commit** (`chore: scaffold Vite + React + TS with pnpm, lint, test`).

---

### Task 2: Site config, design tokens, and document shell

**Files:**

- Create: `src/site.config.ts`, `src/site.config.test.ts`, `src/styles/tokens.css`, `src/styles/base.css`, `public/CNAME`, `public/robots.txt`
- Modify: `index.html`, `src/main.tsx`, `public/site.webmanifest` (no change expected; paths already root-relative)

**Interfaces:**

- Produces:
  ```ts
  export interface SiteConfig {
    url: string;
    githubUrl: string;
    contactEmail: string;
    substack: { baseUrl: string; transparent: boolean; light: boolean };
  }
  export const siteConfig: SiteConfig;
  export function buildSubstackEmbedUrl(s: SiteConfig['substack']): string;
  ```
  Values: `url 'https://lunaciro.com'`, `githubUrl 'https://github.com/[YOUR-ORG]'`, `contactEmail '[CONTACT EMAIL]'`, substack `baseUrl 'https://lunaciro.substack.com/embed'`, `transparent true`, `light true`. Each placeholder is marked `// TODO: replace before launch`.
- Produces CSS variables `--navy --ivory --gold --muted --faint --slate --lavender --deep-gold` in `tokens.css`.

- [ ] **Step 1: Write failing tests** in `src/site.config.test.ts`: `buildSubstackEmbedUrl` returns `https://lunaciro.substack.com/embed?transparent=1&light=1` for the defaults; omits `light` when `light: false`; omits `transparent` when `transparent: false`. Plus `it('has real values when CI_REQUIRE_REAL_CONFIG=1')`: skipped unless that env var is `'1'`; otherwise asserts `JSON.stringify(siteConfig)` contains neither `[YOUR-ORG]` nor `[CONTACT EMAIL]`.
- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement `site.config.ts` per Interfaces using `URLSearchParams`.
- [ ] **Step 4:** `tokens.css`: the three `@font-face` rules copied from the original `index.html` (lines 26–28, URLs unchanged) and `:root` variables from the original line 29 plus the remaining brand colors. `base.css`: reset and body, link, `:focus-visible` and `.sr-only` rules copied from original lines 30–34 and 53. Import both in `main.tsx`.
- [ ] **Step 5:** Rewrite `index.html`: copy the `<head>` from the original verbatim (title, description, canonical, OG, Twitter, icons, manifest, font preload), drop the inline `<style>`, add `<script type="module" src="/src/main.tsx">`, `<div id="root">`, and `<noscript>` containing the slogan `Play freely. Build openly. Explore endlessly.` and a line saying the site needs JavaScript. Create `public/CNAME` containing `lunaciro.com` and `public/robots.txt` allowing all with a `Sitemap` omitted.
- [ ] **Step 6:** Run `pnpm test && pnpm build`. Expected: PASS; `dist/CNAME` exists and `dist/index.html` has the OG tags.
- [ ] **Step 7: Commit** (`feat: add site config, brand tokens, document shell`).

---

### Task 3: Page components

**Files:**

- Create: `src/components/Header.tsx`, `Intro.tsx`, `SignupEmbed.tsx`, `Footer.tsx`, `PlanetBackdrop.tsx`, matching `*.css`, and `src/components/components.test.tsx`
- Modify: `src/App.tsx`, `src/App.test.tsx`

**Interfaces:**

- Consumes: `siteConfig`, `buildSubstackEmbedUrl` from `src/site.config.ts`.
- Produces: default-exported components `Header()`, `Intro()` (eyebrow, h1, rule, slogan, lede, renders `<SignupEmbed />`), `SignupEmbed()`, `Footer()`, `PlanetBackdrop()` (planet div, aria-hidden, and the `.cats` constellation img with `alt=""`), none taking props.
- `App` structure: `.page` wrapper → `PlanetBackdrop`, `Header`, `<main className="wrap">` with `Intro`, `Footer`.

- [ ] **Step 1: Write failing tests** (`components.test.tsx`), asserting:
  - `Header`: link named `Lunaciro home` with `href="/"` containing an img with alt `Lunaciro`.
  - `Intro`: heading `LUNACIRO`; text `Play freely. Build openly. Explore endlessly.` and eyebrow present.
  - `SignupEmbed`: iframe titled `Subscribe to Lunaciro on Substack` whose `src` equals `buildSubstackEmbedUrl(siteConfig.substack)` and `loading="lazy"`; label `Hear when we launch` is referenced by `aria-labelledby`.
  - `Footer`: GitHub link `href` equals `siteConfig.githubUrl`; Contact link `href` equals `mailto:${siteConfig.contactEmail}`; text `© 2026 Lunaciro LLC`; `<nav aria-label="Footer">`.
  - `PlanetBackdrop`: planet is `aria-hidden`; constellation image `src` is `/assets/banner/lunaciro-constellation.svg`.
  - `App`: exactly one `<main>` and one `<h1>`.
- [ ] **Step 2:** Run `pnpm test`. Expected: FAIL.
- [ ] **Step 3:** Implement the components. Port markup from the original `index.html` lines 63–93, using `className`, and move each rule from the original `<style>` (lines 35–59) to the component's CSS file, including the `@media (max-width:760px)` overrides. Keep explicit `width`/`height` attributes on images and the iframe.
- [ ] **Step 4:** Run `pnpm lint && pnpm typecheck && pnpm test`. Expected: PASS.
- [ ] **Step 5: Commit** (`feat: port landing page to React components`).

---

### Task 4: CI, deployment, and docs

**Files:**

- Create: `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `docs/adding-a-page.md`
- Modify: `README.md`

- [ ] **Step 1:** `ci.yml`: on `pull_request`, using `pnpm/action-setup`, `actions/setup-node` (Node from `.nvmrc`, `cache: pnpm`), then `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`.
- [ ] **Step 2:** `deploy.yml`: on push to `main` and `workflow_dispatch`; permissions `contents: read, pages: write, id-token: write`; `concurrency: pages`. Build job runs the same checks with `CI_REQUIRE_REAL_CONFIG=1` on `pnpm test`, then `actions/upload-pages-artifact` with `path: dist`; deploy job uses `actions/deploy-pages`. Pin action versions to current majors.
- [ ] **Step 3:** `README.md`: what the repo is, commands, deploy flow (Settings → Pages → Source: GitHub Actions; DNS for lunaciro.com), the "before going live" checklist (replace placeholders in `site.config.ts`; check Substack readability and toggle `light`; test share preview), the brand notes (logo variants, colors, typeface) carried over from `/tmp/lunaciro-extract/README.md`, and the repo layout. `docs/adding-a-page.md`: how to add a route later (add `react-router`, use `createBrowserRouter`, add `404.html` that redirects to `/` with the path preserved, since Pages has no SPA fallback).
- [ ] **Step 4:** Run `pnpm format` once and then `pnpm format:check && pnpm lint && pnpm typecheck && pnpm test && pnpm build`. Expected: all pass.
- [ ] **Step 5: Commit** (`ci: add checks and GitHub Pages deploy; docs`).

---

### Task 5: Visual verification against the original

**Files:** none (fix-ups only if differences are found).

- [ ] **Step 1:** Run `pnpm build && pnpm preview` and serve `/tmp/lunaciro-extract` on another port with `npx serve` (or `python3 -m http.server`). Open both in the preview browser at 1440px and 390px wide.
- [ ] **Step 2:** Compare: layout, planet and constellation position, fonts loaded (Jost), footer, iframe size. At 390px confirm no horizontal scroll and constellation opacity .45.
- [ ] **Step 3:** Fix differences in the component CSS, re-run the full check suite, and commit (`fix: match original layout`). If none, no commit.
- [ ] **Step 4:** Report the results to the user, including the two open placeholders and the manual Pages/DNS settings they must apply.

---

## Self-review

- Spec coverage: stack (Task 1), config + tokens + meta + CNAME (2), components (3), CI/deploy + docs (4), verification (5). Router is intentionally deferred and documented.
- Types are consistent: `SiteConfig`, `siteConfig` and `buildSubstackEmbedUrl` are used by the same names in Tasks 2 and 3.
