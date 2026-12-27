import { PUBLICATIONS } from "./publications";
import { projectDetails } from "@/data/projects";

export type SearchCategory =
  | "Publication"
  | "Project"
  | "About"
  | "Experience"
  | "Service"
  | "Contact";

export type SearchItem = {
  id: string;
  title: string;
  description: string;
  href: string;
  category: SearchCategory;
  keywords: string;
  external?: boolean;
  download?: string;
  action?: "ask-ai";
};

const STATIC_ITEMS: SearchItem[] = [
  // About & Bio
  {
    id: "about-bio",
    title: "About Tariq Jameel",
    description:
      "Computer Engineer specializing in Full-Stack Product Engineering and Linux & AI Systems Security — based in Peshawar, Pakistan.",
    href: "/about",
    category: "About",
    keywords:
      "about bio tariq jameel profile computer engineer peshawar pakistan full-stack product engineering linux ai systems security defensive security xsypher syscallaegis",
  },
  {
    id: "about-education",
    title: "Education — CECOS University",
    description:
      "BS Computer Engineering at CECOS University, Peshawar (In Progress — Expected Graduation 2028).",
    href: "/about",
    category: "About",
    keywords:
      "education cecos university peshawar bs computer engineering degree graduation 2028 student",
  },
  {
    id: "about-xsypher-role",
    title: "Co-Founder & Editor-in-Chief at xSypher",
    description:
      "Leads xSypher, an independent technology and security publication covering AI, cybersecurity, cloud, and hardware.",
    href: "/about",
    category: "About",
    keywords:
      "xsypher co-founder editor-in-chief editorial publication technology security ai cybersecurity cloud hardware writing",
  },
  {
    id: "about-syscallaegis",
    title: "SyscallAegis Labs",
    description:
      "Founder of SyscallAegis Labs — open-source Linux kernel telemetry and Python runtime defense suite.",
    href: "/about",
    category: "About",
    keywords:
      "syscallaegis labs linux kernel telemetry python runtime defense security syscall ebpf proc forensics founder",
  },
  {
    id: "about-skills",
    title: "Skills & Tech Stack",
    description:
      "Python, Next.js, React, TypeScript, Linux, Docker, cybersecurity, Three.js, FastAPI, PostgreSQL, and more.",
    href: "/about",
    category: "About",
    keywords:
      "skills tech stack python next.js nextjs react typescript linux docker cybersecurity security three.js fastapi postgresql supabase tailwind git github",
  },

  // Experience
  {
    id: "exp-syscallaegis",
    title: "Founder & Lead Developer — SyscallAegis Labs",
    description:
      "Open-source Linux kernel telemetry and Python runtime defense suite with 6 CLI modules and 8 reproducible labs.",
    href: "/experience",
    category: "Experience",
    keywords:
      "experience syscallaegis labs founder lead developer linux python security runtime defense telemetry",
  },
  {
    id: "exp-xsypher",
    title: "Co-Founder & Editor-in-Chief — xSypher",
    description:
      "Independent technology and security publication. Deep-dive engineering audits and dispatches.",
    href: "/experience",
    category: "Experience",
    keywords:
      "experience xsypher co-founder editor in chief publication editorial technology security",
  },
  {
    id: "exp-swynex",
    title: "Full-Stack Development Intern — Swynex Technologies",
    description:
      "Built a zero-dependency Python recruitment demo with RBAC, SHA-256 verification, and 6/6 unittest checks.",
    href: "/experience",
    category: "Experience",
    keywords:
      "experience internship swynex technologies full-stack python rbac sha-256 recruitment unittest",
  },
  {
    id: "exp-codealpha",
    title: "Python Programming Intern — CodeAlpha",
    description:
      "Delivered modular Python projects including Stock Portfolio Tracker (18/18 tests) and Rule-Based Chatbot (16/16 tests).",
    href: "/experience",
    category: "Experience",
    keywords:
      "experience internship codealpha python programming chatbot stock portfolio tracker unittest hangman",
  },
  {
    id: "exp-cecos",
    title: "BS Computer Engineering — CECOS University",
    description:
      "CECOS University of Information Technology and Emerging Sciences, Peshawar (Expected 2028).",
    href: "/experience",
    category: "Experience",
    keywords:
      "education cecos university computer engineering bs peshawar degree 2028",
  },

  // Services
  {
    id: "service-fullstack",
    title: "Full-Stack Web Development",
    description:
      "Production-grade web apps with Next.js, React, TypeScript, Tailwind, and modern backend integrations.",
    href: "/services",
    category: "Service",
    keywords:
      "service full-stack web development next.js react typescript tailwind frontend backend website app",
  },
  {
    id: "service-python",
    title: "Python Automation & Tooling",
    description:
      "Zero-dependency Python scripts, CLI tools, automation workflows, and tested stdlib-first utilities.",
    href: "/services",
    category: "Service",
    keywords:
      "service python automation tooling scripts cli stdlib unittest bots workflow",
  },
  {
    id: "service-security",
    title: "Linux & Defensive Security Engineering",
    description:
      "Linux telemetry, runtime defense, hardening workflows, and security-focused engineering inspired by SyscallAegis Labs.",
    href: "/services",
    category: "Service",
    keywords:
      "service linux defensive security cybersecurity telemetry runtime defense hardening syscallaegis docker seccomp",
  },
  {
    id: "service-3d",
    title: "3D & Interactive Web Experiences",
    description:
      "Immersive Three.js interfaces, animated product sites, and polished interactive frontends.",
    href: "/services",
    category: "Service",
    keywords:
      "service 3d interactive web three.js animation immersive frontend ui",
  },

  // Contact & Quick Actions
  {
    id: "contact-email",
    title: "Email Tariq Jameel",
    description: "tariqjameel@xsypher.com",
    href: "mailto:tariqjameel@xsypher.com",
    category: "Contact",
    keywords: "contact email mail tariqjameel@xsypher.com message hire",
    external: true,
  },
  {
    id: "contact-github",
    title: "GitHub Profile",
    description: "github.com/tariq-jameel-2024",
    href: "https://github.com/tariq-jameel-2024",
    category: "Contact",
    keywords: "contact github profile code repositories open source",
    external: true,
  },
  {
    id: "contact-linkedin",
    title: "LinkedIn Profile",
    description: "linkedin.com/in/tariq-jameel-dev",
    href: "https://www.linkedin.com/in/tariq-jameel-dev",
    category: "Contact",
    keywords: "contact linkedin profile professional network hire connect",
    external: true,
  },
  {
    id: "contact-page",
    title: "Contact Page",
    description: "Send a message, view availability, or reach out directly.",
    href: "/contact",
    category: "Contact",
    keywords: "contact page form message hire freelance availability reach out",
  },
  {
    id: "action-cv",
    title: "Download CV",
    description: "Download Tariq Jameel's resume (PDF).",
    href: "/assets/docs/Tariq-Jameel-CV.pdf",
    category: "Contact",
    keywords: "download cv resume pdf curriculum vitae",
    download: "Tariq-Jameel-CV.pdf",
  },
  {
    id: "action-ask-ai",
    title: "Ask TJ AI",
    description: "Open the TJ AI assistant for questions about Tariq's work.",
    href: "#ask-tj-ai",
    category: "Contact",
    keywords: "ask tj ai assistant chatbot help question",
    action: "ask-ai",
  },
];

