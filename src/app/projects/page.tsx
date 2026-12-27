import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects — Tariq Jameel | Engineering Case Studies",
  description:
    "Engineering case studies by Tariq Jameel, Computer Engineer: SyscallAegis Labs (Linux runtime security and host telemetry probe), LifeCare Academy, Venture Pakistan, Gymnova, xSypher, and a zero-dependency Python suite — problem, architecture, tech stack, verification, and repository links.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <Projects />;
}
