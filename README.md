# Portfolios

Two sites, both static, both self-hosted, no trackers.

`portfolio-app/` and `game-dev-portfolio/` are also published as their own
repositories and linked here as git submodules — clone with
`git clone --recursive` to pull their contents in.

| Path | What it is | Stack |
|---|---|---|
| `portfolio-app/` | **Professional portfolio** — 9 pages: home, 2 case studies, 3 notes, notes index, `/uses`, printable `/cv` | Astro 7 · TypeScript (strict) · Tailwind 4 · zod · zero JS bundles |
| `game-dev-portfolio/` | **Game-dev portfolio** — arcade-themed, with a playable bonus stage and an interactive 3D boss | single-file HTML/CSS + self-hosted three.js + self-hosted fonts |
| `professional-portfolio/` | Superseded single-file draft, kept for reference | — |
| `archive/` | Earlier backup | — |

## portfolio-app

```bash
cd portfolio-app
npm install
npm run dev      # http://localhost:4321
npm run build    # static output -> dist/
npm run check    # astro check (0 errors currently)
npm run og       # regenerate per-page social cards -> public/og/
```

`npm run og` needs Chrome/Edge installed. It reads `scripts/og-template.html`
and writes one 1200×630 PNG per page so shared links show the right title.
All paths in the generator are relative to the repo, so moving this folder
does not break it.

Design decisions and the full file map: `portfolio-app/README.md`.

Content lives in `src/content/*.ts` as zod-validated data — a typo in a date
fails the build. `/cv` renders from the same data as the homepage.

## game-dev-portfolio

No build step and no network needed:

```bash
cd game-dev-portfolio
python -m http.server 8000
# open http://localhost:8000/
```

Fonts (`assets/fonts/`) and three.js (`assets/vendor/`) are vendored locally,
so the page renders fully offline. Opening `index.html` directly via `file://`
works for layout but ES modules are blocked by the browser on `file://` — use
the local server for the 3D scene and mini-games.

- `assets/boss.js` — interactive LV.99 boss: click the mesh or press ATTACK.
  Keyboard-operable, pauses offscreen, static under reduced motion.
- Bonus stage — 30-second target rush with a locally persisted best score.

## Before deploying

Both sites hardcode `https://shashankgautam.dev` in
`portfolio-app/astro.config.mjs` for canonical URLs and the sitemap. Change
that to your real domain so canonicals, OG image URLs and the sitemap are
correct. The game-dev footer links to `../portfolio-app/dist/index.html`,
which is right for local browsing but should become the professional site's
real URL when the two are hosted separately.
