(function () {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  // Theme toggle (safe localStorage)
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.getElementById("themeIconSun");
  const moonIcon = document.getElementById("themeIconMoon");

  function applyTheme(mode) {
    if (mode === "light") {
      htmlEl.classList.add("light-theme");
      if (sunIcon) sunIcon.classList.remove("hidden");
      if (moonIcon) moonIcon.classList.add("hidden");
    } else {
      htmlEl.classList.remove("light-theme");
      if (sunIcon) sunIcon.classList.add("hidden");
      if (moonIcon) moonIcon.classList.remove("hidden");
    }
  }
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("tariq-portfolio-theme") || "dark";
  } catch (e) {}
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = htmlEl.classList.contains("light-theme")
        ? "dark"
        : "light";
      applyTheme(next);
      try {
        localStorage.setItem("tariq-portfolio-theme", next);
      } catch (e) {}
    });
  }

  // Mobile menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  let mobileMenuCloseTimer = 0;
  let mobileMenuOpenFrame = 0;

  if (mobileMenuBtn && mobileMenu) {

  function setMobileMenu(open) {
    window.clearTimeout(mobileMenuCloseTimer);
    window.cancelAnimationFrame(mobileMenuOpenFrame);

    if (open) {
      mobileMenu.classList.remove("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      mobileMenuOpenFrame = window.requestAnimationFrame(() => {
        mobileMenuOpenFrame = 0;
        mobileMenu.setAttribute("aria-hidden", "false");
      });
      return;
    }

    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-hidden", "true");
    mobileMenuCloseTimer = window.setTimeout(() => {
      mobileMenu.classList.add("hidden");
      mobileMenuCloseTimer = 0;
    }, 240);
  }

  mobileMenuBtn.addEventListener("click", () => {
    setMobileMenu(mobileMenuBtn.getAttribute("aria-expanded") !== "true");
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });
  }

  // Services accordion
  const accordionItems = document.querySelectorAll(".accordion-item");
  if (accordionItems.length) {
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
  accordionItems.forEach((item) => {
    item.querySelector(".accordion-trigger").addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      accordionItems.forEach((other) => other.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
      syncAccordionAria();
    });
  });
  }

  // Project category filter with smooth animation
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectRows = document.querySelectorAll(".project-row");
  const projectFilterTimers = new WeakMap();
  const projectFilterFrames = new WeakMap();
  if (filterBtns.length && projectRows.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.remove("bg-lime-400", "text-black");
        b.classList.add("border", "border-theme", "text-sub");
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      btn.classList.add("bg-lime-400", "text-black");
      btn.classList.remove("border", "border-theme", "text-sub");

      projectRows.forEach((row) => {
        const pendingTimer = projectFilterTimers.get(row);
        if (pendingTimer) {
          clearTimeout(pendingTimer);
          projectFilterTimers.delete(row);
        }
        const pendingFrame = projectFilterFrames.get(row);
        if (pendingFrame) {
          cancelAnimationFrame(pendingFrame);
          projectFilterFrames.delete(row);
        }

        const cats = row.getAttribute("data-category") || "";
        const show = filter === "all" || cats.includes(filter);
        if (show) {
          row.classList.remove("hidden");
          projectFilterFrames.set(
            row,
            requestAnimationFrame(() => {
              projectFilterFrames.delete(row);
              row.classList.remove("is-filtering-out");
            }),
          );
        } else {
          row.classList.add("is-filtering-out");
          const timer = setTimeout(() => {
            projectFilterTimers.delete(row);
            row.classList.add("hidden");
          }, 260);
          projectFilterTimers.set(row, timer);
        }
      });
    });
  });
  }

  // Architecture Bento Switcher
  const archData = {
    web3d: {
      title: "MODULAR 3D FRONTEND ENGINE",
      desc: "Zero-build static architecture combining GPU-accelerated Three.js r128 scenes, responsive Tailwind CSS layouts, and persistent dark/light theme preferences for instant GitHub Pages loading.",
      tags: ["#ThreeJS", "#Parallax3D", "#ZeroBuild", "#60FPS"],
      label: "FRONTEND PIPELINE",
      nodes: [
        {
          step: "01",
          name: "Three.js Scene",
          detail: "Custom WebGL geometry & lighting",
        },
        {
          step: "02",
          name: "State & Theme",
          detail: "localStorage persistence + zero flash",
        },
        {
          step: "03",
          name: "GitHub Pages",
          detail: "PR-merged instant edge deployment",
        },
      ],
      code: `// Zero-build responsive 3D & theme bootstrap\nconst theme = safeStorage.get('theme') ?? 'dark';\ninitOrbitalHero({ fpsTarget: 60, parallax: true, theme });`,
    },
    automation: {
      title: "GOOGLE SHEETS & WHATSAPP AUTOMATION",
      desc: "Serverless booking automation using Google Apps Script webhooks with text/plain CORS-safe payloads, offline localStorage fallback, and 8:00 AM Asia/Karachi daily email digests with 1-click WhatsApp reminders.",
      tags: ["#AppsScript", "#Webhooks", "#DailyTrigger", "#WhatsApp"],
      label: "AUTOMATION WORKFLOW",
      nodes: [
        {
          step: "01",
          name: "Booking Form",
          detail: "Client validation + offline cache",
        },
        {
          step: "02",
          name: "doPost(e)",
          detail: "text/plain webhook → Google Sheet",
        },
        {
          step: "03",
          name: "8:00 AM Cron",
          detail: "Email digest + wa.me reminder links",
        },
      ],
      code: `// CORS-safe Google Apps Script webhook dispatch\nfetch(APPS_SCRIPT_URL, {\n  method: 'POST',\n  headers: { 'Content-Type': 'text/plain;charset=utf-8' },\n  body: JSON.stringify(bookingPayload)\n});`,
    },
    python: {
      title: "ZERO-DEPENDENCY PYTHON QA SUITE",
      desc: "Self-contained Python 3 stdlib web servers and CLI apps engineered with strict state-transition validation, role-based access control (RBAC), SHA-256 input verification, and 40+ automated unittest checks.",
      tags: ["#Python3", "#stdlibOnly", "#RBAC", "#unittest"],
      label: "BACKEND & QA VERIFICATION",
      nodes: [
        {
          step: "01",
          name: "http.server",
          detail: "Dual Web UI + CLI execution mode",
        },
        {
          step: "02",
          name: "RBAC Guard",
          detail: "recruiter vs viewer transition rules",
        },
        {
          step: "03",
          name: "QA Runner",
          detail: "40/40 automated unittest assertions",
        },
      ],
      code: `$ python3 -m unittest discover -s tests -v\nRan 40 tests in 0.14s — OK (Swynex 6/6, Chatbot 16/16, Stocks 18/18)`,
    },
  };

  const archTitle = document.getElementById("archTitle");
  const archDesc = document.getElementById("archDesc");
  const archTags = document.getElementById("archTags");
  const archHeaderLabel = document.getElementById("archHeaderLabel");
  const archNodes = document.getElementById("archNodes");
  const archCode = document.getElementById("archCode");
  const archReady = Boolean(
    archTitle &&
      archDesc &&
      archTags &&
      archHeaderLabel &&
      archNodes &&
      archCode,
  );

  function renderArch(key, animate) {
    if (!archReady) return;
    const d = archData[key];
    if (!d) return;
    archTitle.textContent = d.title;
    archDesc.textContent = d.desc;
    archHeaderLabel.textContent = d.label;
    archTags.innerHTML = d.tags.map((t) => `<span>${t}</span>`).join("");
    archNodes.innerHTML = d.nodes
      .map(
        (n) => `
      <div class="p-4 rounded-xl border border-theme bg-white/[0.02] hover:border-lime-400/50 transition-colors">
        <span class="font-mono text-[10px] text-lime-400">${n.step}</span>
        <p class="mt-1 font-semibold text-xs text-main">${n.name}</p>
        <p class="mt-1 text-[11px] text-sub">${n.detail}</p>
      </div>
    `,
      )
      .join("");
    archCode.textContent = d.code;
    if (animate) {
      [archTitle, archDesc, archNodes, archCode].forEach((el) => {
        el.classList.remove("arch-swap");
        void el.offsetWidth;
        el.classList.add("arch-swap");
      });
    }
  }
  renderArch("web3d", false);

  document.querySelectorAll(".arch-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".arch-tab").forEach((t) => {
        t.classList.remove("bg-lime-400", "text-black", "font-semibold");
        t.classList.add("border", "border-theme", "text-sub");
      });
      tab.classList.add("bg-lime-400", "text-black", "font-semibold");
      tab.classList.remove("border", "border-theme", "text-sub");
      renderArch(tab.getAttribute("data-arch"), true);
    });
  });

  // Project Case Study Modal
  const projectDetails = {
    gymnova: {
      eyebrow: "01 / 3D Web & Automation",
      title: "GYMNOVA — 3D Fitness Platform",
      summary:
        "A zero-build static gym web application hosted on GitHub Pages featuring a Three.js r128 3D centerpiece, interactive member tools, and serverless Google Sheets booking automation.",
      problem:
        "Static fitness websites typically cannot capture bookings or send automated membership reminders without paying for a backend server.",
      architecture:
        "Zero-build HTML/CSS/JS + Tailwind CSS + Three.js r128 frontend connected to a CORS-safe Google Apps Script doPost(e) webhook and Google Sheets backend, plus BMI calculator, 3-step Goal Quiz, and Member Hub.",
      outcome:
        "Deployed free on GitHub Pages with automated 8:00 AM (Asia/Karachi) daily email summaries and 1-click wa.me WhatsApp expiry reminders at zero server cost.",
      highlights: [
        "Interactive 3D Hero centerpiece with dark/light theme persistence in localStorage.",
        "Built-in BMI calculator, 3-step Goal Quiz, Member Hub drawer, and coaches syllabus modal.",
        "Google Apps Script doPost(e) webhook stores bookings live with an 8:00 AM Asia/Karachi daily email report and 1-click wa.me expiry reminders.",
        "Membership tiers: Standard, Performance, and Elite Coaching.",
      ],
      links: [
        {
          label: "Open Live Site",
          href: "https://tariq-jameel-2024.github.io/gymnova/",
        },
      ],
    },
    venture: {
      eyebrow: "02 / Full-Stack Travel App",
      title: "VENTURE PAKISTAN — Travel with Tariq",
      summary:
        "A full-stack travel planning application built to help travelers explore Pakistan destinations like Hunza Valley with transparent cost estimation and guided booking.",
      problem:
        "Travelers planning northern Pakistan group trips struggle to compare routes, calculate shared budgets, and hand off bookings cleanly.",
      architecture:
        "React 19, TypeScript, Tailwind CSS v4, and PostgreSQL/Supabase with interactive destination filtering, group trip cost estimator, Sigma AI travel concierge, and direct WhatsApp booking handoff.",
      outcome:
        "Fast, responsive trip planner (Dark/Light mode) enabling instant group budget estimates and streamlined inquiry handoff for destinations like Hunza Valley.",
      highlights: [
        "Built with React 19, TypeScript, Tailwind CSS v4, Lucide React, and PostgreSQL/Supabase.",
        "Interactive trip filter/builder bar and group trip cost estimator.",
        "Guided booking workflow with WhatsApp handoff and Sigma AI travel concierge.",
        "Dual dark/light theme with high-contrast hero typography.",
      ],
      links: [
        {
          label: "Open Live Site",
          href: "https://tariq-jameel-2024.github.io/venture-pakistan/",
        },
      ],
    },
    xsypher: {
      eyebrow: "03 / Cybersecurity Editorial",
      title: "XSYPHER — Cybersecurity & Tech Platform",
      summary:
        "Co-founded editorial platform publishing timely breakdowns of critical CVEs, threat intelligence, and technology trends.",
      problem:
        "Deep-dive engineering, cloud infrastructure, and cybersecurity (CVE) coverage requires a distraction-free, readable dark-theme editorial platform.",
      architecture:
        "Structured technical publishing workflow and dark-theme web experience tailored for long-form systems architecture, threat intelligence, and AI benchmark articles.",
      outcome:
        "Live independent technology publication (xsypher.com) operated as Co-Founder & Editor-in-Chief.",
      highlights: [
        "Co-founder & editorial contributor covering real-world vulnerabilities and defense.",
        "Distinct dark editorial interface accented with crimson highlights and cyber-themed banners.",
        "Focuses on clear, technical, and actionable reporting for security learners and practitioners.",
      ],
      links: [
        { label: "Visit xSypher.com", href: "https://xsypher.com" },
        {
          label: "Connect on LinkedIn",
          href: "https://www.linkedin.com/in/tariq-jameel-dev",
        },
      ],
    },
    lifecare: {
      eyebrow: "05 / Occupational Health & Safety",
      title: "LIFECARE ACADEMY — OHS CONSULTANCY",
      summary:
        "LifeCare Academy is an occupational health and safety consultancy and approved training center built with Next.js, TypeScript, HTML, CSS, JavaScript, and Vercel.",
      problem:
        "Safety training candidates needed one structured platform to explore international certifications (OTHM, IOSH, OSHA, AOSH, NEBOSH IGC) and book consultations without friction.",
      architecture:
        "Next.js + TypeScript frontend deployed on Vercel featuring a structured course catalog, Dark/Light theme toggle, admission inquiry workflow, and quick WhatsApp/email contact channels.",
      outcome:
        "Production consultancy platform showcasing 8 core safety programs, 15+ years expertise, and 1,000+ learners trained with clean mobile and desktop conversion flows.",
      highlights: [
        "Approved safety programs covering OTHM, IOSH, OSHA, AOSH, NEBOSH IGC, plus First Aid and ISO assets.",
        "Highlights 15+ years of expertise, 8 core programs, 1,000+ learners trained, and 24/7 support channels.",
        "Includes dark/light theme, Apply for Admission, Browse Courses, Book a Consultation, and quick phone, email, and WhatsApp contact options.",
        "Deployed on Vercel with a Next.js-based TypeScript implementation.",
      ],
      links: [
        { label: "Open Live Site", href: "https://lifecareacademy.vercel.app" },
        {
          label: "View GitHub Repo",
          href: "https://github.com/tariq-jameel-2024/lifecareacademy",
        },
      ],
    },
    examMarks: {
      eyebrow: "06 / Smart Academic Insights",
      title: "EXAM MARKS CALCULATOR",
      summary:
        "Calculate your marks, percentage, average, grade, and overall performance instantly.",
      problem:
        "Students often calculate subject totals, percentages, averages, and letter grades manually across calculators or spreadsheets, which is slow and error-prone.",
      architecture:
        "Lightweight static web utility deployed on GitHub Pages for instant browser-side calculation of marks, percentage, average, grade, and overall performance with zero backend latency.",
      outcome:
        "Live, accessible online tool (tariq-jameel-2024.github.io/exam-marks-calculator) delivering immediate academic performance insights from any desktop or mobile browser.",
      highlights: [
        "Instant browser-side calculation of marks, percentage, average, grade, and overall performance.",
        "Lightweight static deployment on GitHub Pages with zero backend latency.",
        "Accessible online utility designed for desktop and mobile browsers.",
      ],
      links: [
        {
          label: "Live Site",
          href: "https://tariq-jameel-2024.github.io/exam-marks-calculator/",
        },
        {
          label: "GitHub Repo",
          href: "https://github.com/tariq-jameel-2024/exam-marks-calculator",
        },
      ],
    },
    pythonSuite: {
      eyebrow: "04 / Swynex & CodeAlpha Internships",
      title: "ZERO-DEPENDENCY PYTHON ENGINEERING SUITE",
      summary:
        "Four production-grade Python 3 applications built using only the Python standard library with comprehensive automated unittest coverage.",
      highlights: [
        "Swynex Task 04 Recruitment Demo: RBAC (recruiter/viewer), SHA-256 input verification, strict open→pending→closed transitions, 6/6 tests.",
        "CodeAlpha Stock Portfolio Tracker: Dual Dark/Light Web UI + CLI, CSV/TXT export, 18/18 unittest checks.",
        "CodeAlpha Basic Rule-Based Chatbot: Dual Web UI + CLI with 16/16 passing tests.",
        "CodeAlpha Hangman Game: Modular zero-dependency CLI game with input validation.",
      ],
      links: [
        {
          label: "Swynex Recruitment Repo",
          href: "https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo",
        },
        {
          label: "Stock Tracker Repo",
          href: "https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker",
        },
        {
          label: "Chatbot Repo",
          href: "https://github.com/tariq-jameel-2024/CodeAlpha_BasicChatbot",
        },
      ],
    },
  };

  const modal = document.getElementById("projectModal");
  const closeModalBtn = document.getElementById("closeProjectModal");
  let modalLastFocused = null;

  function openModal(id, trigger) {
    const p = projectDetails[id];
    if (!p || !modal) return;
    document.getElementById("modalEyebrow").textContent = p.eyebrow;
    document.getElementById("modalTitle").textContent = p.title;
    document.getElementById("modalSummary").textContent = p.summary;
    const caseStudyWrap = document.getElementById("modalCaseStudy");
    const caseStudyList = document.getElementById("modalCaseStudyList");
    const caseStudyRows = [
      { label: "Problem", value: p.problem },
      { label: "Architecture & Decisions", value: p.architecture },
      { label: "Outcome", value: p.outcome },
    ].filter((item) => item.value);
    if (caseStudyRows.length) {
      caseStudyWrap.classList.remove("hidden");
      caseStudyList.innerHTML = caseStudyRows
        .map(
          (item) => `
        <div class="rounded-xl border border-theme surface-secondary p-4">
          <dt class="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-400">${item.label}</dt>
          <dd class="mt-1.5 text-sm text-sub leading-relaxed break-words">${item.value}</dd>
        </div>`,
        )
        .join("");
    } else {
      caseStudyWrap.classList.add("hidden");
      caseStudyList.innerHTML = "";
    }
    document.getElementById("modalHighlights").innerHTML = p.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");
    document.getElementById("modalActions").innerHTML = p.links
      .map(
        (l) =>
          `<a href="${l.href}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">${l.label} ↗</a>`,
      )
      .join("");
    const wasHidden = modal.classList.contains("hidden");
    if (wasHidden) {
      const active = document.activeElement;
      modalLastFocused =
        trigger &&
        typeof trigger.matches === "function" &&
        trigger.matches(
          'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
          ? trigger
          : active instanceof HTMLElement
            ? active
            : null;
    }
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    syncScrollLock();
    closeModalBtn.focus();
  }
  function closeModal() {
    if (!modal || modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    syncScrollLock();
    if (modalLastFocused && typeof modalLastFocused.focus === "function") {
      modalLastFocused.focus();
    }
    modalLastFocused = null;
  }
  if (modal && closeModalBtn) {
    document.querySelectorAll("[data-project-id]").forEach((el) => {
      el.addEventListener("click", () =>
        openModal(el.getAttribute("data-project-id"), el),
      );
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openModal(el.getAttribute("data-project-id"), el);
          }
        });
      }
    });
    closeModalBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Contact form via Web3Forms
  const WEB3FORMS_ACCESS_KEY = "26eec367-d934-43bf-a456-820d2f6b3c1c";
  const CONTACT_EMAIL = "jameeltariq014@gmail.com";

  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const contactSubmit = document.getElementById("contactSubmit");
  const contactSubmitLabel = document.getElementById("contactSubmitLabel");

  if (contactForm && formFeedback && contactSubmit && contactSubmitLabel) {
  function setContactFeedback(message, type) {
    formFeedback.textContent = "";
    formFeedback.className = "text-xs text-rose-400";
    formFeedback.classList.remove("hidden");

    if (type === "success") {
      formFeedback.className = "text-xs text-lime-400";
    } else if (type === "notice") {
      formFeedback.className = "text-xs text-amber-400";
    }

    formFeedback.innerHTML = message;
  }

  function mailtoFallback(name, email, project, message) {
    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${project} — from ${name}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject Type: ${project}\n\n${message}`,
    );
    return `<a href="mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}" class="underline underline-offset-2 hover:opacity-80">Open email fallback</a>`;
  }

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const project = document.getElementById("contactProject").value;
    const message = document.getElementById("contactMessage").value.trim();
    const botcheck =
      contactForm.querySelector('[name="botcheck"]')?.checked || false;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      setContactFeedback(
        "Please enter your name using at least 2 characters.",
        "error",
      );
      return;
    }
    if (!emailPattern.test(email)) {
      setContactFeedback("Please enter a valid email address.", "error");
      return;
    }
    if (message.length < 10) {
      setContactFeedback(
        "Please enter a message with at least 10 characters.",
        "error",
      );
      return;
    }

    if (WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setContactFeedback(
        `The contact form is not configured yet. ${mailtoFallback(name, email, project, message)} to send this inquiry directly to ${CONTACT_EMAIL}.`,
        "notice",
      );
      return;
    }

    contactSubmit.disabled = true;
    contactSubmitLabel.textContent = "Sending...";
    setContactFeedback("Sending your message...", "notice");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio Inquiry: ${project} — from ${name}`,
          from_name: name,
          name,
          email,
          project_type: project,
          message,
          botcheck,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success === true) {
        contactForm.reset();
        setContactFeedback(
          "Message sent successfully. Thank you for reaching out!",
          "success",
        );
      } else {
        setContactFeedback(
          `Your message was not sent. ${mailtoFallback(name, email, project, message)} to send it directly.`,
          "error",
        );
      }
    } catch (_error) {
      setContactFeedback(
        `Your message was not sent because a network or connection error occurred. ${mailtoFallback(name, email, project, message)} to try again.`,
        "error",
      );
    } finally {
      contactSubmit.disabled = false;
      contactSubmitLabel.textContent = "Send Message";
    }
  });
  }

  // Download CV availability guard
  const toast = document.getElementById("toast");
  function showToastNotice(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("hidden");
    clearTimeout(window.__cvToastTimer);
    window.__cvToastTimer = setTimeout(
      () => toast.classList.add("hidden"),
      5000,
    );
  }

  document.querySelectorAll(".download-cv-btn").forEach((button) => {
    button.addEventListener("click", async (event) => {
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
      } catch (_error) {
        showToastNotice(
          "CV PDF coming soon — please reach out via Contact or LinkedIn for my latest resume.",
        );
      }
    });
  });

  // Ask TJ AI Drawer
  const aiLauncher = document.getElementById("aiLauncher");
  const aiDrawer = document.getElementById("aiDrawer");
  const closeAiDrawer = document.getElementById("closeAiDrawer");
  const openAiFromIntro = document.getElementById("openAiFromIntro");
  const aiMessages = document.getElementById("aiMessages");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");

  let aiLastFocused = null;
  let scrollLocked = false;

  function syncScrollLock() {
    const modalOpen = Boolean(modal) && !modal.classList.contains("hidden");
    const drawerOpen =
      Boolean(aiDrawer) && aiDrawer.classList.contains("is-open");
    const shouldLock = modalOpen || drawerOpen;
    if (shouldLock === scrollLocked) return;
    scrollLocked = shouldLock;
    document.body.style.overflow = shouldLock ? "hidden" : "";
  }

  function trapFocus(container, event) {
    const focusable = Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter(
      (el) =>
        !el.hasAttribute("hidden") &&
        el.getAttribute("aria-hidden") !== "true" &&
        el.offsetParent !== null,
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (!container.contains(active)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function toggleAi(forceOpen, opener) {
    const wasOpen = aiDrawer.classList.contains("is-open");
    const shouldOpen =
      typeof forceOpen === "boolean" ? forceOpen : !wasOpen;
    if (shouldOpen) {
      if (!wasOpen) {
        const active = document.activeElement;
        aiLastFocused =
          opener instanceof HTMLElement
            ? opener
            : active instanceof HTMLElement
              ? active
              : null;
      }
      aiDrawer.classList.remove("hidden");
      aiDrawer.classList.add("is-open");
      aiLauncher.setAttribute("aria-expanded", "true");
      syncScrollLock();
      aiInput.focus();
    } else {
      if (!wasOpen) return;
      aiDrawer.classList.remove("is-open");
      aiDrawer.classList.add("hidden");
      aiLauncher.setAttribute("aria-expanded", "false");
      syncScrollLock();
      if (aiLastFocused && typeof aiLastFocused.focus === "function") {
        aiLastFocused.focus();
      }
      aiLastFocused = null;
    }
  }
  if (aiLauncher && aiDrawer && closeAiDrawer) {
    aiLauncher.addEventListener("click", () =>
      toggleAi(undefined, aiLauncher),
    );
    closeAiDrawer.addEventListener("click", () => toggleAi(false));
    if (openAiFromIntro) {
      openAiFromIntro.addEventListener("click", () =>
        toggleAi(true, openAiFromIntro),
      );
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (modal && !modal.classList.contains("hidden")) {
          closeModal();
        } else if (aiDrawer.classList.contains("is-open")) {
          toggleAi(false);
        }
        return;
      }
      if (event.key !== "Tab") return;
      if (modal && !modal.classList.contains("hidden")) {
        trapFocus(modal, event);
      } else if (aiDrawer.classList.contains("is-open")) {
        trapFocus(aiDrawer, event);
      }
    });
  }

  const TARIQ_PROFILE = {
    identity: {
      name: "Tariq Jameel",
      role: "Software Developer & Computer Engineer",
      email: "jameeltariq014@gmail.com",
      location: "Peshawar / Tehsil Barawal, Upper Dir, Pakistan",
      environment: "Kali Linux (primary) & Windows 10",
      tools: "VS Code, Antigravity IDE, Repomix, Git & GitHub",
      design:
        "Dark-mode minimalist, 3D animated web experiences, clean zero-build engineering",
    },
    education: {
      degree: "BS Computer Engineering",
      summary: "BS in Computer Engineering from CECOS University, Peshawar.",
      university: "CECOS University, Peshawar",
    },
    links: {
      github: "https://github.com/tariq-jameel-2024",
      linkedin: "https://www.linkedin.com/in/tariq-jameel-dev",
      xsypher: "https://xsypher.com",
      gymnova: "https://tariq-jameel-2024.github.io/gymnova/",
      examMarks:
        "https://tariq-jameel-2024.github.io/exam-marks-calculator/",
      examMarksGithub:
        "https://github.com/tariq-jameel-2024/exam-marks-calculator",
      swynex:
        "https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo",
      chatbot: "https://github.com/tariq-jameel-2024/CodeAlpha_BasicChatbot",
      stock:
        "https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker",
      lifecare: "https://lifecareacademy.vercel.app",
      lifecareGithub: "https://github.com/tariq-jameel-2024/lifecareacademy",
    },
    stack: {
      frontend:
        "HTML5, CSS3, JavaScript, TypeScript, React 19, Next.js, Tailwind CSS, Three.js r128, Lucide Icons",
      backend:
        "Python 3 standard library (http.server, csv, json, unittest), FastAPI; PostgreSQL; Supabase",
      automation:
        "Google Apps Script doPost(e) webhooks, Google Sheets, 8:00 AM Asia/Karachi email digests, wa.me handoffs",
      security: "Kali Linux, SHA-256 input verification, RBAC, CVE research",
      deployment: "Vercel, GitHub Pages",
    },
    tests: { total: "40/40", swynex: "6/6", chatbot: "16/16", stock: "18/18" },
  };

  const AI_INTENTS = {
    greeting: [
      "hello",
      "hi",
      "hey",
      "salam",
      "assalam",
      "naam kya hai",
      "kaun ho",
    ],
    bio: [
      "about",
      "bio",
      "who is tariq",
      "naam",
      "background",
      "profile",
      "tareef",
    ],
    education: [
      "education",
      "degree",
      "university",
      "cecos",
      "semester",
      "taleem",
      "parhta",
    ],
    location: [
      "location",
      "where",
      "peshawar",
      "upper dir",
      "barawal",
      "kahan",
      "rehte",
    ],
    skills: [
      "skills",
      "skill",
      "stack",
      "technology",
      "tech",
      "tools",
      "languages",
      "kaam",
    ],
    projects: [
      "projects",
      "project",
      "portfolio work",
      "built",
      "banao",
      "projects batao",
      "kaam batao",
    ],
    gymnova: ["gymnova", "gym", "bmi", "fitness"],
    venture: ["venture pakistan", "travel with tariq", "hunza", "travel app"],
    xsypher: ["xsypher", "cybersecurity", "cve", "threat intelligence"],
    examMarks: [
      "exam marks",
      "exam marks calculator",
      "marks calculator",
      "percentage calculator",
      "grade calculator",
      "academic insights",
      "exam calculator",
      "exam",
      "marks",
      "percentage",
      "grade",
    ],
    portfolio: [
      "tariq-portfolio",
      "personal portfolio",
      "this website",
      "3d portfolio",
      "website",
    ],
    internships: ["internships", "internship", "intern", "saqafat"],
    swynex: ["swynex", "recruitment demo", "rbac", "sha-256"],
    codealpha: [
      "codealpha",
      "hangman",
      "chatbot",
      "stock tracker",
      "stock portfolio",
    ],
    tests: [
      "tests",
      "unit test",
      "unittest",
      "40/40",
      "16/16",
      "18/18",
      "qa",
      "verification",
    ],
    automation: [
      "automation",
      "apps script",
      "google sheets",
      "webhook",
      "whatsapp",
      "wa.me",
      "daily digest",
    ],
    security: ["kali", "linux", "windows", "security", "os"],
    lifecare: [
      "lifecare",
      "life care",
      "safety",
      "nebosh",
      "iosh",
      "osha",
      "othm",
      "aosh",
    ],
    hire: ["hire", "hiring", "freelance", "available", "role", "job", "naukri"],
    email: ["email", "email address", "mail", "e-mail", "jameeltariq014"],
    contact: [
      "contact",
      "links",
      "github",
      "linkedin",
      "reach",
      "rabta",
      "sampark",
      "direct",
    ],
    missing: [
      "phone",
      "mobile",
      "number",
      "gpa",
      "cgpa",
      "salary",
      "price",
      "pricing",
      "certificate id",
      "certificateid",
      "completion date",
      "issue date",
      "whatsapp number",
    ],
  };

  function isRomanUrdu(text) {
    return /\b(naam|kya|hai|batao|batayein|bataein|bataiye|kaise|kaisa|mere|mujhe|kahan|rehte|taleem|rabta|sampark|ka|ki|mein|karein|dikhao|bana)\b/i.test(
      text,
    );
  }

  function scoreIntents(query) {
    const normalized = query.toLowerCase();
    const scores = {};
    Object.entries(AI_INTENTS).forEach(([intent, words]) => {
      scores[intent] = words.reduce((score, word) => {
        const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const matches = word.includes(" ")
          ? normalized.includes(word)
          : new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(normalized);
        return score + (matches ? (word.includes(" ") ? 5 : 3) : 0);
      }, 0);
    });

    const entityBoosts = {
      gymnova: ["gymnova"],
      venture: ["venture pakistan", "travel with tariq"],
      xsypher: ["xsypher"],
      examMarks: [
        "exam marks",
        "marks calculator",
        "percentage calculator",
        "grade calculator",
      ],
      portfolio: ["tariq-portfolio", "personal 3d portfolio", "this website"],
      swynex: ["swynex"],
      codealpha: ["codealpha"],
      lifecare: [
        "lifecare",
        "life care",
        "safety",
        "nebosh",
        "iosh",
        "osha",
        "othm",
        "aosh",
      ],
      tests: ["40/40", "16/16", "18/18", "unittest"],
    };
    Object.entries(entityBoosts).forEach(([intent, words]) => {
      words.forEach((word) => {
        if (normalized.includes(word)) scores[intent] += 12;
      });
    });

    if (
      /\b(gpa|cgpa|phone|mobile|salary|price|pricing|certificate id|completion date|issue date|whatsapp number)\b/.test(
        normalized,
      )
    )
      scores.missing += 12;
    return scores;
  }

  function extLink(href, label) {
    const external = href.startsWith("http");
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${href}"${target} class="text-lime-400 underline underline-offset-2 hover:text-lime-300">${label}</a>`;
  }

  function getAiReply(query) {
    const scores = scoreIntents(query);
    const roman = isRomanUrdu(query);
    let intent = "fallback";
    let bestScore = 0;
    Object.entries(scores).forEach(([name, score]) => {
      if (score > bestScore) {
        bestScore = score;
        intent = name;
      }
    });

    if (intent === "missing" && bestScore > 0) {
      return roman
        ? `Tariq ki ${/email|phone|number|mobile|whatsapp/i.test(query) ? "email/phone/WhatsApp" : /gpa|cgpa/i.test(query) ? "GPA/CGPA" : /certificate id|issue date|completion date/i.test(query) ? "Certificate ID/completion date" : "woh private/salary"} publicly listed nahi hai. ${extLink("contact.html", "Contact form")} ya ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")} se rabta karein.`
        : `That personal detail isn't listed publicly. Please use the ${extLink("contact.html", "Contact form")}, ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}, or ${extLink(TARIQ_PROFILE.links.github, "GitHub")} for verified contact or profile information.`;
    }

    const english = {
      greeting: `Hi. I'm TJ AI, Tariq Jameel's portfolio assistant. Ask me about his projects, education, internships, stack, or contact links.`,
      bio: `<strong>Tariq Jameel</strong> is a Computer Engineer, Full-Stack Developer, and Co-Founder & Editor-in-Chief of <strong>xSypher</strong>. He is based in ${TARIQ_PROFILE.identity.location}.`,
      education: `<strong>${TARIQ_PROFILE.education.summary}</strong>`,
      location: `Tariq is based in <strong>${TARIQ_PROFILE.identity.location}</strong>. His primary work environment is Kali Linux and Windows 10.`,
      skills: `<strong>Frontend:</strong> ${TARIQ_PROFILE.stack.frontend}.<br><strong>Backend & data:</strong> ${TARIQ_PROFILE.stack.backend}.<br><strong>Automation:</strong> ${TARIQ_PROFILE.stack.automation}.<br><strong>Security:</strong> ${TARIQ_PROFILE.stack.security}.<br><strong>Deployment:</strong> ${TARIQ_PROFILE.stack.deployment}.`,
      projects: `Tariq's flagship work includes <strong>Gymnova</strong>, <strong>Venture Pakistan</strong>, <strong>LifeCare Academy</strong>, <strong>xSypher</strong>, <strong>Exam Marks Calculator</strong>, and this <strong>personal 3D portfolio</strong>.`,
      lifecare: `<strong>LifeCare Academy</strong> is an occupational health and safety consultancy and approved training center built with Next.js, TypeScript, HTML, CSS, JavaScript, and Vercel. It showcases OTHM, IOSH, OSHA, AOSH, NEBOSH IGC, First Aid and ISO-related programs, with 15+ years expertise, 8 core programs, 1,000+ learners trained, and 24/7 support channels.<br>${extLink(TARIQ_PROFILE.links.lifecare, "Open LifeCare Academy")} · ${extLink(TARIQ_PROFILE.links.lifecareGithub, "GitHub Repository")}`,
      gymnova: `<strong>Gymnova</strong> is a zero-build 3D fitness platform using HTML, CSS, JavaScript, Tailwind CDN, and Three.js r128. It includes BMI tools, Goal Quiz, Member Hub, coaches modal, FAQ, WhatsApp simulator, membership tiers, and Apps Script + Google Sheets booking automation.<br>${extLink(TARIQ_PROFILE.links.gymnova, "Open Gymnova")}`,
      venture: `<strong>Venture Pakistan (“Travel with Tariq”)</strong> is a React 19, TypeScript, Tailwind CSS v4, Lucide React, PostgreSQL/Supabase travel app for Hunza and other destinations. It includes trip planning, cost estimation, WhatsApp handoff, themes, and Sigma AI.<br>${extLink("https://tariq-jameel-2024.github.io/venture-pakistan/", "Open Venture Pakistan")}`,
      xsypher: `<strong>xSypher</strong> is a co-founded cybersecurity and technology editorial platform covering critical CVEs, threat intelligence, and technology topics.<br>${extLink(TARIQ_PROFILE.links.xsypher, "Visit xSypher")}`,
      examMarks: `<strong>Exam Marks Calculator</strong> is a lightweight static web utility hosted on GitHub Pages that calculates marks, percentage, average, grade, and overall performance instantly in the browser with zero backend latency.<br>${extLink(TARIQ_PROFILE.links.examMarks, "Open Exam Marks Calculator")} · ${extLink(TARIQ_PROFILE.links.examMarksGithub, "GitHub Repository")}`,
      portfolio: `This <strong>tariq-portfolio</strong> is a zero-build dark-mode site built with modular HTML, CSS, JS, canvas effects, Three.js, a red scroll progress bar, and TJ AI.`,
      internships: `Tariq completed a <strong>Full-Stack Development Internship at Swynex Technologies</strong> and a <strong>Python Programming Internship at CodeAlpha</strong>.`,
      swynex: `<strong>Swynex Task 04 Recruitment Demo</strong> is a zero-dependency Python 3 stdlib portal with SHA-256 input verification, strict open → pending → closed validation, RBAC, and <strong>6/6 unittest checks</strong>.<br>${extLink(TARIQ_PROFILE.links.swynex, "View Swynex repository")}`,
      codealpha: `<strong>CodeAlpha Python Programming tasks:</strong><br>• Hangman Game (modular Python)<br>• Rule-Based Chatbot (Web/CLI) — <strong>16/16 tests</strong><br>• Stock Portfolio Tracker (Web/CLI, CSV/TXT) — <strong>18/18 tests</strong><br>${extLink(TARIQ_PROFILE.links.chatbot, "Chatbot repo")} · ${extLink(TARIQ_PROFILE.links.stock, "Stock Tracker repo")}`,
      tests: `Tariq's verified Python unittest total is <strong>40/40</strong>: Swynex <strong>6/6</strong>, Chatbot <strong>16/16</strong>, and Stock Tracker <strong>18/18</strong>.`,
      automation: `Tariq builds Google Apps Script <code>doPost(e)</code> webhooks, Google Sheets workflows, 8:00 AM <strong>Asia/Karachi</strong> email digests, offline <code>localStorage</code> fallbacks, and <code>wa.me</code> handoffs.`,
      security: `Tariq works with <strong>Kali Linux</strong> as the primary OS and Windows 10, alongside SHA-256 verification, RBAC, CVE research, VS Code, Antigravity IDE, Repomix, Git, and GitHub.`,
      hire: `Tariq is available for <strong>freelance work and engineering roles</strong> involving full-stack development, 3D web experiences, Python automation, or security-focused editorial work. ${extLink("contact.html", "Use the Contact form")}`,
      email: `Email Tariq at ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}.`,
      contact: `Use the ${extLink("contact.html", "Contact form")}, email ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}, visit ${extLink(TARIQ_PROFILE.links.github, "GitHub")}, or connect on ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}.`,
      fallback: `I can answer about Tariq's <strong>profile, education, location, skills, projects, internships, unit tests, automation, security setup, hiring, or links</strong>. Try: “What projects has Tariq built?”`,
    };

    const romanUrdu = {
      greeting: `Assalam-o-Alaikum. Main TJ AI hoon, Tariq Jameel ka portfolio assistant. Aap projects, education, internships, skills, ya contact ke bare mein pooch sakte hain.`,
      bio: `<strong>Tariq Jameel</strong> Computer Engineer, Full-Stack Developer, aur <strong>xSypher</strong> ke Co-Founder & Editor-in-Chief hain. Unka base <strong>${TARIQ_PROFILE.identity.location}</strong> hai.`,
      education: `<strong>${TARIQ_PROFILE.education.summary}</strong>`,
      location: `Tariq <strong>${TARIQ_PROFILE.identity.location}</strong> se hain. Unka primary work environment Kali Linux aur Windows 10 hai.`,
      skills: `Tariq ki skills frontend, Python backend, PostgreSQL/Supabase, Three.js, automation aur security mein hain. Frontend: HTML, CSS, JavaScript, TypeScript, React 19, Next.js, Tailwind CSS, Three.js. Backend: Python 3 standard library, FastAPI, PostgreSQL, Supabase. Automation: Google Apps Script, Google Sheets, email digests. Security: Kali Linux, SHA-256, RBAC. Deployment: Vercel, GitHub Pages.`,
      projects: `Tariq ke flagship projects <strong>Gymnova</strong>, <strong>Venture Pakistan</strong>, <strong>LifeCare Academy</strong>, <strong>xSypher</strong>, <strong>Exam Marks Calculator</strong>, aur <strong>Personal 3D Portfolio</strong> hain.`,
      lifecare: `<strong>LifeCare Academy</strong> occupational health aur safety consultancy/training center hai, jo Next.js, TypeScript, HTML, CSS, JavaScript aur Vercel par bana hai. Is mein OTHM, IOSH, OSHA, AOSH, NEBOSH IGC, First Aid aur ISO assets cover hain.<br>${extLink(TARIQ_PROFILE.links.lifecare, "LifeCare live site")} · ${extLink(TARIQ_PROFILE.links.lifecareGithub, "GitHub repo")}`,
      gymnova: `<strong>Gymnova</strong> 3D gym platform hai, jis mein BMI, Goal Quiz, Member Hub, booking automation aur membership tiers hain. ${extLink(TARIQ_PROFILE.links.gymnova, "Gymnova live site")}`,
      venture: `<strong>Venture Pakistan</strong> React 19, TypeScript, Tailwind CSS v4, Supabase aur travel planning features ke saath bana app hai, including Hunza trip planning aur cost estimation. ${extLink("https://tariq-jameel-2024.github.io/venture-pakistan/", "Venture Pakistan live site")}`,
      xsypher: `<strong>xSypher</strong> ek co-founded cybersecurity editorial platform hai jo critical CVEs aur threat intelligence cover karta hai. ${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")}`,
      examMarks: `<strong>Exam Marks Calculator</strong> ek lightweight static web utility hai jo GitHub Pages par hosted hai aur browser mein marks, percentage, average, grade, aur overall performance instantly calculate karta hai, zero backend latency ke saath.<br>${extLink(TARIQ_PROFILE.links.examMarks, "Exam Marks Calculator live site")} · ${extLink(TARIQ_PROFILE.links.examMarksGithub, "GitHub repo")}`,
      portfolio: `Ye <strong>tariq-portfolio</strong> zero-build, dark-mode portfolio hai jo Three.js, canvas effects, red progress bar, aur TJ AI use karta hai.`,
      internships: `Tariq ne <strong>Swynex Technologies</strong> aur <strong>CodeAlpha</strong> mein verified software/Python internships ki hain.`,
      swynex: `Swynex ka <strong>Task 04 Recruitment Demo</strong> Python stdlib portal hai, with RBAC, SHA-256 verification, aur <strong>6/6 unittest checks</strong>. ${extLink(TARIQ_PROFILE.links.swynex, "Swynex repo")}`,
      codealpha: `CodeAlpha mein Hangman, Rule-Based Chatbot (16/16 tests), aur Stock Portfolio Tracker (18/18 tests) banaye gaye. ${extLink(TARIQ_PROFILE.links.chatbot, "Chatbot repo")} · ${extLink(TARIQ_PROFILE.links.stock, "Stock Tracker repo")}`,
      tests: `Verified Python unittest result <strong>40/40</strong> hai: Swynex 6/6, Chatbot 16/16, Stock Tracker 18/18.`,
      automation: `Tariq Google Apps Script webhooks, Google Sheets, 8:00 AM Asia/Karachi digests, localStorage fallback, aur wa.me handoffs use karta hai.`,
      security: `Tariq <strong>Kali Linux</strong> aur Windows 10 use karta hai, saath mein SHA-256, RBAC, CVE research, Git aur GitHub.`,
      hire: `Tariq freelance work aur engineering roles ke liye available hai, khaas tor par full-stack, 3D web, Python automation, aur security-focused kaam ke liye. ${extLink("contact.html", "Contact form")}`,
      email: `Tariq ko email karein: ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}.`,
      contact: `Tariq se rabta ${extLink("contact.html", "Contact form")}, email ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}, ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}, ya ${extLink(TARIQ_PROFILE.links.github, "GitHub")} ke through kiya ja sakta hai.`,
      fallback: `Main Tariq ki profile, education, location, skills, projects, internships, tests, automation, security, hiring, aur links ke bare mein madad kar sakta hoon. “Projects batao” likhein.`,
    };

    return roman
      ? romanUrdu[intent] || romanUrdu.fallback
      : english[intent] || english.fallback;
  }
  function appendMessage(text, isUser) {
    const div = document.createElement("div");
    div.className = isUser
      ? "p-3 rounded-xl bg-lime-400 text-black ml-8 font-medium"
      : "p-3 rounded-xl bg-white/5 border border-theme text-main mr-4";
    if (isUser) div.textContent = text;
    else div.innerHTML = text;
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }
  function appendTypingIndicator() {
    const div = document.createElement("div");
    div.className =
      "ai-typing p-3 rounded-xl bg-white/5 border border-theme text-main mr-4";
    div.setAttribute("aria-label", "TJ AI is typing");
    div.innerHTML = "<span></span><span></span><span></span>";
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return div;
  }
  function handleAiQuery(q) {
    const trimmed = q.trim();
    if (!trimmed) return;
    appendMessage(trimmed, true);
    const typing = appendTypingIndicator();
    const delay = 250 + Math.floor(Math.random() * 101);
    setTimeout(() => {
      typing.remove();
      appendMessage(getAiReply(trimmed), false);
    }, delay);
  }
  if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleAiQuery(aiInput.value);
      aiInput.value = "";
    });
  }
  document.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () =>
      handleAiQuery(chip.getAttribute("data-q")),
    );
  });
  const clearAiChat = document.getElementById("clearAiChat");
  if (clearAiChat) {
    clearAiChat.addEventListener("click", () => {
      aiMessages.replaceChildren();
      const welcome = document.createElement("div");
      welcome.className =
        "p-3 rounded-xl bg-white/5 border border-theme text-main";
      welcome.textContent =
        "Salam! I'm TJ AI. Ask me about Tariq Jameel's projects, internships, skills, education, or contact links.";
      aiMessages.appendChild(welcome);
      aiInput.value = "";
      aiInput.focus();
    });
  }

  // Interactive credential / certification flip cards (About page)
  document.querySelectorAll(".cred-card").forEach((card) => {
    const flip = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", flipped ? "true" : "false");
    };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        flip();
      }
    });
    card.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (event) => event.stopPropagation());
    });
  });
})();
