import { useState } from "react";
import { motion } from "framer-motion";
import GlowingSphere from "@/components/sections/GlowingSphere";
import SplineWhyUs from "@/components/sections/SplineWhyUs";

const PRINCIPLES = [
  {
    number: "01",
    label: "Senior Team Direct",
    title: "You speak directly to the builders.",
    answer:
      "We intentionally partner with a focused roster of clients at once. Zero middlemen — our engineers, designers, and growth strategists work directly with your business.",
    orbAccent: [0.98, 0.30, 0.24] as [number, number, number],
  },
  {
    number: "02",
    label: "Radical Clarity",
    title: "Fixed upfront scope. Zero mystery retainers.",
    answer:
      "Honest pricing, clear sprint timelines, and exact deliverables agreed before day one. No bloated agency markups or hidden monthly fees.",
    orbAccent: [0.96, 0.56, 0.22] as [number, number, number],
  },
  {
    number: "03",
    label: "Full Autonomy",
    title: "100% code, domain & creative ownership.",
    answer:
      "Every launch concludes with source repositories, creative masters, documentation, and walkthrough videos — zero lock-in, ever.",
    orbAccent: [0.08, 0.72, 0.65] as [number, number, number],
  },
];

export default function WhyUs() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const activeAccent = hoveredIdx !== null ? PRINCIPLES[hoveredIdx].orbAccent : null;

  return (
    <section
      data-section="why-us-section"
      className="relative studio-stone-alt py-24 sm:py-32 border-t border-[#111014]/10 overflow-hidden"
    >
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-center">
          {/* LEFT: Seamless Obsidian 3D Stage (SplineWhyUs + Subtle Golden-Hour GlowingSphere) */}
          <div className="relative rounded-[16px] overflow-hidden studio-obsidian border border-[#111014]/12 min-h-[420px] sm:min-h-[500px] flex flex-col justify-between shadow-[0_24px_60px_rgba(17,16,20,0.14)]">
            <div className="absolute inset-0 opacity-65 pointer-events-none">
              <GlowingSphere accentColor={activeAccent} />
            </div>

            <div className="relative z-10 flex-1 min-h-[340px]">
              <SplineWhyUs />
            </div>

            <div className="relative z-20 px-5 py-4 bg-black/45 backdrop-blur-md border-t border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <span className="text-[#F5F2EC]/65">Hover principles to tune core</span>
              <span className="text-[#FF4D3D]">3D Unit · 03</span>
            </div>
          </div>

          {/* RIGHT: Swiss Editorial Ledger (Zero Generic Icon Cards) */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              03 / Studio Standard
            </p>
            <h2
              className="headline text-[#111014] mb-10"
              style={{ fontSize: "clamp(34px, 4.8vw, 58px)" }}
            >
              Built like a craft lab,
              <span className="block text-[#111014]/45">never a factory.</span>
            </h2>

            <div className="divide-y divide-[#111014]/12 border-t border-b border-[#111014]/12">
              {PRINCIPLES.map((item, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className={`py-6 transition-all duration-200 cursor-default ${
                      isHovered ? "pl-3" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono text-xs tracking-[0.16em] shrink-0 transition-colors ${
                          isHovered ? "text-[#FF4D3D] font-bold" : "text-[#5C5863]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5863] block mb-1">
                          {item.label}
                        </span>
                        <h3 className="font-display font-extrabold text-[#111014] text-[20px] sm:text-[22px] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[14.5px] text-[#5C5863] leading-[1.68] mt-2">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
