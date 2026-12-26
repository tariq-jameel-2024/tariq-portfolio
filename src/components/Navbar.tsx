"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/navigation";

const SearchModal = dynamic(() => import("@/components/SearchModal"), {
  ssr: false,
});

type Theme = "dark" | "light";

const THEME_KEY = "tariq-portfolio-theme";

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileHidden, setMobileHidden] = useState(true);
  const [mobileAriaHidden, setMobileAriaHidden] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openFrame = useRef<number | null>(null);

  // Hydrate the toggle state from localStorage after mount (the inline head
  // script has already applied the class before first paint).
  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
      setTheme(saved === "light" ? "light" : "dark");
    } catch {
      /* localStorage can be unavailable in private contexts */
    }
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (openFrame.current) cancelAnimationFrame(openFrame.current);
    };
  }, []);

  // Global Cmd/Ctrl+K shortcut to open the search palette.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileMenu(false);
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Keep navbar always pinned; only toggle subtle border after scrollY > 12px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function applyTheme(mode: Theme) {
    const root = document.documentElement;
    if (mode === "light") root.classList.add("light-theme");
    else root.classList.remove("light-theme");
    setTheme(mode);
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch {
      /* ignore storage failures */
    }
  }

  function toggleTheme() {
    applyTheme(theme === "light" ? "dark" : "light");
  }

  function setMobileMenu(open: boolean) {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (openFrame.current) {
      cancelAnimationFrame(openFrame.current);
      openFrame.current = null;
    }

    setMobileOpen(open);
    if (open) {
      setMobileHidden(false);
      openFrame.current = requestAnimationFrame(() => {
        openFrame.current = null;
        setMobileAriaHidden(false);
      });
      return;
    }

    setMobileAriaHidden(true);
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null;
      setMobileHidden(true);
    }, 240);
  }

  const logoHref = pathname === "/" ? "#home" : "/";

  return (
    <>
      <header
        id="navbar"
        className="backdrop-blur-md transition-[background-color,border-color] duration-300"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          minHeight: "64px",
          zIndex: 50,
          transform: "translateY(0px)",
          backgroundColor:
            theme === "light"
              ? "rgba(255, 255, 255, 0.88)"
              : "rgba(10, 10, 10, 0.88)",
          borderBottom: scrolled
            ? theme === "light"
              ? "1px solid rgba(0, 0, 0, 0.08)"
              : "1px solid rgba(255, 255, 255, 0.1)"
            : "1px solid transparent",
        }}
      >
      <div
        className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4"
        style={{ height: "64px" }}
      >
        <Link
          href={logoHref}
          className="flex items-center shrink-0 whitespace-nowrap group gap-[8px] sm:gap-[10px]"
        >
          <span
            className="shrink-0 rounded-full border border-theme overflow-hidden bg-white/5 group-hover:border-lime-400 group-hover:rotate-12 transition-all duration-300 w-[28px] h-[28px] min-w-[28px] sm:w-[32px] sm:h-[32px] sm:min-w-[32px]"
            style={{ borderRadius: "9999px" }}
          >
            <img
              src="/images/tariq-avatar.webp"
              alt="Tariq Jameel"
              width={32}
              height={32}
              className="w-full h-full object-cover rounded-full"
              loading="eager"
              decoding="async"
              style={{ objectFit: "cover", borderRadius: "9999px" }}
            />
          </span>
          <span className="font-display font-extrabold whitespace-nowrap text-main text-[12px] tracking-[0.8px] sm:text-[14px] sm:tracking-[1.5px]">
            TARIQ JAMEEL<span className="text-lime-400">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-2.5 lg:gap-4 xl:gap-6 text-[10px] lg:text-[11px] font-medium tracking-[0.14em] xl:tracking-[0.18em] uppercase text-sub">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "active " : ""}hover:text-main transition-colors`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            aria-label="Open site search (Ctrl+K)"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onClick={() => {
              setMobileMenu(false);
              setSearchOpen(true);
            }}
            className="hidden md:inline-flex items-center gap-2 h-9 px-2.5 lg:px-3 rounded-full border border-theme text-sub hover:text-main hover:border-lime-400/60 transition-colors"
          >
            <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline text-[11px] tracking-wide">Search...</span>
            <kbd className="hidden lg:inline-flex ml-1 items-center rounded-md border border-theme bg-white/[0.03] px-1.5 py-0.5 font-mono text-[9px] leading-none text-sub">
              ⌘K
            </kbd>
          </button>
          <button
            type="button"
            aria-label="Open site search"
            aria-haspopup="dialog"
            aria-expanded={searchOpen}
            onClick={() => {
              setMobileMenu(false);
              setSearchOpen(true);
            }}
            className="md:hidden w-[36px] h-[36px] rounded-full border border-theme flex items-center justify-center shrink-0 text-sub hover:text-main hover:border-lime-400/60 transition-colors"
            style={{ width: "36px", height: "36px", minWidth: "36px", minHeight: "36px", borderRadius: "9999px", padding: 0 }}
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            id="themeToggle"
            type="button"
            aria-label="Toggle dark and light theme"
            onClick={toggleTheme}
            className="w-[36px] h-[36px] rounded-full border border-theme flex items-center justify-center shrink-0 text-sub hover:text-main hover:border-lime-400/60 transition-all hover:rotate-12"
            style={{ width: "36px", height: "36px", minWidth: "36px", minHeight: "36px", borderRadius: "9999px", padding: 0 }}
          >
            <Sun
              id="themeIconSun"
              className={`w-4 h-4 ${theme === "light" ? "" : "hidden"}`}
            />
            <Moon
              id="themeIconMoon"
              className={`w-4 h-4 ${theme === "light" ? "hidden" : ""}`}
            />
          </button>
          <button
            id="mobileMenuBtn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileMenu(!mobileOpen)}
            className="md:hidden w-[36px] h-[36px] rounded-full border border-theme flex items-center justify-center shrink-0 text-main"
            style={{ width: "36px", height: "36px", minWidth: "36px", minHeight: "36px", borderRadius: "9999px", padding: 0 }}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div
        id="mobileMenu"
        aria-hidden={mobileAriaHidden}
        className={`${mobileHidden ? "hidden " : ""}md:hidden border-t border-theme px-6 py-4 space-y-3 text-xs tracking-[0.18em] uppercase text-sub surface-bg`}
      >
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenu(false)}
              className={`mobile-nav-link ${active ? "active " : ""}block py-1.5 hover:text-main`}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
        {/* Scroll Progress Line along the navbar bottom edge */}
        <div id="scrollProgressBar" />
      </header>
      {searchOpen && (
        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}
