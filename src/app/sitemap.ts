import type { MetadataRoute } from "next";
import publicationsData from "@/data/xsypher-publications.json";
import { projectDetails } from "@/data/projects";
import { SITE_URL } from "@/lib/site";

type PublicationRecord = { publishedAt?: string };

function newestPublicationDate(): Date | undefined {
  const records =
    (publicationsData as { publications?: PublicationRecord[] }).publications ??
    [];
  const timestamps = records
    .map((record) => Date.parse(record.publishedAt ?? ""))
    .filter((value): value is number => Number.isFinite(value));
  if (timestamps.length === 0) return undefined;
  return new Date(Math.max(...timestamps));
}

// Every route below maps to a real page.tsx under src/app.
// Only routes whose rendered content has a real source date carry lastModified;
// the rest omit it rather than emitting a build-time/fake timestamp.
const ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1, dated: true },
  { path: "/about", changeFrequency: "monthly", priority: 0.8, dated: false },
  { path: "/services", changeFrequency: "monthly", priority: 0.8, dated: false },
  { path: "/projects", changeFrequency: "monthly", priority: 0.9, dated: false },
  { path: "/publications", changeFrequency: "weekly", priority: 0.9, dated: true },
  { path: "/experience", changeFrequency: "monthly", priority: 0.8, dated: false },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7, dated: false },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Real content date from the xSypher publications feed; the homepage renders
  // the latest dispatches and /publications lists all of them.
  const publicationsLastModified = newestPublicationDate();

  const staticRoutes: MetadataRoute.Sitemap = ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    ...(route.dated && publicationsLastModified
      ? { lastModified: publicationsLastModified }
      : {}),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Project case studies have no publication/update dates in the data model,
  // so their sitemap entries omit lastModified.
  const projectRoutes: MetadataRoute.Sitemap = Object.keys(projectDetails).map(
    (slug) => ({
      url: `${SITE_URL}/projects/${slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  return [...staticRoutes, ...projectRoutes];
}
