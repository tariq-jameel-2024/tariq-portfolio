# Tariq Jameel — Personal Developer Portfolio

A zero-build dark-theme portfolio website for **Tariq Jameel** with 60fps animations, orbital rings, drifting particles, falling autumn leaves, magnetic buttons, scroll parallax, and dual dark/light theme support.

## Folder Structure

```text
tariq-portfolio/
├── index.html
├── css/styles.css
├── js/main.js
├── js/animations.js
├── assets/images/
│   ├── profile.png
│   ├── project-gymnova.jpg
│   ├── project-venture.jpg
│   └── project-xsypher.jpg
└── README.md
```

Drop your resume PDF at `assets/docs/Tariq-Jameel-CV.pdf`.
This activates the Hero & Intro Download CV buttons.

## Before Deploying — Update Social Preview URL

After the portfolio gets a live HTTPS domain, replace every `https://YOUR_DEPLOYED_URL/` value in `index.html` with the deployed site URL, including `og:url`, `og:image`, and `twitter:image`. Use LinkedIn Post Inspector to verify the social preview and clear cached previews if needed.

## Connect Contact Form (2 Minutes)

1. Visit [Web3Forms](https://web3forms.com), enter `jameeltariq014@gmail.com`, and copy the free Access Key sent by email.
2. In `js/main.js`, replace `YOUR_WEB3FORMS_ACCESS_KEY` in `const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";` with the copied key.
3. Push the project to GitHub Pages, submit one test message, and verify delivery in your inbox.

## Rebuild Static Tailwind CSS

The repository ships with the compiled `css/tailwind.css`, so no Tailwind CDN or Node process is needed for hosting. The committed `tailwind.input.css` is the Tailwind v3 source. To rebuild the stylesheet after adding utility classes, run:

```bash
npx --yes tailwindcss@3.4.17 -i ./tailwind.input.css -o ./css/tailwind.css --content './index.html' './js/**/*.js' --minify
```

## Run Locally

Open `index.html` with **Live Server** in VS Code / Antigravity IDE, or run:

```bash
python3 -m http.server 8000
```
