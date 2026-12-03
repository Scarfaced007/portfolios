# Shashank Gautam — portfolio

A static, content-driven portfolio built with **Astro 7 + TypeScript + Tailwind CSS 4**.
No client framework, no JS bundles, no trackers, no third-party requests.

## Why this stack

| Layer | Choice | Reason |
|---|---|---|
| Site framework | Astro | Ships HTML by default; JS only where a component needs it. Keeps a portfolio at ~10 kB of HTML instead of 200 kB of runtime. |
| Styling | Tailwind 4 + `@theme` tokens | Utilities for layout, design tokens for identity. Contrast is encoded in the tokens so it can't drift. |
| Language | TypeScript (strict, `noUncheckedIndexedAccess`) | Content is data; the compiler catches a missing metric before deploy. |
| Content | zod-validated modules (`src/content`) | A typo in a year fails the build instead of shipping silently. `/cv` renders from the same data as the homepage. |
| 3D | none | Removed deliberately: three.js was 130 kB gz of decorative WebGL that said nothing about the work. The scroll-driven "two seconds" section carries the visual weight instead. |
| Fonts | self-hosted `@fontsource-variable`, latin subset | Two woff2 files instead of a third-party request chain. |

## Structure

```
src/
├── content/            # typed, validated site data (single source of truth)
│   ├── schema.ts       # zod schemas + defineCollection()
│   ├── site.ts         # identity, nav, section copy
│   ├── portfolio.ts    # experience, research, hero metrics
│   ├── cases.ts        # case studies (constraint → decision → trade-off)
│   ├── notes.ts        # short written notes, structured blocks
│   ├── uses.ts         # /uses — hardware, cluster, toolchain
│   ├── now.ts          # the dated "Now" block — edit monthly
│   └── about.ts        # skills, education, certifications, community
├── components/         # presentational, one job each
│   ├── SiteHeader.astro
│   ├── Hero.astro            HeroStage.astro
│   ├── WorkSection.astro     ExperienceCard.astro
│   ├── ResearchSection.astro ResearchCard.astro
│   ├── StackSection.astro    AboutSection.astro
│   ├── ContactSection.astro  SectionHeader.astro
│   ├── TwoSeconds.astro # scroll-scrubbed HMI sequence (the signature moment)
│   ├── NowSection.astro # dated status block
│   └── Visual.astro    # six decorative diagrams, one switch
├── layouts/
│   └── BaseLayout.astro # <head>, SEO/OG/JSON-LD, skip link
├── scripts/
│   ├── enhance.ts      # reveal, counters, progress, tabs, compare, toc (progressive)
│   ├── seconds.ts      # scroll scrub for TwoSeconds.astro
│   ├── make-og.mjs     # generates one 1200x630 card per page
│   └── og-template.html# the card template (paths relative to repo)
├── styles/global.css   # tokens, base layer, utilities
└── pages/
    ├── index.astro
    ├── cv.astro        # printable CV, same content as the site
    ├── uses.astro      # /uses
    ├── notes/index.astro      # notes index
    ├── notes/[slug].astro     # one note
    └── work/[slug].astro # case studies generated from content/cases.ts
```

## Commands

```bash
npm install
npm run dev       # local server
npm run build     # static output in dist/
npm run preview   # preview the build
npm run check     # astro check + tsc --noEmit
npm run og        # regenerate per-page OG cards (needs Chrome/Edge)
```

## Accessibility & performance notes

- Tabs follow the WAI-ARIA authoring practices: `role=tablist/tab/tabpanel`,
  `aria-selected`, `aria-controls`, roving `tabindex`, arrow/Home/End keys.
- Every animation is behind `prefers-reduced-motion`; content is visible without JS.
- The hero renders a CSS fallback until WebGL is confirmed, and keeps it if the
  scene fails — 3D is decoration, never the payload.
- Contrast: body copy >= 4.5:1 on both surfaces (tokens in `global.css`).

## Deploying

Static output — any host works. Vercel/Netlify: build `npm run build`, publish `dist`.
Set `site` in `astro.config.mjs` to your real domain before the first deploy so the
sitemap and canonical URLs are correct.
