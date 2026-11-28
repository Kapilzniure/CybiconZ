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
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePageMeta } from "@/hooks/usePageMeta";
import { PhaseTimeline } from "@/components/case-study/PhaseTimeline";
import { MediaArchive } from "@/components/case-study/MediaArchive";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

const contentBlocks = (p: Project) => [
  { label: "01 · The Situation", h3: "Starting from zero", body: p.situation },
  { label: "02 · The Challenge", h3: "What made it complex", body: p.challenge },
  { label: "03 · The Strategy & Build", h3: "Full-funnel architecture", body: p.approach },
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

  const rgb = hexToRgb(p.statusColor);
  const isJohnnies = Boolean(p.hasRichArchive);
  const otherProjects = projects.filter((x) => x.slug !== p.slug);

  return (
    <SiteShell>
      {/* SECTION 1: HERO (#060608) */}
      <section
        data-section="hero-section"
        className="relative bg-[#060608] pt-36 sm:pt-40 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 grid-overlay pointer-events-none" />
        <div
          aria-hidden
          className="absolute -top-32 right-0 w-[620px] h-[620px] rounded-full pointer-events-none"
          style={{ background: "rgba(79,70,229,0.14)", filter: "blur(130px)" }}
        />

        <div className="container relative z-10">
          {/* Top Bar: Back Link + Status */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors"
            >
              ← Back to Work
            </Link>

            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider font-semibold"
              style={{
                background: `rgba(${rgb}, 0.12)`,
                border: `1px solid rgba(${rgb}, 0.28)`,
                color: p.statusColor,
              }}
            >
              <span
                className="animate-pulse-dot shrink-0 w-[7px] h-[7px] rounded-full"
                style={{ background: p.statusColor }}
              />
              {p.status}
            </span>
          </div>

          {/* Location & Timeline Eyebrow */}
          <motion.div
            className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-[#818CF8]"
            {...fadeUp(0.05)}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              {isJohnnies ? JOHNNIES_CASE_STUDY.location : p.location}
            </span>
            <span className="text-white/25 hidden sm:inline">/</span>
            <span className="inline-flex items-center gap-2 text-white/65">
              <Calendar className="w-3.5 h-3.5" />
              {isJohnnies ? JOHNNIES_CASE_STUDY.retainerWindow : p.timeline}
            </span>
          </motion.div>

          {/* Project Title */}
          <h1
            className="section-headline-reveal font-display font-extrabold text-white leading-[0.93] mt-5 max-w-5xl"
            style={{
              fontSize: "clamp(46px, 7.5vw, 92px)",
              letterSpacing: "-0.045em",
            }}
          >
            <SplitText as="span">{p.name}</SplitText>
          </h1>

          {/* Lead Outcome Summary + Action Pills */}
          <motion.div
            className="mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
            {...fadeUp(0.12)}
          >
            <p className="font-sans text-[17px] sm:text-[18px] text-white/75 leading-[1.75] max-w-2xl">
              {p.outcome}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white text-black font-sans font-semibold text-[13px] hover:bg-white/90 transition-colors"
                >
                  Visit {p.liveDisplay ?? "Live Site"}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {isJohnnies && (
                <a
                  href="#creative-archive"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] border border-white/15 text-white font-sans font-semibold text-[13px] hover:bg-white/[0.06] hover:border-white/30 transition-colors"
                >
                  <Layers className="w-4 h-4 text-[#818CF8]" />
                  Browse {JOHNNIES_CASE_STUDY.mediaAuditSummary.uniqueShowcased} Creative Assets
                </a>
              )}
            </div>
          </motion.div>

          {/* Capability Tags */}
          <motion.div className="mt-8 flex flex-wrap gap-2" {...fadeUp(0.16)}>
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] text-white/70"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Hero Browser Showcase */}
          <motion.div className="mt-12" {...fadeUp(0.2)}>
            <BrowserFrame
              url={p.liveDisplay ?? `${p.slug}.com`}
              accentColor={p.serviceColor}
            >
              <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-[#0A0A12]">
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

      {/* SECTION 2: KPI BENTO STRIP (#0A0A12) */}
      <section
        className="py-16 sm:py-20 bg-[#0A0A12]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="container">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-5 h-[2px] bg-[#4F46E5]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
              Measured Impact &amp; Deliverables
            </span>
          </div>

          {isJohnnies ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {JOHNNIES_CASE_STUDY.kpis.map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative p-6 rounded-[20px] bg-[#0F0F1C] border border-white/[0.08] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                  style={{
                    boxShadow:
                      "0 4px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04)",
                  }}
                >
                  <div>
                    <div
                      className="w-8 h-[3px] rounded-full mb-5"
                      style={{ background: kpi.accent }}
                    />
                    <p
                      className="font-display font-extrabold text-white leading-none"
                      style={{
                        fontSize: "clamp(36px, 4vw, 48px)",
                        letterSpacing: "-0.04em",
                      }}
                    >
                      {kpi.value}
                    </p>
                    <p className="font-sans font-semibold text-[15px] text-white mt-3">
                      {kpi.label}
                    </p>
                  </div>
                  <p className="font-sans text-[13px] text-white/55 leading-relaxed mt-4 pt-4 border-t border-white/[0.06]">
                    {kpi.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {p.kpis.map((kpi, idx) => (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: idx * 0.07 }}
                  className="p-6 rounded-[20px] bg-[#0F0F1C] border border-white/[0.08]"
                >
                  <p
                    className="font-display font-extrabold text-white leading-none"
                    style={{ fontSize: "clamp(28px, 3.5vw, 42px)" }}
                  >
                    {kpi.value}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/55 mt-3">
                    {kpi.label}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: NARRATIVE + STICKY CLIENT BRIEF SIDEBAR (#060608) */}
      <section
        className="py-20 sm:py-24 bg-[#060608]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-14 lg:gap-16">
            {/* STICKY SIDEBAR */}
            <aside className="lg:w-[32%] shrink-0">
              <div className="lg:sticky lg:top-28 rounded-[20px] p-6 sm:p-7 bg-[#0F0F1C] border border-white/[0.08]">
                {p.logo && (
                  <div className="mb-6 inline-flex">
                    <div className="bg-white/[0.06] border border-white/[0.09] rounded-[10px] px-4 py-2">
                      <img
                        src={p.logo}
                        alt={`${p.name} logo`}
                        className="h-11 w-auto object-contain block"
                      />
                    </div>
                  </div>
                )}

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#818CF8] mb-5">
                  Engagement Dossier
                </p>

                {[
                  {
                    label: "Client",
                    value: isJohnnies ? JOHNNIES_CASE_STUDY.client : p.name,
                  },
                  {
                    label: "Location",
                    value: isJohnnies ? JOHNNIES_CASE_STUDY.location : p.location,
                  },
                  {
                    label: "Timeline",
                    value: isJohnnies
                      ? JOHNNIES_CASE_STUDY.retainerWindow
                      : p.timeline,
                  },
                  {
                    label: "CybiconZ Role",
                    value: isJohnnies ? JOHNNIES_CASE_STUDY.role : p.service,
                  },
                  { label: "Sector", value: p.sector },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="py-3.5 border-b border-white/[0.07] last:border-b-0"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45 mb-1">
                      {label}
                    </p>
                    <p className="font-sans font-medium text-[13.5px] text-white/90 leading-relaxed">
                      {value}
                    </p>
                  </div>
                ))}

                {p.collaboration && (
                  <div className="mt-6 p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-1.5">
                      Collaboration Credit
                    </p>
                    <p className="font-sans text-[13px] text-white/80 leading-relaxed">
                      Built in collaboration with{" "}
                      <span className="text-white font-semibold">
                        {p.collaboration.partner}
                      </span>
                      . {p.collaboration.role}
                    </p>
                  </div>
                )}
              </div>
            </aside>

            {/* MAIN NARRATIVE COLUMN */}
            <div className="flex-1 min-w-0">
              {contentBlocks(p).map((block, i) => (
                <motion.div
                  key={block.label}
                  className={i > 0 ? "mt-12" : ""}
                  {...fadeUp(i * 0.06)}
                >
                  <p
                    className="font-mono text-[11px] uppercase tracking-[0.18em] mb-2.5"
                    style={{ color: p.serviceColor }}
                  >
                    {block.label}
                  </p>
                  <h3 className="font-display font-bold text-white leading-tight text-[26px] sm:text-[32px]">
                    {block.h3}
                  </h3>
                  <p className="mt-4 font-sans text-[16px] text-white/65 leading-[1.82]">
                    {block.body}
                  </p>
                </motion.div>
              ))}

              <hr className="my-12 border-white/[0.07]" />

              <motion.div {...fadeUp(0.05)}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#818CF8] mb-2.5">
                  04 · Scope Delivered
                </p>
                <h3 className="font-display font-bold text-white leading-tight text-[26px] sm:text-[32px] mb-6">
                  Complete system deliverables
                </h3>
                <ul className="grid grid-cols-1 gap-3">
                  {p.delivering.map((item, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-3.5 rounded-xl p-4 bg-[#0F0F1C] border border-white/[0.07] transition-colors hover:border-white/15"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                    >
                      <CheckCircle2
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: p.serviceColor }}
                      />
                      <span className="font-sans font-medium text-[14.5px] text-white/80 leading-relaxed">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5: PHASE-BY-PHASE BREAKDOWN + FULL DEDUPLICATED MEDIA ARCHIVE (Johnnie's Flagship) */}
      {isJohnnies && (
        <>
          <PhaseTimeline />
          <MediaArchive />
        </>
      )}

      {/* NEXT CASE STUDY CROSS-LINK (#0A0A12) */}
      {otherProjects.length > 0 && (
        <section
          className="py-16 sm:py-20 bg-[#0A0A12]"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div className="container">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <span className="w-5 h-[2px] bg-white/30" />
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                  Explore Next Case Study
                </span>
              </div>
              <Link
                to="/work"
                className="font-mono text-[11px] uppercase tracking-widest text-white/60 hover:text-white transition-colors"
              >
                All Projects →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {otherProjects.map((next) => (
                <Link
                  key={next.slug}
                  to={`/work/${next.slug}`}
                  data-cursor="view"
                  className="group rounded-[20px] p-6 sm:p-8 bg-[#0F0F1C] border border-white/[0.08] hover:border-white/25 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-24 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-[#060608]">
                      <img
                        src={next.image}
                        alt={next.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                        {next.service} · {next.location}
                      </p>
                      <h3 className="font-display font-bold text-white text-[22px] sm:text-[28px] mt-1 group-hover:text-[#A5B4FC] transition-colors">
                        {next.name}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white group-hover:translate-x-1 transition-transform">
                    View Case Study →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CLOSING CTA (#060608) */}
      <section
        className="relative overflow-hidden py-24 bg-[#060608]"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{ background: "rgba(79,70,229,0.14)", filter: "blur(140px)" }}
        />
        <div className="container relative max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8] mb-5">
            Ready to build your revenue system?
          </p>
          <h2
            className="section-headline-reveal font-display font-extrabold text-white leading-[0.95]"
            style={{
              fontSize: "clamp(38px, 6vw, 68px)",
              letterSpacing: "-0.04em",
            }}
          >
            <SplitText as="span" className="block">
              Need results
            </SplitText>
            <SplitText
              as="span"
              className="block"
              innerClassName="text-gradient"
              delay={0.2}
            >
              like this?
            </SplitText>
          </h2>
          <motion.p
            className="text-white/65 mt-6 max-w-lg mx-auto leading-relaxed text-[16px]"
            {...fadeUp(0.1)}
          >
            From high-converting web engineering and technical SEO to AI video
            content and targeted local ads—tell us what you’re launching.
          </motion.p>
          <div className="mt-10 flex justify-center">
            <MagneticButton href="/contact" variant="primary">
              Start a conversation →
            </MagneticButton>
          </div>
          <div className="mt-6">
            <a
              href="mailto:cybiconz@gmail.com"
              className="text-white/50 hover:text-white text-sm font-mono transition"
            >
              cybiconz@gmail.com
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
