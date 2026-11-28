import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Code2, Megaphone, Sparkles } from "lucide-react";
import { JOHNNIES_CASE_STUDY } from "@/data/johnniesCaseStudy";

const PHASE_ICONS = [Code2, Megaphone, Sparkles];
const PHASE_GRADIENTS = [
  "linear-gradient(135deg, #059669 0%, #06B6D4 100%)",
  "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
  "linear-gradient(135deg, #F97316 0%, #EC4899 100%)",
];

export function PhaseTimeline() {
  const [selectedPhaseId, setSelectedPhaseId] = useState(
    JOHNNIES_CASE_STUDY.phases[0].id
  );
  const selectedIndex = Math.max(
    0,
    JOHNNIES_CASE_STUDY.phases.findIndex((p) => p.id === selectedPhaseId)
  );
  const selectedPhase = JOHNNIES_CASE_STUDY.phases[selectedIndex];
  const selectedGrad = PHASE_GRADIENTS[selectedIndex % PHASE_GRADIENTS.length];

  return (
    <section className="relative py-20 sm:py-28 bg-white overflow-hidden border-t border-slate-200/70">
      <div className="container relative z-10">
        {/* Eyebrow + Headline */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="w-6 h-[2.5px] rounded-full"
              style={{ background: "linear-gradient(90deg, #4F46E5, #EC4899)" }}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-600 font-semibold">
              Execution Roadmap · April – July 2026
            </span>
          </div>
          <h2
            className="font-display font-extrabold text-slate-900 leading-[0.95]"
            style={{
              fontSize: "clamp(34px, 5vw, 58px)",
              letterSpacing: "-0.04em",
            }}
          >
            Three phases from zero
            <span className="block text-gradient mt-1">
              to 33,500+ local views.
            </span>
          </h2>
        </div>

        {/* Interactive Phase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {JOHNNIES_CASE_STUDY.phases.map((phase, idx) => {
            const isSelected = phase.id === selectedPhase.id;
            const Icon = PHASE_ICONS[idx] ?? Sparkles;
            const grad = PHASE_GRADIENTS[idx % PHASE_GRADIENTS.length];

            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`text-left p-6 rounded-[20px] border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? "bg-white border-indigo-400 shadow-[0_18px_46px_rgba(79,70,229,0.14)] -translate-y-1"
                    : "bg-slate-50/80 border-slate-200/90 hover:bg-white hover:border-indigo-200 hover:-translate-y-0.5"
                }`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[3.5px]"
                  style={{ background: grad, opacity: isSelected ? 1 : 0.4 }}
                />

                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full text-white font-semibold"
                    style={{ background: grad }}
                  >
                    {phase.phaseCode}
                  </span>
                  <Icon
                    className="w-4 h-4"
                    style={{ color: isSelected ? phase.accent : "#94A3B8" }}
                  />
                </div>

                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {phase.timeframe}
                </p>
                <h3 className="font-display font-bold text-[19px] text-slate-900 leading-snug mt-2">
                  {phase.title}
                </h3>
                <div className="mt-5 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    {phase.metrics[0].label}
                  </span>
                  <span className="font-sans font-bold text-[13px] text-slate-900">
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
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[20px] p-6 sm:p-10 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 border border-slate-200/90 shadow-[0_14px_44px_rgba(15,23,42,0.06)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.2fr] gap-10 items-start">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: selectedGrad }}
                />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600 font-semibold">
                  {selectedPhase.phaseCode} · {selectedPhase.timeframe}
                </span>
              </div>
              <h3 className="font-display font-bold text-slate-900 text-[26px] sm:text-[32px] leading-tight">
                {selectedPhase.headline}
              </h3>
              <p className="font-sans text-[15px] text-slate-600 leading-[1.75] mt-4">
                {selectedPhase.summary}
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedPhase.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-white border border-slate-200/90 shadow-sm"
                  >
                    <p className="font-mono text-[9px] uppercase tracking-widest text-slate-500">
                      {m.label}
                    </p>
                    <p className="font-display font-bold text-[15px] text-slate-900 mt-1.5">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold mb-3">
                Key Deliverables &amp; Systems Shipped
              </p>
              {selectedPhase.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm"
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: selectedPhase.accent }}
                  />
                  <p className="font-sans text-[14px] text-slate-700 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Technical SEO & Growth Architecture Matrix */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {JOHNNIES_CASE_STUDY.technicalStack.map((group, idx) => (
            <div
              key={group.category}
              className="p-5 rounded-[18px] bg-slate-50/80 border border-slate-200/90 hover:bg-white hover:border-indigo-200 transition-colors"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-600 font-semibold mb-3.5">
                0{idx + 1} · {group.category}
              </p>
              <ul className="space-y-2">
                {group.items.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2.5 font-sans text-[13px] text-slate-700"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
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
