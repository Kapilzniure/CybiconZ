import { motion, AnimatePresence } from "framer-motion";
import { useMusic } from "@/hooks/useMusic";

const ECG_W = 20;
const ECG_H = 10;

function EcgPath() {
  return (
    <svg width={ECG_W} height={ECG_H} viewBox={`0 0 ${ECG_W} ${ECG_H}`} style={{ display: "block", flexShrink: 0 }}>
      <path
        d="M 0 5 L 5 5 L 6.5 1.5 L 8 8.5 L 9.5 5 L 20 5"
        stroke="#FF4D3D"
        strokeWidth={1.6}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RunningEcg() {
  return (
    <motion.div
      style={{ display: "flex", width: ECG_W * 2 }}
      animate={{ x: [0, -ECG_W] }}
      transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
    >
      <EcgPath />
      <EcgPath />
    </motion.div>
  );
}

function StaticDash({ light }: { light?: boolean }) {
  return (
    <svg width={ECG_W} height={ECG_H} viewBox={`0 0 ${ECG_W} ${ECG_H}`} style={{ display: "block" }}>
      <line
        x1="4" y1="5" x2="16" y2="5"
        stroke={light ? "#F5F2EC" : "#111014"}
        strokeOpacity={0.7}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MusicToggle({ size = 36, light = false }: { size?: number; light?: boolean }) {
  const { playing, toggle } = useMusic();

  return (
    <button
      type="button"
      onClick={toggle}
      title={playing ? "Pause ambient sound" : "Play ambient sound"}
      aria-label={playing ? "Pause ambient sound" : "Play ambient sound"}
      className={`inline-flex items-center justify-center rounded-full transition-all cursor-pointer shrink-0 border ${
        playing
          ? "border-[#FF4D3D]/70 bg-[#FF4D3D]/10"
          : light
          ? "border-white/20 bg-white/[0.06] hover:border-white/40"
          : "border-[#111014]/15 bg-black/[0.03] hover:border-[#111014]/40"
      }`}
      style={{ width: size, height: size }}
    >
      <div style={{ width: ECG_W, height: ECG_H, overflow: "hidden", display: "flex", alignItems: "center" }}>
        <AnimatePresence mode="wait" initial={false}>
          {playing ? (
            <motion.div key="ecg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <RunningEcg />
            </motion.div>
          ) : (
            <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <StaticDash light={light} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </button>
  );
}
