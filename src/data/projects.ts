// Project case-study content, migrated 1:1 from the projectDetails object in
// the original js/main.js (eyebrows, copy, highlights and links unchanged).

export type ProjectDetail = {
  eyebrow: string;
  title: string;
  summary: string;
  problem?: string;
  architecture?: string;
  outcome?: string;
  highlights: string[];
  links: Array<{ label: string; href: string }>;
};

export const projectDetails: Record<string, ProjectDetail> = {
  xsypher: {
    eyebrow: "01 / Full-Stack & Platform Engineering",
    title: "XSYPHER — INDEPENDENT TECH & SECURITY PUBLICATION",
    summary:
      "Co-architected and engineered the full-stack newsroom and technical publishing platform (xSypher), cutting self-hosted PostgreSQL + PgBouncer query latency from 914ms to 2ms p95, integrating Cloudflare R2 media delivery, and automating structured RSS/SEO pipelines.",
    problem:
      "Deep-dive engineering, cloud, and CVE coverage needed a fast, readable publishing platform that could handle technical long-form content without generic CMS bloat.",
    architecture:
      "Full-stack newsroom built with Next.js/TypeScript, self-hosted PostgreSQL + PgBouncer, Dockerized services, Cloudflare R2 media delivery, and automated structured RSS/SEO publishing pipelines.",
    outcome:
      "Reduced PostgreSQL + PgBouncer query latency from 914ms to 2ms p95 and runs as a live independent publication at xSypher with automated technical content delivery.",
    highlights: [
      "Co-Founder & Platform Architect for xSypher — independent technology and security publication platform.",
      "Optimized self-hosted PostgreSQL + PgBouncer query latency from 914ms to 2ms p95.",
      "Integrated Cloudflare R2 media delivery and automated structured RSS/SEO pipelines.",
      "Full-stack production engineering with Next.js, TypeScript, PostgreSQL, Docker, and PgBouncer.",
    ],
    links: [
      { label: "Visit xSypher ↗", href: "https://xsypher.com" },
      { label: "Read Dispatches", href: "/publications" },
    ],
  },
  syscallaegis: {
    eyebrow: "02 / Cybersecurity & Systems Engineering",
    title: "SYSCALLAEGIS LABS — LINUX KERNEL TELEMETRY & RUNTIME DEFENSE SUITE",
    summary:
      "Open-source Linux kernel telemetry and Python runtime defense suite (@syscall-aegis) built for reproducible defensive security engineering — 6 defensive CLI modules, 8 hands-on labs, and 100% offline local execution with zero outbound telemetry.",
    problem:
      "Defensive security teams need reproducible, local-first Linux telemetry and runtime hardening workflows — but most examples leak telemetry, skip isolation controls, or cannot be audited end to end.",
    architecture:
      "SyscallAegis Labs ships 6 defensive CLI tool modules (aegis-probe.py, container-aegis.py, proc-snapshot.py, plus audit replay, SSH brute-force guard, and runtime rule verification) and 8 hands-on defensive lab environments covering eBPF/BCC execve tracing, Docker least-privilege hardening, /proc live forensics, seccomp allowlisting, and Falco/Trivy workflows.",
    outcome:
      "A reproducible defensive engineering baseline with 100% offline local execution, zero outbound telemetry, and built-in PII/token redaction — documented publicly and verifiable through local CLI workflows.",
    highlights: [
      "6 defensive CLI modules: aegis-probe.py, container-aegis.py, proc-snapshot.py, audit replay, SSH brute-force guard, and runtime rule verification.",
      "8 reproducible labs: eBPF/BCC execve tracing, Docker least-privilege hardening, /proc live forensics, seccomp allowlisting, and Falco/Trivy workflows.",
      "100% offline local execution with zero outbound telemetry and built-in PII/token redaction for safe evidence handling.",
      "Open-source Python/Linux suite under @syscall-aegis focused on practical, auditable defensive security engineering.",
    ],
    links: [
      {
        label: "Live Docs / Demo",
        href: "https://syscall-aegis.github.io/syscallaegis-labs/",
      },
      {
        label: "syscallaegis-labs Repo",
        href: "https://github.com/syscall-aegis/syscallaegis-labs",
      },
    ],
  },
  gymnova: {
    eyebrow: "04 / 3D Web & Automation",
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
    eyebrow: "03 / Full-Stack Travel App",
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
  lifecare: {
    eyebrow: "02 / Occupational Health & Safety",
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
        label: "lifecareacademy Repo",
        href: "https://github.com/tariq-jameel-2024/lifecareacademy",
      },
    ],
  },
  pythonSuite: {
    eyebrow: "05 / Swynex & CodeAlpha Internships",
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
        label: "swynex-task04-recruitment-demo Repo",
        href: "https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo",
      },
      {
        label: "CodeAlpha_StockPortfolioTracker",
        href: "https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker",
      },
      {
        label: "CodeAlpha_BasicChatbot",
        href: "https://github.com/tariq-jameel-2024/CodeAlpha_BasicChatbot",
      },
    ],
  },
};
