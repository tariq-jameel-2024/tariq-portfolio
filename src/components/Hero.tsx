"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { useHeroParallax } from "@/components/hero/useHeroParallax";

// Defer Three.js/WebGL so it doesn't block LCP or the main thread on mobile.
const HeroSceneCanvas = dynamic(
  () => import("@/components/hero/HeroSceneCanvas"),
  { ssr: false },
);

export default function Hero() {
  const [mount3d, setMount3d] = useState(false);

  useHeroParallax();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mobile = window.innerWidth < 768;

    // Small mobile viewports / reduced-motion devices: keep a lightweight
    // static/CSS fallback (no WebGL, no continuous particle loop).
    if (reducedMotion || mobile) {
      // Optional tiny 2D fallback only when motion is allowed on mobile? No:
      // reduced-motion means no animation; small mobile means no heavy loop.
      if (!reducedMotion && mobile) {
        // Keep CSS-only background on mobile to avoid CPU-heavy canvas loops.
        // (No 2D loop mounted.)
      }
      return;
    }

    // Defer heavy Three.js until after initial paint/idle.
    const w = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout?: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const mount = () => setMount3d(true);

    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(mount, { timeout: 1500 });
    } else {
      timerId = setTimeout(mount, 1500);
    }

    return () => {
      if (idleId !== undefined && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, []);

  return (
    <>
      {/* ================= 1. HERO SECTION (100vh) ================= */}
        <section
          id="home"
          className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-[88px] surface-bg"
        >
          {/* Real Three.js WebGL Hero Scene (deferred; desktop only) */}
          {mount3d ? (
            <HeroSceneCanvas />
          ) : (
            <canvas id="hero3dCanvas" aria-hidden="true" />
          )}

          {/* Live Orbital Particle Canvas (2D fallback; used only when WebGL not active) */}
          <canvas
            id="heroParticlesCanvas"
            className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
          />

          {/* Concentric Orbital Rings Background */}
          <div
            id="heroParallaxBg"
            className="absolute inset-0 pointer-events-none overflow-hidden z-[1]"
          >
            <div className="orbital-ring orbital-ring-pulse w-[340px] h-[340px] sm:w-[520px] sm:h-[520px]" />
            <div className="orbital-ring w-[540px] h-[540px] sm:w-[780px] sm:h-[780px] orbital-ring-dashed" />
            <div className="orbital-ring w-[780px] h-[780px] sm:w-[1060px] sm:h-[1060px] orbital-ring-reverse" />
            <div className="orbital-ring w-[1040px] h-[1040px] sm:w-[1360px] sm:h-[1360px] opacity-55" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 48%, rgba(163, 230, 53, 0.07) 0%, transparent 56%)",
              }}
            />
          </div>

          {/* Centerpiece: Giant Metallic PORTFOLIO Text + Layered Transparent Portrait */}
          <div className="relative flex-1 flex items-center justify-center w-full max-w-7xl mx-auto px-4 z-10">
            {/* Giant PORTFOLIO text behind portrait with entrance + parallax + metallic sheen */}
            <div
              id="heroTitleLayer"
              className="hero-title-anim absolute inset-x-0 top-1/2 z-10 w-full text-center select-none pointer-events-none"
            >
              <h1 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.86] metallic-text whitespace-nowrap">
                <span className="sr-only">
                  Tariq Jameel — Computer Engineer &amp; Full-Stack Software
                  Developer
                </span>
                <span aria-hidden="true">PORTFOLIO</span>
              </h1>
            </div>

            {/* Centered Transparent Portrait Cutout with entrance + gentle float + parallax */}
            <div
              id="heroPortraitLayer"
              className="hero-portrait-anim relative z-20 mt-4 sm:mt-6 flex justify-center pointer-events-none"
            >
              <div className="portrait-float">
                <Image
                  src="/assets/images/profile.webp"
                  width={498}
                  height={680}
                  priority
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  sizes="(max-width: 639px) 35vh, (max-width: 1023px) 44vh, 470px"
                  alt="Tariq Jameel — Computer Engineer & Full-Stack Software Developer"
                  className="h-[48vh] sm:h-[60vh] lg:h-[70vh] max-h-[640px] w-auto object-contain select-none drop-shadow-[0_24px_45px_rgba(0,0,0,0.88)]"
                />
              </div>
            </div>
          </div>

          {/* Hero Bottom Overlay Row */}
          <div className="hero-meta-anim relative z-30 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-24 sm:pb-16 pt-2 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <p className="font-grotesk font-semibold text-xl sm:text-2xl lg:text-3xl tracking-tight text-main">
                Computer Engineer
              </p>
              <p className="hero-role max-w-[620px] leading-relaxed">
                Full-Stack Software Developer · Linux &amp; AI Systems Security ·
                Co-Founder &amp; Editor-in-Chief{" "}
                <span className="whitespace-nowrap">
                  at{" "}
                  <a
                    href="https://xsypher.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-main hover:decoration-lime-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400/70 rounded-sm"
                  >
                    xSypher
                  </a>
                </span>
              </p>
              <div className="hero-badge">
                <span className="hero-badge-dot animate-pulse" />
                <span className="hero-badge-text">
                  Available for Freelance &amp; Engineering Roles
                </span>
              </div>
            </div>

            <a
              href="#engineer"
              className="hidden md:flex flex-col items-center gap-2 text-[10px] tracking-[0.26em] uppercase text-sub hover:text-main transition-colors"
            >
              <span>Scroll</span>
              <div className="scroll-line" />
            </a>

            <div className="flex flex-col items-start sm:items-end gap-2">
              <div className="flex flex-wrap items-center justify-start sm:justify-end gap-2">
                <Link
                  href="/contact"
                  className="magnetic-btn inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-theme bg-white/5 hover:bg-white hover:text-black transition-all text-xs font-medium tracking-wide text-main"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="/assets/docs/Tariq-Jameel-CV.pdf"
                  download="Tariq-Jameel-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="download-cv-btn magnetic-btn inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-lime-400 text-black font-semibold text-xs tracking-wide hover:bg-lime-300 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </a>
              </div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-sub">
                Peshawar, Pakistan
              </span>
            </div>
          </div>
        </section>

        {/* ================= 2. "ENGINEER." ORBITAL SHOWCASE ================= */}
        <section
          id="engineer"
          className="relative py-28 sm:py-40 overflow-hidden border-t border-theme surface-bg"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="orbital-ring orbital-ring-pulse w-[300px] h-[300px] sm:w-[460px] sm:h-[460px]" />
            <div className="orbital-ring w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] orbital-ring-dashed" />
            <div className="orbital-ring w-[780px] h-[780px] sm:w-[1060px] sm:h-[1060px] orbital-ring-reverse opacity-70" />
            {/* Live Orbiting Satellites */}
            <div className="hidden sm:block orbit-track orbit-track-a">
              <span className="orbit-dot w-3.5 h-3.5 bg-lime-400 shadow-[0_0_24px_#a3e635]" />
              <span
                className="orbit-dot w-2.5 h-2.5 bg-white/90 shadow-[0_0_16px_#ffffff]"
                style={{ top: "auto", bottom: "-5px" }}
              />
            </div>
            <div className="hidden sm:block orbit-track orbit-track-b">
              <span className="orbit-dot w-3 h-3 bg-orange-500 shadow-[0_0_22px_#f97316]" />
              <span
                className="orbit-dot w-2.5 h-2.5 bg-cyan-400 shadow-[0_0_18px_#22d3ee]"
                style={{ top: "auto", bottom: "-5px" }}
              />
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
            <div className="relative min-h-[420px] sm:min-h-[520px] flex flex-col items-center justify-center">
              {/* Floating Mini Cards continuously bobbing in 3D space */}
              <a
                href="https://xsypher.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block absolute left-2 top-2 w-64 rounded-xl overflow-hidden surface-card shadow-2xl float-card-a group"
              >
                <div className="relative">
                  <img
                    src="/assets/images/project-xsypher.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="xSypher homepage preview — independent technology and security publication platform"
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1.5 rounded-lg bg-[#09090b]/90 border border-lime-400/35 backdrop-blur-sm">
                    <img
                      src="/assets/images/xsypher-logo.webp"
                      width={163}
                      height={31}
                      loading="lazy"
                      decoding="async"
                      alt="xSypher logo — independent technology and security publication"
                      className="h-3.5 w-auto object-contain"
                    />
                  </div>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-main">xSypher</span>
                  <span className="text-lime-400">Cybersecurity ↗</span>
                </div>
              </a>

              <a
                href="https://tariq-jameel-2024.github.io/gymnova/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block absolute right-4 top-6 w-60 rounded-xl overflow-hidden surface-card shadow-2xl float-card-b group"
              >
                <div className="relative">
                  <img
                    src="/assets/images/project-gymnova.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="Gymnova live preview — 3D fitness and coaching platform homepage"
                    className="w-full h-32 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 rounded-lg bg-[#fffaf5]/95 border border-orange-500/30 shadow">
                    <img
                      src="/assets/images/gymnova-logo.webp"
                      width={266}
                      height={78}
                      loading="lazy"
                      decoding="async"
                      alt="Gymnova logo — 3D fitness and coaching platform"
                      className="h-4 w-auto object-contain"
                    />
                  </div>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-main">Gymnova</span>
                  <span className="text-orange-400">Live Site ↗</span>
                </div>
              </a>

              <a
                href="https://tariq-jameel-2024.github.io/venture-pakistan/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block absolute right-10 bottom-2 w-64 rounded-xl overflow-hidden surface-card shadow-2xl float-card-c group"
              >
                <img
                  src="/assets/images/project-venture.webp"
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  alt="Venture Pakistan preview — northern Pakistan trip planner with cost estimator"
                  className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="px-3.5 py-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-main">Venture Pakistan</span>
                  <span className="text-cyan-400">React 19 + Supabase</span>
                </div>
              </a>

              <a
                href="https://syscall-aegis.github.io/syscallaegis-labs/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:block absolute left-0 bottom-2 w-64 rounded-xl overflow-hidden surface-card shadow-2xl float-card-c group"
              >
                <div className="relative">
                  <img
                    src="/assets/images/project-syscallaegis.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="SyscallAegis Labs Linux kernel telemetry and runtime defense suite preview"
                    className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-main">SyscallAegis Labs</span>
                  <span className="text-lime-400">Live Docs ↗</span>
                </div>
              </a>

              <div className="reveal-scale text-center max-w-5xl mx-auto px-2">
                <p className="text-[10px] sm:text-xs font-medium tracking-[0.28em] uppercase text-sub mb-3">
                  All I Build Starts With
                </p>
                <h2 className="font-display font-extrabold uppercase tracking-[-0.03em] text-[clamp(2.4rem,12vw,3rem)] sm:text-7xl lg:text-8xl xl:text-[104px] leading-none metallic-text">
                  ENGINEER<span style={{ WebkitTextFillColor: "#a3e635" }}>.</span>
                </h2>
                <p className="mt-4 text-xs sm:text-sm text-sub max-w-md mx-auto">
                  Interactive web apps, automated workflows, Linux/Python
                  security telemetry &amp; resilient zero-dependency software.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/projects"
                    className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors"
                  >
                    <span>View Case Studies</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/services"
                    className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors"
                  >
                    <span>What I Can Do</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-10 w-full lg:hidden">
                <Link
                  href="/projects"
                  className="rounded-lg overflow-hidden surface-card"
                >
                  <img
                    src="/assets/images/project-xsypher.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="xSypher case study preview — independent technology and security publication"
                    className="w-full h-20 object-cover"
                  />
                </Link>
                <Link
                  href="/projects"
                  className="rounded-lg overflow-hidden surface-card"
                >
                  <img
                    src="/assets/images/project-syscallaegis.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="SyscallAegis Labs case study preview — Linux runtime defense suite"
                    className="w-full h-20 object-cover object-top"
                  />
                </Link>
                <Link
                  href="/projects"
                  className="rounded-lg overflow-hidden surface-card"
                >
                  <img
                    src="/assets/images/project-venture.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="Venture Pakistan case study preview — travel planning app"
                    className="w-full h-20 object-cover"
                  />
                </Link>
                <Link
                  href="/projects"
                  className="rounded-lg overflow-hidden surface-card"
                >
                  <img
                    src="/assets/images/project-gymnova.webp"
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt="Gymnova case study preview — 3D fitness platform"
                    className="w-full h-20 object-cover object-top"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
