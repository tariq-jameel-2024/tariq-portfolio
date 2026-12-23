"use client";

import { usePathname } from "next/navigation";

export default function BackToTopLink() {
  const pathname = usePathname();
  return (
    <a
      href={pathname === "/" ? "#home" : "/"}
      className="hover:text-main transition-colors"
    >
      Back to top ↑
    </a>
  );
}
