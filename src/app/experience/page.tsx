import type { Metadata } from "next";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  title: "Experience — Tariq Jameel | Engineering Timeline",
  description:
    "Engineering log of Tariq Jameel — Computer Engineer, Founder & Lead Developer of SyscallAegis Labs, Co-Founder & Editor-in-Chief at xSypher, independent Full-Stack Product Engineer, Swynex Technologies internship, CodeAlpha Python internship, and BS Computer Engineering (CECOS University, in progress — expected graduation 2028).",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <Experience />;
}