function buildProjectItems(): SearchItem[] {
  return Object.entries(projectDetails).map(([key, project]) => {
    const liveLink = project.links.find((l) =>
      /live|demo|visit|open/i.test(l.label),
    );
    return {
      id: `project-${key}`,
      title: project.title,
      description: project.summary,
      href: liveLink?.href ?? project.links[0]?.href ?? "/projects",
      category: "Project" as const,
      keywords: [
        "project",
        key,
        project.eyebrow,
        project.title,
        project.summary,
        ...(project.highlights ?? []),
      ]
        .join(" ")
        .toLowerCase(),
      external: Boolean((liveLink?.href ?? project.links[0]?.href ?? "").startsWith("http")),
    };
  });
}

function buildPublicationItems(): SearchItem[] {
  return PUBLICATIONS.map((post) => ({
    id: `pub-${post.url}`,
    title: post.title,
    description: post.description,
    href: post.url,
    category: "Publication" as const,
    keywords: [
      "publication",
      "article",
      "blog",
      "xsypher",
      "dispatch",
      post.title,
      post.description,
      post.category,
      post.section,
    ]
      .join(" ")
      .toLowerCase(),
    external: true,
  }));
}

export function getSearchItems(): SearchItem[] {
  return [...buildPublicationItems(), ...buildProjectItems(), ...STATIC_ITEMS];
}

export const SEARCH_ITEMS: SearchItem[] = getSearchItems();

export function searchItems(query: string, items: SearchItem[] = SEARCH_ITEMS): SearchItem[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return items;

  const scored = items
    .map((item) => {
      const haystack =
        `${item.title} ${item.description} ${item.keywords} ${item.category}`.toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (item.title.toLowerCase().includes(token)) score += 6;
        if (item.description.toLowerCase().includes(token)) score += 3;
        if (item.keywords.toLowerCase().includes(token)) score += 2;
        if (item.category.toLowerCase().includes(token)) score += 2;
        // word boundary bonus
        const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (new RegExp(`(^|[^a-z0-9])${escaped}`, "i").test(haystack)) score += 1;
      }
      const allMatch = tokens.every((token) => haystack.includes(token));
      return { item, score: allMatch ? score : 0 };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));

  return scored.map((entry) => entry.item);
}

export const CATEGORY_ORDER: SearchCategory[] = [
  "Publication",
  "Project",
  "About",
  "Experience",
  "Service",
  "Contact",
];
