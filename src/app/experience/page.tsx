import type { Metadata } from "next";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  title: "Experience — Tariq Jameel | Engineering Timeline",
  description:
    "Engineering log of Tariq Jameel — Co-Founder & Editor-in-Chief at xSypher, independent Full-Stack Developer, Swynex Technologies internship, CodeAlpha Python internship, and BS Computer Engineering (CECOS, 2028).",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <Experience />;
}
