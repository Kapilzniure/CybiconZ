import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Sliders, ArrowUpRight, Terminal, Check } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceVisualStage } from "@/components/ui/ServiceVisualStage";

const MODULES = [
  { id: "websites", code: "01", label: "Web & Technical SEO", weeks: 3, deliverables: 12, reachBoost: 8000 },
  { id: "ecommerce", code: "02", label: "E-Commerce Storefront", weeks: 4, deliverables: 16, reachBoost: 11000 },
  { id: "ai-automation", code: "03", label: "AI & Smart Workflows", weeks: 3, deliverables: 10, reachBoost: 9500 },
  { id: "brand-content-production", code: "04", label: "Social, Content & Video", weeks: 2, deliverables: 30, reachBoost: 24000 },
  { id: "paid-ads-local-growth", code: "05", label: "Paid Ads & Local SEO", weeks: 2, deliverables: 14, reachBoost: 18000 },
  { id: "brand-uiux", code: "06", label: "Brand & UI/UX System", weeks: 2, deliverables: 14, reachBoost: 6500 },
  { id: "custom-web-apps", code: "07", label: "Custom Web App / SaaS", weeks: 5, deliverables: 18, reachBoost: 12000 },
  { id: "conversion-cro", code: "08", label: "CRO & Growth Audit", weeks: 1, deliverables: 8, reachBoost: 7500 },
];

const WORKSHOP_ARTIFACTS = [
  {
    tag: "ENGINEERING · 01",
    title: "Custom React & Technical SEO",
    spec: "Sub-second builds · JSON-LD · Clean code",
    img: "/visuals/workshop-eng.jpg",
    to: "/services",
  },
  {
    tag: "SYSTEMS · 02",
    title: "AI Automation & Cloud APIs",
    spec: "Workflows · Dashboards · Smart portals",
    img: "/visuals/ai-automation.jpg",
    to: "/services",
  },
  {
    tag: "ARCHITECTURE · 03",
    title: "Brand Systems & Motion Craft",
    spec: "Editorial UI · Interactive 3D · Campaigns",
    img: "/visuals/web-engineering.jpg",
    to: "/work",
  },
];

