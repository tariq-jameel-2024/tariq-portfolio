import { PUBLICATIONS, formatPublicationDate } from "./publications";

// TJ AI knowledge base and intent matching, migrated 1:1 from js/main.js.
// Replies are trusted, authored constants rendered through a restricted
// rich-text renderer (no dangerouslySetInnerHTML, no user input echoed).

const PUBLICATION_COUNT = PUBLICATIONS.length;

const LATEST_PUBLICATIONS_PREVIEW = PUBLICATIONS.slice(0, 3);
const LATEST_PUBLICATIONS_PREVIEW_EN = LATEST_PUBLICATIONS_PREVIEW.map(
  (post, index) =>
    `${index + 1}. <strong>${post.title}</strong> <span class="text-sub">(${formatPublicationDate(post.publishedAt)})</span>`,
).join("<br>");
const LATEST_PUBLICATIONS_PREVIEW_UR = LATEST_PUBLICATIONS_PREVIEW_EN;

export const TARIQ_PROFILE = {
  identity: {
    name: "Tariq Jameel",
    role: "Computer Engineer",
    email: "tariqjameel@xsypher.com",
    location: "Peshawar / Tehsil Barawal, Upper Dir, Pakistan",
    environment: "Kali Linux (primary) & Windows 10",
    tools: "VS Code, Antigravity IDE, Repomix, Git & GitHub",
    design:
      "Dark-mode minimalist, 3D animated web experiences, clean zero-build engineering",
  },
  education: {
    degree: "BS Computer Engineering",
    summary:
      "BS in Computer Engineering (In Progress — Expected Graduation: 2028) from CECOS University, Peshawar.",
    university: "CECOS University, Peshawar",
  },
  links: {
    cv: "/assets/docs/Tariq-Jameel-CV.pdf",
    github: "https://github.com/tariq-jameel-2024",
    linkedin: "https://www.linkedin.com/in/tariq-jameel-dev",
    xsypher: "https://xsypher.com",
    publications: "/publications",
    gymnova: "https://tariq-jameel-2024.github.io/gymnova/",
    venture: "https://tariq-jameel-2024.github.io/venture-pakistan/",
    syscallaegis: "https://syscall-aegis.github.io/syscallaegis-labs/",
    syscallaegisDocs: "https://syscall-aegis.github.io/syscallaegis-labs/",
    syscallaegisRepo: "https://github.com/syscall-aegis/syscallaegis-labs",
    syscallaegisOrg: "https://github.com/syscall-aegis",
    swynex: "https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo",
    chatbot: "https://github.com/tariq-jameel-2024/CodeAlpha_BasicChatbot",
    stock: "https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker",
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
    security:
      "Linux Internals, Host & Syscall Telemetry, Python Defensive Tooling, Container Security, GitHub Actions CI, Kali Linux, SHA-256 input verification, RBAC, CVE research",
    deployment: "Vercel, GitHub Pages",
  },
  tests: { total: "40/40", swynex: "6/6", chatbot: "16/16", stock: "18/18" },
} as const;

