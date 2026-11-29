import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Film, Layers } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectImagePlaceholder } from "@/components/ui/ProjectImagePlaceholder";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { TiltCard } from "@/components/ui/TiltCard";

const CAPABILITY_TABS = [
  "All Systems",
  "Web Engineering",
  "AI & Automation",
  "Brand Identity",
  "Growth Marketing",
];

const currentClients = [
  { name: "Johnnie’s Liquor", logo: "/johnnies-logo.jpg", slug: "johnnies-liquor" },
  { name: "Little Nepal", logo: "/littlenepal-logo.png", slug: "little-nepal" },
];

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
      className="relative py-24 sm:py-32 studio-stone border-t border-[#111014]/10 overflow-hidden"
    >
      <div className="container relative z-10">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-10 border-b border-[#111014]/12 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              04 / Selected Monograph
            </p>
            <h2
              className="headline text-[#111014]"
              style={{ fontSize: "clamp(38px, 5.5vw, 72px)" }}
            >
              Shipped work.
              <span className="block text-[#111014]/45">Measured in revenue.</span>
            </h2>

            <div className="flex flex-wrap items-center gap-4 mt-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C5863]">
                Featured Partners
              </span>
              <div className="flex items-center gap-3">
                {currentClients.map((client) => (
                  <Link
                    key={client.name}
                    to={`/work/${client.slug}`}
                    className="rounded-[8px] px-3 py-1.5 bg-[#FBF9F5] border border-[#111014]/12 hover:border-[#111014] transition-all"
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="h-6 w-auto object-contain block"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CAPABILITY_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`font-mono text-[10.5px] uppercase tracking-[0.14em] px-4 py-2.5 rounded-[8px] transition-all cursor-pointer font-medium ${
                    isActive
                      ? "bg-[#111014] text-[#F5F2EC]"
                      : "bg-[#FBF9F5] border border-[#111014]/12 text-[#5C5863] hover:border-[#111014] hover:text-[#111014]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cartier Monograph Case Study Spreads */}
        <div className="flex flex-col gap-10">
          {visibleProjects.map((project, idx) => {
            const isFlagship = Boolean(project.hasRichArchive);
            const mediaPreviews = project.gallery.slice(1, 4);

            return (
              <Link
                key={`${activeTab}-${project.slug}`}
                to={`/work/${project.slug}`}
                className="block group"
                data-cursor="view"
              >
                <TiltCard maxTilt={2.5} glareColor="rgba(255, 122, 56, 0.10)">
                  <motion.div
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="editorial-card rounded-[16px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.24fr_1fr]"
                  >
                    {/* LEFT: Archival Media Stage */}
                    <div className="p-4 sm:p-6 lg:p-8 flex flex-col justify-between bg-[#ECE7DF]/70 border-b lg:border-b-0 lg:border-r border-[#111014]/10">
                      <BrowserFrame
                        url={project.liveDisplay ?? `${project.slug}.com`}
                        accentColor="#FF4D3D"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#0C0B0E]">
                          {assetError[project.slug] ? (
                            <ProjectImagePlaceholder
                              projectName={project.name}
                              serviceColor="#FF4D3D"
                            />
                          ) : (
                            <img
                              src={project.image}
                              alt={project.name}
                              loading="lazy"
                              className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                              onError={() =>
                                setAssetError((prev) => ({ ...prev, [project.slug]: true }))
                              }
                            />
                          )}
                        </div>
                      </BrowserFrame>

                      {isFlagship && mediaPreviews.length > 0 && (
                        <div className="mt-4 grid grid-cols-3 gap-2.5">
                          {mediaPreviews.map((thumb, tIdx) => (
                            <div
                              key={thumb}
                              className="relative aspect-[16/10] rounded-[8px] overflow-hidden border border-[#111014]/12 bg-[#0C0B0E]"
                            >
                              <img
                                src={thumb}
                                alt={`${project.name} reel preview ${tIdx + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E]/85 via-transparent to-transparent" />
                              <span className="absolute bottom-1.5 left-2 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#F5F2EC]">
                                <Film className="w-2.5 h-2.5 text-[#FF4D3D]" />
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

                    {/* RIGHT: Clean Provenance Spec Sheet */}
                    <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FBF9F5]">
                      <div>
                        <div className="flex items-center justify-between flex-wrap gap-3 mb-4 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                          <span className="text-[#FF4D3D] font-semibold">
                            0{idx + 1} · {project.location} · {project.year}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[5px] ${
                              project.isConcept
                                ? "bg-[#111014] text-[#F5F2EC] font-semibold"
                                : "text-[#111014]/65"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                project.isConcept ? "bg-[#FF4D3D]" : "bg-[#14B8A6]"
                              }`}
                            />
                            {project.status}
                          </span>
                        </div>

                        <h3
                          className="font-display font-extrabold text-[#111014] leading-[0.95] group-hover:text-[#FF4D3D] transition-colors"
                          style={{
                            fontSize: "clamp(28px, 3.6vw, 44px)",
                            letterSpacing: "-0.035em",
                          }}
                        >
                          {project.name}
                        </h3>

                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5863] mt-2">
                          {project.service}
                        </p>

                        <p className="font-sans text-[14.5px] text-[#5C5863] mt-4 leading-[1.68]">
                          {project.outcome}
                        </p>

                        {/* Clean Architectural KPI Ledger */}
                        <div className="mt-7 grid grid-cols-2 border-t border-l border-[#111014]/10">
                          {project.kpis.map((kpi) => (
                            <div
                              key={kpi.label}
                              className="p-3.5 border-r border-b border-[#111014]/10 bg-[#F5F2EC]/60"
                            >
                              <p className="font-display font-extrabold text-[#111014] text-[20px] leading-none tabular-nums">
                                {kpi.value}
                              </p>
                              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#5C5863] mt-1.5">
                                {kpi.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#111014]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="font-mono text-[9.5px] uppercase tracking-wider text-[#5C5863] px-2.5 py-1 rounded-[5px] bg-[#ECE7DF]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-2 text-[#111014] group-hover:text-[#FF4D3D] font-mono text-[11px] font-bold uppercase tracking-[0.14em] shrink-0 transition-colors">
                          {isFlagship ? (
                            <>
                              <Layers className="w-3.5 h-3.5" />
                              Inspect 50 Assets
                            </>
                          ) : (
                            "Inspect Study"
                          )}
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </TiltCard>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
