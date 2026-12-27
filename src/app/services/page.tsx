import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services — Tariq Jameel | Computer Engineer",
  description:
    "Engineering services by Tariq Jameel, Computer Engineer: full-stack web applications (Next.js / FastAPI / Supabase), Python automation & Linux/AI systems security tooling (SyscallAegis Labs), interactive Three.js / WebGL experiences, and security-first code audits.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Services />;
}
