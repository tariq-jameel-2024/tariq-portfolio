import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects — Tariq Jameel | Engineering Case Studies",
  description:
    "Engineering case studies by Tariq Jameel: LifeCare Academy, Venture Pakistan, Gymnova, and a zero-dependency Python suite — problem, architecture, tech stack, verification, and live links.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <Projects />;
}
