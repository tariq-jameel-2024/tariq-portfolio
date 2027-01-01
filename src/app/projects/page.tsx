import type { Metadata } from "next";
import Projects from "@/components/Projects";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects — Tariq Jameel | Engineering Case Studies",
  description:
    "Engineering case studies by Tariq Jameel — xSypher, SyscallAegis Labs, LifeCare Academy, Venture Pakistan, Gymnova, and a zero-dependency Python suite.",
  path: "/projects",
});

export default function ProjectsPage() {
  return <Projects />;
}
