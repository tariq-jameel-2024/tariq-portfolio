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
