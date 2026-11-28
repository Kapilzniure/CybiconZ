import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Box, Layers } from "lucide-react";
import { services } from "@/data/services";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceVisualStage } from "@/components/ui/ServiceVisualStage";
import SplineServices from "@/components/sections/SplineServices";

/**
 * Unseen Studio × Obys Interactive 8-Service Capabilities Index:
 * Hovering or clicking any of our 8 services renders its dedicated, directly-related
 * live interactive showcase (`ServiceVisualStage`) — plus a live switch to inspect
 * our 3D Spline Services Robot.
 */
export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<"showcase" | "3d">("showcase");
  const current = services[activeIdx] ?? services[0];

  return (
    <section
      data-section="services-section"
      className="relative studio-stone py-24 sm:py-32 border-t border-[#111014]/10 overflow-hidden"
    >
      <div className="container relative z-10">
        {/* Swiss Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#111014]/12 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              01 / What We Build &amp; Scale
            </p>
            <h2
              className="headline text-[#111014]"
              style={{ fontSize: "clamp(38px, 5.4vw, 70px)" }}
            >
              Eight disciplines.
              <span className="block text-[#111014]/45">One agency team.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C5863]">
              Hover or tap any service to preview
            </span>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] font-semibold text-[#111014] hover:text-[#FF4D3D] transition-colors"
            >
              Full Service Catalog
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ASYMMETRIC SPLIT: Left 8 Interactive Numbered Rows | Right Sticky Directly-Related Visual Showcase / 3D Robot */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-10 lg:gap-14 items-start">
          {/* LEFT: 8 Numbered Interactive Rows */}
          <div className="divide-y divide-[#111014]/12 border-b border-[#111014]/12">
            {services.map((service, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    if (viewMode === "3d") setViewMode("showcase");
                  }}
                  onClick={() => {
                    setActiveIdx(idx);
                    setViewMode("showcase");
                  }}
                  className={`group py-5 transition-all cursor-pointer ${
                    isActive ? "pl-3 sm:pl-4" : "hover:pl-2"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`font-mono text-xs tracking-[0.16em] transition-colors shrink-0 ${
                          isActive ? "text-[#FF4D3D] font-bold" : "text-[#5C5863]/70"
                        }`}
                      >
                        {service.id}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display font-extrabold text-[20px] sm:text-[25px] leading-[1.08] transition-colors ${
                            isActive ? "text-[#111014]" : "text-[#111014]/65 group-hover:text-[#111014]"
                          }`}
                        >
                          {service.name}
                        </h3>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <p className="text-[14px] text-[#5C5863] leading-[1.65] mt-2.5 max-w-lg">
                                {service.description}
                              </p>
                              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#111014] px-2.5 py-1 rounded-[6px] bg-[#ECE7DF]">
                                  {service.timeline}
                                </span>
                                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#14B8A6] font-semibold">
                                  {service.outcomeMetric}
                                </span>
                                <Link
                                  to={`/contact?service=${encodeURIComponent(service.name)}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold text-[#FF4D3D] hover:underline underline-offset-4"
                                >
                                  Get Quote
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center border shrink-0 transition-all ${
                        isActive
                          ? "bg-[#111014] border-[#111014] text-[#F5F2EC]"
                          : "border-[#111014]/15 text-[#111014]/45 group-hover:border-[#111014]"
                      }`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Sticky Service-Matched Live Visual Showcase + 3D Spline Robot Switch */}
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#5C5863]">
                {viewMode === "showcase"
                  ? `Live Preview ${current.id} · ${current.category}`
                  : "Interactive 3D Unit · 02"}
              </span>

              <div className="inline-flex p-1 rounded-[8px] bg-[#ECE7DF] border border-[#111014]/10">
                <button
                  type="button"
                  onClick={() => setViewMode("showcase")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] font-mono text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                    viewMode === "showcase"
                      ? "bg-[#111014] text-[#F5F2EC]"
                      : "text-[#5C5863] hover:text-[#111014]"
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  Live Visual
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("3d")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] font-mono text-[10px] uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                    viewMode === "3d"
                      ? "bg-[#FF4D3D] text-white"
                      : "text-[#5C5863] hover:text-[#111014]"
                  }`}
                >
                  <Box className="w-3 h-3" />
                  3D Robot
                </button>
              </div>
            </div>

            {viewMode === "showcase" ? (
              <TiltCard maxTilt={4} glareColor="rgba(255, 122, 56, 0.14)">
                <div className="editorial-card rounded-[16px] overflow-hidden p-2.5">
                  <div className="relative h-[320px] sm:h-[360px] rounded-[11px] overflow-hidden bg-[#0C0B0E]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.slug}
                        initial={{ opacity: 0.25, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0.2, y: -6 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full h-full"
                      >
                        <ServiceVisualStage slug={current.slug} />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Crisp Deliverables Strip */}
                  <div className="px-2 pt-3 pb-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {current.delivers.map((item) => (
                      <div
                        key={item}
                        className="text-[12px] text-[#5C5863] leading-snug py-2 px-3 rounded-[8px] bg-[#F5F2EC] line-clamp-1"
                      >
                        — {item}
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ) : (
              <div className="studio-obsidian rounded-[16px] overflow-hidden border border-[#111014]/15 h-[440px] sm:h-[470px] relative shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
                <SplineServices />
                <div className="pointer-events-none absolute bottom-4 left-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2EC]/65 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-[6px] border border-white/10">
                    Drag / Inspect 3D Robotics Unit
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