const AI_INTENTS: Record<string, string[]> = {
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
  syscallaegis: [
    "syscallaegis",
    "syscallaegis labs",
    "syscall-aegis",
    "syscall aegis",
    "aegis-probe",
    "aegis probe",
    "container-aegis",
    "proc-snapshot",
    "host telemetry",
    "runtime telemetry",
    "syscall telemetry",
    "runtime security",
    "runtime defense",
    "defensive labs",
    "audit replay",
    "ssh brute",
    "brute force",
  ],
  gymnova: ["gymnova", "gym", "bmi", "fitness"],
  venture: ["venture pakistan", "travel with tariq", "hunza", "travel app"],
  xsypher: ["xsypher"],
  publications: [
    "publications",
    "publication",
    "articles",
    "article",
    "writings",
    "writing",
    "written",
    "published",
    "publishing",
    "publish",
    "editor-in-chief",
    "editor in chief",
    "editor",
    "editorial",
    "dispatches",
    "dispatch",
    "blogs",
    "blog",
    "essays",
    "likhai",
    "likha",
    "likhe",
    "likhte",
    "mazmoon",
    "mazameen",
    "tahreer",
    "tahrir",
  ],
  security: [
    "security",
    "cybersecurity",
    "cyber security",
    "cyber",
    "cve",
    "threat intelligence",
    "threat intel",
    "hardening",
    "container security",
    "docker",
    "seccomp",
    "falco",
    "trivy",
    "dfir",
    "forensics",
    "redaction",
    "defensive",
    "privilege escalation",
  ],
  linux: [
    "linux",
    "kali",
    "unix",
    "kernel",
    "procfs",
    "syscall",
    "ebpf",
    "bcc",
    "windows",
  ],
  python: ["python", "python3", "python 3", "stdlib", "scripting", "fastapi"],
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
  lifecare: ["lifecare", "life care", "safety", "nebosh", "iosh", "osha", "othm", "aosh"],
  hire: ["hire", "hiring", "freelance", "available", "role", "job", "naukri"],
  email: ["email", "email address", "mail", "e-mail", "tariqjameel"],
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
  cv: ["cv", "resume", "curriculum vitae", "download cv"],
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

function isRomanUrdu(text: string): boolean {
  return /\b(naam|kya|hai|hain|batao|batayein|bataein|bataiye|kaise|kaisa|mere|mujhe|kahan|rehte|taleem|rabta|sampark|ka|ki|ke|mein|karein|karta|karte|dikhao|bana|likha|likhai|likhe|likhte|likhta|likhti|mazmoon|mazameen|tahreer|parhein|padhein)\b/i.test(
    text,
  );
}

function scoreIntents(query: string): Record<string, number> {
  const normalized = query.toLowerCase();
  const scores: Record<string, number> = {};
  Object.entries(AI_INTENTS).forEach(([intent, words]) => {
    scores[intent] = words.reduce((score, word) => {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const matches = word.includes(" ")
        ? normalized.includes(word)
        : new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(normalized);
      return score + (matches ? (word.includes(" ") ? 5 : 3) : 0);
    }, 0);
  });

  const entityBoosts: Record<string, string[]> = {
    gymnova: ["gymnova"],
    venture: ["venture pakistan", "travel with tariq"],
    xsypher: ["xsypher"],
    publications: [
      "publications",
      "publication",
      "articles",
      "article",
      "writings",
      "writing",
      "editor",
      "editorial",
      "dispatches",
      "authored",
      "likhai",
      "mazmoon",
      "tahreer",
    ],
    syscallaegis: [
      "syscallaegis",
      "syscall-aegis",
      "syscall aegis",
      "aegis-probe",
      "aegis probe",
      "container-aegis",
      "proc-snapshot",
      "host telemetry",
      "runtime telemetry",
      "syscall telemetry",
      "audit replay",
      "brute force",
    ],
    security: ["cybersecurity", "security", "docker", "seccomp", "falco", "trivy", "dfir", "forensics"],
    linux: ["linux", "kali", "ebpf", "kernel"],
    python: ["python"],
    portfolio: ["tariq-portfolio", "personal 3d portfolio", "this website"],
    swynex: ["swynex"],
    codealpha: ["codealpha"],
    lifecare: ["lifecare", "life care", "safety", "nebosh", "iosh", "osha", "othm", "aosh"],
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

function extLink(href: string, label: string): string {
  const external = href.startsWith("http");
  const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
  return `<a href="${href}"${target}>${label}</a>`;
}

function cvLink(label: string): string {
  return `<a href="${TARIQ_PROFILE.links.cv}" download="Tariq-Jameel-CV.pdf" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

const OTHER_FLAGSHIP_EN =
  "<strong>SyscallAegis Labs</strong> (6 defensive CLI modules, 8 reproducible labs, 100% offline local execution, zero outbound telemetry), <strong>Venture Pakistan</strong>, <strong>Gymnova</strong>, <strong>LifeCare Academy</strong>, and the <strong>Zero-Dependency Python Suite</strong>";
const FLAGSHIP_EN = `<strong>xSypher</strong> (co-architected full-stack newsroom/platform: Next.js, TypeScript, PostgreSQL, Docker, PgBouncer, Cloudflare R2, SEO/RSS; 914ms→2ms p95), ${OTHER_FLAGSHIP_EN}`;

const OTHER_FLAGSHIP_UR =
  "<strong>SyscallAegis Labs</strong> (6 defensive CLI modules, 8 reproducible labs, 100% offline local execution, zero outbound telemetry), <strong>Venture Pakistan</strong>, <strong>Gymnova</strong>, <strong>LifeCare Academy</strong>, aur <strong>Zero-Dependency Python Suite</strong>";
const FLAGSHIP_UR = `<strong>xSypher</strong> (co-architected full-stack newsroom/platform: Next.js, TypeScript, PostgreSQL, Docker, PgBouncer, Cloudflare R2, SEO/RSS; 914ms→2ms p95), ${OTHER_FLAGSHIP_UR}`;

export function getAiReply(query: string): string {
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
      ? `Tariq ki ${/email|phone|number|mobile|whatsapp/i.test(query) ? "email/phone/WhatsApp" : /gpa|cgpa/i.test(query) ? "GPA/CGPA" : /certificate id|issue date|completion date/i.test(query) ? "Certificate ID/completion date" : "woh private/salary"} publicly listed nahi hai. ${extLink("/contact", "Contact form")} ya ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")} se rabta karein.`
      : `That personal detail isn't listed publicly. Please use the ${extLink("/contact", "Contact form")}, ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}, or ${extLink(TARIQ_PROFILE.links.github, "GitHub")} for verified contact or profile information.`;
  }

  const english: Record<string, string> = {
    greeting: `Hi. I'm TJ AI, Tariq Jameel's portfolio assistant. Tariq is a <strong>Computer Engineer</strong> and <strong>Full-Stack Software Developer</strong> — <strong>Linux & AI Systems Security</strong> · <strong>Co-Founder & Editor-in-Chief at xSypher</strong> (${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")}) · <strong>Creator of SyscallAegis Labs</strong>. Ask me about xSypher, SyscallAegis Labs, projects, education, internships, tech stack, or contact links.`,
    bio: `<strong>Tariq Jameel</strong> is a <strong>Computer Engineer</strong> and <strong>Full-Stack Software Developer</strong> specializing in <strong>Linux & AI Systems Security</strong> (Next.js 16, React 19, TypeScript, Three.js, Python, Linux). He is <strong>Co-Founder & Editor-in-Chief at xSypher</strong> (${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")}) and <strong>Creator of SyscallAegis Labs</strong>. He builds self-hosted PostgreSQL + Docker + PgBouncer backends and cloud infrastructure. He is based in ${TARIQ_PROFILE.identity.location}. ${extLink(TARIQ_PROFILE.links.publications, "Browse his publications")} · ${extLink(TARIQ_PROFILE.links.xsypher, "Visit xSypher")}.`,
    education: `<strong>${TARIQ_PROFILE.education.summary}</strong>`,
    location: `Tariq is based in <strong>${TARIQ_PROFILE.identity.location}</strong>. His primary work environment is Kali Linux and Windows 10, where he builds full-stack products and Linux/Python defensive security tooling.`,
    skills: `<strong>Frontend & 3D:</strong> ${TARIQ_PROFILE.stack.frontend}.<br><strong>Backend & data:</strong> ${TARIQ_PROFILE.stack.backend}.<br><strong>Automation:</strong> ${TARIQ_PROFILE.stack.automation}.<br><strong>Security & DevOps:</strong> ${TARIQ_PROFILE.stack.security}.<br><strong>Deployment:</strong> ${TARIQ_PROFILE.stack.deployment}.<br><strong>Flagship work:</strong> ${FLAGSHIP_EN}.`,
    projects: `Tariq's top flagship engineering builds are <strong>xSypher</strong> and <strong>SyscallAegis Labs</strong>. <strong>xSypher</strong> (#1) is the independent tech &amp; security publication platform he co-architected and engineered (Next.js, TypeScript, PostgreSQL, Docker, PgBouncer, Cloudflare R2, RSS/SEO), cutting self-hosted PostgreSQL + PgBouncer query latency from 914ms to 2ms p95. <strong>SyscallAegis Labs</strong> (#2) is an open-source Linux kernel telemetry and Python runtime defense suite (<span class="text-main">@syscall-aegis</span>) with 6 defensive CLI modules and 8 reproducible labs, 100% offline with zero outbound telemetry. Also: <strong>Venture Pakistan</strong>, <strong>Gymnova</strong>, <strong>LifeCare Academy</strong>, the <strong>Zero-Dependency Python Suite</strong> (40/40 unittest checks), and this <strong>personal 3D portfolio</strong>.<br>${extLink(TARIQ_PROFILE.links.xsypher, "Visit xSypher")} · ${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    syscallaegis: `<strong>SyscallAegis Labs</strong> is an open-source Linux kernel telemetry and Python runtime defense suite (<strong>@syscall-aegis</strong>) built for reproducible defensive security engineering. It ships <strong>6 defensive CLI tool modules</strong> — <code>aegis-probe.py</code>, <code>container-aegis.py</code>, <code>proc-snapshot.py</code>, plus audit replay, SSH brute-force guard, and runtime rule verification — and <strong>8 hands-on defensive lab environments</strong> covering eBPF/BCC <code>execve</code> tracing, Docker least-privilege hardening, /proc live forensics, seccomp allowlisting, and Falco/Trivy workflows. It enforces <strong>100% offline local execution</strong> with zero outbound telemetry and built-in PII/token redaction.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}<br><strong>Other flagship work:</strong> ${OTHER_FLAGSHIP_EN}.`,
    lifecare: `<strong>LifeCare Academy</strong> is an occupational health and safety consultancy and approved training center built with Next.js, TypeScript, HTML, CSS, JavaScript, and Vercel. It showcases OTHM, IOSH, OSHA, AOSH, NEBOSH IGC, First Aid and ISO-related programs, with 15+ years expertise, 8 core programs, 1,000+ learners trained, and 24/7 support channels.<br>${extLink(TARIQ_PROFILE.links.lifecare, "Open LifeCare Academy")} · ${extLink(TARIQ_PROFILE.links.lifecareGithub, "syscallaegis-labs Repo")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_EN}.`,
    gymnova: `<strong>Gymnova</strong> is a zero-build 3D fitness platform using HTML, CSS, JavaScript, Tailwind CDN, and Three.js r128. It includes BMI tools, Goal Quiz, Member Hub, coaches modal, FAQ, WhatsApp simulator, membership tiers, and Apps Script + Google Sheets booking automation.<br>${extLink(TARIQ_PROFILE.links.gymnova, "Open Gymnova")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_EN}.`,
    venture: `<strong>Venture Pakistan (“Travel with Tariq”)</strong> is a React 19, TypeScript, Tailwind CSS v4, Lucide React, PostgreSQL/Supabase travel app for Hunza and other destinations. It includes trip planning, cost estimation, WhatsApp handoff, themes, and Sigma AI.<br>${extLink(TARIQ_PROFILE.links.venture, "Open Venture Pakistan")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_EN}.`,
    xsypher: `<strong>xSypher</strong> is an independent technology and security publication co-architected by <strong>Tariq Jameel</strong> as <strong>Co-Founder & Editor-in-Chief</strong>. He authors deep-dive engineering audits across AI systems, cybersecurity, cloud infrastructure, and hardware.<br><br><strong>Latest 3 dispatches:</strong><br>${LATEST_PUBLICATIONS_PREVIEW_EN}<br><br>${extLink(TARIQ_PROFILE.links.publications, "Browse all publications")} · ${extLink(TARIQ_PROFILE.links.xsypher, "Visit xSypher")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_EN}.`,
    publications: `<strong>Tariq Jameel</strong> is <strong>Co-Founder & Editor-in-Chief at xSypher</strong> — an <strong>Independent Technology & Security Publication</strong> covering AI Systems, Cybersecurity, Cloud & Infra, and Hardware & Systems. He has authored <strong>${PUBLICATION_COUNT} dispatches</strong>.<br><br><strong>Latest 3 dispatches:</strong><br>${LATEST_PUBLICATIONS_PREVIEW_EN}<br><br>Browse all ${PUBLICATION_COUNT} dispatches on the ${extLink(TARIQ_PROFILE.links.publications, "Publications page")} or read every issue at ${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")}.`,
    security: `<strong>Security & Linux focus:</strong> Tariq combines Linux & AI Systems Security with full-stack product engineering. His flagship security work is <strong>SyscallAegis Labs</strong> — an open-source Linux kernel telemetry and Python runtime defense suite with 6 defensive CLI modules (<code>aegis-probe.py</code>, <code>container-aegis.py</code>, <code>proc-snapshot.py</code>, audit replay, SSH brute-force guard, runtime rule verification) and 8 reproducible labs (eBPF/BCC execve tracing, Docker least-privilege hardening, /proc forensics, seccomp allowlisting, Falco/Trivy). It runs 100% offline with zero outbound telemetry and built-in PII/token redaction.<br><strong>Across the portfolio:</strong> ${FLAGSHIP_EN}.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    linux: `<strong>Linux is core to Tariq's stack:</strong> Kali Linux is his primary OS alongside Windows 10, and he builds Linux kernel telemetry / runtime defense tooling such as <strong>SyscallAegis Labs</strong> — 6 defensive CLI modules and 8 reproducible labs covering eBPF/BCC execve tracing, Docker least-privilege hardening, /proc forensics, seccomp allowlisting, and Falco/Trivy workflows, with 100% offline local execution and zero outbound telemetry.<br><strong>Alongside that:</strong> ${FLAGSHIP_EN}.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    python: `<strong>Python</strong> is central to Tariq's defensive security and backend work: <strong>SyscallAegis Labs</strong> ships 6 defensive CLI modules (<code>aegis-probe.py</code>, <code>container-aegis.py</code>, <code>proc-snapshot.py</code>, audit replay, SSH brute-force guard, runtime rule verification) for Linux kernel telemetry and runtime defense, with 8 reproducible labs, 100% offline local execution, zero outbound telemetry, and built-in PII/token redaction. The <strong>Zero-Dependency Python Suite</strong> adds 40/40 unittest-verified stdlib tools.<br><strong>Broader flagship portfolio:</strong> ${FLAGSHIP_EN}.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    portfolio: `This <strong>tariq-portfolio</strong> is a zero-build dark-mode site built with modular HTML, CSS, JS, canvas effects, Three.js, a red scroll progress bar, and TJ AI — highlighting Full-Stack Product Engineering and Linux & AI Systems Security work including <strong>SyscallAegis Labs</strong>.`,
    internships: `Tariq completed a <strong>Full-Stack Development Internship at Swynex Technologies</strong> and a <strong>Python Programming Internship at CodeAlpha</strong>.`,
    swynex: `<strong>Swynex Task 04 Recruitment Demo</strong> is a zero-dependency Python 3 stdlib portal with SHA-256 input verification, strict open → pending → closed validation, RBAC, and <strong>6/6 unittest checks</strong>.<br>${extLink(TARIQ_PROFILE.links.swynex, "View Swynex repository")}`,
    codealpha: `<strong>CodeAlpha Python Programming tasks:</strong><br>• Hangman Game (modular Python)<br>• Rule-Based Chatbot (Web/CLI) — <strong>16/16 tests</strong><br>• Stock Portfolio Tracker (Web/CLI, CSV/TXT) — <strong>18/18 tests</strong><br>${extLink(TARIQ_PROFILE.links.chatbot, "Chatbot repo")} · ${extLink(TARIQ_PROFILE.links.stock, "Stock Tracker repo")}`,
    tests: `Tariq's verified Python unittest total is <strong>40/40</strong> for the Zero-Dependency Python Suite: Swynex <strong>6/6</strong>, Chatbot <strong>16/16</strong>, and Stock Tracker <strong>18/18</strong>. <strong>SyscallAegis Labs</strong> adds automated GitHub Actions CI workflows and Python <code>unittest</code> suites validating deterministic JSON security telemetry, non-destructive probe execution, and log sanitization.`,
    automation: `Tariq builds Google Apps Script <code>doPost(e)</code> webhooks, Google Sheets workflows, 8:00 AM <strong>Asia/Karachi</strong> email digests, offline <code>localStorage</code> fallbacks, and <code>wa.me</code> handoffs.`,
    hire: `Tariq is available for <strong>freelance work and engineering roles</strong> across <strong>Full-Stack Product Engineering</strong> and <strong>Linux & AI Systems Security</strong> — including SyscallAegis-style runtime telemetry, Python tooling, 3D web experiences, or security-focused builds. ${extLink("/contact", "Use the Contact form")}`,
    email: `Email Tariq at ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}.`,
    contact: `Use the ${extLink("/contact", "Contact form")}, email ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}, visit ${extLink(TARIQ_PROFILE.links.github, "GitHub")}, explore ${extLink(TARIQ_PROFILE.links.syscallaegisOrg, "syscall-aegis on GitHub")}, or connect on ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}.`,
    cv: `You can ${cvLink("download Tariq's CV (PDF)")} — a single-page, ATS-optimized resume covering his full-stack product engineering, Linux & AI systems security work (including SyscallAegis Labs), projects, and stack.`,
    fallback: `I can answer about Tariq's <strong>profile as a Computer Engineer (Full-Stack Product Engineering & Linux/AI Systems Security), education, location, skills, projects (xSypher, SyscallAegis Labs, Venture Pakistan, Gymnova, LifeCare Academy, Python Suite), internships, unit tests, automation, security, Linux, Python, hiring, CV, or links</strong>. Try: “What projects has Tariq built?”`,
  };

  const romanUrdu: Record<string, string> = {
    greeting: `Assalam-o-Alaikum. Main TJ AI hoon, Tariq Jameel ka portfolio assistant. Tariq ek <strong>Computer Engineer</strong> aur <strong>Full-Stack Software Developer</strong> hain jo <strong>Linux & AI Systems Security</strong> mein specialize karte hain, aur <strong>Co-Founder & Editor-in-Chief at xSypher</strong> (${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")}) ke saath <strong>Creator of SyscallAegis Labs</strong> bhi hain. Aap xSypher, SyscallAegis Labs, projects, education, internships, skills, ya contact ke bare mein pooch sakte hain.`,
    bio: `<strong>Tariq Jameel</strong> ek <strong>Computer Engineer</strong> aur <strong>Full-Stack Software Developer</strong> hain jo <strong>Linux & AI Systems Security</strong> mein specialize karte hain (Next.js 16, React 19, TypeScript, Three.js, Python, Linux). Wo <strong>Co-Founder & Editor-in-Chief at xSypher</strong> (${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")}) aur <strong>Creator of SyscallAegis Labs</strong> hain. Wo self-hosted PostgreSQL + Docker + PgBouncer backends aur cloud infrastructure bhi build karte hain. Unka base <strong>${TARIQ_PROFILE.identity.location}</strong> hai. ${extLink(TARIQ_PROFILE.links.publications, "Publications dekhein")} · ${extLink(TARIQ_PROFILE.links.xsypher, "xSypher visit karein")}.`,
    education: `<strong>${TARIQ_PROFILE.education.summary}</strong>`,
    location: `Tariq <strong>${TARIQ_PROFILE.identity.location}</strong> se hain. Unka primary work environment Kali Linux aur Windows 10 hai, jahan wo full-stack products aur Linux/Python defensive security tooling banate hain.`,
    skills: `Tariq ki skills Full-Stack Product Engineering aur Linux & AI Systems Security cover karti hain. Frontend: HTML, CSS, JavaScript, TypeScript, React 19, Next.js, Tailwind CSS, Three.js. Backend: Python 3 standard library, FastAPI, PostgreSQL, Supabase. Automation: Google Apps Script, Google Sheets, email digests. Security & DevOps: Linux Internals, Host & Syscall Telemetry, Python Defensive Tooling, Container Security, GitHub Actions CI, Kali Linux, SHA-256, RBAC. Flagship work: ${FLAGSHIP_UR}.`,
    projects: `Tariq ke top flagship engineering builds <strong>xSypher</strong> aur <strong>SyscallAegis Labs</strong> hain. <strong>xSypher</strong> (#1) independent tech &amp; security publication platform hai jise unhone co-architect aur engineer kiya (Next.js, TypeScript, PostgreSQL, Docker, PgBouncer, Cloudflare R2, RSS/SEO), jahan PostgreSQL + PgBouncer latency 914ms se 2ms p95 tak optimize hui. <strong>SyscallAegis Labs</strong> (#2) open-source Linux kernel telemetry aur Python runtime defense suite hai (6 defensive CLI modules, 8 reproducible labs, 100% offline, zero outbound telemetry). Saath mein: <strong>Venture Pakistan</strong>, <strong>Gymnova</strong>, <strong>LifeCare Academy</strong>, <strong>Zero-Dependency Python Suite</strong> (40/40 unittest checks), aur <strong>Personal 3D Portfolio</strong>.<br>${extLink(TARIQ_PROFILE.links.xsypher, "Visit xSypher")} · ${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    syscallaegis: `<strong>SyscallAegis Labs</strong> ek open-source Linux kernel telemetry aur Python runtime defense suite hai (<strong>@syscall-aegis</strong>) jo reproducible defensive security engineering ke liye bana hai. Isme <strong>6 defensive CLI tool modules</strong> hain — <code>aegis-probe.py</code>, <code>container-aegis.py</code>, <code>proc-snapshot.py</code>, audit replay, SSH brute-force guard, aur runtime rule verification — aur <strong>8 hands-on defensive lab environments</strong> (eBPF/BCC <code>execve</code> tracing, Docker least-privilege hardening, /proc live forensics, seccomp allowlisting, Falco/Trivy workflows). Ye <strong>100% offline local execution</strong>, zero outbound telemetry, aur built-in PII/token redaction enforce karta hai.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}<br><strong>Other flagship work:</strong> ${OTHER_FLAGSHIP_UR}.`,
    lifecare: `<strong>LifeCare Academy</strong> occupational health aur safety consultancy/training center hai, jo Next.js, TypeScript, HTML, CSS, JavaScript aur Vercel par bana hai. Is mein OTHM, IOSH, OSHA, AOSH, NEBOSH IGC, First Aid aur ISO assets cover hain.<br>${extLink(TARIQ_PROFILE.links.lifecare, "LifeCare live site")} · ${extLink(TARIQ_PROFILE.links.lifecareGithub, "GitHub repo")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_UR}.`,
    gymnova: `<strong>Gymnova</strong> 3D gym platform hai, jis mein BMI, Goal Quiz, Member Hub, booking automation aur membership tiers hain. ${extLink(TARIQ_PROFILE.links.gymnova, "Gymnova live site")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_UR}.`,
    venture: `<strong>Venture Pakistan</strong> React 19, TypeScript, Tailwind CSS v4, Supabase aur travel planning features ke saath bana app hai, including Hunza trip planning aur cost estimation. ${extLink(TARIQ_PROFILE.links.venture, "Venture Pakistan live site")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_UR}.`,
    xsypher: `<strong>xSypher</strong> ek independent technology aur security publication hai jise <strong>Tariq Jameel</strong> ne <strong>Co-Founder & Editor-in-Chief</strong> ke taur par co-architect kiya. Wo AI systems, cybersecurity, cloud infrastructure, aur hardware par deep-dive engineering audits publish karte hain.<br><br><strong>Latest 3 dispatches:</strong><br>${LATEST_PUBLICATIONS_PREVIEW_UR}<br><br>${extLink(TARIQ_PROFILE.links.publications, "Tariq ki publications browse karein")} · ${extLink(TARIQ_PROFILE.links.xsypher, "xSypher visit karein")}<br><strong>Related flagship work:</strong> ${FLAGSHIP_UR}.`,
    publications: `<strong>Tariq Jameel</strong> <strong>Co-Founder & Editor-in-Chief at xSypher</strong> hain — ek <strong>Independent Technology & Security Publication</strong> jo AI Systems, Cybersecurity, Cloud & Infra, aur Hardware & Systems cover karti hai. Unhone <strong>${PUBLICATION_COUNT} dispatches</strong> likhe hain.<br><br><strong>Latest 3 dispatches:</strong><br>${LATEST_PUBLICATIONS_PREVIEW_UR}<br><br>Tamam ${PUBLICATION_COUNT} authored dispatches ${extLink(TARIQ_PROFILE.links.publications, "Publications page")} par browse karein ya har issue ${extLink(TARIQ_PROFILE.links.xsypher, "xSypher")} par parhein.`,
    security: `<strong>Security & Linux focus:</strong> Tariq Linux & AI Systems Security aur full-stack product engineering dono karta hai. Flagship security work <strong>SyscallAegis Labs</strong> hai — open-source Linux kernel telemetry aur Python runtime defense suite jisme 6 defensive CLI modules (<code>aegis-probe.py</code>, <code>container-aegis.py</code>, <code>proc-snapshot.py</code>, audit replay, SSH brute-force guard, runtime rule verification) aur 8 reproducible labs (eBPF/BCC execve tracing, Docker least-privilege hardening, /proc forensics, seccomp allowlisting, Falco/Trivy) hain, 100% offline local execution aur zero outbound telemetry ke saath.<br><strong>Portfolio across:</strong> ${FLAGSHIP_UR}.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    linux: `<strong>Linux Tariq ke stack ka core hai:</strong> Kali Linux unka primary OS hai (Windows 10 ke saath), aur wo Linux kernel telemetry / runtime defense tooling banate hain jaise <strong>SyscallAegis Labs</strong> — 6 defensive CLI modules aur 8 reproducible labs (eBPF/BCC execve tracing, Docker least-privilege hardening, /proc forensics, seccomp allowlisting, Falco/Trivy), 100% offline local execution aur zero outbound telemetry ke saath.<br><strong>Saath mein:</strong> ${FLAGSHIP_UR}.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    python: `<strong>Python</strong> Tariq ke defensive security aur backend ka core hai: <strong>SyscallAegis Labs</strong> 6 defensive CLI modules (<code>aegis-probe.py</code>, <code>container-aegis.py</code>, <code>proc-snapshot.py</code>, audit replay, SSH brute-force guard, runtime rule verification) ship karta hai Linux kernel telemetry aur runtime defense ke liye, 8 reproducible labs, 100% offline local execution, zero outbound telemetry, aur built-in PII/token redaction ke saath. <strong>Zero-Dependency Python Suite</strong> 40/40 unittest-verified stdlib tools add karta hai.<br><strong>Broader flagship portfolio:</strong> ${FLAGSHIP_UR}.<br>${extLink(TARIQ_PROFILE.links.syscallaegis, "SyscallAegis Labs Live Docs / Demo")} · ${extLink(TARIQ_PROFILE.links.syscallaegisRepo, "syscallaegis-labs Repo")}`,
    portfolio: `Ye <strong>tariq-portfolio</strong> zero-build, dark-mode portfolio hai jo Three.js, canvas effects, red progress bar, aur TJ AI use karta hai — Full-Stack Product Engineering aur Linux & AI Systems Security work (including <strong>SyscallAegis Labs</strong>) highlight karta hai.`,
    internships: `Tariq ne <strong>Swynex Technologies</strong> aur <strong>CodeAlpha</strong> mein verified software/Python internships ki hain.`,
    swynex: `Swynex ka <strong>Task 04 Recruitment Demo</strong> Python stdlib portal hai, with RBAC, SHA-256 verification, aur <strong>6/6 unittest checks</strong>. ${extLink(TARIQ_PROFILE.links.swynex, "Swynex repo")}`,
    codealpha: `CodeAlpha mein Hangman, Rule-Based Chatbot (16/16 tests), aur Stock Portfolio Tracker (18/18 tests) banaye gaye. ${extLink(TARIQ_PROFILE.links.chatbot, "Chatbot repo")} · ${extLink(TARIQ_PROFILE.links.stock, "Stock Tracker repo")}`,
    tests: `Verified Python unittest result <strong>40/40</strong> hai: Swynex 6/6, Chatbot 16/16, Stock Tracker 18/18. <strong>SyscallAegis Labs</strong> automated GitHub Actions CI workflows aur Python <code>unittest</code> suites ke through deterministic JSON security telemetry, non-destructive probe execution, aur log sanitization verify karta hai.`,
    automation: `Tariq Google Apps Script webhooks, Google Sheets, 8:00 AM Asia/Karachi digests, localStorage fallback, aur wa.me handoffs use karta hai.`,
    hire: `Tariq freelance work aur engineering roles ke liye available hai — <strong>Full-Stack Product Engineering</strong> aur <strong>Linux & AI Systems Security</strong> dono mein, including SyscallAegis-style runtime telemetry, Python tooling, 3D web, aur security-focused kaam. ${extLink("/contact", "Contact form")}`,
    email: `Tariq ko email karein: ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}.`,
    contact: `Tariq se rabta ${extLink("/contact", "Contact form")}, email ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}, ${extLink(TARIQ_PROFILE.links.github, "GitHub")}, ${extLink(TARIQ_PROFILE.links.syscallaegisOrg, "syscall-aegis GitHub")}, ya ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")} ke through kiya ja sakta hai.`,
    cv: `Aap Tariq ka ${cvLink("CV (PDF) download")} kar sakte hain — single-page, ATS-optimized resume covering full-stack product engineering, Linux & AI systems security (including SyscallAegis Labs), projects, aur stack.`,
    fallback: `Main Tariq ki profile as a Computer Engineer (Full-Stack Product Engineering & Linux/AI Systems Security), education, location, skills, projects (xSypher, SyscallAegis Labs, Venture Pakistan, Gymnova, LifeCare Academy, Python Suite), internships, tests, automation, security, Linux, Python, hiring, CV, aur links ke bare mein madad kar sakta hoon. “Projects batao” likhein.`,
  };

  return roman
    ? romanUrdu[intent] || romanUrdu.fallback
    : english[intent] || english.fallback;
}
