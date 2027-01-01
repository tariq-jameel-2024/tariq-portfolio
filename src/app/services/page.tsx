import type { Metadata } from "next";
import Services from "@/components/Services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services — Tariq Jameel | Computer Engineer",
  description:
    "Services by Tariq Jameel, Computer Engineer in Peshawar: full-stack Next.js and FastAPI builds, Python automation, Linux/AI security audits, and 3D web apps.",
  path: "/services",
});

export default function ServicesPage() {
  return <Services />;
}
