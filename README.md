# Westward — An Interactive APUSH Documentary

A five-minute, six-chapter interactive documentary on **Westward Expansion
(1803–1890)**, built around one recurring tension:

> **Expansion created opportunity for some — while imposing enormous costs on others.**

The narrative follows chronology while weaving that tension through every
chapter: the vision that justified expansion, how the territory was acquired,
the migration west, the human cost to Indigenous nations, how new land
reignited the fight over slavery, and the continental nation that resulted.

**Stack:** Astro (fully static) · React islands · TypeScript · Tailwind CSS ·
Motion · hand-built SVG cartography. No backend. Deploys to GitHub Pages.

## Chapters & interactives

| # | Chapter | ≈ Time | Interactive |
|---|---------|--------|-------------|
| 1 | The Vision of Expansion | 35s | Cinematic editorial intro; Manifest Destiny thesis |
| 2 | Acquiring the Continent | 50s | **Territorial Expansion Map** — drag 1803–1853, watch acquisitions accumulate |
| 3 | The Movement West | 45s | **Migration Routes** — Oregon / California / Santa Fe trails animate westward |
| 4 | The Human Cost of Expansion | 55s | **Displacement Exhibit** — homelands, 1830 Removal Act, Trail of Tears |
| 5 | Expansion and Slavery | 50s | **Political Timeline** — compromises 1820→1854, sectional balance meter, 36°30′ diagram |
| 6 | A Continental Nation | 40s | **Capstone timeline** 1862–1890 (Homestead/Railway Acts → railroad → Dawes Act → 1890 Census) |

Main narrative prose (`src/data/content.json`, `chapters.*`) is roughly
650 words of script, with short contextual panels inside each interactive.

## Sources

Facts rest on the National Archives, Library of Congress, National Park
Service, and Smithsonian — listed with links in the page's Sources section.
Maps are hand-drawn SVG geography (`src/components/maps/usGeography.ts`) built
from lon/lat points along well-known bounds; photographs are Unsplash stock
landscapes.

## Quick start

Requires Node.js 22+ and npm.

```bash
npm install     # install dependencies
npm run dev     # development server (http://localhost:4321)
npm run build   # production build into dist/
npm run preview # serve the production build locally
```

## Project structure

```
src/
├── data/
│   ├── content.json       ← ★ ALL website text, keyed by component (edit here)
│   ├── content.ts         ← typed loader for content.json (+ template helper)
│   ├── narrative.ts / presentation.ts / expansion.ts / slavery.ts / timeline.ts
│   │                      ← thin typed slices over content.json (+ helpers)
│   ├── migrations.ts      ← route text (JSON) merged with trail geometry
│   └── displacement.ts    ← step text (JSON) + route/homeland shapes
├── components/
│   ├── hero/Hero.tsx                 ← title screen (parallax, thesis)
│   ├── maps/
│   │   ├── usGeography.ts            ← lon/lat→SVG helpers + territory regions
│   │   ├── ExpansionMap.tsx          ← Ch.2 slider-driven territorial map
│   │   ├── MigrationRoutes.tsx       ← Ch.3 animated trail selector
│   │   └── DisplacementExhibit.tsx   ← Ch.4 stepped exhibit
│   ├── politics/PoliticalTimeline.tsx← Ch.5 compromises + balance meter + 36°30′ diagram
│   ├── timeline/Timeline.tsx         ← reusable scrubber (Ch.6 capstone)
│   ├── sections/                     ← Vision / Acquiring / Movement / HumanCost /
│   │                                   SlaverySection / Continental / Sources / Closing
│   ├── navigation/ · layout/ · ui/   ← nav, footer, headings & SVG ornaments
├── layouts/BaseLayout.astro
├── public/images/          ← supplied historical images (optimized)

├── pages/index.astro                 ← chapter assembly
└── styles/global.css
```

### Architecture notes

- **Static first.** Sections are plain Astro; React islands hydrate only the
  four interactives + hero + capstone + heading reveals (`client:load`, so
  interactivity is guaranteed ready at each chapter).
- **Data-driven exhibits.** Each interactive renders entirely from
  `src/data/content.json` — add an acquisition, trail, step, or compromise
  by adding a JSON entry (plus geometry where a map shape changes) without
  touching UI code. The reusable `Timeline` derives bounds from its events.
- **Accessibility.** Semantic landmarks, skip link, visible focus rings,
  native range inputs with `aria-valuetext`, `aria-current`/`aria-pressed`
  step controls, `aria-live` detail panels, and `prefers-reduced-motion`
  respected in both Motion components and global CSS.
- **Motion with restraint.** Transforms/opacity and one path-drawing
  animation per trail selection; no decorative looping movement.

## Editing all text — one file

**`src/data/content.json` is the only file you need to edit for words.**
Every heading, paragraph, caption, label, button, footer line, and
accessibility string on the site lives there, grouped by the component that
shows it:

| JSON key | Drives |
|---|---|
| `site` / `hero` / `meta` | Page title, nav, hero (title lines, thesis, meta bar), metadata |
| `chapters.vision` … `chapters.continental` | The six-chapter script (`lead`/`body`, ~647 words — keep the budget) plus captions/hints |
| `expansionMap` | Chapter 2 labels, disclaimer, slider strings, and `events[]` |
| `migrations` | Chapter 3 trail names, who/why/changed copy, map note |
| `displacement` | Chapter 4 steps and map labels |
| `slavery` | Chapter 5 compromises, balance meter labels, 36°30′ diagram text |
| `capstone` | Chapter 6 heading, footnote, and `events[]` |
| `sources` / `closing` / `imageryAlt` / `ornaments` | Credits, coda, image alt text, compass letter |

Rules of thumb: edit the *values*, keep the *keys*; templates contain
`{placeholders}` (e.g. `"{year}: {title}"`) — leave those intact or the
substitution breaks. Numbers/ids (`year`, `regionId`, `emphasis`) are
structure shared with the maps — change text freely, touch them carefully.

The only things that stay in code are deliberately non-textual: map geometry
and colors (`components/maps/usGeography.ts`, trail coordinates in
`data/migrations.ts`), image URLs (`data/presentation.ts`), and layout
classes (`tailwind.config.mjs` — palette: ink/paper/copper; Newsreader serif,
Inter sans, IBM Plex Mono).

## GitHub Pages deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `main`
(or manually via *Actions → Run workflow*). It computes the base path
automatically (`/repo-name/` for project sites, `/` for user sites);
`astro.config.mjs` reads `BASE_PATH` / `SITE_URL` from the environment.

One-time setup after pushing: **Settings → Pages → Build and deployment →
Source: GitHub Actions**, then push to `main`. The site appears at
`https://<username>.github.io/<repo-name>/`.
