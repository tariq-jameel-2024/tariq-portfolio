"use client";

import { useEffect } from "react";

// Hero parallax: pointer-follow depth + scroll offset for title/portrait/bg.
// Pauses when offscreen/hidden to avoid unnecessary main-thread work.
export function useHeroParallax() {
  useEffect(() => {
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const heroTitle = document.getElementById("heroTitleLayer");
    const heroPortrait = document.getElementById("heroPortraitLayer");
    const heroBg = document.getElementById("heroParallaxBg");
    const home = document.getElementById("home");

    let scrollY = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let raf = 0;
    let inView = true;
    let visible = !document.hidden;
    let dirty = true;

    const onScroll = () => {
      scrollY = window.scrollY;
      dirty = true;
      start();
    };
    const onMouseMove = (event: MouseEvent) => {
      targetMouseX = event.clientX / window.innerWidth - 0.5;
      targetMouseY = event.clientY / window.innerHeight - 0.5;
      dirty = true;
      start();
    };
    const onMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      dirty = true;
      start();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave, { passive: true });

    const shouldRun = () =>
      !reducedMotion && window.innerWidth >= 768 && inView && visible;

    function frame() {
      raf = 0;
      if (!shouldRun()) return;

      const dx = targetMouseX - mouseX;
      const dy = targetMouseY - mouseY;
      if (!dirty && Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
        return; // idle
      }

      mouseX += dx * 0.08;
      mouseY += dy * 0.08;
      const heroH = window.innerHeight * 1.15;
      if (scrollY < heroH) {
        const sy = scrollY * 0.22;
        if (heroTitle) {
          heroTitle.style.transform = `translate3d(${mouseX * -28}px, calc(-50% + ${mouseY * -16 + sy * 0.7}px), 0)`;
        }
        if (heroPortrait) {
          heroPortrait.style.transform = `translate3d(${mouseX * 22}px, ${mouseY * 14 + sy * 0.35}px, 0)`;
        }
        if (heroBg) {
          heroBg.style.transform = `translate3d(${mouseX * -12}px, ${mouseY * -12 + sy * 0.4}px, 0)`;
        }
      }
      dirty = false;
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (!raf && shouldRun()) raf = requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    let io: IntersectionObserver | null = null;
    if (home && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          inView = entries.length > 0 && entries[0].isIntersecting;
          if (inView) start();
          else stop();
        },
        { threshold: 0.01 },
      );
      io.observe(home);
    }

    start();

    return () => {
      stop();
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      [heroTitle, heroPortrait, heroBg].forEach((el) => {
        if (el) el.style.transform = "";
      });
    };
  }, []);
}
