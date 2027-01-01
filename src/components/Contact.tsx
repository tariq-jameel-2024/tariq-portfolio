import Icon from "@/components/Icon";
import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <main>
{" "}
{" "}
<section id="contact" className="relative pt-28 pb-24 sm:pb-32 surface-secondary">{" "}
<div className="max-w-7xl mx-auto px-5 sm:px-8">{" "}
{" "}
<div className="reveal mb-12 sm:mb-16 max-w-3xl">{" "}
<p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-3">{" "}
06 — Get In Touch{" "}
</p>{" "}
<h1 className="font-display font-extrabold uppercase text-[clamp(1.65rem,7.4vw,1.875rem)] sm:text-5xl leading-tight tracking-tight text-main">{" "}
<span className="sr-only">Contact Tariq Jameel — Peshawar, Pakistan</span>{" "}
<span aria-hidden="true">LET&apos;S BUILD SOMETHING SHARP.</span>
</h1>{" "}
<p className="mt-4 text-sm text-sub leading-relaxed">{" "}
Have a website, full-stack web app, or Python automation idea?
              Send a message below or reach out directly via GitHub and
              LinkedIn.{" "}
</p>{" "}
</div>{" "}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">{" "}
{" "}
<div className="reveal-left lg:col-span-5 space-y-5">{" "}
<div className="space-y-3 text-sm">{" "}
<a href="mailto:tariqjameel@xsypher.com" className="flex items-center gap-3 text-sub hover:text-main transition-colors">{" "}
<Icon name="mail" className="w-4 h-4 text-lime-400" />{" "}
<span>tariqjameel@xsypher.com</span>{" "}
</a>{" "}
<a href="https://github.com/tariq-jameel-2024" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sub hover:text-main transition-colors">{" "}
<Icon name="github" className="w-4 h-4 text-lime-400" />{" "}
<span>GitHub Profile</span>{" "}
</a>{" "}
<a href="https://www.linkedin.com/in/tariq-jameel-dev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sub hover:text-main transition-colors">{" "}
<Icon name="linkedin" className="w-4 h-4 text-lime-400" />{" "}
<span>LinkedIn Profile</span>{" "}
</a>{" "}
<p className="flex items-center gap-3 text-sub">{" "}
<Icon name="map-pin" className="w-4 h-4 text-lime-400" />{" "}
<span>Peshawar, Khyber Pakhtunkhwa, Pakistan</span>{" "}
</p>{" "}
</div>{" "}
{" "}
<div className="rounded-2xl surface-card p-5 flex items-start gap-3.5">{" "}
<span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-pulse mt-1.5 shrink-0"></span>{" "}
<div>{" "}
<p className="text-[10px] tracking-[0.18em] uppercase text-sub mb-1">{" "}
Availability Status{" "}
</p>{" "}
<p className="text-sm font-medium text-main">{" "}
Available for Freelance & Engineering Roles{" "}
</p>{" "}
<p className="mt-1.5 text-xs text-sub leading-relaxed">{" "}
Full-stack web platforms, Python backend automation, and AI &amp;
                    Linux security systems — remote worldwide or on-site in
                    KP.{" "}
</p>{" "}
</div>{" "}
</div>{" "}
<div className="flex flex-wrap items-center gap-3 pt-1">{" "}
<a href="/assets/docs/Tariq-Jameel-CV.pdf" download="Tariq-Jameel-CV.pdf" target="_blank" rel="noopener noreferrer" className="download-cv-btn magnetic-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-400 text-black font-semibold text-xs tracking-wide hover:bg-lime-300 transition-colors">{" "}
<Icon name="download" className="w-3.5 h-3.5" />{" "}
<span>Download CV</span>{" "}
</a>{" "}
<button type="button" id="openAiFromIntro" className="magnetic-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-theme text-xs font-medium text-main hover:border-lime-400/60 transition-colors">{" "}
<Icon name="sparkles" className="w-3.5 h-3.5" />{" "}
<span>Ask TJ AI</span>{" "}
</button>{" "}
</div>{" "}
<p className="text-xs text-sub leading-relaxed pt-2 border-t border-theme">{" "}
Typical response window: within 24 hours. For hiring or
                collaboration inquiries, include your timeline and stack in the
                first message.{" "}
</p>{" "}
</div>{" "}
{" "}
<ContactForm />{" "}
</div>{" "}
</div>{" "}
</section>{" "}
    </main>
  );
}
