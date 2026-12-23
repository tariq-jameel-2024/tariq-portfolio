import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every image, the favicon and the CV PDF are served from /public with
  // their original relative paths (public/assets/... -> /assets/...).
  // Plain <img> elements are used deliberately so the original markup,
  // sizing and object-fit behaviour stay pixel-identical.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
