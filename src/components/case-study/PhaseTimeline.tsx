import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Code2, Megaphone, Sparkles } from "lucide-react";
import { JOHNNIES_CASE_STUDY } from "@/data/johnniesCaseStudy";

const PHASE_ICONS = [Code2, Megaphone, Sparkles];

export function PhaseTimeline() {
  const [selectedPhaseId, setSelectedPhaseId] = useState(
    JOHNNIES_CASE_STUDY.phases[0].id
  );
  const selectedPhase =
    JOHNNIES_CASE_STUDY.phases.find((p) => p.id === selectedPhaseId) ??
    JOHNNIES_CASE_STUDY.phases[0];

  return (
    <section
      className="relative py-20 sm:py-28 bg-[#0A0A12] overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div
        aria-hidden
        className="absolute -bottom-32 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "rgba(6,182,212,0.07)", filter: "blur(140px)" }}
      />

      <div className="container relative z-10">
        {/* Eyebrow + Headline */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-5 h-[2px] bg-[#4F46E5]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
              Execution Roadmap · April – July 2026
            </span>
          </div>
          <h2
            className="font-display font-extrabold text-white leading-[0.94]"
            style={{
              fontSize: "clamp(34px, 5vw, 60px)",
              letterSpacing: "-0.04em",
            }}
          >
            Three phases from zero
            <span className="block text-white/45 mt-1">
              to 33,500+ local views.
            </span>
          </h2>
        </div>

        {/* Interactive Phase Selector Cards (Swiss Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {JOHNNIES_CASE_STUDY.phases.map((phase, idx) => {
            const isSelected = phase.id === selectedPhase.id;
            const Icon = PHASE_ICONS[idx] ?? Sparkles;
            return (
              <motion.button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhaseId(phase.id)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`text-left p-6 rounded-[20px] border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#141428] border-white/25 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                    : "bg-[#0F0F1C] border-white/[0.07] hover:border-white/15 hover:-translate-y-1"
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
                    style={{
                      background: `${phase.accent}1A`,
                      border: `1px solid ${phase.accent}44`,
                      color: phase.accent,
                    }}
                  >
                    {phase.phaseCode}
                  </span>
                  <Icon
                    className="w-4 h-4 transition-colors"
                    style={{
                      color: isSelected ? phase.accent : "rgba(255,255,255,0.35)",
                    }}
                  />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                  {phase.timeframe}
                </p>
                <h3 className="font-display font-bold text-[19px] text-white leading-snug mt-2">
                  {phase.title}
                </h3>
                <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                    {phase.metrics[0].label}
                  </span>
                  <span className="font-sans font-semibold text-[13px] text-white">
                    {phase.metrics[0].value}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <motion.div
          key={selectedPhase.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[20px] p-6 sm:p-10 bg-[#0F0F1C] border border-white/[0.08] shadow-[0_12px_48px_rgba(0,0,0,0.45)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.2fr] gap-10 items-start">
            {/* Left narrative & phase metrics */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: selectedPhase.accent }}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/65">
                  {selectedPhase.phaseCode} · {selectedPhase.timeframe}
                </span>
              </div>
              <h3 className="font-display font-bold text-white text-[26px] sm:text-[32px] leading-tight">
                {selectedPhase.headline}
              </h3>
              <p className="font-sans text-[15px] text-white/65 leading-[1.75] mt-4">
                {selectedPhase.summary}
              </p>

              {/* 3 Phase KPI Pills */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedPhase.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.07]"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-widest text-white/45">
                      {m.label}
                    </p>
                    <p className="font-display font-bold text-[15px] text-white mt-1.5">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Deliverables Checklist */}
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-3">
                Key Deliverables &amp; Systems Shipped
              </p>
              {selectedPhase.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#0A0A12] border border-white/[0.06]"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: selectedPhase.accent }}
                  />
                  <p className="font-sans text-[14px] text-white/80 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Technical SEO & Growth Architecture Bento Matrix */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {JOHNNIES_CASE_STUDY.technicalStack.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-5 rounded-[18px] bg-[#0F0F1C] border border-white/[0.07]"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#818CF8] mb-3.5">
                0{idx + 1} · {group.category}
              </p>
              <ul className="space-y-2">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2.5 font-sans text-[13px] text-white/75"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/40 shrink-0" />
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