export default function InteractiveCraftLab() {
  const [mode, setMode] = useState<"lab" | "workshop">("lab");
  const [selected, setSelected] = useState<string[]>(["websites", "brand-uiux", "paid-ads-local-growth"]);
  const [intensity, setIntensity] = useState<number>(2);

  const toggleModule = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.length === 1 ? prev : prev.filter((item) => item !== id);
      return [...prev, id];
    });
  };

  const activeModules = useMemo(() => MODULES.filter((m) => selected.includes(m.id)), [selected]);

  const metrics = useMemo(() => {
    const baseWeeks = activeModules.reduce((acc, m) => acc + m.weeks, 0);
    const totalWeeks = Math.max(2, Math.round(baseWeeks * 0.68));
    const deliverables = Math.round(
      activeModules.reduce((acc, m) => acc + m.deliverables, 0) * (0.8 + intensity * 0.25)
    );
    const estReach = Math.round(
      activeModules.reduce((acc, m) => acc + m.reachBoost, 0) * (0.75 + intensity * 0.4)
    );
    return { totalWeeks, deliverables, estReach };
  }, [activeModules, intensity]);

  const activeSlug = activeModules[activeModules.length - 1]?.id ?? "websites";
  const scopeQuery = encodeURIComponent(
    `Selected modules: ${activeModules.map((m) => m.label).join(", ")} | Speed tier: ${
      intensity === 1 ? "Launch" : intensity === 2 ? "Growth" : "Scale"
    } (~${metrics.totalWeeks} weeks)`
  );

  return (
    <section
      data-section="craft-lab-section"
      className="relative py-24 sm:py-32 studio-obsidian border-t border-white/[0.08] overflow-hidden"
    >
      <div className="absolute inset-0 hairline-grid-dark pointer-events-none opacity-55" />

      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              Interactive Scope Builder
            </p>
            <h2
              className="headline text-[#F5F2EC]"
              style={{ fontSize: "clamp(36px, 5.2vw, 66px)" }}
            >
              Build your custom stack.
              <span className="block text-[#F5F2EC]/40">Or inspect our studio desk.</span>
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-[10px] bg-white/[0.05] border border-white/10 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setMode("lab")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] font-mono text-[11px] uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                mode === "lab" ? "bg-[#FF4D3D] text-white" : "text-[#F5F2EC]/60 hover:text-[#F5F2EC]"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              Scope Console
            </button>
            <button
              type="button"
              onClick={() => setMode("workshop")}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[7px] font-mono text-[11px] uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                mode === "workshop" ? "bg-[#F5F2EC] text-[#0C0B0E]" : "text-[#F5F2EC]/60 hover:text-[#F5F2EC]"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              Workshop Desk
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === "lab" ? (
            <motion.div
              key="lab"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-6 items-stretch"
            >
              {/* LEFT: 8-Module Hardware Console */}
              <div className="console-panel rounded-[16px] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-5 font-mono text-[10.5px] uppercase tracking-[0.18em]">
                    <span className="text-[#F5F2EC]/55">Toggle Any Combination of Services</span>
                    <span className="text-[#14B8A6] tabular-nums">
                      {selected.length} / {MODULES.length} ACTIVE
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {MODULES.map((mod) => {
                      const active = selected.includes(mod.id);
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => toggleModule(mod.id)}
                          className={`text-left p-3.5 rounded-[10px] border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                            active
                              ? "bg-white/[0.08] border-[#FF4D3D]"
                              : "bg-white/[0.02] border-white/10 hover:border-white/25"
                          }`}
                        >
                          <div className="min-w-0">
                            <span
                              className={`font-mono text-[9px] uppercase tracking-[0.18em] block ${
                                active ? "text-[#FF4D3D]" : "text-[#F5F2EC]/40"
                              }`}
                            >
                              {mod.code} · ~{mod.weeks}W
                            </span>
                            <p className="font-display font-bold text-[14px] text-[#F5F2EC] mt-0.5 truncate">
                              {mod.label}
                            </p>
                          </div>
                          <span
                            className={`w-5 h-5 rounded-[5px] flex items-center justify-center border shrink-0 transition-colors ${
                              active
                                ? "bg-[#FF4D3D] border-[#FF4D3D] text-white"
                                : "border-white/20 text-transparent"
                            }`}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/55">
                        Execution Velocity
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-[#F5F2EC] font-semibold">
                        {intensity === 1 ? "01 · Launch" : intensity === 2 ? "02 · Growth" : "03 · Scale"}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={3}
                      step={1}
                      value={intensity}
                      onChange={(e) => setIntensity(Number(e.target.value))}
                      aria-label="Execution velocity"
                      className="w-full accent-[#FF4D3D] cursor-pointer h-1.5 rounded-full bg-white/12"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-center gap-6 tabular-nums">
                    <div>
                      <p className="font-display font-extrabold text-2xl text-[#F5F2EC] leading-none">
                        {metrics.totalWeeks} Wks
                      </p>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#F5F2EC]/45 mt-1.5">
                        Est. Sprint
                      </p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div>
                      <p className="font-display font-extrabold text-2xl text-[#F5F2EC] leading-none">
                        {metrics.deliverables}+
                      </p>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#F5F2EC]/45 mt-1.5">
                        Deliverables
                      </p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div>
                      <p className="font-display font-extrabold text-2xl text-[#FF4D3D] leading-none">
                        {(metrics.estReach / 1000).toFixed(1)}k+
                      </p>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#F5F2EC]/45 mt-1.5">
                        Est. Reach
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/contact?brief=${scopeQuery}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[10px] font-semibold text-sm bg-[#FF4D3D] hover:bg-[#E63B2E] text-white transition-colors shrink-0"
                  >
                    Request Exact Quote
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* RIGHT: Realistic Editorial Poster Preview for Active Module */}
              <TiltCard
                maxTilt={4}
                glareColor="rgba(255, 122, 56, 0.14)"
                className="rounded-[16px] overflow-hidden border border-white/12 bg-[#141318] flex flex-col"
              >
                <div className="flex-1 min-h-[340px]">
                  <ServiceVisualStage slug={activeSlug} />
                </div>
                <div className="p-5 border-t border-white/10 bg-[#141318]">
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {activeModules.map((mod) => (
                      <span
                        key={mod.id}
                        className="px-2 py-0.5 rounded-[5px] text-[10px] font-mono text-[#F5F2EC]/85 bg-white/[0.07] border border-white/10"
                      >
                        {mod.label}
                      </span>
                    ))}
                  </div>
                  <p className="font-display font-bold text-base text-[#F5F2EC]">
                    Unified {activeModules.length}-service engagement delivered by our CybiconZ team.
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ) : (
            <motion.div
              key="workshop"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-6 items-stretch"
            >
              <TiltCard
                maxTilt={4}
                glareColor="rgba(255, 122, 56, 0.16)"
                className="rounded-[16px] overflow-hidden border border-white/10 relative min-h-[360px]"
              >
                <img
                  src="/visuals/studio-workshop.jpg"
                  alt="CybiconZ Tokyo Studio Desk"
                  className="w-full h-full object-cover min-h-[360px]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(12,11,14,0.92) 0%, rgba(12,11,14,0.18) 55%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-6 left-6 right-6 z-10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF4D3D]">
                    Inside CybiconZ · Behind The Build
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F2EC] mt-1">
                    No layers. Direct access to the team shipping your digital system.
                  </h3>
                </div>
              </TiltCard>

              <div className="grid grid-cols-1 gap-4">
                {WORKSHOP_ARTIFACTS.map((art) => (
                  <Link
                    key={art.title}
                    to={art.to}
                    className="group console-panel rounded-[14px] p-3.5 flex items-center gap-4 hover:border-[#FF4D3D]/70 transition-all"
                  >
                    <div className="w-24 h-20 rounded-[8px] overflow-hidden shrink-0 border border-white/10 bg-[#0C0B0E]">
                      <img
                        src={art.img}
                        alt={art.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#FF4D3D]">
                        {art.tag}
                      </span>
                      <h4 className="font-display font-bold text-[#F5F2EC] text-[17px] leading-snug mt-0.5 group-hover:text-[#FF4D3D] transition-colors">
                        {art.title}
                      </h4>
                      <p className="font-mono text-[11px] text-[#F5F2EC]/50 mt-1 truncate">
                        {art.spec}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#F5F2EC]/40 group-hover:text-[#FF4D3D] shrink-0 mr-1" />
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
