import Icon from "@/components/Icon";
import Link from "next/link";
import ServicesAccordion from "@/components/ServicesAccordion";

export default function Services() {
  return (
    <main>
{" "}
{" "}
<section id="services" className="relative pt-32 sm:pt-36 pb-24 sm:pb-32 overflow-hidden surface-bg">{" "}
{" "}
<canvas id="leavesCanvas" aria-hidden="true"></canvas>{" "}
{" "}
<div className="absolute inset-0 pointer-events-none overflow-hidden z-0">{" "}
<div className="warm-glow-breathe absolute -left-24 top-1/4 w-[420px] h-[420px] rounded-full blur-[120px]" style={{ background: "radial-gradient(circle, #ea580c, transparent 70%)" }}></div>{" "}
<div className="warm-glow-breathe absolute right-0 bottom-10 w-[360px] h-[360px] rounded-full blur-[110px]" style={{ background: "radial-gradient(circle, #f97316, transparent 70%)", animationDelay: "-3.5s" }}></div>{" "}
</div>{" "}
<div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">{" "}
{" "}
<div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">{" "}
<div>{" "}
<p className="text-xs tracking-[0.2em] uppercase text-orange-500 font-medium mb-3">{" "}
02 — Capabilities{" "}
</p>{" "}
<p className="max-w-md text-sm text-sub leading-relaxed">{" "}
Concrete engineering offerings for serious clients and employers
                — every engagement ships with defined deliverables, a named tech
                stack, and a verification workflow.{" "}
</p>{" "}
</div>{" "}
<h1 className="font-display font-extrabold uppercase text-[clamp(1.7rem,7.6vw,2.25rem)] sm:text-6xl lg:text-7xl leading-[0.92] tracking-tight text-left sm:text-right text-main">{" "}
<span className="sr-only">Services by Tariq Jameel</span>{" "}
<span aria-hidden="true">WHAT I<br />CAN DO</span>
</h1>{" "}
</div>{" "}
{" "}
<div id="servicesAccordion" className="border-t border-theme divide-y divide-[var(--border-subtle)] backdrop-blur-[2px]">{" "}
{" "}
<div className="accordion-item reveal open group">{" "}
<h2 className="m-0">{" "}
<button type="button" id="serviceTrigger1" aria-expanded="true" aria-controls="servicePanel1" className="accordion-trigger w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left hover:px-2 transition-all">{" "}
<div className="flex items-baseline gap-5 sm:gap-10">{" "}
<span className="font-mono text-xs sm:text-sm text-orange-500">01</span>{" "}
<span className="font-grotesk font-semibold uppercase tracking-wide text-base sm:text-xl lg:text-2xl text-main">Full-Stack Web Applications</span>{" "}
</div>{" "}
<Icon name="arrow-right" className="accordion-arrow w-5 h-5 text-sub transition-transform duration-300 shrink-0" />{" "}
</button>{" "}
</h2>{" "}
<div className="accordion-body" id="servicePanel1" role="region" aria-labelledby="serviceTrigger1" aria-hidden="false">{" "}
<div className="pb-7 pl-9 sm:pl-16 pr-4 max-w-3xl text-sm text-sub space-y-3">{" "}
<p>{" "}
Production web systems built from database schema to
                    polished UI — typed React 19 / Next.js frontends, FastAPI
                    services, and PostgreSQL/Supabase data layers with auth,
                    forms, and deployment handled end-to-end.{" "}
</p>{" "}
<p className="text-[12px] leading-relaxed">{" "}
<span className="text-main font-medium">Deliverables:</span>{" "}
production deployment (Vercel / GitHub Pages) · PostgreSQL
                    schema + REST API layer · responsive dark/light UI ·
                    contact & admission workflows.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px]">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Next.js</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">React 19 + TypeScript</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">FastAPI</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">PostgreSQL / Supabase</span>{" "}
</div>{" "}
<p className="font-mono text-[11px] text-orange-400">{" "}
Workflow: schema → API → UI → test → deploy{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="accordion-item reveal group">{" "}
<h2 className="m-0">{" "}
<button type="button" id="serviceTrigger2" aria-expanded="false" aria-controls="servicePanel2" className="accordion-trigger w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left hover:px-2 transition-all">{" "}
<div className="flex items-baseline gap-5 sm:gap-10">{" "}
<span className="font-mono text-xs sm:text-sm text-orange-500">02</span>{" "}
<span className="font-grotesk font-semibold uppercase tracking-wide text-base sm:text-xl lg:text-2xl text-main">Python Automation & Webhook Pipelines</span>{" "}
</div>{" "}
<Icon name="arrow-right" className="accordion-arrow w-5 h-5 text-sub transition-transform duration-300 shrink-0" />{" "}
</button>{" "}
</h2>{" "}
<div className="accordion-body" id="servicePanel2" role="region" aria-labelledby="serviceTrigger2" aria-hidden="true">{" "}
<div className="pb-7 pl-9 sm:pl-16 pr-4 max-w-3xl text-sm text-sub space-y-3">{" "}
<p>{" "}
Serverless data pipelines that move information without a
                    paid backend — CORS-safe Google Apps Script{" "}
<code className="text-main">doPost(e)</code>{" "}webhooks, Google
                    Sheets automation, scheduled email digests, and REST
                    integrations with offline fallbacks.{" "}
</p>{" "}
<p className="text-[12px] leading-relaxed">{" "}
<span className="text-main font-medium">Deliverables:</span>{" "}
webhook endpoints writing live to Google Sheets · 8:00 AM
                    Asia/Karachi daily email reports · 1-click WhatsApp handoffs
                    · localStorage offline fallback.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px]">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Google Apps Script</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">REST Integrations</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Google Sheets</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Python 3 stdlib</span>{" "}
</div>{" "}
<p className="font-mono text-[11px] text-orange-400">{" "}
Workflow: payload → validate → webhook → sheet → digest{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="accordion-item reveal group">{" "}
<h2 className="m-0">{" "}
<button type="button" id="serviceTrigger3" aria-expanded="false" aria-controls="servicePanel3" className="accordion-trigger w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left hover:px-2 transition-all">{" "}
<div className="flex items-baseline gap-5 sm:gap-10">{" "}
<span className="font-mono text-xs sm:text-sm text-orange-500">03</span>{" "}
<span className="font-grotesk font-semibold uppercase tracking-wide text-base sm:text-xl lg:text-2xl text-main">Interactive 3D Web Experiences</span>{" "}
</div>{" "}
<Icon name="arrow-right" className="accordion-arrow w-5 h-5 text-sub transition-transform duration-300 shrink-0" />{" "}
</button>{" "}
</h2>{" "}
<div className="accordion-body" id="servicePanel3" role="region" aria-labelledby="serviceTrigger3" aria-hidden="true">{" "}
<div className="pb-7 pl-9 sm:pl-16 pr-4 max-w-3xl text-sm text-sub space-y-3">{" "}
<p>{" "}
GPU-accelerated hero scenes and motion systems — Three.js /
                    WebGL centerpieces, orbital particle canvases, mouse-parallax
                    depth layers, 3D tilt cards, and scroll-driven reveals tuned
                    to 60fps on mobile.{" "}
</p>{" "}
<p className="text-[12px] leading-relaxed">{" "}
<span className="text-main font-medium">Deliverables:</span>{" "}
WebGL hero scene · parallax + entrance motion system ·
                    persistent dark/light theming · zero-build static hosting
                    with reduced-motion fallbacks.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px]">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Three.js r128</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">WebGL</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Canvas 2D</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Tailwind CSS</span>{" "}
</div>{" "}
<p className="font-mono text-[11px] text-orange-400">{" "}
Workflow: scene design → geometry/lighting → motion → perf
                    budget → deploy{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="accordion-item reveal group">{" "}
<h2 className="m-0">{" "}
<button type="button" id="serviceTrigger4" aria-expanded="false" aria-controls="servicePanel4" className="accordion-trigger w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-left hover:px-2 transition-all">{" "}
<div className="flex items-baseline gap-5 sm:gap-10">{" "}
<span className="font-mono text-xs sm:text-sm text-orange-500">04</span>{" "}
<span className="font-grotesk font-semibold uppercase tracking-wide text-base sm:text-xl lg:text-2xl text-main">Security-First Code Audits & Architecture</span>{" "}
</div>{" "}
<Icon name="arrow-right" className="accordion-arrow w-5 h-5 text-sub transition-transform duration-300 shrink-0" />{" "}
</button>{" "}
</h2>{" "}
<div className="accordion-body" id="servicePanel4" role="region" aria-labelledby="serviceTrigger4" aria-hidden="true">{" "}
<div className="pb-7 pl-9 sm:pl-16 pr-4 max-w-3xl text-sm text-sub space-y-3">{" "}
<p>{" "}
Architecture review with a security lens: input validation
                    paths, role-based access design, checksum verification,
                    dependency audits, and written decision records — the same
                    discipline behind SyscallAegis Labs&apos; Linux runtime
                    telemetry probe and <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>&apos;s CVE research.{" "}
</p>{" "}
<p className="text-[12px] leading-relaxed">{" "}
<span className="text-main font-medium">Deliverables:</span>{" "}
threat-model & validation review · RBAC and state-machine
                    design · dependency/attack-surface audit · architecture
                    decision documentation.{" "}
</p>{" "}
<div className="flex flex-wrap gap-2 text-[11px]">{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Kali Linux</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">RBAC Design</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">SHA-256 Verification</span>{" "}
<span className="px-2.5 py-1 rounded-full border border-theme text-main">Code Review</span>{" "}
</div>{" "}
<p className="font-mono text-[11px] text-orange-400">{" "}
Workflow: map surface → test inputs → audit deps → report
                    fixes{" "}
</p>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
</div>{" "}
{" "}
<div className="reveal mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl surface-card p-6 sm:p-8">{" "}
<div>{" "}
<p className="font-grotesk font-semibold text-lg sm:text-xl text-main">{" "}
Scope a build or an audit.{" "}
</p>{" "}
<p className="mt-1.5 text-sm text-sub">{" "}
Send the problem, the stack, and the deadline — you get a
                concrete plan back, not a sales pitch.{" "}
</p>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 shrink-0">{" "}
<Link href="/contact" className="magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black text-xs font-semibold hover:bg-lime-300 transition-colors">{" "}
<span>Start a Conversation</span>{" "}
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
      <ServicesAccordion />
    </main>
  );
}
