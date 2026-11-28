import { motion } from "framer-motion";
import { Link, useParams, Navigate } from "react-router-dom";
import { useState } from "react";
import { ArrowUpRight, MapPin, Calendar, Layers, CheckCircle2 } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import { projects, type Project } from "@/data/projects";
import { JOHNNIES_CASE_STUDY } from "@/data/johnniesCaseStudy";
import { ProjectImagePlaceholder } from "@/components/ui/ProjectImagePlaceholder";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import SplitText from "@/components/ui/SplitText";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PhaseTimeline } from "@/components/case-study/PhaseTimeline";
import { MediaArchive } from "@/components/case-study/MediaArchive";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const contentBlocks = (p: Project) => [
  { label: "01 · The Situation", h3: "Starting from zero", body: p.situation },
  { label: "02 · The Challenge", h3: "What made it complex", body: p.challenge },
  { label: "03 · The Strategy & Build", h3: "Full-funnel architecture", body: p.approach },
];

const KPI_CARD_STYLES = [
  { bar: "linear-gradient(90deg, #4F46E5, #06B6D4)", bg: "bg-white", tint: "text-indigo-700" },
  { bar: "linear-gradient(90deg, #06B6D4, #10B981)", bg: "bg-white", tint: "text-cyan-700" },
  { bar: "linear-gradient(90deg, #10B981, #059669)", bg: "bg-white", tint: "text-emerald-700" },
  { bar: "linear-gradient(90deg, #F97316, #EC4899)", bg: "bg-white", tint: "text-amber-700" },
];

