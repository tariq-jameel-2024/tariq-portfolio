# Tariq Jameel — Personal Developer Portfolio

A zero-build dark-theme multi-page portfolio website for **Tariq Jameel** with 60fps animations, orbital rings, drifting particles, falling autumn leaves, magnetic buttons, scroll parallax, and dual dark/light theme support.

## Folder Structure

```text
tariq-portfolio/
├── index.html            # High-impact landing (hero + ENGINEER showcase)
├── about.html            # Engineering bio, specialization, credentials, languages
├── services.html         # Full-stack, automation, 3D, security-audit offerings
├── projects.html         # Deep engineering case studies (problem/arch/verification)
├── experience.html       # Timeline: xSypher, freelance, Swynex, CodeAlpha, degree
├── contact.html          # Web3Forms contact + direct channels + availability
├── css/styles.css        # Design tokens + custom components
├── css/tailwind.css      # Compiled Tailwind (no CDN needed for hosting)
├── js/main.js            # Shared across all pages (theme, nav, AI, form, filters)
├── js/animations.js      # Shared scroll/motion engine
├── js/hero3d.js          # Three.js WebGL hero (index.html only)
├── scripts/build_cv.py   # Reproducible CV PDF build
├── assets/docs/Tariq-Jameel-CV.pdf   # Download CV target (generated)
└── assets/images/
```

Every page carries the same navbar (with active-page state), footer, theme
toggle (persisted via `localStorage`), and the floating **Ask TJ AI** widget.
Legacy single-page anchors (`index.html#about`, `#services`, …) automatically
redirect to the dedicated page.

## Rebuild the CV PDF

The `Download CV` buttons link to `assets/docs/Tariq-Jameel-CV.pdf`. It is
generated from a script — never hand-edit the PDF:

```bash
python3 -m venv .venv && .venv/bin/pip install reportlab pymupdf
.venv/bin/python scripts/build_cv.py
```

The build is a single-page, monochrome, ATS-optimized resume (Helvetica,
0.5in margins, 0.5pt `#CCCCCC` section rules, clickable links) and fails
loudly if the content ever spills past two pages.

## Before Deploying — Update Social Preview URL

After the portfolio gets a live HTTPS domain, replace every `https://YOUR_DEPLOYED_URL/` value in `index.html` with the deployed site URL, including `og:url`, `og:image`, and `twitter:image`. Use LinkedIn Post Inspector to verify the social preview and clear cached previews if needed.

## Connect Contact Form (2 Minutes)

1. Visit [Web3Forms](https://web3forms.com), enter `jameeltariq014@gmail.com`, and copy the free Access Key sent by email.
2. In `js/main.js`, replace the value of `const WEB3FORMS_ACCESS_KEY = "…";` with the copied key.
3. Push the project to GitHub Pages, submit one test message, and verify delivery in your inbox.

## Rebuild Static Tailwind CSS

The repository ships with the compiled `css/tailwind.css`, so no Tailwind CDN or Node process is needed for hosting. The committed `tailwind.input.css` is the Tailwind v3 source. To rebuild the stylesheet after adding utility classes, run:

```bash
npx --yes tailwindcss@3.4.17 -i ./tailwind.input.css -o ./css/tailwind.css --content './*.html' './js/**/*.js' --minify
```

## Run Locally

Open any page with **Live Server** in VS Code / Antigravity IDE, or run:

```bash
python3 -m http.server 8000
```

## Agent Skills (not committed)

Skills installed via `npx skills add` live in `.agents/` and `.claude/` and are
git-ignored along with `skills-lock.json` — they never enter a commit.
