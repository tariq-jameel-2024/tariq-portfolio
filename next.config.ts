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
  // sizing and object-fit behaviour stay pixel-identical. remotePatterns is
  // configured for the live xSypher CDN cover/avatar hosts so the synced
  // publication images also work with next/image if adopted later.
  images: {
    formats: ["image/avif", "image/webp"],
    // The hero portrait is the only next/image and tops out at ~470px CSS
    // width, so cap generated candidates at 1200px (enough for high-DPR
    // displays) and never emit a 3840px variant.
    deviceSizes: [640, 750, 828, 1080, 1200],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/pxbkyfib/**",
      },
      {
        protocol: "https",
        hostname: "pub-cb79a088effc4ad3a3636de153e20b63.r2.dev",
        pathname: "/xsypher/**",
      },
    ],
  },
  async redirects() {
    return [
      // 308 permanent redirect: legacy Vercel subdomain -> official primary domain.
      // Host-matched so localhost and Vercel preview deployments are unaffected.
      {
        source: "/:path*",
        has: [{ type: "host", value: "tariqjameel-dev.vercel.app" }],
        destination: "https://tariqjameel.xsypher.com/:path*",
        permanent: true,
      },
      ...LEGACY_HTML_REDIRECTS.map(({ source, destination }) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
