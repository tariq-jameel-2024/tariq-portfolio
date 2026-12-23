"use client";

import { useEffect } from "react";

// Port of the hero parallax loop from js/animations.js: pointer-follow depth
// plus scroll offset for the title, portrait and orbital background layers.

export function useHeroParallax() {
  useEffect(() => {
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const heroTitle = document.getElementById("heroTitleLayer");
    const heroPortrait = document.getElementById("heroPortraitLayer");
    const heroBg = document.getElementById("heroParallaxBg");

    let scrollY = window.scrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let parallaxFrame = 0;

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onMouseMove = (event: MouseEvent) => {
      targetMouseX = event.clientX / window.innerWidth - 0.5;
      targetMouseY = event.clientY / window.innerHeight - 0.5;
    };
    const onMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);

    function animateParallaxLoop() {
      parallaxFrame = 0;
      if (reducedMotion || window.innerWidth < 768) return;

      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;
      if (scrollY < window.innerHeight * 1.15) {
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
      parallaxFrame = requestAnimationFrame(animateParallaxLoop);
    }

    function startParallaxLoop() {
      if (!reducedMotion && window.innerWidth >= 768 && !parallaxFrame) {
        parallaxFrame = requestAnimationFrame(animateParallaxLoop);
      }
    }
    window.addEventListener("resize", startParallaxLoop, { passive: true });
    startParallaxLoop();

    return () => {
      if (parallaxFrame) cancelAnimationFrame(parallaxFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", startParallaxLoop);
      [heroTitle, heroPortrait, heroBg].forEach((el) => {
        if (el) el.style.transform = "";
      });
    };
  }, []);
}
