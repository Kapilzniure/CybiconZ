import { motion } from "framer-motion";
import { useState, useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Film, Layers, Code2, Sparkles, Palette, TrendingUp } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectImagePlaceholder } from "@/components/ui/ProjectImagePlaceholder";
import { BrowserFrame } from "@/components/ui/BrowserFrame";

const CAPABILITY_TABS = [
  "All Systems",
  "Web Engineering",
  "AI & Automation",
  "Brand Identity",
  "Growth Marketing",
];

const AGENCY_PILLARS = [
  {
    icon: Code2,
    title: "Web Engineering",
    detail: "Custom React apps, zero-fee commerce & technical SEO foundations.",
    accent: "#4F46E5",
  },
  {
    icon: Sparkles,
    title: "AI & Automation",
    detail: "Generative AI commercial reels, VFX & workflow automation.",
    accent: "#06B6D4",
  },
  {
    icon: Palette,
    title: "Brand Identity",
    detail: "Cohesive dark-editorial visual systems across web & social.",
    accent: "#EC4899",
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    detail: "Full-funnel content engines, local GBP & precision Meta ads.",
    accent: "#10B981",
  },
];

const currentClients = [
  { name: "Johnnie’s Liquor", logo: "/johnnies-logo.jpg", slug: "johnnies-liquor" },
  { name: "Little Nepal", logo: "/littlenepal-logo.png", slug: "little-nepal" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: i * 0.09,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const reducedVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("All Systems");
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [assetError, setAssetError] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(media.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  const visibleProjects =
    activeTab === "All Systems"
      ? projects
      : projects.filter((p) => p.capabilities.includes(activeTab));

  return (
    <section
      data-section="portfolio-section"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={
        {
          background: "#0A0A12",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        } as CSSProperties
      }
    >
      {/* Ambient Cyan/Indigo Atmospheric Glows */}
      <div
        aria-hidden
        className="absolute -top-24 right-0 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: "rgba(79,70,229,0.1)", filter: "blur(140px)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: "rgba(6,182,212,0.06)", filter: "blur(130px)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 top-20 font-display font-extrabold pointer-events-none select-none"
        style={{
          fontSize: "clamp(120px, 18vw, 260px)",
          color: "rgba(255,255,255,0.015)",
          letterSpacing: "-0.05em",
        }}
      >
        WORK
      </div>

      <div className="container relative z-10">
        {/* Section Header + Capability Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-5 h-[2px] bg-[#4F46E5]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#818CF8]">
                Selected Case Studies
              </span>
            </div>
            <h2
              className="headline text-white"
              style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
            >
              Digital revenue systems.
              <br />
              <span style={{ color: "rgba(255,255,255,0.5)" }}>
                Built end-to-end.
              </span>
            </h2>

            {/* Trusted partners row */}
            <div className="flex flex-wrap items-center gap-5 mt-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                Featured Partners
              </span>
              <div className="flex items-center gap-3">
                {currentClients.map((client) => (
                  <Link
                    key={client.name}
                    to={`/work/${client.slug}`}
                    className="group relative block"
                  >
                    <div
                      className="rounded-[10px] px-3.5 py-2 border border-white/[0.08] bg-white/[0.03] hover:border-white/25 transition-all"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="h-7 w-auto object-contain block"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Capability Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CAPABILITY_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] px-4 py-2.5 rounded-[10px] transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#4F46E5] text-white shadow-[0_6px_22px_rgba(79,70,229,0.35)]"
                      : "bg-white/[0.03] border border-white/[0.09] text-white/65 hover:text-white hover:border-white/20"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Case Study Cards Stack */}
        <div className="flex flex-col gap-8">
          {visibleProjects.map((project, idx) => {
            const isFlagship = Boolean(project.hasRichArchive);
            const mediaPreviews = project.gallery.slice(1, 4);

            return (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="block group"
                data-cursor="view"
              >
                <motion.div
                  key={`${activeTab}-${project.slug}`}
                  initial="hidden"
                  animate="visible"
                  variants={prefersReduced ? reducedVariants : cardVariants}
                  custom={idx}
                  className="rounded-[20px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] bg-[#0F0F1C] border border-white/[0.08] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 animate-gpu"
                  style={{
                    boxShadow:
                      "0 12px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
                  }}
                >
                  {/* LEFT: Visual Stage */}
                  <div className="p-4 sm:p-6 lg:p-8 flex flex-col justify-between bg-[#0B0B15]/70">
                    <BrowserFrame
                      url={project.liveDisplay ?? `${project.slug}.com`}
                      accentColor={project.serviceColor}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#060608]">
                        {assetError[project.slug] ? (
                          <ProjectImagePlaceholder
                            projectName={project.name}
                            serviceColor={project.serviceColor}
                          />
                        ) : (
                          <img
                            src={project.image}
                            alt={project.name}
                            loading="lazy"
                            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                            onError={() =>
                              setAssetError((prev) => ({
                                ...prev,
                                [project.slug]: true,
                              }))
                            }
                          />
                        )}
                      </div>
                    </BrowserFrame>

                    {/* Mini Reel / Content Strip for Johnnie's Flagship */}
                    {isFlagship && mediaPreviews.length > 0 && (
                      <div className="mt-4 grid grid-cols-3 gap-2.5">
                        {mediaPreviews.map((thumb, tIdx) => (
                          <div
                            key={thumb}
                            className="relative aspect-[16/10] rounded-[10px] overflow-hidden border border-white/[0.08] bg-[#060608]"
                          >
                            <img
                              src={thumb}
                              alt={`${project.name} creative preview ${tIdx + 1}`}
                              loading="lazy"
                              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                            <span className="absolute bottom-1.5 left-2 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/90">
                              <Film className="w-2.5 h-2.5 text-[#818CF8]" />
                              {tIdx === 0
                                ? "World Cup AI"
                                : tIdx === 1
                                ? "Moon Landing"
                                : "Skyline VFX"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* RIGHT: Editorial Case Study Summary & KPI Strip */}
                  <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                        <span className="font-mono text-[10px] text-[#818CF8] uppercase tracking-[0.2em]">
                          {project.location} · {project.year}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider"
                          style={{
                            background: `${project.statusColor}18`,
                            border: `1px solid ${project.statusColor}38`,
                            color: project.statusColor,
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: project.statusColor }}
                          />
                          {project.status}
                        </span>
                      </div>

                      <h3
                        className="font-display font-extrabold text-white leading-[0.98] group-hover:text-[#C7D2FE] transition-colors"
                        style={{
                          fontSize: "clamp(28px, 3.6vw, 44px)",
                          letterSpacing: "-0.035em",
                        }}
                      >
                        {project.name}
                      </h3>

                      <p className="font-mono text-[11px] uppercase tracking-wider text-white/50 mt-2.5">
                        {project.service}
                      </p>

                      <p className="font-sans text-[15px] text-white/65 mt-5 leading-[1.75]">
                        {project.outcome}
                      </p>

                      {/* Inline KPI Grid */}
                      <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                        {project.kpis.map((kpi) => (
                          <div
                            key={kpi.label}
                            className="p-3.5 rounded-xl bg-[#0A0A12] border border-white/[0.07]"
                          >
                            <p className="font-display font-bold text-white text-[20px] leading-none">
                              {kpi.value}
                            </p>
                            <p className="font-mono text-[9.5px] uppercase tracking-wider text-white/50 mt-1.5">
                              {kpi.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Footer Tags + CTA */}
                    <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[9.5px] uppercase tracking-wider text-white/60 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-2 text-white text-[12px] font-mono font-semibold uppercase tracking-[0.16em] shrink-0">
                        {isFlagship ? (
                          <>
                            <Layers className="w-3.5 h-3.5 text-[#818CF8]" />
                            Full Study + 50 Assets
                          </>
                        ) : (
                          "Explore Study"
                        )}
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>

        {/* 4-Pillar Agency Capabilities Bar */}
        <div className="mt-14 pt-12 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
                Full-Stack Agency Capabilities
              </p>
              <h3 className="font-display font-bold text-white text-[22px] sm:text-[26px] mt-1.5">
                Not just websites — complete digital revenue engines.
              </h3>
            </div>
            <Link
              to="/work"
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#818CF8] hover:text-white transition-colors"
            >
              View Complete Portfolio →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AGENCY_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="p-5 rounded-[18px] bg-[#0F0F1C] border border-white/[0.07] hover:border-white/15 transition-colors"
                >
                  <div
                    className="w-9 h-9 rounded-[10px] flex items-center justify-center mb-4"
                    style={{
                      background: `${pillar.accent}18`,
                      border: `1px solid ${pillar.accent}35`,
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: pillar.accent }} />
                  </div>
                  <h4 className="font-display font-bold text-white text-[16px]">
                    {pillar.title}
                  </h4>
                  <p className="font-sans text-[13px] text-white/55 leading-relaxed mt-1.5">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
