import type { Metadata } from "next";
import Publications from "@/components/Publications";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Publications — Tariq Jameel | Co-Founder & Editor-in-Chief at xSypher",
  description:
    "Technical dispatches by Tariq Jameel, Co-Founder & Editor-in-Chief at xSypher — analysis on AI systems, cybersecurity, cloud infrastructure, and hardware.",
  path: "/publications",
});

export default function PublicationsPage() {
  return <Publications />;
}
