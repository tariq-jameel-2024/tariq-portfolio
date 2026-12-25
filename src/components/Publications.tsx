import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Cloud,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import PublicationFilters from "@/components/PublicationFilters";
import {
  PUBLICATIONS,
  PUBLICATION_FILTERS,
  XSYPHER_AVATAR,
  XSYPHER_URL,
  formatPublicationDate,
  publicationCategorySlug,
} from "@/lib/publications";

const XSYPHER_LOGO = "/assets/images/xsypher-logo.webp";

export default function Publications() {
  return (
    <main>
      <section
        id="publications"
        className="relative pt-28 sm:pt-32 pb-12 sm:pb-16 border-b border-theme surface-bg overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-2">
                03 — Writing &amp; Dispatches
              </p>
              <h1 className="font-display font-extrabold uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.92] tracking-tight text-main">
                PUBLICATIONS
              </h1>
            </div>
            <p className="max-w-xl text-sm text-sub leading-relaxed">
              Technical breakdowns, architecture deep dives, and security
              dispatches authored by Tariq Jameel as Co-Founder &amp;
              Editor-in-Chief at xSypher — an independent technology and
              security publication.
            </p>
          </div>

          <article
            className="reveal-scale relative mt-10 sm:mt-12 rounded-2xl surface-card p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden"
            aria-label="xSypher executive publication"
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={XSYPHER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit xSypher (opens in a new tab)"
                    className="inline-flex items-center gap-2.5"
                  >
                    <img
                      src={XSYPHER_LOGO}
                      width="163"
                      height="31"
                      loading="lazy"
                      decoding="async"
                      alt="xSypher logo"
                      className="h-6 w-auto object-contain"
                    />
                  </a>
                  <span
                    className="hidden sm:block h-4 w-px bg-[var(--border-subtle)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime-400">
                    Executive Publication
                  </span>
                </div>

                <div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-main">
                    xSypher
                  </h2>
                  <p className="mt-2 font-grotesk text-base sm:text-lg font-semibold text-main">
                    Independent Technology &amp; Security Publication
                  </p>
                  <p className="mt-2 max-w-2xl text-sm text-sub leading-relaxed">
                    Co-founded editorial platform publishing sharp technical
                    breakdowns across AI systems, cybersecurity, cloud
                    infrastructure, and hardware — led by Tariq Jameel as
                    Co-Founder &amp; Editor-in-Chief.
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-1">
                  <img
                    src={XSYPHER_AVATAR}
                    width="52"
                    height="52"
                    loading="lazy"
                    decoding="async"
                    alt="Tariq Jameel — Co-Founder & Editor-in-Chief at xSypher"
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-lime-400/40 object-cover bg-white/5 shrink-0"
                  />
                  <p className="font-grotesk text-sm text-main leading-relaxed">
                    <span className="font-semibold">Tariq Jameel</span>
                    <span className="text-sub"> — </span>
                    <span className="text-lime-400 font-medium">
                      Co-Founder &amp; Editor-in-Chief
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-sub pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 text-main font-medium">
                    <FileText className="w-3.5 h-3.5 text-lime-400" />
                    {PUBLICATIONS.length} authored dispatches
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme surface-secondary">
                    <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                    AI Systems
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme surface-secondary">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
                    Cybersecurity
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme surface-secondary">
                    <Cloud className="w-3.5 h-3.5 text-lime-400" />
                    Cloud &amp; Infra
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4 lg:border-l lg:border-theme lg:pl-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sub">
                  Read the latest dispatches
                </p>
                <a
                  href={XSYPHER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-400 text-black text-sm font-semibold hover:bg-lime-300 transition-colors"
                >
                  <span>Visit xSypher</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-sub leading-relaxed lg:text-right max-w-xs">
                  Independent technology &amp; security coverage — read every
                  issue at{" "}
                  <span className="font-mono text-main">xsypher.com</span>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="relative py-16 sm:py-24 surface-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-400">
                Authored Dispatches
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-main">
                Latest from xSypher
              </h2>
              <p className="mt-3 max-w-xl text-sm text-sub leading-relaxed">
                Every dispatch below is authored by Tariq Jameel and opens
                directly on xSypher — filter by beat to explore AI systems,
                cloud infrastructure, and hardware.
              </p>
            </div>
            <div
              id="publicationFilters"
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter publications by category"
            >
              {PUBLICATION_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  data-filter={filter.id}
                  aria-pressed={filter.id === "all" ? "true" : "false"}
                  className={
                    filter.id === "all"
                      ? "publication-filter-btn px-4 py-2 rounded-full text-xs font-medium bg-lime-400 text-black transition-all"
                      : "publication-filter-btn px-4 py-2 rounded-full text-xs font-medium border border-theme text-sub hover:text-main transition-all"
                  }
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id="publicationsGrid"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          >
            {PUBLICATIONS.map((post) => (
              <article
                key={post.url}
                className="publication-row"
                data-category={publicationCategorySlug(post.category)}
              >
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl surface-card overflow-hidden shadow-lg hover:border-lime-400/50 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative aspect-video overflow-hidden bg-black/40">
                    <img
                      src={post.image}
                      width="960"
                      height="540"
                      loading="lazy"
                      decoding="async"
                      alt={`${post.title} — xSypher cover`}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 border border-white/20 backdrop-blur-md font-mono text-[10px] tracking-[0.12em] text-zinc-50">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-sub">
                      <time
                        dateTime={post.publishedAt}
                        className="inline-flex items-center gap-1.5"
                      >
                        <CalendarDays className="w-3 h-3 text-lime-400" />
                        {formatPublicationDate(post.publishedAt)}
                      </time>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3 h-3 text-lime-400" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display font-extrabold text-xl sm:text-2xl leading-snug tracking-tight text-main">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm text-sub leading-relaxed line-clamp-3">
                      {post.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="pt-4 border-t border-theme flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={XSYPHER_AVATAR}
                            width="32"
                            height="32"
                            loading="lazy"
                            decoding="async"
                            alt="Tariq Jameel"
                            className="w-8 h-8 rounded-lg border border-lime-400/30 object-cover bg-white/5 shrink-0"
                          />
                          <div className="min-w-0 leading-tight">
                            <p className="font-grotesk text-xs font-semibold text-main truncate">
                              xSypher
                            </p>
                            <p className="text-[10px] text-sub truncate">
                              Tariq Jameel
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime-400 group-hover:underline underline-offset-4 shrink-0">
                          Read on xSypher →
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PublicationFilters />
    </main>
  );
}
