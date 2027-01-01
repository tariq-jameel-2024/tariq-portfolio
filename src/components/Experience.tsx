import Icon from "@/components/Icon";
import Link from "next/link";

export default function Experience() {
  return (
    <main>
{" "}
{" "}
<section id="experience" className="relative pt-32 sm:pt-36 pb-10 sm:pb-14 border-b border-theme surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal">{" "}
<p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-2">{" "}
05 — Journey{" "}
</p>{" "}
<h1 className="font-display font-extrabold uppercase text-[clamp(1.65rem,7.4vw,1.875rem)] sm:text-6xl tracking-tight text-main">{" "}
<span className="sr-only">Experience of Tariq Jameel</span>{" "}
<span aria-hidden="true">EXPERIENCE</span>
</h1>{" "}
<p className="mt-4 max-w-2xl text-sm text-sub leading-relaxed">{" "}
A structured engineering log — current appointments first, then
              internships, then the degree that started it.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-16 sm:py-24 surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div id="timelineContainer" className="relative pl-6 sm:pl-10">{" "}
{" "}
<div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[var(--border-subtle)] rounded-full"></div>{" "}
<div id="timelineRailFill" className="rounded-full"></div>{" "}
<div className="divide-y divide-[var(--border-subtle)] border-y border-theme">{" "}
{" "}
<div className="reveal py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">{" "}
<div className="md:col-span-3 font-grotesk font-bold text-xl sm:text-2xl text-lime-400">{" "}
2026 – Present{" "}
</div>{" "}
<div className="md:col-span-9 space-y-2.5">{" "}
<h2 className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Founder &amp; Lead Developer — SyscallAegis Labs{" "}
</h2>{" "}
<p className="text-sm italic text-sub">{" "}
<span className="text-main">@syscall-aegis</span> · Open Source ·{" "}
<a href="https://syscall-aegis.github.io/syscallaegis-labs/" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">SyscallAegis Labs</a>{" "}
</p>{" "}
<p className="text-sm text-sub leading-relaxed max-w-3xl">{" "}
Founded the{" "}
<strong className="text-main font-medium">syscall-aegis</strong>{" "}
GitHub organization and architected{" "}
<strong className="text-main font-medium">SyscallAegis Labs</strong>, an
                    open-source Linux kernel telemetry and Python runtime defense
                    suite. Ships 6 defensive CLI modules (
                    <code className="text-main">aegis-probe.py</code>,{" "}
                    <code className="text-main">container-aegis.py</code>,{" "}
                    <code className="text-main">proc-snapshot.py</code>, audit
                    replay, SSH brute-force guard, runtime rule verification) and 8
                    reproducible defensive labs covering eBPF/BCC{" "}
                    <code className="text-main">execve</code> tracing, Docker
                    least-privilege hardening, /proc forensics, seccomp allowlisting,
                    and Falco/Trivy workflows — with 100% offline local execution,
                    zero outbound telemetry, and built-in PII/token redaction.{" "}
</p>{" "}
<div className="flex flex-wrap items-center gap-3 pt-1">{" "}
<a href="https://syscall-aegis.github.io/syscallaegis-labs/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Live Docs / Demo</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/syscall-aegis/syscallaegis-labs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>syscallaegis-labs Repo</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/syscall-aegis" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>@syscall-aegis</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<Link href="/projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Case Study</span>{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">{" "}
<div className="md:col-span-3 font-grotesk font-bold text-xl sm:text-2xl text-lime-400">{" "}
Oct 2026 – Present{" "}
</div>{" "}
<div className="md:col-span-9 space-y-2.5">{" "}
<h2 className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Co-Founder &amp; Editor-in-Chief —{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>{" "}
</h2>{" "}
<p className="text-sm italic text-sub">{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>{" "}
· Independent · Remote{" "}
</p>{" "}
<p className="text-sm text-sub leading-relaxed max-w-3xl">{" "}
Leading independent systems architecture, cloud
                    infrastructure, CVE/threat intelligence, and production AI
                    benchmark research. Directing technical editorial quality
                    and the dark-theme publishing workflow for every issue.{" "}
</p>{" "}
<div className="flex flex-wrap items-center gap-3 pt-1">{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Visit xSypher ↗</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<Link href="/projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Case Study</span>{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">{" "}
<div className="md:col-span-3 font-grotesk font-bold text-xl sm:text-2xl text-lime-400">{" "}
Oct 2026 – Present{" "}
</div>{" "}
<div className="md:col-span-9 space-y-2.5">{" "}
<h2 className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Full-Stack Developer — Independent / Freelance{" "}
</h2>{" "}
<p className="text-sm italic text-sub">{" "}
Self-employed · Peshawar, KP, Pakistan · Remote{" "}
</p>{" "}
<p className="text-sm text-sub leading-relaxed max-w-3xl">{" "}
Delivering production Next.js, React 19, FastAPI, and
                    PostgreSQL/Supabase systems with LLM integrations — from
                    schema design and API layers to responsive UI and deployment
                    on Vercel and GitHub Pages, with automated Google Sheets
                    integrations where a backend isn&apos;t warranted.{" "}
</p>{" "}
<div className="flex flex-wrap items-center gap-3 pt-1">{" "}
<Link href="/projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Selected Work</span>{" "}
</Link>{" "}
<Link href="/contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Hire for a Build</span>{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">{" "}
<div className="md:col-span-3 font-grotesk font-bold text-xl sm:text-2xl text-main">{" "}
Dec 2026{" "}
</div>{" "}
<div className="md:col-span-9 space-y-2.5">{" "}
<h2 className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Full-Stack Development Intern — Swynex Technologies{" "}
</h2>{" "}
<p className="text-sm italic text-sub">{" "}
Swynex Technologies · Task 04 Recruitment System{" "}
</p>{" "}
<p className="text-sm text-sub leading-relaxed max-w-3xl">{" "}
Engineered a zero-dependency Python 3 recruitment portal
                    with role-based access control (RBAC), SHA-256 checksum
                    input verification, and a deterministic{" "}
<code className="text-main">open → pending → closed</code>{" "}state
                    machine — verified by a 6/6 automated{" "}
<code className="text-main">unittest</code>{" "}suite with QA
                    documentation and validation CSV exports.{" "}
</p>{" "}
<div className="flex flex-wrap items-center gap-3 pt-1">{" "}
<a href="https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>swynex-task04-recruitment-demo</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<Link href="/projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Case Study</span>{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">{" "}
<div className="md:col-span-3 font-grotesk font-bold text-xl sm:text-2xl text-main">{" "}
Dec 2026{" "}
</div>{" "}
<div className="md:col-span-9 space-y-2.5">{" "}
<h2 className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Python Programming Intern — CodeAlpha{" "}
</h2>{" "}
<p className="text-sm italic text-sub">{" "}
CodeAlpha · Verified Modular Python Deliverables{" "}
</p>{" "}
<p className="text-sm text-sub leading-relaxed max-w-3xl">{" "}
Delivered modular Python 3 stdlib tools with dual Web UI
                    and CLI execution modes — Stock Portfolio Tracker (18/18),
                    rule-based chatbot (16/16), and Hangman with strict input
                    validation — backed by 34/34 passing{" "}
<code className="text-main">unittest</code>{" "}checks across the
                    program.{" "}
</p>{" "}
<div className="flex flex-wrap items-center gap-3 pt-1">{" "}
<a href="https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>CodeAlpha_StockPortfolioTracker</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024/CodeAlpha_BasicChatbot" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>CodeAlpha_BasicChatbot</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">{" "}
<div className="md:col-span-3 font-grotesk font-bold text-xl sm:text-2xl text-sub">{" "}
Expected 2028{" "}
</div>{" "}
<div className="md:col-span-9 space-y-2.5">{" "}
<h2 className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
BS in Computer Engineering — CECOS University, Peshawar{" "}
</h2>{" "}
<p className="text-sm italic text-sub">{" "}
CECOS University of Information Technology and Emerging
                    Sciences, Peshawar, Pakistan{" "}
</p>{" "}
<p className="text-sm text-sub leading-relaxed max-w-3xl">{" "}
Four-year BS program (In Progress — Expected Graduation:
                    2028). Degree focus on software architecture, full-stack
                    web engineering, Python automation, computer systems, and
                    Linux-based security workflows — the foundation for every
                    system in the portfolio.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl surface-card p-6 sm:p-8">{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
The full employment record fits on one page.{" "}
</p>{" "}
<p className="mt-1.5 text-sm text-sub">{" "}
Dates, stacks, and measurable outcomes — ATS-clean and
                monochrome.{" "}
</p>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 shrink-0">{" "}
<a href="/assets/docs/Tariq-Jameel-CV.pdf" download="Tariq-Jameel-CV.pdf" target="_blank" rel="noopener noreferrer" className="download-cv-btn magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<Icon name="download" className="w-3.5 h-3.5" />{" "}
<span>Download CV</span>{" "}
</a>{" "}
<Link href="/contact" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>Contact</span>{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
    </main>
  );
}
