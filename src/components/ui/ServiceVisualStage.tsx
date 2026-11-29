import { motion } from "framer-motion";
import { services } from "@/data/services";

interface ServiceVisualStageProps {
  slug: string;
}

/**
 * Editorial Campaign Poster Showcase for each of our 8 CybiconZ services.
 * Renders bespoke realistic editorial photography paired with clean Swiss
 * campaign poster framing and live metric overlays — zero reused client screenshots.
 */
export function ServiceVisualStage({ slug }: ServiceVisualStageProps) {
  const service = services.find((s) => s.slug === slug) ?? services[0];

  return (
    <div className="relative w-full h-full bg-[#0C0B0E] overflow-hidden flex flex-col justify-between group">
      {/* Full-Bleed Realistic Editorial Campaign Poster Image */}
      <motion.img
        key={service.image}
        src={service.image}
        alt={service.name}
        initial={{ opacity: 0.35, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Refined Editorial Poster Vignette */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,11,14,0.62) 0%, rgba(12,11,14,0.12) 42%, rgba(12,11,14,0.92) 100%)",
        }}
      />

      {/* Top Poster Header Strip */}
      <div className="relative z-10 p-4 sm:p-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] bg-[#0C0B0E]/75 backdrop-blur-md border border-white/15 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#F5F2EC]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D3D]" />
          {service.id} · {service.posterTag}
        </span>

        <span className="px-2.5 py-1 rounded-[6px] bg-[#0C0B0E]/70 backdrop-blur-md border border-white/12 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#14B8A6]">
          {service.timeline}
        </span>
      </div>

      {/* Bottom Campaign Poster Spec Bar */}
      <div className="relative z-10 p-4 sm:p-5">
        <p className="font-display font-extrabold text-[#F5F2EC] text-xl sm:text-2xl leading-[1.06] tracking-[-0.03em] mb-3.5 max-w-md drop-shadow-sm">
          {service.name}
        </p>

        <div className="grid grid-cols-3 gap-2">
          {service.posterStats.map((stat) => (
            <div
              key={stat.label}
              className="px-3 py-2.5 rounded-[8px] bg-[#0C0B0E]/78 backdrop-blur-md border border-white/12"
            >
              <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#F5F2EC]/55">
                {stat.label}
              </p>
              <p className="font-display font-bold text-[#F5F2EC] text-sm sm:text-[15px] leading-none mt-1">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
