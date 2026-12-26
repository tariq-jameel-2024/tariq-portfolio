"use client";

import { useEffect } from "react";
import * as THREE from "three";

// Real Three.js WebGL hero scene. Dynamically imported by Hero so Three.js
// stays out of the initial bundle and never loads on mobile/reduced-motion.
export default function HeroSceneCanvas() {
  useEffect(() => {
    const canvas = document.getElementById(
      "hero3dCanvas",
    ) as HTMLCanvasElement | null;
    const home = document.getElementById("home");
    const fallbackCanvas = document.getElementById("heroParticlesCanvas");

    if (!canvas || !home) return;

    // Lightweight static/CSS fallback on small mobile or reduced-motion devices.
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const mobile = window.innerWidth < 768;
    if (reducedMotion || mobile) {
      canvas.classList.remove("is-ready");
      if (fallbackCanvas) {
        delete (fallbackCanvas as HTMLElement).dataset.webglReady;
        fallbackCanvas.classList.remove("webgl-fallback-hidden");
      }
      return;
    }

    let cleanup: (() => void) | undefined;

    try {
      cleanup = initHeroScene(canvas, home, fallbackCanvas);
    } catch (error) {
      canvas.classList.remove("is-ready");
      if (fallbackCanvas) {
        delete (fallbackCanvas as HTMLElement).dataset.webglReady;
        fallbackCanvas.classList.remove("webgl-fallback-hidden");
      }
      console.warn(
        "Three.js hero scene unavailable; CSS/2D fallback remains active.",
        error,
      );
    }

    return () => cleanup?.();
  }, []);

  return <canvas id="hero3dCanvas" aria-hidden="true" />;
}

function isSoftwareRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = (
    debugInfo
      ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER)
  ) as string;
  return /swiftshader|llvmpipe|software|mesa offscreen|microsoft basic render/i.test(
    renderer || "",
  );
}

