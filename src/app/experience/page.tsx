import type { Metadata } from "next";
import Experience from "@/components/Experience";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Experience — Tariq Jameel | Engineering Timeline",
  description:
    "Experience of Tariq Jameel — SyscallAegis Labs founder, xSypher Co-Founder & Editor-in-Chief, freelancer, Swynex and CodeAlpha intern, CECOS University.",
  path: "/experience",
});

export default function ExperiencePage() {
  return <Experience />;
}
