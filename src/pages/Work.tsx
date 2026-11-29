import { useState } from "react";
import SiteShell from "@/components/site/SiteShell";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Film, Layers, MapPin } from "lucide-react";
import ClosingCTA from "@/components/sections/ClosingCTA";
import SplitText from "@/components/ui/SplitText";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePageMeta } from "@/hooks/usePageMeta";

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
      "Explore CybiconZ case studies across custom web engineering, technical SEO, AI automation, generative AI video production, and full-funnel digital marketing.",
  });

  const filtered =
    selectedCapability === "All"
      ? projects
      : projects.filter((p) => p.capabilities.includes(selectedCapability));

  return (
    <SiteShell>
      {/* HERO */}
      <section
        data-section="hero-section"
        className="relative studio-stone pt-32 sm:pt-40 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />

        <div className="container relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-5">
            Selected Monograph · Case Studies
          </p>

          <h1
            className="font-display font-extrabold text-[#111014] leading-[0.91] mt-4 max-w-5xl"
            style={{ fontSize: "clamp(40px, 6.6vw, 84px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              Work built to compound.
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-[#111014]/45" delay={0.16}>
              Web, AI &amp; Growth Archive.
            </SplitText>
          </h1>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <p className="max-w-xl leading-[1.7] text-[16px] sm:text-[17px] text-[#5C5863]">
              Every engagement below is live in the wild — measured in real reach, organic search rankings, and zero-fee revenue.
            </p>

            <div className="flex flex-wrap gap-2">
              {FILTER_CAPABILITIES.map((cap) => {
                const active = selectedCapability === cap;
                return (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setSelectedCapability(cap)}
                    className={`font-mono text-[10.5px] uppercase tracking-[0.14em] px-4 py-2.5 rounded-[8px] transition-all cursor-pointer font-medium ${
                      active
                        ? "bg-[#111014] text-[#F5F2EC]"
                        : "bg-[#FBF9F5] border border-[#111014]/12 text-[#5C5863] hover:border-[#111014] hover:text-[#111014]"
                    }`}
                  >
                    {cap}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CASE STUDIES LIST */}
      <section className="py-16 sm:py-24 studio-stone-alt border-t border-[#111014]/10">
        <div className="container flex flex-col gap-10">
          {filtered.map((p, i) => {
            const isRich = Boolean(p.hasRichArchive);
            const mediaPreviews = p.gallery.slice(1, 4);

            return (
              <TiltCard
                key={`${selectedCapability}-${p.slug}`}
                maxTilt={2.5}
                glareColor="rgba(255, 122, 56, 0.10)"
              >
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group editorial-card rounded-[16px] overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr]">
                    <Link
                      to={`/work/${p.slug}`}
                      data-cursor="view"
                      className="block p-5 sm:p-7 lg:p-8 bg-[#ECE7DF]/70 border-b lg:border-b-0 lg:border-r border-[#111014]/10"
                    >
                      <BrowserFrame
                        url={p.liveDisplay ?? `${p.slug}.com`}
                        accentColor="#FF4D3D"
                      >
                        <div className="aspect-[16/10] overflow-hidden bg-[#0C0B0E]">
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
                              className="relative aspect-[16/10] rounded-[8px] overflow-hidden border border-[#111014]/12 bg-[#0C0B0E]"
                            >
                              <img
                                src={thumb}
                                alt={`${p.name} reel preview ${idx + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E]/85 via-transparent to-transparent" />
                              <span className="absolute bottom-1.5 left-2 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-[#F5F2EC]">
                                <Film className="w-2.5 h-2.5 text-[#FF4D3D]" />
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

                    <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FBF9F5]">
                      <div>
                        <div className="flex items-center justify-between flex-wrap gap-3 mb-4 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                          <span className="inline-flex items-center gap-1.5 text-[#FF4D3D] font-semibold">
                            <MapPin className="w-3.5 h-3.5" />
                            {p.location} · {p.timeline}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[5px] ${
                              p.isConcept
                                ? "bg-[#111014] text-[#F5F2EC] font-semibold"
                                : "text-[#111014]/65"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                p.isConcept ? "bg-[#FF4D3D]" : "bg-[#14B8A6]"
                              }`}
                            />
                            {p.status}
                          </span>
                        </div>

                        <Link to={`/work/${p.slug}`} data-cursor="view">
                          <h2 className="font-display font-extrabold text-[30px] sm:text-[38px] text-[#111014] leading-[0.96] hover:text-[#FF4D3D] transition-colors">
                            {p.name}
                          </h2>
                        </Link>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5863] mt-2">
                          {p.service}
                        </p>

                        <p className="text-[14.5px] mt-4 leading-[1.7] text-[#5C5863]">
                          {p.outcome}
                        </p>

                        <div className="mt-6 grid grid-cols-2 border-t border-l border-[#111014]/10">
                          {p.kpis.map((kpi) => (
                            <div
                              key={kpi.label}
                              className="p-3.5 border-r border-b border-[#111014]/10 bg-[#F5F2EC]/60"
                            >
                              <p className="font-display font-extrabold text-[20px] text-[#111014] leading-none tabular-nums">
                                {kpi.value}
                              </p>
                              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#5C5863] mt-1.5">
                                {kpi.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 pt-5 border-t border-[#111014]/10 flex flex-wrap items-center justify-between gap-4">
                        <Link
                          to={`/work/${p.slug}`}
                          data-cursor="view"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#111014] hover:bg-[#FF4D3D] text-[#F5F2EC] font-sans font-semibold text-[13px] transition-colors"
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
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#5C5863] hover:text-[#FF4D3D] font-medium transition-colors"
                          >
                            {p.liveDisplay}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              </TiltCard>
            );
          })}
        </div>
      </section>

      <ClosingCTA />
    </SiteShell>
  );
}
