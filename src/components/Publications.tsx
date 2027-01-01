import { ArrowUpRight, Cloud, FileText, ShieldCheck, Sparkles } from "lucide-react";
import PublicationsBrowser from "@/components/PublicationsBrowser";
import { PUBLICATIONS, XSYPHER_AVATAR, XSYPHER_URL } from "@/lib/publications";

const XSYPHER_LOGO = "/assets/images/xsypher-logo.webp";

export default function Publications() {
  return (
    <main>
      <section
        id="publications"
        className="relative pt-32 sm:pt-36 pb-8 sm:pb-10 border-b border-theme surface-bg overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-6">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-lime-400 font-medium mb-2">
                04 — Writing &amp; Dispatches
              </p>
              <h1 className="font-display font-extrabold uppercase text-[clamp(1.7rem,7.6vw,2.25rem)] sm:text-6xl lg:text-7xl leading-[0.92] tracking-tight text-main">
                <span className="sr-only">
                  Publications by Tariq Jameel
                </span>{" "}
                <span aria-hidden="true">PUBLICATIONS</span>
              </h1>
            </div>
            <p className="max-w-xl text-sm text-sub leading-relaxed">
              Technical breakdowns and security dispatches authored by Tariq
              Jameel as Co-Founder &amp; Editor-in-Chief at{" "}
              <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="text-main underline decoration-lime-400/40 underline-offset-4 transition-colors hover:text-lime-400">xSypher</a>.
            </p>
          </div>

          <article
            className="reveal-scale relative mt-6 sm:mt-8 rounded-2xl surface-card p-5 sm:p-6 lg:p-7 shadow-2xl overflow-hidden"
            aria-label="xSypher executive publication"
          >
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={XSYPHER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit xSypher (opens in a new tab)"
                    className="inline-flex items-center gap-2.5"
                  >
                    <img
                      src={XSYPHER_LOGO}
                      width="163"
                      height="31"
                      loading="lazy"
                      decoding="async"
                      alt="xSypher logo — independent technology and security publication"
                      className="h-6 w-auto object-contain"
                    />
                  </a>
                  <span
                    className="hidden sm:block h-4 w-px bg-[var(--border-subtle)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime-400">
                    Executive Publication
                  </span>
                </div>

                <div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-main">
                    <a href="https://xsypher.com" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-lime-400">xSypher</a>
                  </h2>
                  <p className="mt-2 font-grotesk text-base sm:text-lg font-semibold text-main">
                    Independent Technology &amp; Security Publication
                  </p>
                  <p className="mt-2 max-w-2xl text-sm text-sub leading-relaxed">
                    Sharp technical breakdowns across AI systems, cybersecurity,
                    cloud infrastructure, and hardware — led by Tariq Jameel.
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-1">
                  <img
                    src={XSYPHER_AVATAR}
                    width="52"
                    height="52"
                    loading="lazy"
                    decoding="async"
                    alt=""
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-lime-400/40 object-cover bg-white/5 shrink-0"
                  />
                  <p className="font-grotesk text-sm text-main leading-relaxed">
                    <span className="font-semibold">Tariq Jameel</span>
                    <span className="text-sub"> — </span>
                    <span className="text-lime-400 font-medium">
                      Co-Founder &amp; Editor-in-Chief
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-sub pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-lime-400/30 bg-lime-400/10 text-main font-medium">
                    <FileText className="w-3.5 h-3.5 text-lime-400" />
                    {PUBLICATIONS.length} authored dispatches
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme surface-secondary">
                    <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                    AI Systems
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme surface-secondary">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
                    Cybersecurity
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-theme surface-secondary">
                    <Cloud className="w-3.5 h-3.5 text-lime-400" />
                    Cloud &amp; Infra
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4 lg:border-l lg:border-theme lg:pl-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sub">
                  Read the latest dispatches
                </p>
                <a
                  href={XSYPHER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic-btn inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-400 text-black text-sm font-semibold hover:bg-lime-300 transition-colors"
                >
                  <span>Visit xSypher</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-sub leading-relaxed lg:text-right max-w-xs">
                  Independent technology &amp; security coverage — read every
                  issue at{" "}
                  <span className="font-mono text-main">xSypher</span>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <PublicationsBrowser />
    </main>
  );
}
