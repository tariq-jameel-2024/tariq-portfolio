import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import {
  PUBLICATIONS,
  XSYPHER_AVATAR,
  formatPublicationDate,
} from "@/lib/publications";

const LATEST_PUBLICATIONS = PUBLICATIONS.slice(0, 2);

export default function HomePublications() {
  return (
    <section
      id="latest-publications"
      aria-labelledby="latest-publications-heading"
      className="relative py-16 sm:py-24 border-t border-theme surface-bg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-lime-400/25 bg-lime-400/10 font-mono text-[10px] uppercase tracking-[0.18em] text-lime-400">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400" aria-hidden="true" />
              <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300 underline decoration-lime-400/30 underline-offset-4 transition-colors">xSypher</a> • Co-Founder &amp; Editor-in-Chief
            </p>
            <h2
              id="latest-publications-heading"
              className="mt-4 font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-5xl lg:text-6xl leading-[0.94] tracking-tight text-main"
            >
              Latest Technical Dispatches
            </h2>
            <p className="mt-4 max-w-xl text-sm text-sub leading-relaxed">
              Recent <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a> breakdowns authored by Tariq Jameel on AI systems,
              cloud infrastructure, and practical engineering.
            </p>
          </div>

          <Link
            href="/publications"
            className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors shrink-0 self-start lg:self-auto"
          >
            <span>View All Publications -&gt;</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {LATEST_PUBLICATIONS.map((post, index) => (
            <article
              key={post.url}
              className={index === 0 ? "reveal-left" : "reveal-right"}
            >
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col surface-card overflow-hidden shadow-lg hover:border-lime-400/50 hover:shadow-2xl transition-all duration-300"
                style={{ borderRadius: "16px" }}
              >
                <div
                  className="relative aspect-video overflow-hidden bg-black/40"
                  style={{ borderRadius: "12px", marginBottom: "12px" }}
                >
                  <img
                    src={post.image}
                    width="960"
                    height="540"
                    loading="lazy"
                    decoding="async"
                    alt={`${post.title} — xSypher cover`}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/80 border border-white/20 backdrop-blur-md font-mono text-[10px] tracking-[0.12em] text-zinc-50">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 border border-white/20 backdrop-blur-md font-mono text-[10px] tracking-[0.08em] text-zinc-100">
                      <CalendarDays className="w-3 h-3 text-lime-400" aria-hidden="true" />
                      {formatPublicationDate(post.publishedAt)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-400">
                    xSypher Dispatch
                  </p>
                  <h3 className="mt-3 pub-card-title text-main">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-sub leading-relaxed line-clamp-2">
                    {post.description}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-theme">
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
                          Tariq Jameel
                        </p>
                        <p className="text-[10px] text-sub truncate">
                          xSypher
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime-400 group-hover:underline underline-offset-4 shrink-0">
                      Read dispatch
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
