import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services — Tariq Jameel | Full-Stack, Python Security & 3D Web Engineering",
  description:
    "Engineering services by Tariq Jameel: full-stack web applications (Next.js / FastAPI / Supabase), custom Python automation & Linux runtime security tooling (SyscallAegis Labs), interactive Three.js / WebGL experiences, and security-first code audits.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Services />;
}
