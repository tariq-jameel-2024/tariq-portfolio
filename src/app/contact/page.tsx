import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact — Tariq Jameel | Peshawar, Pakistan",
  description:
    "Contact Tariq Jameel, Computer Engineer and Full-Stack Developer in Peshawar, Pakistan — available for freelance and engineering roles. Email or LinkedIn.",
  path: "/contact",
});

export default function ContactPage() {
  return <Contact />;
}
