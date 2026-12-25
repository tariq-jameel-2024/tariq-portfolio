"use client";

import { useEffect } from "react";

// Mirrors ProjectFilters: filter pills and rows stay server-rendered so all
// authored dispatches are present in the prerendered HTML, then classes are
// toggled on the client for the fade/scale transition.
export default function PublicationFilters() {
  useEffect(() => {
    const filterBtns = Array.from(
      document.querySelectorAll<HTMLElement>(".publication-filter-btn"),
    );
    const rows = Array.from(
      document.querySelectorAll<HTMLElement>(".publication-row"),
    );
    if (!filterBtns.length || !rows.length) return;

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

        rows.forEach((row) => {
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

          const category = row.getAttribute("data-category") || "";
          const show = filter === "all" || category === filter;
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
      rows.forEach((row) => {
        const timer = timers.get(row);
        if (timer) clearTimeout(timer);
        const frame = frames.get(row);
        if (frame) cancelAnimationFrame(frame);
      });
    };
  }, []);

  return null;
}
