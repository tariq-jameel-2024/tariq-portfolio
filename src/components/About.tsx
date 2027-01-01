import Icon from "@/components/Icon";
import Link from "next/link";
import ArchitectureExplorer from "@/components/ArchitectureExplorer";
import CredentialCards from "@/components/CredentialCards";

export default function About() {
  return (
    <main>
{" "}
{" "}
<section className="relative pt-32 sm:pt-36 pb-10 sm:pb-14 border-b border-theme overflow-hidden surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<p className="reveal text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-4">{" "}
01 — Profile{" "}
</p>{" "}
<h1 id="introHeadingParallax" className="reveal font-display font-extrabold metallic-text select-none">{" "}
<span className="sr-only">About Tariq Jameel, Computer Engineer in Peshawar</span>{" "}
<span aria-hidden="true">About</span>
</h1>{" "}
<p className="reveal mt-5 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-sub">{" "}
Computer Engineer (CECOS University, Peshawar — Expected Graduation
            2028), Co-Founder &amp; Editor-in-Chief at{" "}
            <a
              href="https://xsypher.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400"
            >
              xSypher
            </a>
            , specializing in Full-Stack Product Engineering and Linux &amp; AI
            Systems Security — production web systems, zero-dependency Python
            tooling, SyscallAegis Labs runtime telemetry, and 3D interactive
            experiences.{" "}
</p>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-20 sm:py-28 overflow-hidden surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">{" "}
<div className="reveal-left md:col-span-5 flex flex-col items-center">{" "}
<div className="relative w-full max-w-sm flex justify-center portrait-float">{" "}
<div className="absolute inset-x-6 bottom-0 h-28 rounded-full blur-3xl opacity-35 pointer-events-none" style={{ background: "radial-gradient(\n                      circle,\n                      rgba(163, 230, 53, 0.45),\n                      transparent 70%\n                    )" }}></div>{" "}
<img src="/assets/images/profile.webp" width="498" height="680" loading="lazy" decoding="async" alt="Tariq Jameel, Computer Engineer and Full-Stack Software Developer" className="relative z-10 max-h-[440px] w-auto object-contain" />{" "}
</div>{" "}
<p className="mt-4 text-[11px] tracking-[0.16em] uppercase text-sub text-center">{" "}
Tariq Jameel • BS Computer Engineering{" "}
</p>{" "}
</div>{" "}
<div className="reveal md:col-span-7 space-y-5 text-sm sm:text-[15px] leading-relaxed text-sub">{" "}
<p className="text-base sm:text-lg text-main font-normal leading-relaxed">{" "}
Hey, I&apos;m{" "}
<strong className="font-semibold text-main">Tariq Jameel</strong>, a
                Computer Engineer specializing in Full-Stack Product Engineering and
                Linux &amp; AI Systems Security who loves
                turning complex ideas into fast, interactive digital
                experiences.{" "}
</p>{" "}
<p>{" "}
I build across the stack — from{" "}
<strong className="text-main font-medium">Next.js 16, React 19 &amp; TypeScript</strong>{" "}
interfaces and{" "}
<strong className="text-main font-medium">Three.js</strong>{" "}3D web systems
                to{" "}
<strong className="text-main font-medium">Python</strong>{" "}security &amp;
                automation tooling, self-hosted{" "}
<strong className="text-main font-medium">PostgreSQL + Docker + PgBouncer</strong>{" "}
backends, and cloud infrastructure.{" "}
</p>{" "}
<div className="space-y-2.5 pt-1 border-t border-theme">{" "}
<p>{" "}
<strong className="text-main font-medium">Education:</strong>{" "}BS
                  in Computer Engineering from CECOS University of Information
                  Technology and Emerging Sciences, Peshawar (In Progress —
                  Expected Graduation: 2028).{" "}
</p>{" "}
<p>{" "}
<strong className="text-main font-medium">Co-Founder &amp; Editor-in-Chief:</strong>{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>{" "}
                — Co-architected the independent tech &amp; security
                  publication platform; author deep-dive engineering audits on
                  AI agent sandbox containment, local 30B LLM VRAM
                  benchmarking, and self-hosted PostgreSQL + PgBouncer latency
                  optimization (914ms to 2ms p95).{" "}
</p>{" "}
<p>{" "}
<strong className="text-main font-medium">Open Source:</strong>{" "}
<span className="text-main">SyscallAegis Labs</span>{" "}({" "}
<a href="https://syscall-aegis.github.io/syscallaegis-labs/" target="_blank" rel="noopener noreferrer" className="text-lime-400 underline underline-offset-2 hover:text-lime-300">SyscallAegis Labs</a>{" "}
) — Founder &amp; Lead Developer of the open-source Linux kernel
                  telemetry and Python runtime defense suite
                  (<span className="text-main">@syscall-aegis</span>): 6 defensive
                  CLI modules, 8 reproducible labs (eBPF/BCC, Docker hardening,
                  /proc forensics, seccomp, Falco/Trivy), 100% offline with zero
                  outbound telemetry and built-in PII/token redaction.{" "}
</p>{" "}
<p>{" "}
<strong className="text-main font-medium">Internships & Environment:</strong>{" "}
Full-Stack Intern at{" "}
<span className="text-main">Swynex Technologies</span>{" "}&
                  Python Intern at{" "}<span className="text-main">CodeAlpha</span>;
                  daily-driver on Kali Linux & Windows 10.{" "}
</p>{" "}
</div>{" "}
<p className="pt-1">{" "}
Curious about my work? Ask{" "}
<strong className="text-lime-400 font-medium">TJ AI</strong>{" "}— my
                interactive portfolio guide — or inspect my repositories
                directly.{" "}
</p>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<button type="button" id="openAiFromIntro" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black font-semibold text-xs tracking-wide hover:bg-lime-300 transition-colors">{" "}
<Icon name="sparkles" className="w-3.5 h-3.5" />{" "}
<span>Ask TJ AI</span>{" "}
</button>{" "}
<a href="/assets/docs/Tariq-Jameel-CV.pdf" download="Tariq-Jameel-CV.pdf" target="_blank" rel="noopener noreferrer" className="download-cv-btn magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<Icon name="download" className="w-3.5 h-3.5" />{" "}
<span>Download CV</span>{" "}
</a>{" "}
<Link href="/publications" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<Icon name="book-open" className="w-3.5 h-3.5" />{" "}
<span>Publications</span>{" "}
</Link>{" "}
<a href="https://github.com/tariq-jameel-2024" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<Icon name="github" className="w-3.5 h-3.5" />{" "}
<span>GitHub</span>{" "}
</a>{" "}
<a href="https://www.linkedin.com/in/tariq-jameel-dev" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<Icon name="linkedin" className="w-3.5 h-3.5" />{" "}
<span>LinkedIn</span>{" "}
</a>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-20 sm:py-24 border-t border-theme surface-secondary">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">{" "}
<div>{" "}
<p className="text-xs tracking-[0.2em] uppercase text-orange-500 font-medium mb-3">{" "}
Core Specialization{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-5xl lg:text-6xl leading-[0.94] tracking-tight text-main">{" "}
FOUR <span className="whitespace-nowrap">DISCIPLINES<span className="text-lime-400">.</span></span><br />ONE
                ENGINEER{" "}
</h2>{" "}
</div>{" "}
<p className="max-w-sm text-sm text-sub leading-relaxed">{" "}
The engineering surfaces I own end-to-end — from typed frontend
              architecture and PostgreSQL schemas down to stdlib-only Python
              services and Kali Linux security workflows.{" "}
</p>{" "}
</div>{" "}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{" "}
<div className="reveal surface-card rounded-2xl p-6 flex flex-col gap-4 hover:border-lime-400/50 transition-colors">{" "}
<span className="w-10 h-10 rounded-xl border border-theme flex items-center justify-center text-lime-400">{" "}
<Icon name="layers" className="w-5 h-5" />{" "}
</span>{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-base text-main leading-snug">{" "}
Full-Stack Web Architecture{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
Production interfaces and APIs with React 19, Next.js,
                  TypeScript, FastAPI, and PostgreSQL/Supabase — schema to
                  deploy.{" "}
</p>{" "}
</div>{" "}
<div className="mt-auto pt-3 border-t border-theme flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">React 19</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Next.js</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">FastAPI</span>{" "}
</div>{" "}
</div>{" "}
<div className="reveal surface-card rounded-2xl p-6 flex flex-col gap-4 hover:border-lime-400/50 transition-colors">{" "}
<span className="w-10 h-10 rounded-xl border border-theme flex items-center justify-center text-lime-400">{" "}
<Icon name="terminal" className="w-5 h-5" />{" "}
</span>{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-base text-main leading-snug">{" "}
Zero-Dependency Python Systems{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
Python 3 stdlib web servers and CLI tools with RBAC,
                  deterministic state machines, and automated{" "}
<code className="text-main">unittest</code>{" "}verification — zero
                  external packages.{" "}
</p>{" "}
</div>{" "}
<div className="mt-auto pt-3 border-t border-theme flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">http.server</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">RBAC</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">unittest</span>{" "}
</div>{" "}
</div>{" "}
<div className="reveal surface-card rounded-2xl p-6 flex flex-col gap-4 hover:border-lime-400/50 transition-colors">{" "}
<span className="w-10 h-10 rounded-xl border border-theme flex items-center justify-center text-lime-400">{" "}
<Icon name="shield-check" className="w-5 h-5" />{" "}
</span>{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-base text-main leading-snug">{" "}
Linux Security Workflows{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
Linux kernel telemetry and Python runtime defense — founder of{" "}
<a href="https://syscall-aegis.github.io/syscallaegis-labs/" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/50 underline-offset-2 hover:text-lime-400 transition-colors">SyscallAegis Labs</a>{" "}
(6 defensive CLI modules, 8 reproducible labs) covering eBPF/BCC
                  tracing, Docker hardening, /proc forensics, seccomp, and
                  Falco/Trivy workflows with 100% offline execution.{" "}
</p>{" "}
</div>{" "}
<div className="mt-auto pt-3 border-t border-theme flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">SyscallAegis Labs</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">eBPF / Syscall Telemetry</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Docker / Seccomp</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Falco / Trivy / DFIR</span>{" "}
</div>{" "}
</div>{" "}
<div className="reveal surface-card rounded-2xl p-6 flex flex-col gap-4 hover:border-rose-500/50 transition-colors">{" "}
<span className="w-10 h-10 rounded-xl border border-theme flex items-center justify-center text-rose-400">{" "}
<Icon name="newspaper" className="w-5 h-5" />{" "}
</span>{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-base text-main leading-snug">{" "}
Technical Editorial Leadership{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
Co-Founder & Editor-in-Chief at{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>{" "}— directing
                  architecture writing, CVE breakdowns, and threat-intelligence
                  coverage.{" "}
</p>{" "}
</div>{" "}
<div className="mt-auto pt-3 border-t border-theme flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="px-2.5 py-1 rounded-full border border-theme text-main transition-colors hover:border-lime-400/60 hover:text-lime-400">xSypher</a>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Editorial</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Threat Intel</span>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-24 sm:py-32 border-t border-theme surface-secondary">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">{" "}
<div className="lg:col-span-7">{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.2rem,5.8vw,1.5rem)] sm:text-6xl leading-[0.94] tracking-tight text-main">{" "}
INSIDE THE<br /><span className="whitespace-nowrap">ENGINEERING<span className="text-lime-400">.</span></span>{" "}
</h2>{" "}
</div>{" "}
<div className="lg:col-span-5 text-sm text-sub leading-relaxed">{" "}
Every project is built with measurable reliability — zero bloated
              dependencies where stdlib shines, automated test verification, and
              clean modular architecture.{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal grid grid-cols-2 lg:grid-cols-4 border-y border-theme divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)] mb-12">{" "}
<div className="p-5 sm:p-6">{" "}
<span className="font-mono text-[11px] text-sub">01</span>{" "}
<p className="mt-2 font-grotesk font-semibold text-base sm:text-lg text-main">{" "}
<span className="count-up" data-target="40">40</span>+ Unit Tests{" "}
</p>{" "}
<p className="text-xs text-sub mt-1">Verified across Python suites</p>{" "}
</div>{" "}
<div className="p-5 sm:p-6">{" "}
<span className="font-mono text-[11px] text-sub">02</span>{" "}
<p className="mt-2 font-grotesk font-semibold text-base sm:text-lg text-main">{" "}
<span className="count-up" data-target="6">6</span>{" "}Flagship Apps{" "}
</p>{" "}
<p className="text-xs text-sub mt-1">SyscallAegis, React 19, Supabase</p>{" "}
</div>{" "}
<div className="p-5 sm:p-6">{" "}
<span className="font-mono text-[11px] text-sub">03</span>{" "}
<p className="mt-2 font-grotesk font-semibold text-base sm:text-lg text-main">{" "}
<span className="count-up" data-target="2">2</span>{" "}Internships{" "}
</p>{" "}
<p className="text-xs text-sub mt-1">Swynex &amp; CodeAlpha</p>{" "}
</div>{" "}
<div className="p-5 sm:p-6">{" "}
<span className="font-mono text-[11px] text-sub">04</span>{" "}
<p className="mt-2 font-grotesk font-semibold text-base sm:text-lg text-main">{" "}
<span className="count-up" data-target="100">100</span>% stdlib QA{" "}
</p>{" "}
<p className="text-xs text-sub mt-1"><a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-sub underline decoration-lime-400/30 underline-offset-4 transition-colors hover:text-main">xSypher</a> CVE &amp; RBAC rigor</p>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal-scale grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">{" "}
<div className="lg:col-span-5 surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">{" "}
<div>{" "}
<div className="flex flex-wrap gap-2 mb-6" id="archTabs">{" "}
<button type="button" data-arch="web3d" className="arch-tab px-3 py-1.5 rounded-full text-[11px] font-mono bg-lime-400 text-black font-semibold transition-all">{" "}
01 / WEB & 3D{" "}
</button>{" "}
<button type="button" data-arch="automation" className="arch-tab px-3 py-1.5 rounded-full text-[11px] font-mono border border-theme text-sub hover:text-main transition-all">{" "}
02 / AUTOMATION{" "}
</button>{" "}
<button type="button" data-arch="python" className="arch-tab px-3 py-1.5 rounded-full text-[11px] font-mono border border-theme text-sub hover:text-main transition-all">{" "}
03 / PYTHON QA{" "}
</button>{" "}
<button type="button" data-arch="syscallaegis" className="arch-tab px-3 py-1.5 rounded-full text-[11px] font-mono border border-theme text-sub hover:text-main transition-all">{" "}
04 / LINUX TELEMETRY{" "}
</button>{" "}
</div>{" "}
<h3 id="archTitle" className="font-display font-extrabold uppercase text-[clamp(1.2rem,5.8vw,1.5rem)] sm:text-3xl tracking-tight text-main">{" "}
MODULAR 3D FRONTEND ENGINE{" "}
</h3>{" "}
<p id="archDesc" className="mt-3 text-sm text-sub leading-relaxed">{" "}
Zero-build static architecture combining GPU-accelerated
                  Three.js r128 scenes, responsive Tailwind CSS layouts, and
                  persistent dark/light theme preferences for instant GitHub
                  Pages loading.{" "}
</p>{" "}
</div>{" "}
<div id="archTags" className="mt-6 pt-5 border-t border-theme flex flex-wrap gap-2 text-[11px] font-mono text-lime-400">{" "}
<span>#ThreeJS</span><span>#Parallax3D</span><span>#ZeroBuild</span><span>#60FPS</span>{" "}
</div>{" "}
</div>{" "}
<div className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">{" "}
<div className="flex items-center justify-between text-[11px] font-mono text-sub pb-4 border-b border-theme">{" "}
<span id="archHeaderLabel">LIVE SYSTEM BLUEPRINT</span>{" "}
<span className="inline-flex items-center gap-1.5 text-lime-400"><span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse"></span>ACTIVE</span>{" "}
</div>{" "}
<div id="archNodes" className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6"></div>{" "}
<div className="architecture-code rounded-xl p-4 bg-black/50 border border-white/10 font-mono text-xs text-zinc-300 overflow-x-auto">{" "}
<pre id="archCode" className="whitespace-pre-wrap"></pre>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-24 sm:py-32 border-t border-theme surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">{" "}
<div>{" "}
<p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-3">{" "}
Verified Record{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-5xl lg:text-6xl leading-[0.94] tracking-tight text-main">{" "}
CERTIFICATIONS &amp;<br />CREDENTIALS{" "}
</h2>{" "}
</div>{" "}
<p className="max-w-sm text-sm text-sub leading-relaxed">{" "}
Flip each card for the verification detail behind the credential —
              degree, internships, and the <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a> editorial appointment.{" "}
</p>{" "}
</div>{" "}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{" "}
{" "}
<div className="cred-scene reveal">{" "}
<div className="cred-card" role="button" tabIndex={0} aria-pressed="false" aria-label="Flip credential: BS in Computer Engineering">{" "}
<span className="cred-face cred-front">{" "}
<span className="flex items-start justify-between gap-3">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-lime-400">Degree · Expected 2028</span>{" "}
<Icon name="graduation-cap" className="w-4 h-4 text-sub shrink-0" />{" "}
</span>{" "}
<span className="block">{" "}
<span className="block font-grotesk font-semibold text-base text-main leading-snug">BS in Computer Engineering</span>{" "}
<span className="block mt-1.5 text-xs text-sub leading-relaxed">CECOS University of Information Technology and Emerging
                      Sciences, Peshawar</span>{" "}
</span>{" "}
<span className="cred-hint">Hover or tap to flip</span>{" "}
</span>{" "}
<span className="cred-face cred-back">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-400">Verification</span>{" "}
<span className="block text-xs text-sub leading-relaxed">{" "}
Four-year BS program (In Progress — Expected Graduation:
                    2028). Focus: Software Architecture, Computer Systems, and
                    Linux Security. Certificate ID and transcript details
                    available on request.{" "}
</span>{" "}
<span className="cred-hint">Tap to flip back</span>{" "}
</span>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="cred-scene reveal">{" "}
<div className="cred-card" role="button" tabIndex={0} aria-pressed="false" aria-label="Flip credential: Full-Stack Development Internship at Swynex Technologies">{" "}
<span className="cred-face cred-front">{" "}
<span className="flex items-start justify-between gap-3">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-lime-400">Internship · Dec 2026</span>{" "}
<Icon name="briefcase" className="w-4 h-4 text-sub shrink-0" />{" "}
</span>{" "}
<span className="block">{" "}
<span className="block font-grotesk font-semibold text-base text-main leading-snug">Full-Stack Development Intern</span>{" "}
<span className="block mt-1.5 text-xs text-sub leading-relaxed">Swynex Technologies — zero-dependency Python 3
                      recruitment system</span>{" "}
</span>{" "}
<span className="cred-hint">Hover or tap to flip</span>{" "}
</span>{" "}
<span className="cred-face cred-back">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-400">Verification</span>{" "}
<span className="block text-xs text-sub leading-relaxed">{" "}
RBAC (recruiter/viewer), SHA-256 checksum inputs, strict{" "}
<span className="text-main">open → pending → closed</span>{" "}
transitions — 6/6 automated{" "}
<span className="text-main">unittest</span>{" "}checks.{" "}
</span>{" "}
<a href="https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:text-lime-300 underline underline-offset-2">swynex-task04-recruitment-demo ↗</a>{" "}
</span>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="cred-scene reveal">{" "}
<div className="cred-card" role="button" tabIndex={0} aria-pressed="false" aria-label="Flip credential: Python Programming Internship at CodeAlpha">{" "}
<span className="cred-face cred-front">{" "}
<span className="flex items-start justify-between gap-3">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-lime-400">Internship · Dec 2026</span>{" "}
<Icon name="code-xml" className="w-4 h-4 text-sub shrink-0" />{" "}
</span>{" "}
<span className="block">{" "}
<span className="block font-grotesk font-semibold text-base text-main leading-snug">Python Programming Intern</span>{" "}
<span className="block mt-1.5 text-xs text-sub leading-relaxed">CodeAlpha — modular stdlib Web UI & CLI
                      deliverables</span>{" "}
</span>{" "}
<span className="cred-hint">Hover or tap to flip</span>{" "}
</span>{" "}
<span className="cred-face cred-back">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-400">Verification</span>{" "}
<span className="block text-xs text-sub leading-relaxed">{" "}
Stock Portfolio Tracker (18/18), rule-based chatbot
                    (16/16), and Hangman CLI — 34/34 automated{" "}
<span className="text-main">unittest</span>{" "}checks total.{" "}
</span>{" "}
<a href="https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:text-lime-300 underline underline-offset-2">CodeAlpha Repositories ↗</a>{" "}
</span>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="cred-scene reveal">{" "}
<div className="cred-card" role="button" tabIndex={0} aria-pressed="false" aria-label="Flip credential: Co-Founder and Editor-in-Chief at xSypher">{" "}
<span className="cred-face cred-front">{" "}
<span className="flex items-start justify-between gap-3">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-rose-400">Appointment · Oct 2026</span>{" "}
<Icon name="badge-check" className="w-4 h-4 text-sub shrink-0" />{" "}
</span>{" "}
<span className="block">{" "}
<span className="block font-grotesk font-semibold text-base text-main leading-snug">Co-Founder & Editor-in-Chief</span>{" "}
<span className="block mt-1.5 text-xs text-sub leading-relaxed"><a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-sub underline decoration-lime-400/30 underline-offset-4 transition-colors hover:text-main">xSypher</a> — independent cybersecurity &amp; technology
                      publication</span>{" "}
</span>{" "}
<span className="cred-hint">Hover or tap to flip</span>{" "}
</span>{" "}
<span className="cred-face cred-back">{" "}
<span className="font-mono text-[10px] tracking-[0.18em] uppercase text-cyan-400">Verification</span>{" "}
<span className="block text-xs text-sub leading-relaxed">{" "}
Leading systems architecture, cloud infrastructure, CVE
                    threat intelligence, and production AI benchmark research
                    since Oct 2026.{" "}
</span>{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-400 hover:text-lime-300 underline underline-offset-2">Visit xSypher ↗</a>{" "}
</span>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
<p className="reveal mt-6 text-[11px] tracking-wide text-sub">{" "}
Certificate IDs, issue dates, and completion dates are shared
            directly on request —{" "}
<Link href="/contact" className="text-lime-400 underline underline-offset-2 hover:text-lime-300">contact me</Link>{" "}
for verification documents.{" "}
</p>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-20 sm:py-24 border-t border-theme surface-secondary">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal max-w-3xl">{" "}
<p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-3">{" "}
Communication{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-5xl leading-tight tracking-tight text-main">{" "}
LANGUAGE FLUENCY{" "}
</h2>{" "}
<p className="mt-4 text-sm text-sub leading-relaxed">{" "}
Working languages across client delivery, technical writing, and
              regional collaboration in Khyber Pakhtunkhwa and remote teams.{" "}
</p>{" "}
</div>{" "}
<div className="reveal mt-10 grid grid-cols-1 sm:grid-cols-3 border-y border-theme divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">{" "}
<div className="p-6 flex items-start gap-4">{" "}
<Icon name="languages" className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-lg text-main">{" "}
English{" "}
</p>{" "}
<p className="mt-1 text-xs text-sub tracking-wide uppercase">{" "}
Professional working proficiency{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
Technical documentation, editorial publishing, and client
                  correspondence.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
<div className="p-6 flex items-start gap-4">{" "}
<Icon name="languages" className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-lg text-main">{" "}
Urdu{" "}
</p>{" "}
<p className="mt-1 text-xs text-sub tracking-wide uppercase">{" "}
Fluent{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
National-language collaboration, support, and written
                  communication.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
<div className="p-6 flex items-start gap-4">{" "}
<Icon name="languages" className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-lg text-main">{" "}
Pashto{" "}
</p>{" "}
<p className="mt-1 text-xs text-sub tracking-wide uppercase">{" "}
Fluent{" "}
</p>{" "}
<p className="mt-2 text-sm text-sub leading-relaxed">{" "}
Native-region language for local business and field
                  communication.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<div className="border-y border-theme py-5 overflow-hidden surface-bg">{" "}
<div className="marquee-track flex items-center gap-12 text-xs sm:text-sm font-medium tracking-wide text-sub">{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>JavaScript</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>TypeScript</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>React
            19</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Python
            3</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Next.js{" "}
</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>FastAPI{" "}
</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Three.js{" "}
</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>PostgreSQL</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Supabase</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Google
            Apps Script</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Kali
            Linux</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Git
            & GitHub</span>{" "}
{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>JavaScript</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>TypeScript</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>React
            19</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Python
            3</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Next.js{" "}
</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>FastAPI{" "}
</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Three.js{" "}
</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>PostgreSQL</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Supabase</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Google
            Apps Script</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Kali
            Linux</span>{" "}
<span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-lime-400"></span>Git
            & GitHub</span>{" "}
</div>{" "}
</div>{" "}
      <ArchitectureExplorer />
      <CredentialCards />
    </main>
  );
}
