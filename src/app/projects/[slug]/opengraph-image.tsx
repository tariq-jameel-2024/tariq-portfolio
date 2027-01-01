import { ImageResponse } from "next/og";
import { projectDetails } from "@/data/projects";
import { PROJECT_SEO } from "@/lib/project-seo";
import { buildOgCard, OG_SIZE } from "@/lib/og";

export const alt = "Tariq Jameel — Engineering Case Study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return Object.keys(projectDetails).map((slug) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectDetails[slug];
  const seo = PROJECT_SEO[slug];

  return new ImageResponse(
    buildOgCard({
      eyebrow: project?.eyebrow ?? "Engineering Case Study",
      title: seo?.name ?? "Tariq Jameel Case Study",
      subtitle: seo?.ogSubtitle ?? "Engineering case study by Tariq Jameel",
    }),
    size,
  );
}
