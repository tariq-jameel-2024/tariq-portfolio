"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
] as const;

type Theme = "dark" | "light";

const THEME_KEY = "tariq-portfolio-theme";

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme>("dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileHidden, setMobileHidden] = useState(true);
  const [mobileAriaHidden, setMobileAriaHidden] = useState(true);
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
    <header
      id="navbar"
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b border-theme transition-all duration-300"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--bg-primary) 82%, transparent)",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href={logoHref}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
        >
          <span className="w-8 h-8 shrink-0 rounded-full border border-theme flex items-center justify-center bg-white/5 group-hover:border-lime-400 group-hover:rotate-12 transition-all duration-300">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-main"
              aria-hidden="true"
            >
              <path d="M3 5.5h9M7.5 5.5v13" />
              <path d="M14 5.5v8.8c0 2.8-1.2 4.2-3.2 4.2-1.4 0-2.5-.7-3.1-1.8" />
            </svg>
          </span>
          <span className="font-display font-extrabold tracking-tight text-xs sm:text-sm lg:text-base whitespace-nowrap text-main">
            TARIQ JAMEEL<span className="text-lime-400">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-3 lg:gap-5 xl:gap-7 text-[11px] font-medium tracking-[0.18em] uppercase text-sub">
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

        <div className="flex items-center gap-2.5">
          <button
            id="themeToggle"
            type="button"
            aria-label="Toggle dark and light theme"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full border border-theme flex items-center justify-center text-sub hover:text-main hover:border-lime-400/60 transition-all hover:rotate-12"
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
            className="md:hidden w-9 h-9 rounded-full border border-theme flex items-center justify-center text-main"
          >
            <Menu className="w-4 h-4" />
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
  );
}
