import { motion } from "framer-motion";
import { Link, useParams, Navigate } from "react-router-dom";
import { useState } from "react";
import { ArrowUpRight, MapPin, Calendar, Layers, Check } from "lucide-react";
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
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const contentBlocks = (p: Project) => [
  { label: "01 / The Situation", h3: p.isConcept ? "Design & Engineering Brief" : "Starting Point", body: p.situation },
  { label: "02 / The Challenge", h3: "Key Complexity", body: p.challenge },
  { label: "03 / The Architecture", h3: "End-to-End Execution", body: p.approach },
];

export default function CaseStudy() {
  const [assetError, setAssetError] = useState(false);
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);

  usePageMeta({
    title: p ? `${p.name} — ${p.isConcept ? "Studio Concept" : "Case Study"} | CybiconZ` : "Case Study",
    description: p ? p.outcome : "Explore CybiconZ digital engineering, brand, and growth case studies.",
  });

  if (!p) return <Navigate to="/work" replace />;

  const isJohnnies = Boolean(p.hasRichArchive);
  const otherProjects = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <SiteShell>
      {/* SECTION 1: ARCHITECTURAL HERO */}
      <section
        data-section="hero-section"
        className="relative studio-stone pt-32 sm:pt-36 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />

        <div className="container relative z-10">
          {/* Top Bar */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5863] hover:text-[#FF4D3D] font-medium transition-colors"
            >
              ← Back to Work
            </Link>

            <span
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[6px] font-mono text-[10.5px] uppercase tracking-[0.16em] font-semibold ${
                p.isConcept
                  ? "bg-[#111014] text-[#F5F2EC]"
                  : "bg-[#14B8A6]/12 border border-[#14B8A6]/30 text-[#0F766E]"
              }`}
            >
              <span
                className={`shrink-0 w-[6px] h-[6px] rounded-full ${
                  p.isConcept ? "bg-[#FF4D3D]" : "bg-[#14B8A6] animate-pulse-dot"
                }`}
              />
              {p.status}
            </span>
          </div>

          {/* Location & Timeline Eyebrow */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-9 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF4D3D] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {isJohnnies ? JOHNNIES_CASE_STUDY.location : p.location}
            </span>
            <span className="text-[#111014]/25 hidden sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5 text-[#5C5863] font-normal">
              <Calendar className="w-3.5 h-3.5 text-[#FF4D3D]" />
              {isJohnnies ? JOHNNIES_CASE_STUDY.retainerWindow : p.timeline}
            </span>
          </div>

          {/* Project Title */}
          <h1
            className="font-display font-extrabold text-[#111014] leading-[0.92] mt-4 max-w-5xl"
            style={{ fontSize: "clamp(40px, 7vw, 84px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span">{p.name}</SplitText>
          </h1>

          {/* Outcome + Action Buttons */}
          <div className="mt-7 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
            <p className="font-sans text-[17px] sm:text-[18px] text-[#5C5863] leading-[1.7] max-w-2xl">
              {p.outcome}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#FF4D3D] hover:bg-[#E63B2E] text-white font-sans font-semibold text-[13px] transition-colors"
                >
                  Visit {p.liveDisplay ?? "Live Site"}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {p.isConcept && (
                <Link
                  to={`/contact?service=${encodeURIComponent(`Build a custom system like ${p.name}`)}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#FF4D3D] hover:bg-[#E63B2E] text-white font-sans font-semibold text-[13px] transition-colors"
                >
                  Build Something Like This
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
              {isJohnnies && (
                <a
                  href="#creative-archive"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#111014] hover:bg-[#FF4D3D] text-[#F5F2EC] font-sans font-semibold text-[13px] transition-colors"
                >
                  <Layers className="w-4 h-4" />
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
                className="font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-[6px] bg-[#ECE7DF] text-[#111014]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Hero Browser Showcase */}
          <motion.div className="mt-11" {...fadeUp(0.1)}>
            <BrowserFrame
              url={p.liveDisplay ?? `${p.slug}.cybiconz.concept`}
              accentColor="#FF4D3D"
            >
              <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[#0C0B0E]">
                {assetError ? (
                  <ProjectImagePlaceholder projectName={p.name} serviceColor="#FF4D3D" />
                ) : (
                  <img
                    src={p.image}
                    alt={`${p.name} visual showcase`}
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

      {/* SECTION 2: ARCHITECTURAL KPI LEDGER */}
      <section className="py-16 sm:py-20 studio-obsidian border-t border-white/[0.08]">
        <div className="container">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-8">
            {p.isConcept ? "Target Capabilities & Architecture" : "Measured Impact & Deliverables"}
          </p>

          {isJohnnies ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
              {JOHNNIES_CASE_STUDY.kpis.map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="p-6 sm:p-7 border-r border-b border-white/12 bg-white/[0.02] flex flex-col justify-between"
                >
                  <div>
                    <p
                      className={`font-display font-extrabold leading-none tabular-nums ${
                        idx === 0 || idx === 3 ? "text-[#FF4D3D]" : "text-[#F5F2EC]"
                      }`}
                      style={{ fontSize: "clamp(32px, 3.8vw, 44px)", letterSpacing: "-0.04em" }}
                    >
                      {kpi.value}
                    </p>
                    <p className="font-sans font-bold text-[15px] text-[#F5F2EC] mt-3">
                      {kpi.label}
                    </p>
                  </div>
                  <p className="font-sans text-[13px] text-[#F5F2EC]/60 leading-relaxed mt-4 pt-4 border-t border-white/10">
                    {kpi.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
              {p.kpis.map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="p-6 border-r border-b border-white/12 bg-white/[0.02]"
                >
                  <p
                    className={`font-display font-extrabold leading-none tabular-nums ${
                      idx === 0 ? "text-[#FF4D3D]" : "text-[#F5F2EC]"
                    }`}
                    style={{ fontSize: "clamp(26px, 3.2vw, 38px)" }}
                  >
                    {kpi.value}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F2EC]/60 mt-3">
                    {kpi.label}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: NARRATIVE + STICKY DOSSIER */}
      <section className="py-20 sm:py-24 studio-stone border-t border-[#111014]/10">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* STICKY DOSSIER */}
            <aside className="lg:w-[33%] shrink-0">
              <div className="lg:sticky lg:top-24 editorial-card rounded-[16px] p-6 sm:p-7">
                {p.logo && (
                  <div className="mb-6 inline-flex">
                    <div className="bg-[#0C0B0E] rounded-[10px] px-4 py-2.5 border border-[#111014]/10">
                      <img
                        src={p.logo}
                        alt={`${p.name} logo`}
                        className="h-10 w-auto object-contain block"
                      />
                    </div>
                  </div>
                )}

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D3D] font-semibold mb-4">
                  {p.isConcept ? "Concept Specification" : "Engagement Dossier"}
                </p>

                {[
                  { label: p.isConcept ? "Concept" : "Client", value: isJohnnies ? JOHNNIES_CASE_STUDY.client : p.name },
                  { label: "Location / Scope", value: isJohnnies ? JOHNNIES_CASE_STUDY.location : p.location },
                  { label: "Timeline", value: isJohnnies ? JOHNNIES_CASE_STUDY.retainerWindow : p.timeline },
                  { label: "CybiconZ Role", value: isJohnnies ? JOHNNIES_CASE_STUDY.role : p.service },
                  { label: "Sector", value: p.sector },
                ].map(({ label, value }) => (
                  <div key={label} className="py-3.5 border-b border-[#111014]/10 last:border-b-0">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5C5863] mb-1">
                      {label}
                    </p>
                    <p className="font-sans font-semibold text-[13.5px] text-[#111014] leading-relaxed">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </aside>

            {/* MAIN NARRATIVE */}
            <div className="flex-1 min-w-0">
              {contentBlocks(p).map((block, i) => (
                <motion.div key={block.label} className={i > 0 ? "mt-11" : ""} {...fadeUp(i * 0.06)}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D3D] font-semibold mb-2">
                    {block.label}
                  </p>
                  <h3 className="font-display font-extrabold text-[#111014] leading-tight text-[26px] sm:text-[32px]">
                    {block.h3}
                  </h3>
                  <p className="mt-3.5 font-sans text-[16px] text-[#5C5863] leading-[1.8]">
                    {block.body}
                  </p>
                </motion.div>
              ))}

              <hr className="my-12 border-[#111014]/12" />

              <motion.div {...fadeUp(0.05)}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D3D] font-semibold mb-2">
                  04 / Deliverables
                </p>
                <h3 className="font-display font-extrabold text-[#111014] leading-tight text-[26px] sm:text-[32px] mb-6">
                  Complete system architecture
                </h3>
                <ul className="grid grid-cols-1 gap-3">
                  {p.delivering.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3.5 rounded-[12px] p-4 bg-[#FBF9F5] border border-[#111014]/10"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#FF4D3D]" />
                      <span className="font-sans font-medium text-[14.5px] text-[#111014] leading-relaxed">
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

      {/* NEXT CASE STUDIES CROSS-LINK */}
      {otherProjects.length > 0 && (
        <section className="py-16 sm:py-20 studio-stone-alt border-t border-[#111014]/10">
          <div className="container">
            <div className="flex items-center justify-between gap-4 mb-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5863] font-semibold">
                More Work &amp; Studio Concepts
              </span>
              <Link
                to="/work"
                className="font-mono text-[11px] uppercase tracking-widest text-[#FF4D3D] hover:text-[#111014] font-semibold transition-colors"
              >
                All Projects →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherProjects.map((next) => (
                <Link
                  key={next.slug}
                  to={`/work/${next.slug}`}
                  data-cursor="view"
                  className="group editorial-card rounded-[14px] overflow-hidden flex flex-col justify-between hover:border-[#FF4D3D]/60 transition-all"
                >
                  <div className="aspect-[16/10] bg-[#0C0B0E] overflow-hidden">
                    <img
                      src={next.image}
                      alt={next.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 bg-[#FBF9F5]">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#FF4D3D]">
                      {next.status} · {next.location}
                    </p>
                    <h3 className="font-display font-bold text-[#111014] text-xl mt-1 group-hover:text-[#FF4D3D] transition-colors">
                      {next.name}
                    </h3>
                  </div>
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
