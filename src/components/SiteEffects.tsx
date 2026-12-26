"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Global motion/effects engine, ported from js/animations.js:
// scroll progress, timeline rail, cursor spotlight, magnetic buttons, tilt
// cards, scroll reveals, count-up metrics, the autumn-leaves canvas and the
// CV download guard. Every listener/observer/frame is cleaned up.

type Timeout = ReturnType<typeof setTimeout>;

export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const cleanups: Array<() => void> = [];

    // ---------------------------------------------------------------
    // 1. Top scroll progress bar + timeline rail fill
    // ---------------------------------------------------------------
    const progressBar = document.getElementById("scrollProgressBar");
    const timelineContainer = document.getElementById("timelineContainer");
    const timelineRailFill = document.getElementById("timelineRailFill");

    let timelineTopBase = 0;
    let timelineHeight = 0;
    const syncTimelineMetrics = () => {
      if (!timelineContainer) return;
      const rect = timelineContainer.getBoundingClientRect();
      timelineTopBase = rect.top + window.scrollY;
      timelineHeight = rect.height;
    };
    syncTimelineMetrics();
    window.addEventListener("resize", syncTimelineMetrics, { passive: true });

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && progressBar) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        progressBar.style.transform = `scaleX(${pct / 100})`;
      }
      if (timelineContainer && timelineRailFill && timelineHeight > 0) {
        const rectTop = timelineTopBase - scrollY;
        const vh = window.innerHeight;
        const pct = Math.min(
          100,
          Math.max(0, ((vh * 0.72 - rectTop) / timelineHeight) * 100),
        );
        timelineRailFill.style.transform = `scaleY(${pct / 100})`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncTimelineMetrics);
      if (progressBar) progressBar.style.transform = "scaleX(0)";
      if (timelineRailFill) timelineRailFill.style.transform = "scaleY(0)";
    });

    // ---------------------------------------------------------------
    // 2. Ambient cursor spotlight
    // ---------------------------------------------------------------
    const cursorGlow = document.getElementById("cursorGlow");
    const onMouseMove = (event: MouseEvent) => {
      if (cursorGlow && window.innerWidth >= 768) {
        cursorGlow.style.opacity = "1";
        cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      }
    };
    const onMouseLeave = () => {
      if (cursorGlow) cursorGlow.style.opacity = "0";
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseleave", onMouseLeave);
    cleanups.push(() => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      if (cursorGlow) cursorGlow.style.opacity = "0";
    });

    // ---------------------------------------------------------------
    // 3. Magnetic button micro-interactions
    // ---------------------------------------------------------------
    const magneticCleanup: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".magnetic-btn").forEach((btn) => {
      let rect: DOMRect | null = null;
      const refresh = () => {
        rect = btn.getBoundingClientRect();
      };
      const onEnter = () => {
        if (reducedMotion || window.innerWidth < 768) return;
        refresh();
      };
      const onMove = (event: MouseEvent) => {
        if (reducedMotion || window.innerWidth < 768 || !rect) return;
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      };
      const onLeave = () => {
        rect = null;
        btn.style.transform = "translate3d(0, 0, 0)";
      };
      btn.addEventListener("mouseenter", onEnter);
      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);
      window.addEventListener("resize", refresh, { passive: true });
      magneticCleanup.push(() => {
        btn.removeEventListener("mouseenter", onEnter);
        btn.removeEventListener("mousemove", onMove);
        btn.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("resize", refresh);
        if (btn.isConnected) btn.style.transform = "";
      });
    });
    cleanups.push(() => magneticCleanup.forEach((fn) => fn()));

    // ---------------------------------------------------------------
    // 4. 3D tilt cards
    // ---------------------------------------------------------------
    const tiltCleanup: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".tilt-card").forEach((card) => {
      let rect: DOMRect | null = null;
      const refresh = () => {
        rect = card.getBoundingClientRect();
      };
      const onEnter = () => {
        if (reducedMotion || window.innerWidth < 768) return;
        refresh();
      };
      const onMove = (event: MouseEvent) => {
        if (reducedMotion || window.innerWidth < 768 || !rect) return;
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) scale(1.015)`;
      };
      const onLeave = () => {
        rect = null;
        card.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
      };
      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      window.addEventListener("resize", refresh, { passive: true });
      tiltCleanup.push(() => {
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
        window.removeEventListener("resize", refresh);
        if (card.isConnected) card.style.transform = "";
      });
    });
    cleanups.push(() => tiltCleanup.forEach((fn) => fn()));

    // ---------------------------------------------------------------
    // 5. Scroll reveal (staggered) + count-up metrics
    // ---------------------------------------------------------------
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale",
      ),
    );
    const pendingTimeouts = new Set<Timeout>();

    // Counters are server-rendered with their real final values so crawlers,
    // slow connections and no-JS visitors never see "0". With JS active they
    // animate from 0 to `data-target` the first time they enter the viewport,
    // backed by a fail-safe timeout that snaps them to the final value if rAF
    // is throttled, paused or interrupted mid-flight.
    const counters = Array.from(
      document.querySelectorAll<HTMLElement>(".count-up"),
    );
    const counterFrames = new Map<HTMLElement, number>();
    const counterFailSafes = new Map<HTMLElement, Timeout>();

    const readCounterTarget = (el: HTMLElement) => {
      const target = Number.parseInt(el.getAttribute("data-target") || "0", 10);
      return Number.isFinite(target) && target > 0 ? target : 0;
    };

    const settleCounter = (el: HTMLElement) => {
      const frame = counterFrames.get(el);
      if (frame !== undefined) {
        cancelAnimationFrame(frame);
        counterFrames.delete(el);
      }
      const failSafe = counterFailSafes.get(el);
      if (failSafe !== undefined) {
        clearTimeout(failSafe);
        counterFailSafes.delete(el);
      }
      el.textContent = String(readCounterTarget(el));
    };

    const animateCounter = (el: HTMLElement) => {
      const target = readCounterTarget(el);
      if (reducedMotion || target === 0) {
        settleCounter(el);
        return;
      }

      const duration = 1100;
      const startedAt = performance.now();
      el.textContent = "0";

      const tick = (now: number) => {
        counterFrames.delete(el);
        const progress = Math.min(1, Math.max(0, (now - startedAt) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) {
          counterFrames.set(el, requestAnimationFrame(tick));
          return;
        }
        const failSafe = counterFailSafes.get(el);
        if (failSafe !== undefined) {
          clearTimeout(failSafe);
          counterFailSafes.delete(el);
        }
        el.textContent = String(target);
      };

      counterFrames.set(el, requestAnimationFrame(tick));
      counterFailSafes.set(
        el,
        setTimeout(() => settleCounter(el), duration + 450),
      );
    };

    if ("IntersectionObserver" in window) {
      const revealNow = (el: Element, delayMs = 0) => {
        if (el.classList.contains("visible")) return;
        const timer = setTimeout(() => {
          pendingTimeouts.delete(timer);
          el.classList.add("visible");
        }, delayMs);
        pendingTimeouts.add(timer);
      };

      const revObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
              revealNow(entry.target, Math.min(idx * 70, 260));
              revObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );

      // Reveal anything already in/near the viewport immediately (handles
      // mount/route-transition cases where the observer callback is delayed).
      const vh = window.innerHeight || 900;
      revealEls.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 1.05 && r.bottom > -80) {
          revealNow(el, Math.min(idx * 40, 180));
          revObserver.unobserve(el);
          return;
        }
        revObserver.observe(el);
      });

      // Safety net: never leave reveal elements stuck invisible (e.g. VS Code
      // Simple Browser / edge observer timing).
      const revealFallback = setTimeout(() => {
        revealEls.forEach((el) => el.classList.add("visible"));
      }, 700);
      pendingTimeouts.add(revealFallback);

      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            counterObserver.unobserve(entry.target);
            animateCounter(entry.target as HTMLElement);
          });
        },
        { threshold: 0.4 },
      );
      counters.forEach((el) => counterObserver.observe(el));

      cleanups.push(() => {
        revObserver.disconnect();
        counterObserver.disconnect();
        pendingTimeouts.forEach((timer) => clearTimeout(timer));
        pendingTimeouts.clear();
        counters.forEach(settleCounter);
      });
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
      // No IntersectionObserver: keep the real server-rendered values.
      counters.forEach(settleCounter);
    }

    // ---------------------------------------------------------------
    // 6. Falling & drifting autumn leaves canvas (services page)
    // ---------------------------------------------------------------
    const leavesCanvas =
      document.querySelector<HTMLCanvasElement>("#leavesCanvas");
    if (leavesCanvas && !reducedMotion) {
      const ctx = leavesCanvas.getContext("2d");
      if (ctx) {
        let lw = 0;
        let lh = 0;
        const leafColors = ["#ea580c", "#f97316", "#c2410c", "#d97706", "#b45309"];
        const leafCount =
          window.innerWidth <= 414 ? 8 : window.innerWidth <= 768 ? 12 : 16;
        const leaves = Array.from({ length: leafCount }, () => ({
          x: Math.random(),
          y: Math.random(),
          size: 14 + Math.random() * 18,
          vy: 0.0007 + Math.random() * 0.0011,
          swaySpeed: 0.8 + Math.random() * 1.4,
          swayAmp: 18 + Math.random() * 34,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.025,
          alpha: 0.45 + Math.random() * 0.42,
          color: leafColors[Math.floor(Math.random() * leafColors.length)],
        }));

        const resizeLeaves = () => {
          lw = leavesCanvas.width = leavesCanvas.offsetWidth;
          lh = leavesCanvas.height = leavesCanvas.offsetHeight;
        };
        resizeLeaves();
        window.addEventListener("resize", resizeLeaves);

        let leavesFrame = 0;
        let leavesInView = true;
        let leavesVisible = !document.hidden;
        let leavesElapsed = 0;
        let leavesLastT = 0;

        const drawLeaf = (
          x: number,
          y: number,
          size: number,
          rot: number,
          color: string,
          alpha: number,
        ) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(0, -size * 0.65);
          ctx.bezierCurveTo(
            size * 0.6,
            -size * 0.3,
            size * 0.55,
            size * 0.45,
            0,
            size * 0.7,
          );
          ctx.bezierCurveTo(
            -size * 0.55,
            size * 0.45,
            -size * 0.6,
            -size * 0.3,
            0,
            -size * 0.65,
          );
          ctx.fill();
          ctx.strokeStyle = "rgba(0,0,0,0.28)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -size * 0.45);
          ctx.lineTo(0, size * 0.82);
          ctx.stroke();
          ctx.restore();
        };

        function tickLeaves(t: number) {
          leavesFrame = 0;
          if (!leavesInView || !leavesVisible) return;
          if (!leavesLastT) leavesLastT = t;
          leavesElapsed += Math.max(0, t - leavesLastT);
          leavesLastT = t;
          ctx!.clearRect(0, 0, lw, lh);
          const sec = leavesElapsed * 0.001;
          for (const lf of leaves) {
            lf.y += lf.vy;
            if (lf.y > 1.12) {
              lf.y = -0.08;
              lf.x = Math.random();
            }
            lf.rot += lf.vrot;
            const px =
              lf.x * lw + Math.sin(sec * lf.swaySpeed + lf.phase) * lf.swayAmp;
            const py = lf.y * lh;
            drawLeaf(px, py, lf.size, lf.rot, lf.color, lf.alpha);
          }
          leavesFrame = requestAnimationFrame(tickLeaves);
        }
        function startLeaves() {
          if (!leavesFrame && leavesInView && leavesVisible) {
            leavesLastT = 0;
            leavesFrame = requestAnimationFrame(tickLeaves);
          }
        }
        function stopLeaves() {
          if (leavesFrame) {
            cancelAnimationFrame(leavesFrame);
            leavesFrame = 0;
          }
          leavesLastT = 0;
        }
        const onLeavesVisibility = () => {
          leavesVisible = !document.hidden;
          if (leavesVisible) startLeaves();
          else stopLeaves();
        };
        document.addEventListener("visibilitychange", onLeavesVisibility);

        let leavesObserver: IntersectionObserver | null = null;
        if ("IntersectionObserver" in window) {
          leavesObserver = new IntersectionObserver(
            (entries) => {
              leavesInView = entries.length > 0 && entries[0].isIntersecting;
              if (leavesInView) startLeaves();
              else stopLeaves();
            },
            { threshold: 0.01 },
          );
          leavesObserver.observe(leavesCanvas);
        } else {
          startLeaves();
        }

        cleanups.push(() => {
          stopLeaves();
          leavesObserver?.disconnect();
          window.removeEventListener("resize", resizeLeaves);
          document.removeEventListener(
            "visibilitychange",
            onLeavesVisibility,
          );
        });
      }
    }

    // ---------------------------------------------------------------
    // 7. Download CV availability guard + toast
    // ---------------------------------------------------------------
    const toast = document.getElementById("toast");
    let toastTimer: Timeout | undefined;
    const showToastNotice = (message: string) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.remove("hidden");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.add("hidden"), 5000);
    };

    const cvButtons = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".download-cv-btn"),
    );
    const cvCleanup: Array<() => void> = [];
    cvButtons.forEach((button) => {
      const onClick = async (event: MouseEvent) => {
        const protocol = window.location.protocol;
        if (protocol !== "http:" && protocol !== "https:") return;

        event.preventDefault();
        try {
          const response = await fetch(button.href, { method: "HEAD" });
          if (!response.ok) {
            showToastNotice(
              "CV PDF coming soon — please reach out via Contact or LinkedIn for my latest resume.",
            );
            return;
          }
          const downloadUrl = button.href;
          const temporaryLink = document.createElement("a");
          temporaryLink.href = downloadUrl;
          temporaryLink.download = "Tariq-Jameel-CV.pdf";
          document.body.appendChild(temporaryLink);
          temporaryLink.click();
          temporaryLink.remove();
        } catch {
          showToastNotice(
            "CV PDF coming soon — please reach out via Contact or LinkedIn for my latest resume.",
          );
        }
      };
      button.addEventListener("click", onClick);
      cvCleanup.push(() => button.removeEventListener("click", onClick));
    });

    cleanups.push(() => {
      cvCleanup.forEach((fn) => fn());
      if (toastTimer) clearTimeout(toastTimer);
      if (toast) toast.classList.add("hidden");
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
