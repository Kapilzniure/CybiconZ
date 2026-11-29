import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Code2, Megaphone, TrendingUp } from "lucide-react";
import { JOHNNIES_CASE_STUDY } from "@/data/johnniesCaseStudy";

const PHASE_ICONS = [Code2, Megaphone, TrendingUp];

export function PhaseTimeline() {
  const [selectedPhaseId, setSelectedPhaseId] = useState(
    JOHNNIES_CASE_STUDY.phases[0].id
  );
  const selectedIndex = Math.max(
    0,
    JOHNNIES_CASE_STUDY.phases.findIndex((p) => p.id === selectedPhaseId)
  );
  const selectedPhase = JOHNNIES_CASE_STUDY.phases[selectedIndex];

  return (
    <section className="relative py-20 sm:py-28 studio-obsidian overflow-hidden border-t border-white/[0.08]">
      <div className="absolute inset-0 hairline-grid-dark pointer-events-none opacity-55" />
      <div className="container relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
            Execution Roadmap · April – July 2026
          </p>
          <h2
            className="font-display font-extrabold text-[#F5F2EC] leading-[0.94]"
            style={{ fontSize: "clamp(34px, 5vw, 58px)", letterSpacing: "-0.04em" }}
          >
            Three phases from zero
            <span className="block text-[#F5F2EC]/45 mt-1">
              to 92,500+ local views.
            </span>
          </h2>
        </div>

        {/* Interactive Phase Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {JOHNNIES_CASE_STUDY.phases.map((phase, idx) => {
            const isSelected = phase.id === selectedPhase.id;
            const Icon = PHASE_ICONS[idx] ?? TrendingUp;

            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`text-left p-6 rounded-[14px] border transition-all duration-200 cursor-pointer relative ${
                  isSelected
                    ? "bg-[#1A1822] border-[#FF4D3D] shadow-[0_18px_46px_rgba(255,77,61,0.16)]"
                    : "console-panel hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-[5px] font-semibold ${
                      isSelected ? "bg-[#FF4D3D] text-white" : "bg-white/[0.08] text-[#F5F2EC]/70"
                    }`}
                  >
                    {phase.phaseCode}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${isSelected ? "text-[#FF4D3D]" : "text-[#F5F2EC]/40"}`}
                  />
                </div>

                <p className="font-mono text-[10px] uppercase tracking-wider text-[#F5F2EC]/50">
                  {phase.timeframe}
                </p>
                <h3 className="font-display font-bold text-[19px] text-[#F5F2EC] leading-snug mt-2">
                  {phase.title}
                </h3>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#F5F2EC]/50">
                    {phase.metrics[0].label}
                  </span>
                  <span className="font-sans font-bold text-[13px] text-[#14B8A6]">
                    {phase.metrics[0].value}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <motion.div
          key={selectedPhase.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="console-panel rounded-[16px] p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.2fr] gap-10 items-start">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D3D] font-semibold mb-4">
                {selectedPhase.phaseCode} · {selectedPhase.timeframe}
              </p>
              <h3 className="font-display font-extrabold text-[#F5F2EC] text-[26px] sm:text-[32px] leading-tight">
                {selectedPhase.headline}
              </h3>
              <p className="font-sans text-[15px] text-[#F5F2EC]/68 leading-[1.75] mt-4">
                {selectedPhase.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-white/12">
                {selectedPhase.metrics.map((m) => (
                  <div key={m.label} className="p-4 border-r border-b border-white/12 bg-white/[0.02]">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-[#F5F2EC]/50">
                      {m.label}
                    </p>
                    <p className="font-display font-bold text-[15px] text-[#F5F2EC] mt-1.5">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2EC]/50 font-semibold mb-3">
                Key Deliverables &amp; Systems Shipped
              </p>
              {selectedPhase.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3.5 p-4 rounded-[10px] bg-white/[0.04] border border-white/10"
                >
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#FF4D3D]" />
                  <p className="font-sans text-[14px] text-[#F5F2EC]/88 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Technical Architecture Matrix */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
          {JOHNNIES_CASE_STUDY.technicalStack.map((group, idx) => (
            <div key={group.category} className="p-5 border-r border-b border-white/12 bg-white/[0.02]">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF4D3D] font-semibold mb-3.5">
                0{idx + 1} · {group.category}
              </p>
              <ul className="space-y-2">
                {group.items.map((tech) => (
                  <li key={tech} className="flex items-center gap-2.5 font-sans text-[13px] text-[#F5F2EC]/78">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] shrink-0" />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
