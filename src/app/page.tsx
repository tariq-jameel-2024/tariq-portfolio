import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import HomePublications from "@/components/HomePublications";
import { buildPageMetadata, HOME_DESCRIPTION, HOME_TITLE, stringifyJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const homepageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Tariq Jameel",
      url: SITE_URL,
      image: `${SITE_URL}/assets/images/profile.webp`,
      jobTitle: "Computer Engineer & Full-Stack Software Developer",
      description: HOME_DESCRIPTION,
      email: "mailto:tariqjameel@xsypher.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Peshawar",
        addressRegion: "Khyber Pakhtunkhwa",
        addressCountry: "PK",
      },
      worksFor: {
        "@type": "Organization",
        name: "xSypher",
        url: "https://xsypher.com",
      },
      // TODO: Add Tariq's dedicated xSypher author-page URL once one exists;
      // none is present in the current codebase, so only the verified site
      // profile links below are listed (https://xsypher.com was already here).
      sameAs: [
        "https://github.com/tariq-jameel-2024",
        "https://www.linkedin.com/in/tariq-jameel-dev",
        "https://xsypher.com",
        "https://github.com/syscall-aegis/syscallaegis-labs",
      ],
      knowsAbout: [
        "Full-Stack Development",
        "Linux Security",
        "AI Systems",
        "Cybersecurity",
        "Next.js",
        "TypeScript",
        "Python",
      ],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Tariq Jameel",
      alternateName: "Tariq Jameel Portfolio",
      author: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(homepageJsonLd) }}
      />
      <main>
        <Hero />
        <section
          aria-labelledby="home-intro-heading"
          className="relative border-t border-theme surface-bg"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
            <h2 id="home-intro-heading" className="sr-only">
              About Tariq Jameel
            </h2>
            <p className="max-w-4xl text-sm sm:text-base text-sub leading-relaxed">
              I&apos;m{" "}
              <span className="font-medium text-main">Tariq Jameel</span>, a
              Computer Engineer and Full-Stack Software Developer based in
              Peshawar, Pakistan. I build secure web apps, Linux/AI security
              systems, and automation. Explore my{" "}
              <Link
                href="/projects"
                className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400"
              >
                engineering case studies and projects
              </Link>
              , see the{" "}
              <Link
                href="/services"
                className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400"
              >
                full-stack and security services I offer
              </Link>
              , or{" "}
              <Link
                href="/contact"
                className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400"
              >
                contact me
              </Link>{" "}
              for freelance projects and engineering roles.
            </p>
          </div>
        </section>
        <HomePublications />
      </main>
    </>
  );
}
