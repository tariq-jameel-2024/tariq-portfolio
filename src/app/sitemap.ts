import type { MetadataRoute } from "next";
import publicationsData from "@/data/xsypher-publications.json";
import { SITE_URL } from "@/lib/site";

type PublicationRecord = { publishedAt?: string };

function newestPublicationDate(): Date {
  const records = (publicationsData as { publications?: PublicationRecord[] }).publications ?? [];
  const timestamps = records
    .map((record) => Date.parse(record.publishedAt ?? ""))
    .filter((value): value is number => Number.isFinite(value));
  if (timestamps.length === 0) return new Date();
  return new Date(Math.max(...timestamps));
}

// Every route below maps to a real page.tsx under src/app.
const ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services", changeFrequency: "monthly", priority: 0.8 },
  { path: "/projects", changeFrequency: "monthly", priority: 0.9 },
  { path: "/publications", changeFrequency: "weekly", priority: 0.9 },
  { path: "/experience", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const publicationsLastModified = newestPublicationDate();

  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: route.path === "/publications" ? publicationsLastModified : lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
