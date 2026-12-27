# Tariq Jameel — Portfolio

A dark-theme portfolio for **Tariq Jameel** (Computer Engineer — Full-Stack Product Engineering & Linux/AI Systems Security), migrated from a
multi-page static site to **Next.js (App Router) + TypeScript + Tailwind CSS**
with 1:1 visual, layout, animation and functional parity.

The original experience is preserved: 60fps orbital rings, drifting particles,
falling autumn leaves, magnetic buttons, scroll parallax, the Three.js r128 hero
scene, dark/light theme support, the **TJ AI** assistant drawer and the
**Web3Forms** contact form.

## Stack

- Next.js 16 (App Router, static prerendering)
- React 19 + TypeScript
- Tailwind CSS 3.4 (same version the original stylesheet was compiled with)
- Three.js r128 (pinned to the exact CDN version the original used)
- Lucide icons (`lucide-react`)

## Routes

| Route           | Original page / purpose                              |
| --------------- | ---------------------------------------------------- |
| `/`             | `index.html`                                         |
| `/about`        | `about.html`                                         |
| `/services`     | `services.html`                                      |
| `/projects`     | `projects.html`                                      |
| `/publications` | New — Tariq Jameel's authored xSypher dispatches     |
| `/experience`   | `experience.html`                                    |
| `/contact`      | `contact.html`                                       |

Legacy anchors (`/#about`, `/#services`, `/#projects`, `/#experience`,
`/#contact`) redirect to their dedicated routes, exactly like the original.

## Structure

```text
tariq-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # fonts, metadata, theme script, shell
│   │   ├── page.tsx           # home
│   │   ├── about/page.tsx
│   │   ├── services/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── publications/page.tsx  # xSypher articles + editorial profile
│   │   ├── experience/page.tsx
│   │   ├── contact/page.tsx
│   │   └── globals.css        # Tailwind layers + original design system
│   ├── components/            # Navbar, Hero, pages, PublicationFilters, TJ AI, modal, form…
│   ├── data/projects.ts       # Project case-study content
│   ├── data/xsypher-publications.json # Synced Tariq Jameel xSypher articles
│   └── lib/ai.ts              # TJ AI knowledge base + intent matching
├── public/assets/images/      # Project previews, logos, portrait, favicon
├── public/assets/docs/        # Tariq-Jameel-CV.pdf
├── scripts/build_cv.py        # Reproducible CV PDF build
├── scripts/sync_xsypher.py    # Stdlib-only xSypher RSS → JSON sync
├── .github/workflows/sync-xsypher.yml # Daily sync + auto-commit workflow
└── tailwind.config.ts
```

## Run Locally

```bash
npm install
cp .env.example .env.local     # then paste your Web3Forms access key
npm run dev                   # http://localhost:3000
```

### Environment variables

| Name                            | Purpose                                 |
| ------------------------------- | --------------------------------------- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms key for the contact form       |

Get a free key at [web3forms.com](https://web3forms.com). If the variable is
missing, the contact form shows an inline message with an email fallback
instead of crashing.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Deploy to Vercel

1. Import the repository in [Vercel](https://vercel.com/new) (framework auto-detected as Next.js).
2. Add the environment variable `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` under
   **Project → Settings → Environment Variables** (Production, Preview, Development).
3. Optionally set `NEXT_PUBLIC_SITE_URL` to the production origin (defaults to
   `https://tariqjameel-dev.vercel.app`) so canonical, OpenGraph, sitemap and
   robots URLs point at the live domain.
4. Deploy. No other configuration is required.

Routing notes:

- `vercel.json` pins `framework: "nextjs"`, `cleanUrls: true` and
  `trailingSlash: false`, so `/about`, `/services`, `/projects`,
  `/publications`, `/experience` and `/contact` resolve without `.html` or
  trailing slashes.
- `next.config.ts` repeats `trailingSlash: false` and adds 308 redirects for the
  legacy static paths (`/index.html`, `/about.html`, `/services.html`,
  `/projects.html`, `/experience.html`, `/contact.html`) so they behave the same
  under `next dev`, `next start` and Vercel.

The contact form submits **directly from the browser** to
`https://api.web3forms.com/submit` (no API route or server action), which is what
the Web3Forms free plan expects. Because the value is `NEXT_PUBLIC_`, it is
inlined into the client bundle at build time.

## Rebuild the CV PDF

`Download CV` buttons link to `public/assets/docs/Tariq-Jameel-CV.pdf`, generated
by `scripts/build_cv.py`:

```bash
python3 -m venv .venv && .venv/bin/pip install reportlab pymupdf
.venv/bin/python scripts/build_cv.py
```

The build is a single-page, monochrome, ATS-optimized resume and fails loudly if
content spills past one page.

## Sync xSypher publications

`/publications` is backed by `src/data/xsypher-publications.json`, generated
from the live xSypher RSS feed and article pages using only the Python standard
library:

```bash
python3 scripts/sync_xsypher.py
```

The script fetches `https://xsypher.com/feed.xml`, keeps only `<item>` entries
whose trimmed `<author>` is exactly `Tariq Jameel`, then reads each article page
for its exact `og:image` cover, category/section label, and read time. It
refuses to overwrite the JSON if the feed is unreachable or returns zero
matching articles.

`.github/workflows/sync-xsypher.yml` runs the sync daily at 06:15 UTC (and on
manual `workflow_dispatch`), committing `src/data/xsypher-publications.json`
only when the generated data changes. External cover/avatar images are served
from xSypher's Cloudinary and Cloudflare R2 hosts.

## Notes on the migration

- All imagery, the favicon and the CV live under `public/` with their original
  relative paths (`assets/...` → `/assets/...`).
- Plain `<img>` elements are kept (with the original dimensions and
  `object-fit` classes) so rendering stays pixel-identical to the source site.
- The inline theme script runs in `<head>` before first paint, so a saved light
  theme never flashes dark (`suppressHydrationWarning` on `<html>`).
- The project case-study modal, TJ AI drawer and contact form all implement
  focus trapping, Escape/backdrop close, body scroll lock and focus restoration.
