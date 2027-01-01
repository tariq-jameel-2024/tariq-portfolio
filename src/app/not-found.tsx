import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found — Tariq Jameel",
  description:
    "The page you requested could not be found. Explore Tariq Jameel's engineering projects, services, publications, experience, and contact details.",
};

export default function NotFound() {
  return (
    <main className="relative min-h-[70vh] flex items-center surface-bg">
      <section className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-28 sm:py-36 text-center">
        <p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-4">
          404 — Page Not Found
        </p>
        <h1 className="font-display font-extrabold uppercase text-[clamp(2rem,8vw,3.5rem)] leading-none tracking-tight text-main">
          Page Not Found
        </h1>
        <p className="mt-5 text-sm sm:text-base text-sub leading-relaxed max-w-xl mx-auto">
          The page you requested doesn&apos;t exist or may have moved. Explore
          Tariq Jameel&apos;s engineering case studies, services, publications,
          and experience instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors"
          >
            Contact Tariq
          </Link>
        </div>
      </section>
    </main>
  );
}
