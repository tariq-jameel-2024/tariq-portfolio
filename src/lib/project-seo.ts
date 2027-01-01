// Per-project SEO metadata and supporting content for /projects/[slug].
// Keys mirror projectDetails in src/data/projects.ts.

export type ProjectSeo = {
  name: string;
  metaTitle: string;
  metaDescription: string;
  ogSubtitle: string;
  tags: string[];
  preview?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

export const PROJECT_SEO: Record<string, ProjectSeo> = {
  xsypher: {
    name: "xSypher",
    metaTitle:
      "xSypher Case Study — Tariq Jameel | Full-Stack Publishing Platform",
    metaDescription:
      "xSypher case study by Tariq Jameel — Next.js publishing platform with self-hosted PostgreSQL and PgBouncer, cutting query latency from 914ms to 2ms p95.",
    ogSubtitle:
      "Full-stack publishing platform with self-hosted PostgreSQL, PgBouncer, and Cloudflare R2",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "PgBouncer",
      "Cloudflare R2",
      "SEO / RSS",
    ],
    preview: {
      src: "/assets/images/project-xsypher.webp",
      width: 960,
      height: 540,
      alt: "xSypher homepage preview — independent technology and security publication platform",
    },
  },
  syscallaegis: {
    name: "SyscallAegis Labs",
    metaTitle:
      "SyscallAegis Labs Case Study — Tariq Jameel | Linux Security Suite",
    metaDescription:
      "SyscallAegis Labs case study by Tariq Jameel — open-source Linux kernel telemetry and Python defense suite with 6 CLI modules, 8 labs, and zero telemetry.",
    ogSubtitle:
      "Open-source Linux kernel telemetry and Python runtime defense suite with zero outbound telemetry",
    tags: [
      "Python",
      "Linux Kernel / eBPF",
      "Docker",
      "Seccomp",
      "Falco & Trivy",
      "DFIR",
    ],
    preview: {
      src: "/assets/images/project-syscallaegis.webp",
      width: 960,
      height: 540,
      alt: "SyscallAegis Labs preview — Linux kernel telemetry and runtime defense suite",
    },
  },
  lifecare: {
    name: "LifeCare Academy",
    metaTitle:
      "LifeCare Academy Case Study — Tariq Jameel | OHS Consultancy Platform",
    metaDescription:
      "LifeCare Academy case study by Tariq Jameel — Next.js and TypeScript OHS consultancy platform covering OTHM, IOSH, OSHA, AOSH, and NEBOSH IGC programs.",
    ogSubtitle:
      "Next.js and TypeScript occupational health and safety consultancy platform",
    tags: ["Next.js", "TypeScript", "HTML / CSS / JS", "Vercel"],
    preview: {
      src: "/assets/images/project-lifecare.webp",
      width: 960,
      height: 540,
      alt: "LifeCare Academy preview — occupational health and safety consultancy homepage",
    },
  },
  venture: {
    name: "Venture Pakistan",
    metaTitle:
      "Venture Pakistan Case Study — Tariq Jameel | Travel Planning App",
    metaDescription:
      "Venture Pakistan case study by Tariq Jameel — React 19 and Supabase travel planner with group cost estimator, Sigma AI concierge, and WhatsApp booking handoff.",
    ogSubtitle:
      "React 19 and Supabase trip planner with cost estimator and WhatsApp booking handoff",
    tags: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "PostgreSQL / Supabase",
    ],
    preview: {
      src: "/assets/images/project-venture.webp",
      width: 960,
      height: 540,
      alt: "Venture Pakistan preview — northern Pakistan travel planner with group cost estimator",
    },
  },
  gymnova: {
    name: "Gymnova",
    metaTitle:
      "Gymnova Case Study — Tariq Jameel | 3D Fitness Platform",
    metaDescription:
      "Gymnova case study by Tariq Jameel — Three.js 3D fitness platform on GitHub Pages with BMI calculator, Goal Quiz, Member Hub, and Sheets booking automation.",
    ogSubtitle:
      "Three.js 3D fitness platform on GitHub Pages with Google Sheets booking automation",
    tags: [
      "Three.js r128",
      "Tailwind CSS",
      "Apps Script Webhook",
      "GitHub Pages",
    ],
    preview: {
      src: "/assets/images/project-gymnova.webp",
      width: 960,
      height: 540,
      alt: "Gymnova preview — 3D fitness and coaching platform interface",
    },
  },
  pythonSuite: {
    name: "Python Engineering Suite",
    metaTitle:
      "Python Suite Case Study — Tariq Jameel | Swynex & CodeAlpha",
    metaDescription:
      "Python suite case study by Tariq Jameel — four zero-dependency Python 3 apps with RBAC, SHA-256 checks, dual web and CLI modes, and 40 passing unittests.",
    ogSubtitle:
      "Four zero-dependency Python 3 applications with 40/40 passing unittests",
    tags: [
      "Python 3 stdlib",
      "http.server",
      "40/40 unittest",
      "RBAC & SHA-256",
    ],
  },
};
