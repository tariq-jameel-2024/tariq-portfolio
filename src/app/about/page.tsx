import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About — Tariq Jameel | Computer Engineer",
  description:
    "Engineering bio of Tariq Jameel — Computer Engineer (BS, CECOS University Peshawar, in progress, expected graduation 2028), founder of SyscallAegis Labs and Co-Founder & Editor-in-Chief at xSypher, specializing in Full-Stack Product Engineering, Linux & AI Systems Security, zero-dependency Python systems, and host/syscall telemetry.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <About />;
}
