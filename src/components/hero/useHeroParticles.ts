"use client";

import { useEffect } from "react";

// Lightweight 2D particle fallback for the hero. Runs only when explicitly
// enabled (mobile/reduced-motion) so desktop can defer to the WebGL scene.
export function useHeroParticles(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const heroCanvas = document.getElementById(
      "heroParticlesCanvas",
    ) as HTMLCanvasElement | null;
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (!heroCanvas || heroCanvas.dataset.webglReady === "true") {
      return;
    }

    const hctx = heroCanvas.getContext("2d");
    if (!hctx) return;

    let hw = 0;
    let hh = 0;
    // Keep this intentionally light (especially on mobile CPUs).
    const particleCount = window.innerWidth <= 414 ? 10 : 16;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.00022,
      vy: (Math.random() - 0.5) * 0.00018,
      a: 0.2 + Math.random() * 0.45,
      lime: Math.random() > 0.58,
    }));

    function resizeHero() {
      hw = heroCanvas!.width = heroCanvas!.offsetWidth;
      hh = heroCanvas!.height = heroCanvas!.offsetHeight;
    }
    resizeHero();
    window.addEventListener("resize", resizeHero);

    let heroFrame = 0;
    let heroInView = true;
    let heroVisible = !document.hidden;

    function drawHeroParticles() {
      heroFrame = 0;
      if (!heroInView || !heroVisible) return;
      // If WebGL took over after mount, stop.
      if (heroCanvas!.dataset.webglReady === "true") return;
      hctx!.clearRect(0, 0, hw, hh);
      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        hctx!.beginPath();
        hctx!.arc(p.x * hw, p.y * hh, p.r, 0, Math.PI * 2);
        hctx!.fillStyle = p.lime
          ? `rgba(163,230,53,${p.a})`
          : `rgba(255,255,255,${p.a * 0.6})`;
        hctx!.fill();
      }
      heroFrame = requestAnimationFrame(drawHeroParticles);
    }
    function startHeroParticles() {
      if (!heroFrame && heroInView && heroVisible) {
        heroFrame = requestAnimationFrame(drawHeroParticles);
      }
    }
    function stopHeroParticles() {
      if (heroFrame) {
        cancelAnimationFrame(heroFrame);
        heroFrame = 0;
      }
    }
    function onHeroVisibilityChange() {
      heroVisible = !document.hidden;
      if (heroVisible) startHeroParticles();
      else stopHeroParticles();
    }
    document.addEventListener("visibilitychange", onHeroVisibilityChange);

    let heroObserver: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          heroInView = entries.length > 0 && entries[0].isIntersecting;
          if (heroInView) startHeroParticles();
          else stopHeroParticles();
        },
        { threshold: 0.01 },
      );
      heroObserver.observe(heroCanvas);
    } else if (!reducedMotion) {
      startHeroParticles();
    }

    return () => {
      stopHeroParticles();
      heroObserver?.disconnect();
      window.removeEventListener("resize", resizeHero);
      document.removeEventListener("visibilitychange", onHeroVisibilityChange);
      hctx.clearRect(0, 0, hw, hh);
    };
  }, [enabled]);
}
