import { useState } from "react";
import SiteShell from "@/components/site/SiteShell";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, Layers, MapPin } from "lucide-react";
import ClosingCTA from "@/components/sections/ClosingCTA";
import SplitText from "@/components/ui/SplitText";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { usePageMeta } from "@/hooks/usePageMeta";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const FILTER_CAPABILITIES = [
  "All",
  "Web Engineering",
  "AI & Automation",
  "Brand Identity",
  "Growth Marketing",
  "E-Commerce",
];

export default function WorkPage() {
  const [selectedCapability, setSelectedCapability] = useState("All");

  usePageMeta({
    title: "Work — Full-Stack Web, AI Content & Growth Case Studies",
    description:
      "Explore CybiconZ case studies across custom web engineering, technical SEO, generative AI video production, and full-funnel digital marketing.",
  });

  const filtered =
    selectedCapability === "All"
      ? projects
      : projects.filter((p) => p.capabilities.includes(selectedCapability));

  return (
    <SiteShell>
      {/* HERO (#060608) */}
      <section
        data-section="hero-section"
        className="relative bg-[#060608] pt-36 sm:pt-40 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div
          aria-hidden
          className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{ background: "rgba(79,70,229,0.14)", filter: "blur(130px)" }}
        />

        <div className="container relative z-10">
          <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-5">
            <span className="w-5 h-[2px] bg-[#4F46E5]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#818CF8]">
              Portfolio · Digital Revenue Systems
            </span>
          </motion.div>

          <h1
            className="font-display font-extrabold text-white leading-[0.92] mt-4 max-w-5xl"
            style={{
              fontSize: "clamp(40px, 6.8vw, 84px)",
              letterSpacing: "-0.045em",
            }}
          >
            <SplitText as="span" className="block">
              Work built to compound.
            </SplitText>
            <SplitText
              as="span"
              className="block"
              style={{ color: "rgba(255,255,255,0.48)" }}
              delay={0.22}
            >
              Web, AI &amp; Growth Case Studies.
            </SplitText>
          </h1>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.p
              className="max-w-xl leading-[1.75] text-[16px] sm:text-[17px] text-white/70"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              We don’t just ship standalone websites. We engineer custom web
              platforms, technical SEO foundations, AI video engines, and
              targeted acquisition campaigns measured by real business outcomes.
            </motion.p>

            {/* Capability Filter Pills */}
            <motion.div
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              {FILTER_CAPABILITIES.map((cap) => {
                const active = selectedCapability === cap;
                return (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setSelectedCapability(cap)}
                    className={`font-mono text-[10px] uppercase tracking-[0.16em] px-4 py-2.5 rounded-[10px] transition-all cursor-pointer ${
                      active
                        ? "bg-[#4F46E5] text-white shadow-[0_6px_22px_rgba(79,70,229,0.35)]"
                        : "bg-white/[0.03] border border-white/[0.09] text-white/65 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {cap}
                  </button>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES LIST (#0A0A12) */}
      <section
        className="py-16 sm:py-24 bg-[#0A0A12]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="container flex flex-col gap-10">
          {filtered.map((p, i) => {
            const isRich = Boolean(p.hasRichArchive);
            const mediaPreviews = p.gallery.slice(1, 4);

            return (
              <motion.article
                key={`${selectedCapability}-${p.slug}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-[20px] overflow-hidden bg-[#0F0F1C] border border-white/[0.08] hover:border-white/20 transition-all duration-300"
                style={{
                  boxShadow:
                    "0 12px 48px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04)",
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
                  {/* Left Visuals */}
                  <Link
                    to={`/work/${p.slug}`}
                    data-cursor="view"
                    className="block p-5 sm:p-7 lg:p-8 bg-[#0B0B15]/75"
                  >
                    <BrowserFrame
                      url={p.liveDisplay ?? `${p.slug}.com`}
                      accentColor={p.serviceColor}
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#060608]">
                        <img
                          src={p.image}
                          alt={p.name}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </BrowserFrame>

                    {isRich && mediaPreviews.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        {mediaPreviews.map((thumb, idx) => (
                          <div
                            key={thumb}
                            className="relative aspect-[16/10] rounded-[10px] overflow-hidden border border-white/[0.08]"
                          >
                            <img
                              src={thumb}
                              alt={`${p.name} reel preview ${idx + 1}`}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            <span className="absolute bottom-1.5 left-2 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/90">
                              <Film className="w-2.5 h-2.5 text-[#818CF8]" />
                              {idx === 0
                                ? "World Cup AI"
                                : idx === 1
                                ? "Moon Landing"
                                : "Skyline VFX"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </Link>

                  {/* Right Details */}
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#818CF8]">
                          <MapPin className="w-3 h-3" />
                          {p.location} · {p.timeline}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider"
                          style={{
                            background: `${p.statusColor}18`,
                            border: `1px solid ${p.statusColor}38`,
                            color: p.statusColor,
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: p.statusColor }}
                          />
                          {p.status}
                        </span>
                      </div>

                      <Link to={`/work/${p.slug}`} data-cursor="view">
                        <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] text-white leading-[0.98] hover:text-[#C7D2FE] transition-colors">
                          {p.name}
                        </h2>
                      </Link>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-white/50 mt-2">
                        {p.service}
                      </p>

                      <p className="text-[15px] mt-5 leading-[1.75] text-white/70">
                        {p.outcome}
                      </p>

                      {/* KPI Bento Strip */}
                      <div className="mt-7 grid grid-cols-2 gap-3">
                        {p.kpis.map((kpi) => (
                          <div
                            key={kpi.label}
                            className="p-3.5 rounded-xl bg-[#0A0A12] border border-white/[0.07]"
                          >
                            <p className="font-display font-bold text-[20px] text-white leading-none">
                              {kpi.value}
                            </p>
                            <p className="font-mono text-[9.5px] uppercase tracking-wider text-white/50 mt-1.5">
                              {kpi.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/work/${p.slug}`}
                        data-cursor="view"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#4F46E5] hover:bg-[#4338CA] text-white font-sans font-semibold text-[13px] transition-colors"
                      >
                        {isRich ? (
                          <>
                            <Layers className="w-4 h-4" />
                            Open Full Case Study &amp; Archive
                          </>
                        ) : (
                          "Read Case Study"
                        )}
                        <span>→</span>
                      </Link>

                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/60 hover:text-white transition-colors"
                        >
                          {p.liveDisplay}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <ClosingCTA />
    </SiteShell>
  );
}
