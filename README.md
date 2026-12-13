# Pangasinan Heritage Digital Showcase

| | |
| --- | --- |
| **Project Title** | Pangasinan Heritage Digital Showcase |
| **Student Name** | Arron Paul V. Opiana (BSIT 4-1 · C334–C335) |
| **Selected Framework** | Next.js 14 (App Router) with React 18 |

**Live Website:** https://doomers4.github.io/pangasinan-heritage/

**Repository:** https://github.com/Doomers4/pangasinan-heritage


A mobile-first, accessible (WCAG 2.1 AA), statically exported website built with
**Next.js 14 (App Router)** and **React 18**, using Brad Frost's **Atomic Design** methodology.

## Requirements

- Node.js 18.17 or newer (tested on Node 24)
- npm

## Run it

```bash
npm install        # install dependencies
npm run dev        # development server at http://localhost:3000
```

Production build (static export):

```bash
npm run build      # writes the finished static site to /out
npm run preview    # serves /out at http://localhost:3000
```

Other scripts:

| Script           | What it does                                                        |
| ---------------- | ------------------------------------------------------------------- |
| `npm run lint`   | ESLint with `next/core-web-vitals` rules                            |
| `npm run images` | Re-generates `public/images/*.webp` from `assets/originals/`        |

## Pages

| URL                 | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| `/`                 | Home: hero and featured heritage sites                      |
| `/sites/`           | All sites with live search                                  |
| `/sites/[slug]/`    | One page per site, generated at build time                  |
| `/about/`           | Project goals and how each requirement is met               |
| `/design-system/`   | Living style guide showing every component                  |

## Project structure

```
source-code/
├── assets/originals/        # source artwork (SVG/JPG/PNG) for the image pipeline
├── public/images/           # generated WebP files (480 / 800 / 1200 px)
├── scripts/
│   └── optimize-images.mjs  # sharp-based image pipeline
└── src/
    ├── app/                 # routes (Next.js App Router)
    │   ├── layout.js        # root layout: skip link, header, main, footer
    │   ├── page.js          # home
    │   ├── sites/           # list + [slug] detail pages
    │   ├── about/
    │   └── design-system/
    ├── components/
    │   ├── atoms/           # Button, Typography, ColorTokens, Icon, Image
    │   ├── molecules/       # HeritageCard, SearchForm, NavItem
    │   └── organisms/       # HeritageGrid, HeaderNavigation, HeritageExplorer, SiteFooter
    ├── data/
    │   └── heritage-sites.js  # all site content (decoupled from components)
    ├── lib/                 # search helper, navigation config
    └── styles/
        └── tokens.css       # design tokens (colour, type, spacing)
```

## Adding a new heritage site

1. Put an image in `assets/originals/` (for example `patar-beach.jpg`) and run `npm run images`.
2. Add one object to `HERITAGE_SITES` in `src/data/heritage-sites.js` with `image.name: 'patar-beach'`.
3. Run `npm run build`. The card, the search and the new `/sites/patar-beach/` page are generated automatically.

## Reusing components

```jsx
import { Button, Typography } from '@/components/atoms';
import { HeritageCard } from '@/components/molecules';
import { HeritageGrid } from '@/components/organisms';           // server organisms
import HeaderNavigation from '@/components/organisms/HeaderNavigation'; // client organisms: import by path
```

Client components (`'use client'`) are imported by their own path, never through a barrel
`index.js`. Re-exporting them from a barrel added about 4.6 KB of JavaScript to every page that
imported it (see the note in `src/components/organisms/index.js`).

## Deployment (GitHub Pages)

`npm run build` produces a plain static folder (`/out`); no Node.js server is needed at runtime.

The site is statically generated (`output: 'export'`) and deployed by
`.github/workflows/deploy.yml` on every push to `main`:

1. GitHub Actions runs `npm ci` and `npm run build` with `NEXT_PUBLIC_BASE_PATH=/<repo>`,
   because GitHub Pages serves a project site from a sub-folder.
2. The `out/` folder is uploaded and published to GitHub Pages.

One-time setup: **Settings → Pages → Source: GitHub Actions**.

`public/.nojekyll` stops GitHub Pages from hiding the `_next/` folder.
Plain asset URLs use `withBase()` from `src/lib/base-path.js`; `next/link` adds the base path by itself.
