"use client";

import { useEffect } from "react";

// Replaces the inline onerror handlers from the original project cards:
// a broken preview hides the image and reveals its text fallback sibling.
export default function ProjectMedia() {
  useEffect(() => {
    const images = Array.from(
      document.querySelectorAll<HTMLImageElement>("img[data-legacy-fallback]"),
    );
    const cleanups: Array<() => void> = [];

    images.forEach((img) => {
      const onError = () => {
        img.hidden = true;
        const fallback = img.nextElementSibling;
        if (fallback instanceof HTMLElement) fallback.hidden = false;
      };
      // The error may already have fired before hydration.
      if (img.complete && img.naturalWidth === 0) onError();
      img.addEventListener("error", onError);
      cleanups.push(() => img.removeEventListener("error", onError));
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
