# Adding a page

The site is a single-page React app with no router yet. To add pages (a game, a tool, an about page):

1. `pnpm add react-router` and create a router with `createBrowserRouter` in `src/main.tsx`. Move the current landing page content into `src/pages/Home.tsx` and render it at `/`.
2. Add one component per page in `src/pages/`. Keep shared pieces (`Header`, `Footer`) in `src/components/`.
3. **GitHub Pages has no SPA fallback**, so a direct visit to `/play` returns the Pages 404. Fix this with a `public/404.html` that redirects to `/` while preserving the path (for example the `spa-github-pages` pattern: store the path in `sessionStorage`, redirect to `/`, and restore it with `history.replaceState` in `index.html`). Alternatively, pre-render each route to its own `index.html` at build time.
4. Update `<title>`, description and OG tags per page (for example with `react-helmet-async`), and add the new URLs to `public/robots.txt` and a sitemap.
5. Add tests next to the page component and keep `pnpm lint && pnpm typecheck && pnpm test && pnpm build` green.

Site-wide values (URLs, email, Substack) belong in `src/site.config.ts`; brand colors and fonts in `src/styles/tokens.css`.
