import Icon from "@/components/Icon";
import Link from "next/link";
import ProjectFilters from "@/components/ProjectFilters";
import ProjectMedia from "@/components/ProjectMedia";

export default function Projects() {
  return (
    <main>
{" "}
{" "}
<section id="projects" className="relative pt-32 sm:pt-36 pb-10 sm:pb-14 border-b border-theme surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">{" "}
<div>{" "}
<p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-2">{" "}
03 — Portfolio{" "}
</p>{" "}
<h1 className="font-display font-extrabold uppercase text-[clamp(1.7rem,7.6vw,2.25rem)] sm:text-6xl lg:text-7xl leading-none tracking-tight text-main">{" "}
<span className="sr-only">Projects by Tariq Jameel</span>{" "}
<span aria-hidden="true">SELECTED WORK</span>{" "}
</h1>{" "}
<p className="mt-4 max-w-xl text-sm text-sub leading-relaxed">{" "}
Deep engineering case studies — the problem, the architecture,
                the stack, how each system was verified, and where to run it
                live.{" "}
</p>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-2" id="projectFilters" role="group" aria-label="Filter projects by category">{" "}
<button type="button" data-filter="all" aria-pressed="true" className="filter-btn px-4 py-2 rounded-full text-xs font-medium bg-lime-400 text-black transition-all">{" "}
All{" "}
</button>{" "}
<button type="button" data-filter="fullstack" aria-pressed="false" className="filter-btn px-4 py-2 rounded-full text-xs font-medium border border-theme text-sub hover:text-main transition-all">{" "}
Full-Stack{" "}
</button>{" "}
<button type="button" data-filter="web3d" aria-pressed="false" className="filter-btn px-4 py-2 rounded-full text-xs font-medium border border-theme text-sub hover:text-main transition-all">{" "}
3D & Automation{" "}
</button>{" "}
<button type="button" data-filter="python" aria-pressed="false" className="filter-btn px-4 py-2 rounded-full text-xs font-medium border border-theme text-sub hover:text-main transition-all">{" "}
Security &amp; Systems{" "}
</button>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-16 sm:py-24 surface-bg">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div id="projectsList" className="space-y-20 sm:space-y-28">{" "}
{" "}
<article className="project-row reveal-left space-y-8" data-category="fullstack systems">{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">{" "}
<div className="lg:col-span-7">{" "}
<Link href="/projects/xsypher" className="tilt-card rounded-2xl overflow-hidden surface-card shadow-2xl group relative block" aria-label="View xSypher case study">{" "}
<img src="/assets/images/project-xsypher.webp" width="960" height="540" loading="lazy" decoding="async" alt="xSypher — Independent Tech & Security Publication platform preview" className="w-full aspect-video object-cover group-hover:scale-[1.04] transition-transform duration-700" />{" "}
<div className="absolute top-4 left-4 px-3.5 py-2 rounded-xl bg-[#09090b]/90 border border-rose-500/40 backdrop-blur-md shadow-lg">{" "}
<img src="/assets/images/xsypher-logo.webp" width="163" height="31" loading="lazy" decoding="async" alt="xSypher logo — independent technology and security publication" className="h-5 sm:h-6 w-auto object-contain" />{" "}
</div>{" "}
</Link>{" "}
</div>{" "}
<div className="lg:col-span-5 space-y-4">{" "}
<p className="text-[11px] font-mono tracking-[0.2em] uppercase text-rose-500">{" "}
01 / Full-Stack &amp; Platform Engineering{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-4xl tracking-tight text-main">{" "}
<Link href="/projects/xsypher" className="transition-colors hover:text-lime-400">XSYPHER</Link>{" "}
</h2>{" "}
<p className="text-xs font-semibold tracking-wide text-sub">Co-Founder &amp; Platform Architect</p>{" "}
<p className="text-sm text-sub leading-relaxed">{" "}
Co-architected and engineered the full-stack newsroom and technical publishing platform (<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>), cutting self-hosted PostgreSQL + PgBouncer query latency from 914ms to 2ms p95, integrating Cloudflare R2 media delivery, and automating structured RSS/SEO pipelines.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Next.js</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">TypeScript</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">PostgreSQL</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Docker</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">PgBouncer</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Cloudflare R2</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">SEO / RSS</span>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Visit xSypher ↗</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<Link href="/publications" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-rose-500/50 transition-colors">{" "}
<span>Read Dispatches</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Problem{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Deep-dive engineering, cloud, and CVE coverage needed a fast, readable publishing platform that could handle technical long-form content without generic CMS bloat.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Architecture{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Full-stack newsroom built with Next.js/TypeScript, self-hosted PostgreSQL + PgBouncer, Dockerized services, Cloudflare R2 media delivery, and automated structured RSS/SEO publishing pipelines.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Verification &amp; Outcome{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Reduced PostgreSQL + PgBouncer query latency from 914ms to 2ms p95 and runs as a live independent publication at <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a> with automated technical content delivery.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</article>{" "}
{" "}
<article className="project-row reveal-left space-y-8" data-category="python systems security">{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">{" "}
<div className="lg:col-span-7">{" "}
<Link href="/projects/syscallaegis" className="tilt-card rounded-2xl overflow-hidden surface-card shadow-2xl group relative block" aria-label="View SyscallAegis Labs case study">{" "}
<img src="/assets/images/project-syscallaegis.webp" width="960" height="540" loading="lazy" decoding="async" alt="SyscallAegis Labs Linux kernel telemetry and runtime defense suite preview" className="w-full aspect-video object-cover object-top group-hover:scale-[1.04] transition-transform duration-700" />{" "}
</Link>{" "}
</div>{" "}
<div className="lg:col-span-5 space-y-4">{" "}
<p className="text-[11px] font-mono tracking-[0.2em] uppercase text-lime-400">{" "}
02 / Cybersecurity &amp; Systems Engineering{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-4xl tracking-tight text-main">{" "}
<Link href="/projects/syscallaegis" className="transition-colors hover:text-lime-400">SYSCALLAEGIS LABS</Link>{" "}
</h2>{" "}
<p className="text-sm text-sub leading-relaxed">{" "}
Open-source Linux kernel telemetry and Python runtime defense suite
                    (<span className="text-main">@syscall-aegis</span>) for
                    reproducible defensive security engineering — 6 defensive
                    CLI modules, 8 hands-on labs, and 100% offline local
                    execution with zero outbound telemetry.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Python</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Linux Kernel / eBPF</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Docker</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Seccomp</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Falco &amp; Trivy</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">DFIR</span>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<a href="https://syscall-aegis.github.io/syscallaegis-labs/" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Live Lab Docs</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/syscall-aegis/syscallaegis-labs" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<span>syscallaegis-labs Repo</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Problem{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Defensive teams need reproducible, local-first Linux telemetry
                    and runtime hardening workflows — but most examples leak
                    telemetry, skip isolation controls, or cannot be audited end
                    to end.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Architecture{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Six defensive CLI modules (<span className="text-main">aegis-probe.py</span>,
                    <span className="text-main"> container-aegis.py</span>,
                    <span className="text-main"> proc-snapshot.py</span>, audit replay,
                    SSH brute-force guard, runtime rule verification) plus 8
                    reproducible labs for eBPF/BCC <span className="text-main">execve</span>{" "}
                    tracing, Docker least-privilege, /proc forensics, seccomp,
                    and Falco/Trivy workflows.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Verification &amp; Testing{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
100% offline local execution with{" "}
<span className="text-main">zero outbound telemetry</span> and
                    built-in PII/token redaction, validated through reproducible
                    CLI workflows and documented defensive lab runs.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</article>{" "}
{" "}
<article className="project-row reveal-left space-y-8" data-category="fullstack">{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">{" "}
<div className="lg:col-span-7">{" "}
<Link href="/projects/lifecare" className="tilt-card rounded-2xl overflow-hidden surface-card shadow-2xl group relative block" aria-label="View LifeCare Academy case study">{" "}
<img src="/assets/images/project-lifecare.webp" width="960" height="540" loading="lazy" decoding="async" alt="LifeCare Academy occupational health and safety consultancy homepage" className="w-full aspect-video object-cover object-top group-hover:scale-[1.04] transition-transform duration-700" data-legacy-fallback="true" />{" "}
<div className="hidden absolute inset-0 items-center justify-center bg-[#0b1730] text-white">{" "}
<div className="text-center px-6">{" "}
<p className="font-display font-extrabold text-2xl sm:text-3xl">{" "}
LifeCare Academy{" "}
</p>{" "}
<p className="mt-2 text-xs text-slate-300">{" "}
Occupational Health and Safety Consultancy{" "}
</p>{" "}
</div>{" "}
</div>{" "}
<div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-[#0b1730] border border-cyan-300/20 shadow-lg">{" "}
<img src="/assets/images/lifecare-logo.webp" width="352" height="70" loading="lazy" decoding="async" alt="LifeCare Academy logo — occupational health and safety training consultancy" className="h-7 sm:h-8 w-auto object-contain" data-legacy-fallback="true" />{" "}
<span className="hidden text-xs font-bold tracking-wide text-white">LifeCare Academy</span>{" "}
</div>{" "}
</Link>{" "}
</div>{" "}
<div className="lg:col-span-5 space-y-4">{" "}
<p className="text-[11px] font-mono tracking-[0.2em] uppercase text-cyan-400">{" "}
02 / Occupational Health & Safety{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-4xl tracking-tight text-main">{" "}
<Link href="/projects/lifecare" className="transition-colors hover:text-lime-400">LIFECARE ACADEMY</Link>{" "}
</h2>{" "}
<p className="text-sm text-sub leading-relaxed">{" "}
Production consultancy platform for an approved safety
                    training center — structured exploration of OTHM, IOSH,
                    OSHA, AOSH, and NEBOSH IGC programs with admission inquiry
                    workflows and consultation booking.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Next.js</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">TypeScript</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">HTML / CSS / JS</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Vercel</span>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<a href="https://lifecareacademy.vercel.app" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Live Site</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024/lifecareacademy" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-cyan-400/60 transition-colors">{" "}
<span>GitHub</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Problem{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Safety-training candidates had no single structured place to
                    compare international certifications (OTHM, IOSH, OSHA,
                    AOSH, NEBOSH IGC) and start an admission without friction.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Architecture{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Next.js + TypeScript application deployed on Vercel: static
                    course catalog data, admission inquiry form workflow,
                    dark/light theme persistence, and WhatsApp/email contact
                    channels routed from every page.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]">{" "}
Verification &amp; Testing{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Live production deployment at lifecareacademy.vercel.app;
                    catalog and admission flows checked across mobile and
                    desktop viewports with TypeScript compile-time guarantees on
                    every component boundary.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</article>{" "}
{" "}
<article className="project-row reveal-right space-y-8" data-category="fullstack">{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">{" "}
<div className="lg:col-span-5 order-2 lg:order-1 space-y-4">{" "}
<p className="text-[11px] font-mono tracking-[0.2em] uppercase text-cyan-400">{" "}
03 / Full-Stack Travel App{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-4xl tracking-tight text-main">{" "}
<Link href="/projects/venture" className="transition-colors hover:text-lime-400">VENTURE PAKISTAN</Link>{" "}
</h2>{" "}
<p className="text-sm text-sub leading-relaxed">{" "}
&quot;Travel with Tariq&quot; — an interactive trip builder for
                    northern Pakistan destinations like Hunza Valley, with a
                    group cost estimator, WhatsApp booking handoff, and the
                    Sigma AI travel concierge.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">React 19</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">TypeScript</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Tailwind CSS v4</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">PostgreSQL / Supabase</span>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<a href="https://tariq-jameel-2024.github.io/venture-pakistan/" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Live Site</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024/venture-pakistan" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-cyan-400/60 transition-colors">{" "}
<span>GitHub</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
</div>{" "}
</div>{" "}
<div className="lg:col-span-7 order-1 lg:order-2">{" "}
<Link href="/projects/venture" className="tilt-card rounded-2xl overflow-hidden surface-card shadow-2xl group block" aria-label="View Venture Pakistan case study">{" "}
<img src="/assets/images/project-venture.webp" width="960" height="540" loading="lazy" decoding="async" alt="Venture Pakistan travel planner preview — northern Pakistan destinations and cost estimator" className="w-full aspect-video object-cover group-hover:scale-[1.04] transition-transform duration-700" />{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Problem{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Travelers planning group trips to northern Pakistan
                    struggle to compare routes, calculate shared budgets, and
                    hand a booking cleanly to a human — spreadsheets and chat
                    threads break down.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Architecture{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
React 19 + TypeScript SPA with Tailwind CSS v4 and a
                    PostgreSQL/Supabase data layer. Interactive destination
                    filter/builder, deterministic group cost estimator, Sigma AI
                    concierge, and a WhatsApp handoff that packages the
                    itinerary for the operator.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]">{" "}
Verification &amp; Testing{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
TypeScript strict-mode compile checks across components;
                    estimator math exercised across group-size and itinerary
                    edge cases; production static build shipped and verified
                    live on GitHub Pages with dark/light theme persistence.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</article>{" "}
{" "}
<article className="project-row reveal-left space-y-8" data-category="web3d fullstack">{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">{" "}
<div className="lg:col-span-7">{" "}
<Link href="/projects/gymnova" className="tilt-card rounded-2xl overflow-hidden surface-card shadow-2xl group relative block" aria-label="View Gymnova case study">{" "}
<img src="/assets/images/project-gymnova.webp" width="960" height="540" loading="lazy" decoding="async" alt="Gymnova 3D fitness platform preview — Three.js interactive homepage" className="w-full aspect-video object-cover object-top group-hover:scale-[1.04] transition-transform duration-700" />{" "}
<div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-[#fffaf5]/95 border border-orange-500/35 shadow-lg">{" "}
<img src="/assets/images/gymnova-logo.webp" width="266" height="78" loading="lazy" decoding="async" alt="Gymnova logo — 3D fitness and coaching platform" className="h-6 sm:h-7 w-auto object-contain" />{" "}
</div>{" "}
</Link>{" "}
</div>{" "}
<div className="lg:col-span-5 space-y-4">{" "}
<p className="text-[11px] font-mono tracking-[0.2em] uppercase text-orange-400">{" "}
04 / 3D Web & Automation{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-4xl tracking-tight text-main">{" "}
<Link href="/projects/gymnova" className="transition-colors hover:text-lime-400">GYMNOVA</Link>{" "}
</h2>{" "}
<p className="text-sm text-sub leading-relaxed">{" "}
Zero-build 3D fitness & coaching platform with a
                    Three.js r128 hero centerpiece, BMI calculator, 3-step Goal
                    Quiz, Member Hub drawer, and free Google Sheets booking
                    automation with 8:00 AM daily reports.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Three.js r128</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Tailwind CSS</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Apps Script Webhook</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">GitHub Pages</span>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<a href="https://tariq-jameel-2024.github.io/gymnova/" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Live Site</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024/gymnova" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-orange-400/60 transition-colors">{" "}
<span>GitHub</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Problem{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Static fitness websites cannot capture bookings or send
                    automated membership reminders without paying for a backend
                    server — and most gyms will not.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Architecture{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Zero-build HTML/CSS/JS + Tailwind frontend with a Three.js
                    r128 3D scene, connected to a CORS-safe Google Apps Script{" "}
<span className="text-main">doPost(e)</span>{" "}webhook writing live
                    to Google Sheets — plus BMI, Goal Quiz, and Member Hub
                    modules.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]">{" "}
Verification &amp; Testing{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
<span className="text-main">text/plain</span>{" "}payload dispatch
                    verified against Apps Script CORS behavior; 8:00 AM
                    Asia/Karachi scheduled email digests and 1-click{" "}
<span className="text-main">wa.me</span>{" "}expiry reminders
                    confirmed end-to-end — at zero server cost.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</article>{" "}
{" "}
<article className="project-row reveal-right space-y-8" data-category="python">{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">{" "}
<div className="lg:col-span-5 order-2 lg:order-1 space-y-4">{" "}
<p className="text-[11px] font-mono tracking-[0.2em] uppercase text-amber-400">{" "}
05 / Zero-Dependency Python Suite{" "}
</p>{" "}
<h2 className="font-display font-extrabold uppercase text-[clamp(1.1rem,5.5vw,1.875rem)] sm:text-4xl tracking-tight text-main">{" "}
<Link href="/projects/pythonSuite" className="transition-colors hover:text-lime-400">INTERNSHIP SYSTEMS</Link>{" "}
</h2>{" "}
<p className="text-sm text-sub leading-relaxed">{" "}
Production-tested Python 3 stdlib applications shipped
                    during Swynex Technologies & CodeAlpha internships: an
                    RBAC Recruitment Portal with SHA-256 verified inputs (6/6),
                    a Dual Web/CLI Chatbot (16/16), and a Stock Portfolio
                    Tracker with CSV/TXT export (18/18).{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px] text-sub">{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">Python 3 stdlib</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">http.server</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">40/40 unittest</span>{" "}
<span className="px-2.5 py-1 rounded-md border border-theme">RBAC & SHA-256</span>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-2">{" "}
<a href="https://github.com/tariq-jameel-2024/swynex-task04-recruitment-demo" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-black text-xs font-semibold hover:bg-amber-300 transition-colors">{" "}
<span>Recruitment Repo</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024/CodeAlpha_StockPortfolioTracker" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-amber-400/60 transition-colors">{" "}
<span>Stock Tracker</span>{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024/CodeAlpha_BasicChatbot" target="_blank" rel="noopener noreferrer" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-amber-400/60 transition-colors">{" "}
<span>Chatbot</span>{" "}
</a>{" "}
</div>{" "}
</div>{" "}
<div className="lg:col-span-7 order-1 lg:order-2">{" "}
<Link href="/projects/pythonSuite" className="tilt-card rounded-2xl overflow-hidden surface-card shadow-2xl p-5 sm:p-7 font-mono text-xs sm:text-[13px] leading-relaxed bg-[#0a0a0d] text-zinc-200 border border-white/10 block" aria-label="View Python Engineering Suite case study">{" "}
<div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">{" "}
<div className="flex items-center gap-2">{" "}
<span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>{" "}
<span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>{" "}
<span className="w-2.5 h-2.5 rounded-full bg-lime-400"></span>{" "}
<span className="ml-2 text-[11px] text-zinc-400">tariq@kali:~/internships$ python3 -m unittest</span>{" "}
</div>{" "}
<span className="text-[10px] px-2 py-0.5 rounded bg-lime-400/15 text-lime-400 animate-pulse">40 / 40 PASS</span>{" "}
</div>{" "}
<div className="space-y-2 text-zinc-300">{" "}
<p>{" "}
<span className="text-lime-400">✓</span>{" "}
swynex-task04-recruitment-demo —{" "}
<span className="text-zinc-400">RBAC + SHA-256 + 6/6 tests</span>{" "}
</p>{" "}
<p>{" "}
<span className="text-lime-400">✓</span>{" "}
CodeAlpha_BasicChatbot —{" "}
<span className="text-zinc-400">Web UI + CLI + 16/16 tests</span>{" "}
</p>{" "}
<p>{" "}
<span className="text-lime-400">✓</span>{" "}
CodeAlpha_StockPortfolioTracker —{" "}
<span className="text-zinc-400">CSV/TXT Export + 18/18 tests</span>{" "}
</p>{" "}
<div className="pt-3 mt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">{" "}
<span>Dependencies: 0 external packages (100% stdlib)</span>{" "}
<span className="text-lime-400">Status: Production Verified</span>{" "}
</div>{" "}
</div>{" "}
</Link>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Problem{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Internship systems had to demonstrate real correctness —
                    access control, input tampering, invalid state jumps —
                    without installing a single third-party package.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]"> 
Architecture{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
Python 3 stdlib{" "}<span className="text-main">http.server</span>{" "}
powering dual Web UI + CLI modes; RBAC recruiter/viewer
                    guard, SHA-256 checksum input verification, strict{" "}
<span className="text-main">open → pending → closed</span>{" "}state
                    machine, and CSV/TXT report exports.{" "}
</p>{" "}
</div>{" "}
<div className="project-breakdown-card rounded-xl border border-theme surface-secondary p-5">{" "}
<p className="project-breakdown-eyebrow font-mono text-[10px] uppercase tracking-[0.18em]">{" "}
Verification &amp; Testing{" "}
</p>{" "}
<p className="project-breakdown-body mt-2 text-[13px] text-sub leading-relaxed">{" "}
<span className="text-main">40/40</span>{" "}automated{" "}
<span className="text-main">unittest</span>{" "}checks green across
                    three repositories (6/6 + 16/16 + 18/18) — state
                    transitions, RBAC denials, and checksum rejections asserted
                    deterministically.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</article>{" "}
{" "}
{" "}
</div>{" "}
</div>{" "}
</section>{" "}
{" "}
<section className="relative py-16 sm:py-20 border-t border-theme surface-secondary">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
<div className="reveal flex flex-col sm:flex-row sm:items-center justify-between gap-6">{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Want the deep dive on any of these systems?{" "}
</p>{" "}
<p className="mt-1.5 text-sm text-sub">{" "}
Ask TJ AI above, or send the problem you&apos;re solving — I&apos;ll share
                the relevant architecture notes.{" "}
</p>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 shrink-0">{" "}
<Link href="/contact" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Contact</span>{" "}
<Icon name="arrow-up-right" className="w-3.5 h-3.5" />{" "}
</Link>{" "}
<a href="/assets/docs/Tariq-Jameel-CV.pdf" download="Tariq-Jameel-CV.pdf" target="_blank" rel="noopener noreferrer" className="download-cv-btn magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<Icon name="download" className="w-3.5 h-3.5" />{" "}
<span>Download CV</span>{" "}
</a>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</section>{" "}
      <ProjectFilters />
      <ProjectMedia />
    </main>
  );
}
