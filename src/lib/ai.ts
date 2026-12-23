// TJ AI knowledge base and intent matching, migrated 1:1 from js/main.js.
// Replies are trusted, authored constants rendered through a restricted
// rich-text renderer (no dangerouslySetInnerHTML, no user input echoed).

export const TARIQ_PROFILE = {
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
    examMarks: "https://tariq-jameel-2024.github.io/exam-marks-calculator/",
    examMarksGithub:
      "https://github.com/tariq-jameel-2024/exam-marks-calculator",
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
    security: "Kali Linux, SHA-256 input verification, RBAC, CVE research",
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
  lifecare: ["lifecare", "life care", "safety", "nebosh", "iosh", "osha", "othm", "aosh"],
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

function isRomanUrdu(text: string): boolean {
  return /\b(naam|kya|hai|batao|batayein|bataein|bataiye|kaise|kaisa|mere|mujhe|kahan|rehte|taleem|rabta|sampark|ka|ki|mein|karein|dikhao|bana)\b/i.test(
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
    examMarks: [
      "exam marks",
      "marks calculator",
      "percentage calculator",
      "grade calculator",
    ],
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
    hire: `Tariq is available for <strong>freelance work and engineering roles</strong> involving full-stack development, 3D web experiences, Python automation, or security-focused editorial work. ${extLink("/contact", "Use the Contact form")}`,
    email: `Email Tariq at ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}.`,
    contact: `Use the ${extLink("/contact", "Contact form")}, email ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}, visit ${extLink(TARIQ_PROFILE.links.github, "GitHub")}, or connect on ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}.`,
    fallback: `I can answer about Tariq's <strong>profile, education, location, skills, projects, internships, unit tests, automation, security setup, hiring, or links</strong>. Try: “What projects has Tariq built?”`,
  };

  const romanUrdu: Record<string, string> = {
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
    hire: `Tariq freelance work aur engineering roles ke liye available hai, khaas tor par full-stack, 3D web, Python automation, aur security-focused kaam ke liye. ${extLink("/contact", "Contact form")}`,
    email: `Tariq ko email karein: ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}.`,
    contact: `Tariq se rabta ${extLink("/contact", "Contact form")}, email ${extLink(`mailto:${TARIQ_PROFILE.identity.email}`, TARIQ_PROFILE.identity.email)}, ${extLink(TARIQ_PROFILE.links.linkedin, "LinkedIn")}, ya ${extLink(TARIQ_PROFILE.links.github, "GitHub")} ke through kiya ja sakta hai.`,
    fallback: `Main Tariq ki profile, education, location, skills, projects, internships, tests, automation, security, hiring, aur links ke bare mein madad kar sakta hoon. “Projects batao” likhein.`,
  };

  return roman
    ? romanUrdu[intent] || romanUrdu.fallback
    : english[intent] || english.fallback;
}
