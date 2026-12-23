import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About — Tariq Jameel | Computer Engineer & Full-Stack Developer",
  description:
    "Engineering bio of Tariq Jameel — BS in Computer Engineering (CECOS University, Peshawar, 2028), Co-Founder & Editor-in-Chief at xSypher, specializing in full-stack web architecture, zero-dependency Python systems, and Linux security workflows.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <About />;
}
