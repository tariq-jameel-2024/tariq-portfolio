"use client";

import { useEffect } from "react";

// Port of the project category filter from js/main.js. The buttons and rows
// stay server-rendered; only their classes are toggled, exactly as before.
export default function ProjectFilters() {
  useEffect(() => {
    const filterBtns = Array.from(
      document.querySelectorAll<HTMLElement>(".filter-btn"),
    );
    const projectRows = Array.from(
      document.querySelectorAll<HTMLElement>(".project-row"),
    );
    if (!filterBtns.length || !projectRows.length) return;

    const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
    const frames = new WeakMap<HTMLElement, number>();
    const cleanups: Array<() => void> = [];

    filterBtns.forEach((btn) => {
      const onClick = () => {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.remove("bg-lime-400", "text-black");
          b.classList.add("border", "border-theme", "text-sub");
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        btn.classList.add("bg-lime-400", "text-black");
        btn.classList.remove("border", "border-theme", "text-sub");

        projectRows.forEach((row) => {
          const pendingTimer = timers.get(row);
          if (pendingTimer) {
            clearTimeout(pendingTimer);
            timers.delete(row);
          }
          const pendingFrame = frames.get(row);
          if (pendingFrame) {
            cancelAnimationFrame(pendingFrame);
            frames.delete(row);
          }

          const cats = row.getAttribute("data-category") || "";
          const show = filter === "all" || cats.includes(filter ?? "");
          if (show) {
            row.classList.remove("hidden");
            frames.set(
              row,
              requestAnimationFrame(() => {
                frames.delete(row);
                row.classList.remove("is-filtering-out");
              }),
            );
          } else {
            row.classList.add("is-filtering-out");
            const timer = setTimeout(() => {
              timers.delete(row);
              row.classList.add("hidden");
            }, 260);
            timers.set(row, timer);
          }
        });
      };
      btn.addEventListener("click", onClick);
      cleanups.push(() => btn.removeEventListener("click", onClick));
    });

    return () => {
      cleanups.forEach((fn) => fn());
      projectRows.forEach((row) => {
        const timer = timers.get(row);
        if (timer) clearTimeout(timer);
        const frame = frames.get(row);
        if (frame) cancelAnimationFrame(frame);
      });
    };
  }, []);

  return null;
}