function initHeroScene(
  canvas: HTMLCanvasElement,
  home: HTMLElement,
  fallbackCanvas: Element | null,
): () => void {
  let disposed = false;
  let animationFrame = 0;
  let inView = true;
  let visible = !document.hidden;

  let targetMouseX = 0;
  let targetMouseY = 0;
  let wireHover = 0;
  let targetWireHover = 0;
  let mouseX = 0;
  let mouseY = 0;

  // Cache layout measurements (updated on resize) to avoid forced reflow
  // inside mousemove/render hot paths.
  let homeWidth = home.clientWidth;
  let homeHeight = home.clientHeight;
  let homeLeft = 0;
  let homeTop = 0;
  let homeTopBase = 0;
  let homeLeftBase = 0;

  const syncHomeRect = () => {
    homeWidth = home.clientWidth;
    homeHeight = home.clientHeight;
    const rect = home.getBoundingClientRect();
    homeLeft = rect.left;
    homeTop = rect.top;
    homeTopBase = rect.top + window.scrollY;
    homeLeftBase = rect.left + window.scrollX;
  };
  syncHomeRect();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });

  // Low-power/software WebGL fallback: avoid burning CPU on software renderers.
  const gl = renderer.getContext();
  if (isSoftwareRenderer(gl)) {
    renderer.dispose();
    throw new Error("Software WebGL renderer detected; using CSS fallback.");
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 7.7);

  const sceneGroup = new THREE.Group();
  sceneGroup.position.set(0, 0.18, 0);
  scene.add(sceneGroup);

  const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0xa3e635,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const coreMaterial = new THREE.MeshStandardMaterial({
    color: 0xd4d4d8,
    emissive: 0x4d7c0f,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.34,
    wireframe: true,
    roughness: 0.45,
    metalness: 0.7,
  });

  // Reduced geometry to cut main-thread/GPU work while preserving look.
  const wireGeometry = new THREE.IcosahedronGeometry(2.1, 1);
  const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
  sceneGroup.add(wireMesh);

  const coreGeometry = new THREE.TorusKnotGeometry(0.72, 0.22, 96, 10);
  const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
  coreMesh.scale.setScalar(0.92);
  sceneGroup.add(coreMesh);

  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i += 1) {
    const angle = (i / particleCount) * Math.PI * 2;
    const radius = 3.05 + (Math.random() - 0.5) * 0.18;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 0.16;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3),
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0xd4d4d8,
    size: 0.03,
    transparent: true,
    opacity: 0.68,
    sizeAttenuation: true,
    depthWrite: false,
  });

  const particleRing = new THREE.Points(particleGeometry, particleMaterial);
  particleRing.rotation.set(1.03, 0.18, -0.16);
  sceneGroup.add(particleRing);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const light = new THREE.PointLight(0xa3e635, 1.4, 20);
  light.position.set(4, 4, 5);
  scene.add(light);

  function applyTheme() {
    const lightTheme =
      document.documentElement.classList.contains("light-theme");
    if (lightTheme) {
      wireMaterial.color.setHex(0x27272a);
      wireMaterial.opacity = 0.36;
      coreMaterial.color.setHex(0x27272a);
      coreMaterial.emissive.setHex(0x4d7c0f);
      coreMaterial.emissiveIntensity = 0.65;
      coreMaterial.opacity = 0.3;
      particleMaterial.color.setHex(0x4d7c0f);
      particleMaterial.opacity = 0.72;
      light.color.setHex(0x4d7c0f);
    } else {
      wireMaterial.color.setHex(0xa3e635);
      wireMaterial.opacity = 0.42;
      coreMaterial.color.setHex(0xd4d4d8);
      coreMaterial.emissive.setHex(0x4d7c0f);
      coreMaterial.emissiveIntensity = 0.8;
      coreMaterial.opacity = 0.34;
      particleMaterial.color.setHex(0xd4d4d8);
      particleMaterial.opacity = 0.68;
      light.color.setHex(0xa3e635);
    }
  }

  applyTheme();

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  function resize() {
    if (disposed) return;
    syncHomeRect();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(homeWidth, homeHeight, false);
    camera.aspect = homeWidth / Math.max(homeHeight, 1);
    camera.updateProjectionMatrix();
  }

  function onMouseMove(event: MouseEvent) {
    targetMouseX = event.clientX / window.innerWidth - 0.5;
    targetMouseY = event.clientY / window.innerHeight - 0.5;

    // Use cached rect (no forced reflow in mousemove).
    const insideHome =
      event.clientX >= homeLeft &&
      event.clientX <= homeLeft + homeWidth &&
      event.clientY >= homeTop &&
      event.clientY <= homeTop + homeHeight;

    if (insideHome) {
      const localX = ((event.clientX - homeLeft) / Math.max(homeWidth, 1)) * 100;
      const localY = ((event.clientY - homeTop) / Math.max(homeHeight, 1)) * 100;
      home.style.setProperty("--hero-x", `${localX}%`);
      home.style.setProperty("--hero-y", `${localY}%`);
      targetWireHover = 1;
    } else {
      targetWireHover = 0;
    }
  }

  function onMouseLeave() {
    targetMouseX = 0;
    targetMouseY = 0;
    targetWireHover = 0;
  }

  function onScroll() {
    // Keep cached rect aligned with scroll without layout reads.
    homeTop = homeTopBase - window.scrollY;
    homeLeft = homeLeftBase - window.scrollX;
  }

  function shouldAnimate() {
    return !disposed && inView && visible;
  }

  // Throttle to ~30fps to reduce main-thread burn.
  const FRAME_MS = 1000 / 30;
  let lastFrame = 0;

  function render(now: number) {
    if (!shouldAnimate()) {
      animationFrame = 0;
      return;
    }
    animationFrame = requestAnimationFrame(render);
    if (now - lastFrame < FRAME_MS) return;
    lastFrame = now;

    mouseX += (targetMouseX - mouseX) * 0.055;
    mouseY += (targetMouseY - mouseY) * 0.055;
    wireHover += (targetWireHover - wireHover) * 0.08;
    const baseWireOpacity = document.documentElement.classList.contains(
      "light-theme",
    )
      ? 0.36
      : 0.42;
    wireMaterial.opacity = baseWireOpacity + wireHover * 0.34;

    const scrollDepth = Math.min(window.scrollY, homeHeight * 1.15);

    wireMesh.rotation.x += 0.0032;
    wireMesh.rotation.y += 0.0047;
    coreMesh.rotation.x -= 0.006;
    coreMesh.rotation.y += 0.007;
    particleRing.rotation.z -= 0.0015;

    sceneGroup.rotation.x +=
      (mouseY * 0.34 + scrollDepth * 0.00012 - sceneGroup.rotation.x) * 0.045;
    sceneGroup.rotation.y += (mouseX * 0.42 - sceneGroup.rotation.y) * 0.045;
    sceneGroup.position.y = 0.18 - scrollDepth * 0.00012;

    camera.position.z +=
      (7.7 + scrollDepth * 0.00065 - camera.position.z) * 0.035;

    renderer.render(scene, camera);
  }

  function startLoop() {
    if (!animationFrame && shouldAnimate()) {
      lastFrame = 0;
      animationFrame = requestAnimationFrame(render);
    }
  }

  function stopLoop() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  }

  function onVisibilityChange() {
    visible = !document.hidden;
    if (visible) startLoop();
    else stopLoop();
  }

  const viewportObserver = new IntersectionObserver(
    (entries) => {
      inView = entries.length > 0 && entries[0].isIntersecting;
      if (inView) {
        resize();
        startLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.01 },
  );

  viewportObserver.observe(home);

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("mousemove", onMouseMove, { passive: true });
  window.addEventListener("mouseleave", onMouseLeave, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);

  resize();

  if (fallbackCanvas) {
    (fallbackCanvas as HTMLElement).dataset.webglReady = "true";
    fallbackCanvas.classList.add("webgl-fallback-hidden");
  }

  canvas.classList.add("is-ready");
  startLoop();

  return () => {
    disposed = true;
    stopLoop();
    themeObserver.disconnect();
    viewportObserver.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseleave", onMouseLeave);
    document.removeEventListener("visibilitychange", onVisibilityChange);

    wireGeometry.dispose();
    coreGeometry.dispose();
    particleGeometry.dispose();
    wireMaterial.dispose();
    coreMaterial.dispose();
    particleMaterial.dispose();
    renderer.dispose();

    if (fallbackCanvas) {
      delete (fallbackCanvas as HTMLElement).dataset.webglReady;
      fallbackCanvas.classList.remove("webgl-fallback-hidden");
    }
    canvas.classList.remove("is-ready");
  };
}
