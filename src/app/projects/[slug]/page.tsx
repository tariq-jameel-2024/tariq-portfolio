import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { projectDetails } from "@/data/projects";
import { PROJECT_SEO } from "@/lib/project-seo";
import { buildPageMetadata, stringifyJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(projectDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectDetails[slug];
  const seo = PROJECT_SEO[slug];
  if (!project || !seo) notFound();

  const path = `/projects/${slug}`;
  return buildPageMetadata({
    title: seo.metaTitle,
    description: seo.metaDescription,
    path,
    image: {
      url: `${path}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: `${seo.name} case study by Tariq Jameel`,
    },
    twitterImage: `${path}/opengraph-image`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectDetails[slug];
  const seo = PROJECT_SEO[slug];
  if (!project || !seo) notFound();

  const pageUrl = `${SITE_URL}/projects/${slug}`;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${SITE_URL}/projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: seo.name,
        item: pageUrl,
      },
    ],
  };

  const sections = [
    { label: "Problem", value: project.problem },
    { label: "Architecture & Decisions", value: project.architecture },
    { label: "Outcome", value: project.outcome },
  ].filter(
    (section): section is { label: string; value: string } =>
      Boolean(section.value),
  );

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbJsonLd) }}
      />

      <section className="relative pt-32 sm:pt-36 pb-12 sm:pb-16 border-b border-theme surface-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-[11px] font-mono uppercase tracking-[0.16em] text-sub"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-main transition-colors"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-main transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <span aria-current="page" className="text-main">
                  {seo.name}
                </span>
              </li>
            </ol>
          </nav>

          <p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-3">
            {project.eyebrow}
          </p>
          <h1 className="font-display font-extrabold uppercase text-[clamp(1.6rem,7vw,2.25rem)] sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight text-main">
            {project.title}
          </h1>
          <p className="mt-5 max-w-3xl text-sm sm:text-base text-sub leading-relaxed">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-[11px] text-sub">
            {seo.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md border border-theme"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.links.map((link) =>
              link.href.startsWith("http") ? (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
                >
                  <span>{link.label}</span>
                  <Icon name="arrow-up-right" className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
                >
                  <span>{link.label}</span>
                  <Icon name="arrow-up-right" className="w-3.5 h-3.5" />
                </Link>
              ),
            )}
            <Link
              href="/projects"
              className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors"
            >
              All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="relative py-14 sm:py-20 surface-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10 sm:space-y-14">
          {seo.preview ? (
            <div className="rounded-2xl overflow-hidden surface-card shadow-2xl border border-theme">
              <img
                src={seo.preview.src}
                width={seo.preview.width}
                height={seo.preview.height}
                loading="lazy"
                decoding="async"
                alt={seo.preview.alt}
                className="w-full h-auto object-cover"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-theme bg-[#0a0a0d] text-zinc-200 p-6 sm:p-8 font-mono text-xs sm:text-sm leading-relaxed shadow-2xl">
              <p className="text-lime-400">
                tariq@kali:~/internships$ python3 -m unittest
              </p>
              <p className="mt-3 text-zinc-400">
                40 tests across Swynex Task 04, CodeAlpha Chatbot, and
                CodeAlpha Stock Portfolio Tracker — all passing.
              </p>
              <p className="mt-2 text-zinc-400">
                Dependencies: 0 external packages (100% Python 3 stdlib).
              </p>
            </div>
          )}

          {sections.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {sections.map((section) => (
                <section
                  key={section.label}
                  className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5 sm:p-6"
                >
                  <h2 className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]">
                    {section.label}
                  </h2>
                  <p className="project-breakdown-body mt-3 text-sm text-sub leading-relaxed">
                    {section.value}
                  </p>
                </section>
              ))}
            </div>
          ) : null}

          <section className="rounded-2xl border border-theme surface-secondary p-6 sm:p-8">
            <h2 className="font-display font-extrabold uppercase text-xl sm:text-2xl tracking-tight text-main">
              Key Engineering Highlights
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-sub leading-relaxed list-disc pl-5">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-theme pt-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400"
            >
              <Icon name="arrow-right" className="w-4 h-4 rotate-180" />
              Back to all projects
            </Link>
            <Link
              href="/contact"
              className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
            >
              <span>Discuss a similar project</span>
              <Icon name="arrow-up-right" className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
