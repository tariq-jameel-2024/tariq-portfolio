(function () {
  const reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Top Scroll Progress Bar + Timeline Fill + Scroll Parallax
  const progressBar = document.getElementById("scrollProgressBar");
  const timelineContainer = document.getElementById("timelineContainer");
  const timelineRailFill = document.getElementById("timelineRailFill");
  const heroTitle = document.getElementById("heroTitleLayer");
  const heroPortrait = document.getElementById("heroPortraitLayer");
  const heroBg = document.getElementById("heroParallaxBg");

  let scrollY = window.scrollY;
  let targetMouseX = 0,
    targetMouseY = 0;
  let mouseX = 0,
    mouseY = 0;

  window.addEventListener(
    "scroll",
    () => {
      scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && progressBar) {
        progressBar.style.width = `${Math.min(100, Math.max(0, (scrollY / docHeight) * 100))}%`;
      }
      if (timelineContainer && timelineRailFill) {
        const rect = timelineContainer.getBoundingClientRect();
        const vh = window.innerHeight;
        const pct = Math.min(
          100,
          Math.max(0, ((vh * 0.72 - rect.top) / rect.height) * 100),
        );
        timelineRailFill.style.height = `${pct}%`;
      }
    },
    { passive: true },
  );

  // 2. Smooth Ambient Cursor Spotlight + Hero 3D Parallax
  const cursorGlow = document.getElementById("cursorGlow");
  window.addEventListener(
    "mousemove",
    (e) => {
      if (cursorGlow && window.innerWidth >= 768) {
        cursorGlow.style.opacity = "1";
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      }
      targetMouseX = e.clientX / window.innerWidth - 0.5;
      targetMouseY = e.clientY / window.innerHeight - 0.5;
    },
    { passive: true },
  );

  window.addEventListener("mouseleave", () => {
    if (cursorGlow) cursorGlow.style.opacity = "0";
    targetMouseX = 0;
    targetMouseY = 0;
  });

  let parallaxFrame = 0;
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
    parallaxFrame = window.requestAnimationFrame(animateParallaxLoop);
  }
  function startParallaxLoop() {
    if (!reducedMotion && window.innerWidth >= 768 && !parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(animateParallaxLoop);
    }
  }
  window.addEventListener("resize", startParallaxLoop, { passive: true });
  startParallaxLoop();

  // 3. Magnetic Button Micro-Interactions
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      if (reducedMotion || window.innerWidth < 768) return;
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate3d(0, 0, 0)";
    });
  });

  // 4. 3D Tilt Cards
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      if (reducedMotion || window.innerWidth < 768) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${y * -8}deg) rotateY(${x * 8}deg) scale(1.015)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
  });

  // 5. Scroll Reveal (staggered) + Count-Up Metrics
  const revealEls = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale",
  );
  if ("IntersectionObserver" in window) {
    const revObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setTimeout(
              () => entry.target.classList.add("visible"),
              Math.min(idx * 70, 260),
            );
            revObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealEls.forEach((el) => revObserver.observe(el));

    const counters = document.querySelectorAll(".count-up");
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-target") || "0", 10);
          const dur = 1100;
          const start = performance.now();
          function tick(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(eased * target));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          counterObs.unobserve(el);
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach((c) => counterObs.observe(c));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // 6. Hero Ambient Floating Particles Canvas (60fps)
  const heroCanvas = document.getElementById("heroParticlesCanvas");
  if (
    heroCanvas &&
    heroCanvas.dataset.webglReady !== "true" &&
    !reducedMotion
  ) {
    const hctx = heroCanvas.getContext("2d");
    let hw = 0,
      hh = 0;
    const particleCount =
      window.innerWidth <= 414 ? 14 : window.innerWidth <= 768 ? 22 : 34;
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
      hw = heroCanvas.width = heroCanvas.offsetWidth;
      hh = heroCanvas.height = heroCanvas.offsetHeight;
    }
    resizeHero();
    window.addEventListener("resize", resizeHero);

    let heroFrame = 0;
    let heroInView = true;
    let heroVisible = !document.hidden;

    function drawHeroParticles() {
      heroFrame = 0;
      if (!heroInView || !heroVisible) return;
      hctx.clearRect(0, 0, hw, hh);
      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        hctx.beginPath();
        hctx.arc(p.x * hw, p.y * hh, p.r, 0, Math.PI * 2);
        hctx.fillStyle = p.lime
          ? `rgba(163,230,53,${p.a})`
          : `rgba(255,255,255,${p.a * 0.6})`;
        hctx.fill();
      }
      heroFrame = window.requestAnimationFrame(drawHeroParticles);
    }
    function startHeroParticles() {
      if (!heroFrame && heroInView && heroVisible) {
        heroFrame = window.requestAnimationFrame(drawHeroParticles);
      }
    }
    function stopHeroParticles() {
      if (heroFrame) {
        window.cancelAnimationFrame(heroFrame);
        heroFrame = 0;
      }
    }
    function onHeroVisibilityChange() {
      heroVisible = !document.hidden;
      if (heroVisible) startHeroParticles();
      else stopHeroParticles();
    }
    document.addEventListener("visibilitychange", onHeroVisibilityChange);
    if ("IntersectionObserver" in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          heroInView = entries.length > 0 && entries[0].isIntersecting;
          if (heroInView) startHeroParticles();
          else stopHeroParticles();
        },
        { threshold: 0.01 },
      );
      heroObserver.observe(heroCanvas);
    } else {
      startHeroParticles();
    }
  }

  // 7. Falling & Drifting Autumn Leaves Canvas in "What I Can Do" (Video 00:08-00:09)
  const leavesCanvas = document.getElementById("leavesCanvas");
  if (leavesCanvas && !reducedMotion) {
    const ctx = leavesCanvas.getContext("2d");
    let lw = 0,
      lh = 0;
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

    function resizeLeaves() {
      lw = leavesCanvas.width = leavesCanvas.offsetWidth;
      lh = leavesCanvas.height = leavesCanvas.offsetHeight;
    }
    resizeLeaves();
    window.addEventListener("resize", resizeLeaves);

    let leavesFrame = 0;
    let leavesInView = true;
    let leavesVisible = !document.hidden;
    let leavesElapsed = 0;
    let leavesLastT = 0;

    function drawLeaf(x, y, size, rot, color, alpha) {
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
    }

    function tickLeaves(t) {
      leavesFrame = 0;
      if (!leavesInView || !leavesVisible) return;
      if (!leavesLastT) leavesLastT = t;
      leavesElapsed += Math.max(0, t - leavesLastT);
      leavesLastT = t;
      ctx.clearRect(0, 0, lw, lh);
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
      leavesFrame = window.requestAnimationFrame(tickLeaves);
    }
    function startLeaves() {
      if (!leavesFrame && leavesInView && leavesVisible) {
        leavesLastT = 0;
        leavesFrame = window.requestAnimationFrame(tickLeaves);
      }
    }
    function stopLeaves() {
      if (leavesFrame) {
        window.cancelAnimationFrame(leavesFrame);
        leavesFrame = 0;
      }
      leavesLastT = 0;
    }
    function onLeavesVisibilityChange() {
      leavesVisible = !document.hidden;
      if (leavesVisible) startLeaves();
      else stopLeaves();
    }
    document.addEventListener("visibilitychange", onLeavesVisibilityChange);
    if ("IntersectionObserver" in window) {
      const leavesObserver = new IntersectionObserver(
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
  }
})();
