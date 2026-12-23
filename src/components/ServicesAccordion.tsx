"use client";

import { useEffect } from "react";

// Wires the server-rendered services accordion exactly like js/main.js did:
// one item open at a time, ARIA kept in sync. React never re-renders the
// accordion markup, so the reveal animation classes stay intact.
export default function ServicesAccordion() {
  useEffect(() => {
    const root = document.getElementById("servicesAccordion");
    if (!root) return;
    const accordionItems = Array.from(
      root.querySelectorAll<HTMLElement>(".accordion-item"),
    );
    if (!accordionItems.length) return;

    function syncAccordionAria() {
      accordionItems.forEach((item) => {
        const trigger = item.querySelector(".accordion-trigger");
        const panel = item.querySelector(".accordion-body");
        const isOpen = item.classList.contains("open");
        if (trigger) {
          trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
        if (panel) {
          panel.setAttribute("aria-hidden", isOpen ? "false" : "true");
        }
      });
    }
    syncAccordionAria();

    const cleanups: Array<() => void> = [];
    accordionItems.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;
      const onClick = () => {
        const isOpen = item.classList.contains("open");
        accordionItems.forEach((other) => other.classList.remove("open"));
        if (!isOpen) item.classList.add("open");
        syncAccordionAria();
      };
      trigger.addEventListener("click", onClick);
      cleanups.push(() => trigger.removeEventListener("click", onClick));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