export default function CaseStudy() {
  const [assetError, setAssetError] = useState(false);
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);

  usePageMeta({
    title: p ? `${p.name} — Case Study` : "Case Study",
    description: p
      ? p.outcome
      : "Explore CybiconZ digital engineering and growth case studies.",
  });

  if (!p) return <Navigate to="/work" replace />;

  const isJohnnies = Boolean(p.hasRichArchive);
  const otherProjects = projects.filter((x) => x.slug !== p.slug);

  return (
    <SiteShell>
      {/* SECTION 1: BRIGHT AURORA HERO */}
      <section
        data-section="hero-section"
        className="relative aurora-hero pt-32 sm:pt-36 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 grid-overlay pointer-events-none opacity-80" />

        <div className="container relative z-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              ← Back to Work
            </Link>

            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold bg-emerald-50 border border-emerald-200 text-emerald-700">
              <span className="animate-pulse-dot shrink-0 w-[7px] h-[7px] rounded-full bg-emerald-500" />
              {p.status}
            </span>
          </div>

          {/* Location & Timeline Eyebrow */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-9 font-mono text-[11px] uppercase tracking-[0.16em] text-indigo-600 font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {isJohnnies ? JOHNNIES_CASE_STUDY.location : p.location}
            </span>
            <span className="text-slate-300 hidden sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 font-normal">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              {isJohnnies ? JOHNNIES_CASE_STUDY.retainerWindow : p.timeline}
            </span>
          </div>

          {/* Project Title */}
          <h1
            className="font-display font-extrabold text-slate-900 leading-[0.94] mt-4 max-w-5xl"
            style={{
              fontSize: "clamp(42px, 7vw, 84px)",
              letterSpacing: "-0.045em",
            }}
          >
            <SplitText as="span">{p.name}</SplitText>
          </h1>

          {/* Outcome + Action Buttons */}
          <div className="mt-7 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
            <p className="font-sans text-[17px] sm:text-[18px] text-slate-600 leading-[1.75] max-w-2xl">
              {p.outcome}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] text-white font-sans font-semibold text-[13px] transition-all hover:brightness-110 shadow-[0_8px_22px_rgba(79,70,229,0.26)]"
                  style={{
                    background: "linear-gradient(135deg, #4F46E5, #7C3AED, #0EA5E9)",
                  }}
                >
                  Visit {p.liveDisplay ?? "Live Site"}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {isJohnnies && (
                <a
                  href="#creative-archive"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white border border-slate-200/90 text-slate-900 font-sans font-semibold text-[13px] hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors shadow-sm"
                >
                  <Layers className="w-4 h-4 text-indigo-600" />
                  Browse {JOHNNIES_CASE_STUDY.mediaAuditSummary.uniqueShowcased} Creative Assets
                </a>
              )}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-7 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/90 border border-slate-200/90 text-slate-700 shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Hero Browser Showcase */}
          <motion.div className="mt-11" {...fadeUp(0.1)}>
            <BrowserFrame
              url={p.liveDisplay ?? `${p.slug}.com`}
              accentColor={p.serviceColor}
            >
              <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-slate-100">
                {assetError ? (
                  <ProjectImagePlaceholder
                    projectName={p.name}
                    serviceColor={p.serviceColor}
                  />
                ) : (
                  <img
                    src={p.image}
                    alt={`${p.name} website showcase`}
                    loading="eager"
                    onError={() => setAssetError(true)}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                )}
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: KPI BENTO STRIP */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="container">
          <div className="flex items-center gap-3 mb-8">
            <span
              className="w-6 h-[2.5px] rounded-full"
              style={{ background: "linear-gradient(90deg, #4F46E5, #06B6D4)" }}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-600 font-semibold">
              Measured Impact &amp; Deliverables
            </span>
          </div>

          {isJohnnies ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {JOHNNIES_CASE_STUDY.kpis.map((kpi, idx) => {
                const st = KPI_CARD_STYLES[idx % KPI_CARD_STYLES.length];
                return (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative p-6 rounded-[20px] ${st.bg} border border-slate-200/90 shadow-[0_10px_32px_rgba(15,23,42,0.05)] flex flex-col justify-between overflow-hidden hover:-translate-y-1 transition-all duration-300`}
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-[3.5px]"
                      style={{ background: st.bar }}
                    />
                    <div>
                      <p
                        className={`font-display font-extrabold leading-none mt-1 ${st.tint}`}
                        style={{
                          fontSize: "clamp(34px, 4vw, 46px)",
                          letterSpacing: "-0.04em",
                        }}
                      >
                        {kpi.value}
                      </p>
                      <p className="font-sans font-bold text-[15px] text-slate-900 mt-3">
                        {kpi.label}
                      </p>
                    </div>
                    <p className="font-sans text-[13px] text-slate-600 leading-relaxed mt-4 pt-4 border-t border-slate-100">
                      {kpi.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {p.kpis.map((kpi, idx) => {
                const st = KPI_CARD_STYLES[idx % KPI_CARD_STYLES.length];
                return (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    className="relative p-6 rounded-[20px] bg-white border border-slate-200/90 shadow-sm overflow-hidden"
                  >
                    <div
                      className="absolute top-0 left-0 right-0 h-[3px]"
                      style={{ background: st.bar }}
                    />
                    <p
                      className={`font-display font-extrabold leading-none ${st.tint}`}
                      style={{ fontSize: "clamp(26px, 3.2vw, 38px)" }}
                    >
                      {kpi.value}
                    </p>
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-slate-600 mt-3">
                      {kpi.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: NARRATIVE + STICKY DOSSIER */}
      <section className="py-20 sm:py-24 aurora-soft border-t border-slate-200/70">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-14 lg:gap-16">
            {/* STICKY SIDEBAR */}
            <aside className="lg:w-[33%] shrink-0">
              <div className="lg:sticky lg:top-24 rounded-[20px] p-6 sm:p-7 bg-white border border-slate-200/90 shadow-[0_14px_40px_rgba(15,23,42,0.06)]">
                {p.logo && (
                  <div className="mb-6 inline-flex">
                    <div className="bg-slate-900 rounded-[12px] px-4 py-2.5 shadow-sm">
                      <img
                        src={p.logo}
                        alt={`${p.name} logo`}
                        className="h-11 w-auto object-contain block"
                      />
                    </div>
                  </div>
                )}

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-600 font-semibold mb-4">
                  Engagement Dossier
                </p>

                {[
                  { label: "Client", value: isJohnnies ? JOHNNIES_CASE_STUDY.client : p.name },
                  { label: "Location", value: isJohnnies ? JOHNNIES_CASE_STUDY.location : p.location },
                  {
                    label: "Timeline",
                    value: isJohnnies ? JOHNNIES_CASE_STUDY.retainerWindow : p.timeline,
                  },
                  { label: "CybiconZ Role", value: isJohnnies ? JOHNNIES_CASE_STUDY.role : p.service },
                  { label: "Sector", value: p.sector },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="py-3.5 border-b border-slate-100 last:border-b-0"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-1">
                      {label}
                    </p>
                    <p className="font-sans font-semibold text-[13.5px] text-slate-800 leading-relaxed">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </aside>

            {/* MAIN NARRATIVE */}
            <div className="flex-1 min-w-0">
              {contentBlocks(p).map((block, i) => (
                <motion.div
                  key={block.label}
                  className={i > 0 ? "mt-11" : ""}
                  {...fadeUp(i * 0.06)}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-600 font-semibold mb-2">
                    {block.label}
                  </p>
                  <h3 className="font-display font-bold text-slate-900 leading-tight text-[26px] sm:text-[32px]">
                    {block.h3}
                  </h3>
                  <p className="mt-3.5 font-sans text-[16px] text-slate-600 leading-[1.82]">
                    {block.body}
                  </p>
                </motion.div>
              ))}

              <hr className="my-12 border-slate-200/80" />

              <motion.div {...fadeUp(0.05)}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-indigo-600 font-semibold mb-2">
                  04 · Scope Delivered
                </p>
                <h3 className="font-display font-bold text-slate-900 leading-tight text-[26px] sm:text-[32px] mb-6">
                  Complete system deliverables
                </h3>
                <ul className="grid grid-cols-1 gap-3">
                  {p.delivering.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 rounded-xl p-4 bg-white border border-slate-200/90 shadow-sm hover:border-indigo-300 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600" />
                      <span className="font-sans font-medium text-[14.5px] text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5: PHASE TIMELINE + FULL DEDUPLICATED MEDIA ARCHIVE */}
      {isJohnnies && (
        <>
          <PhaseTimeline />
          <MediaArchive />
        </>
      )}

      {/* NEXT CASE STUDY CROSS-LINK */}
      {otherProjects.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
          <div className="container">
            <div className="flex items-center justify-between gap-4 mb-7">
              <div className="flex items-center gap-3">
                <span
                  className="w-6 h-[2.5px] rounded-full"
                  style={{ background: "linear-gradient(90deg, #4F46E5, #EC4899)" }}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
                  Explore Next Case Study
                </span>
              </div>
              <Link
                to="/work"
                className="font-mono text-[11px] uppercase tracking-widest text-indigo-600 hover:text-indigo-800 font-semibold transition-colors"
              >
                All Projects →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {otherProjects.map((next) => (
                <Link
                  key={next.slug}
                  to={`/work/${next.slug}`}
                  data-cursor="view"
                  className="group rounded-[20px] p-6 sm:p-8 bg-slate-50/80 border border-slate-200/90 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-24 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white shadow-sm">
                      <img
                        src={next.image}
                        alt={next.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                        {next.service} · {next.location}
                      </p>
                      <h3 className="font-display font-bold text-slate-900 text-[22px] sm:text-[28px] mt-1 group-hover:text-indigo-700 transition-colors">
                        {next.name}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-indigo-600 font-bold group-hover:translate-x-1 transition-transform">
                    View Case Study →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ClosingCTA />
    </SiteShell>
  );
}
