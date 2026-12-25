import type { NextConfig } from "next";

// Legacy static-site URLs (`/about.html`, `/index.html`, ...) are kept alive so
// old bookmarks and search results never hit a 404, locally or on Vercel.
// `cleanUrls` in vercel.json mirrors this at the edge; these Next.js redirects
// make the same behaviour work under `next dev` / `next start`.
const LEGACY_HTML_REDIRECTS = [
  { source: "/index.html", destination: "/" },
  { source: "/about.html", destination: "/about" },
  { source: "/services.html", destination: "/services" },
  { source: "/projects.html", destination: "/projects" },
  { source: "/experience.html", destination: "/experience" },
  { source: "/contact.html", destination: "/contact" },
];

const nextConfig: NextConfig = {
  // Canonical URLs never carry a trailing slash (`/about/` -> `/about`).
  trailingSlash: false,
  // Every image, the favicon and the CV PDF are served from /public with
  // their original relative paths (public/assets/... -> /assets/...).
  // Plain <img> elements are used deliberately so the original markup,
  // sizing and object-fit behaviour stay pixel-identical.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return LEGACY_HTML_REDIRECTS.map(({ source, destination }) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
