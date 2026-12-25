"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/navigation";

export default function FooterNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Footer navigation"
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6 text-[11px] font-medium tracking-[0.14em] uppercase text-sub"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`footer-nav-link ${
              active
                ? "active text-main font-semibold underline decoration-red-500 decoration-2 underline-offset-4"
                : "hover:text-main"
            } transition-colors`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
