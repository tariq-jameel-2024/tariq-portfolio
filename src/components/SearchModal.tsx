"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  CornerDownLeft,
  FileText,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CATEGORY_ORDER,
  SEARCH_ITEMS,
  searchItems,
  type SearchCategory,
  type SearchItem,
} from "@/lib/search-index";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

type Props = {
  open: boolean;
  onClose: () => void;
};

type DisplayItem =
  | { kind: "result"; item: SearchItem }
  | { kind: "ask-ai"; query: string };

const CATEGORY_LABELS: Record<SearchCategory, string> = {
  Publication: "Publication",
  Project: "Project",
  About: "About",
  Experience: "Experience",
  Service: "Service",
  Contact: "Contact",
};

function normalize(text: string) {
  return text.toLowerCase();
}

function highlightText(text: string, query: string) {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (tokens.length === 0) return text;

  const escaped = tokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${escaped.join("|")})`, "ig");
  const parts = text.split(re);
  return parts.map((part, i) => {
    const isMatch = tokens.some((t) => normalize(part) === t);
    if (isMatch) {
      return (
        <mark
          key={i}
          className="bg-lime-400/20 text-lime-300 rounded-[2px] px-0.5"
        >
          {part}
        </mark>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function groupItems(items: SearchItem[]) {
  const groups: Array<{ category: SearchCategory; items: SearchItem[] }> = [];
  for (const category of CATEGORY_ORDER) {
    const matched = items.filter((item) => item.category === category);
    if (matched.length > 0) groups.push({ category, items: matched });
  }
  return groups;
}

export default function SearchModal({ open, onClose }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const lockedRef = useRef(false);
  const previousPathRef = useRef(pathname);

  const trimmed = query.trim();

  const results = useMemo(() => {
    if (!trimmed) {
      // sensible defaults: quick actions + featured items
      const defaults = SEARCH_ITEMS.filter((item) =>
        [
          "action-ask-ai",
          "action-cv",
          "contact-page",
          "project-syscallaegis",
          "about-xsypher-role",
          "pub-" + (SEARCH_ITEMS.find((i) => i.category === "Publication")?.href ?? ""),
        ].includes(item.id),
      );
      // fallback to first items if ids change
      return defaults.length > 0 ? defaults : SEARCH_ITEMS.slice(0, 6);
    }
    return searchItems(trimmed).slice(0, 18);
  }, [trimmed]);

  const grouped = useMemo(() => groupItems(results), [results]);

  // Flat index for keyboard nav follows the rendered grouped order.
  const flatResults: DisplayItem[] = useMemo(() => {
    const base: DisplayItem[] = grouped.flatMap((group) =>
      group.items.map((item) => ({ kind: "result" as const, item })),
    );
    if (trimmed) base.push({ kind: "ask-ai", query: trimmed });
    return base;
  }, [grouped, trimmed]);

  useEffect(() => {
    if (open) {
      if (!lockedRef.current) {
        lockScroll();
        lockedRef.current = true;
      }
      // focus after paint
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      if (lockedRef.current) {
        unlockScroll();
        lockedRef.current = false;
      }
    }
  }, [open]);

  // Close on route change.
  useEffect(() => {
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;
    if (open) {
      onClose();
    }
  }, [pathname, open, onClose]);

  // Cleanup lock on unmount.
  useEffect(() => {
    return () => {
      if (lockedRef.current) {
        unlockScroll();
        lockedRef.current = false;
      }
    };
  }, []);

  // Keep active item visible.
  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>(
      `[data-search-index="${activeIndex}"]`,
    );
    active?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function close() {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }

  function activate(item: DisplayItem) {
    if (item.kind === "ask-ai") {
      close();
      window.dispatchEvent(
        new CustomEvent("tjai:open", { detail: { query: item.query } }),
      );
      return;
    }

    const target = item.item;
    if (target.action === "ask-ai") {
      close();
      window.dispatchEvent(new CustomEvent("tjai:open", { detail: {} }));
      return;
    }

    if (target.download) {
      const a = document.createElement("a");
      a.href = target.href;
      a.download = target.download;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
      close();
      return;
    }

    if (target.external) {
      window.open(target.href, "_blank", "noopener,noreferrer");
      close();
      return;
    }

    close();
    router.push(target.href);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(flatResults.length - 1, 0)));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const item = flatResults[activeIndex];
      if (item) activate(item);
    }
  }

  if (!open) return null;

  const indexByKey = new Map<string, number>();
  flatResults.forEach((entry, i) => {
    const key = entry.kind === "ask-ai" ? "__ask-ai__" : entry.item.id;
    indexByKey.set(key, i);
  });

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Site search"
      onKeyDown={onKeyDown}
    >
      <button
        type="button"
        aria-label="Close search"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={close}
      />
      <div className="relative w-full max-w-2xl rounded-2xl border border-theme surface-card shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-theme">
          <Search className="w-4 h-4 text-sub shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            aria-label="Search the site"
            placeholder="Quick Find — Search articles, projects, skills, or contact (Ctrl+K)"
            className="flex-1 bg-transparent text-sm sm:text-base text-main placeholder:text-sub/70 outline-none min-w-0"
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-sub hover:text-main hover:bg-white/5 transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : null}
          <kbd className="hidden sm:inline-flex items-center rounded-md border border-theme px-1.5 py-0.5 font-mono text-[10px] text-sub">
            Esc
          </kbd>
        </div>

        <div ref={listRef} className="max-h-[min(60vh,32rem)] overflow-y-auto p-2 sm:p-2.5">
          {!trimmed ? (
            <p className="px-3 pt-2 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sub">
              Quick navigation
            </p>
          ) : null}

          {grouped.map((group) => (
            <div key={group.category} className="mb-1.5 last:mb-0">
              <p className="px-3 pt-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sub">
                {CATEGORY_LABELS[group.category]}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const idx = indexByKey.get(item.id) ?? 0;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-search-index={idx}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => activate({ kind: "result", item })}
                      className={`w-full flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-lime-400/10 border border-lime-400/20"
                          : "border border-transparent hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {item.category === "Publication" ? (
                          <FileText className={`w-4 h-4 ${active ? "text-lime-400" : "text-sub"}`} aria-hidden="true" />
                        ) : item.action === "ask-ai" ? (
                          <Sparkles className={`w-4 h-4 ${active ? "text-lime-400" : "text-sub"}`} aria-hidden="true" />
                        ) : (
                          <ArrowRight className={`w-4 h-4 ${active ? "text-lime-400" : "text-sub"}`} aria-hidden="true" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-sm font-medium text-main truncate">
                            {highlightText(item.title, query)}
                          </span>
                          <span className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                            active
                              ? "border-lime-400/30 text-lime-300 bg-lime-400/10"
                              : "border-theme text-sub"
                          }`}>
                            {item.category}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-sub leading-relaxed line-clamp-2">
                          {highlightText(item.description, query)}
                        </p>
                      </div>
                      {active ? (
                        <CornerDownLeft className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-1" aria-hidden="true" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {trimmed && results.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm font-medium text-main">No results for &ldquo;{trimmed}&rdquo;</p>
              <p className="mt-2 text-xs text-sub">Try a different keyword, or ask TJ AI.</p>
            </div>
          ) : null}

          {trimmed ? (() => {
            const idx = indexByKey.get("__ask-ai__") ?? flatResults.length - 1;
            const active = idx === activeIndex;
            return (
              <div className="mt-2 pt-2 border-t border-theme">
                <button
                  type="button"
                  data-search-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => activate({ kind: "ask-ai", query: trimmed })}
                  className={`w-full flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                    active
                      ? "bg-lime-400/10 border border-lime-400/20"
                      : "border border-transparent hover:bg-white/[0.04]"
                  }`}
                >
                  <Sparkles className={`w-4 h-4 shrink-0 ${active ? "text-lime-400" : "text-sub"}`} aria-hidden="true" />
                  <span className="min-w-0 flex-1 text-sm text-main">
                    Ask TJ AI about <span className="text-lime-400">&ldquo;{trimmed}&rdquo;</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-sub">
                    <CornerDownLeft className="w-3 h-3" aria-hidden="true" />
                    Enter
                  </span>
                </button>
              </div>
            );
          })() : null}
        </div>

        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 border-t border-theme text-[10px] text-sub">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1"><kbd className="font-mono border border-theme rounded px-1 py-0.5">↑</kbd><kbd className="font-mono border border-theme rounded px-1 py-0.5">↓</kbd> navigate</span>
            <span className="inline-flex items-center gap-1"><kbd className="font-mono border border-theme rounded px-1 py-0.5">Enter</kbd> open</span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1"><kbd className="font-mono border border-theme rounded px-1 py-0.5">Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
