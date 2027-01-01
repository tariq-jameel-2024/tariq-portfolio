import type { Metadata } from "next";
import About from "@/components/About";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About — Tariq Jameel | Computer Engineer",
  description:
    "About Tariq Jameel — Computer Engineer in Peshawar, Co-Founder & Editor-in-Chief at xSypher, founder of SyscallAegis Labs, and BS Computer Engineering student.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  return <About />;
}
