"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, Clock, Search, X } from "lucide-react";
import {
  PUBLICATIONS,
  PUBLICATION_FILTERS,
  XSYPHER_AVATAR,
  formatPublicationDate,
  publicationCategorySlug,
} from "@/lib/publications";

const PAGE_SIZE = 6;

export default function PublicationsBrowser() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
    return PUBLICATIONS.filter((post) => {
      const categorySlug = publicationCategorySlug(post.category);
      const matchesCategory =
        activeFilter === "all" || categorySlug === activeFilter;
      if (!matchesCategory) return false;
      if (tokens.length === 0) return true;
      const haystack = `${post.title} ${post.description} ${post.category}`.toLowerCase();
      return tokens.every((token) => {
        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(^|[^a-z0-9])${escaped}`, "i").test(haystack);
      });
    });
  }, [activeFilter, normalizedQuery]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const hasActiveFilters = activeFilter !== "all" || normalizedQuery.length > 0;

  function handleFilterChange(next: string) {
    setActiveFilter(next);
    setVisibleCount(PAGE_SIZE);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  function clearFilters() {
    setQuery("");
    setActiveFilter("all");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <section className="relative pt-8 sm:pt-10 pb-16 sm:pb-24 surface-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col gap-5 mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime-400">
                Authored Dispatches
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-main">
                Latest from{" "}
                <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime-400">xSypher</a>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-sub leading-relaxed">
                Authored by Tariq Jameel — open any dispatch directly on{" "}
                <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>.
              </p>
            </div>

            <label className="relative w-full lg:w-[320px] shrink-0">
              <span className="sr-only">Search publications</span>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-sub"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search title, summary, category..."
                aria-label="Search publications by title, summary, or category"
                className="w-full rounded-full border border-theme surface-card py-2.5 pl-10 pr-10 text-xs sm:text-sm text-main placeholder:text-sub/70 outline-none transition-colors focus:border-lime-400/60 focus:ring-1 focus:ring-lime-400/30"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-full text-sub hover:text-main hover:bg-white/5 transition-colors"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </label>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter publications by category"
            >
              {PUBLICATION_FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active ? "true" : "false"}
                    onClick={() => handleFilterChange(filter.id)}
                    className={
                      active
                        ? "px-4 py-2 rounded-full text-xs font-medium bg-lime-400 text-black transition-all"
                        : "px-4 py-2 rounded-full text-xs font-medium border border-theme text-sub hover:text-main transition-all"
                    }
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <p
              className="font-mono text-[11px] tracking-[0.08em] text-sub"
              aria-live="polite"
            >
              Showing{" "}
              <span className="text-main">{visible.length}</span> of{" "}
              <span className="text-main">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "dispatch" : "dispatches"}
            </p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl surface-card border border-theme px-6 py-12 sm:py-14 text-center">
            <p className="font-display text-xl sm:text-2xl font-bold text-main">
              No dispatches found
            </p>
            <p className="mt-3 text-sm text-sub max-w-md mx-auto leading-relaxed">
              No publications match{" "}
              {normalizedQuery ? (
                <>
                  <span className="text-main">&ldquo;{query.trim()}&rdquo;</span>
                  {activeFilter !== "all" ? " in this category" : ""}
                </>
              ) : (
                "the selected filter"
              )}
              . Try a different keyword or clear your filters.
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {visible.map((post) => (
                <article key={post.url}>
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
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/80 border border-white/20 backdrop-blur-md font-mono text-[10px] tracking-[0.12em] text-zinc-50">
                        {post.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4 md:p-5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-[0.08em] text-sub">
                        <time
                          dateTime={post.publishedAt}
                          className="inline-flex items-center gap-1.5"
                        >
                          <CalendarDays className="w-3 h-3 text-lime-400" aria-hidden="true" />
                          {formatPublicationDate(post.publishedAt)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-lime-400" aria-hidden="true" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="mt-3 pub-card-title text-main">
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
                            Read on xSypher
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </a>
                </article>
              ))}
            </div>

            {hasMore ? (
              <div className="mt-10 sm:mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-theme surface-card text-sm font-semibold text-main hover:border-lime-400/50 hover:text-lime-400 transition-colors"
                >
                  Load More Publications
                  <span className="font-mono text-[11px] text-sub">
                    (+{Math.min(PAGE_SIZE, filtered.length - visibleCount)})
                  </span>
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
