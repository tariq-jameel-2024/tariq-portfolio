"use client";

import { useEffect } from "react";

// Port of the credential flip-card behavior from js/main.js.
export default function CredentialCards() {
  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(".cred-card"),
    );
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const flip = () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped ? "true" : "false");
      };
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          flip();
        }
      };
      card.addEventListener("click", flip);
      card.addEventListener("keydown", onKeyDown);
      cleanups.push(() => card.removeEventListener("click", flip));
      cleanups.push(() => card.removeEventListener("keydown", onKeyDown));

      card.querySelectorAll("a").forEach((link) => {
        const onClick = (event: Event) => event.stopPropagation();
        link.addEventListener("click", onClick);
        cleanups.push(() => link.removeEventListener("click", onClick));
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
