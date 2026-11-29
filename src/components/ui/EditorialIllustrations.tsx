import { motion } from "framer-motion";

/**
 * Custom editorial vector illustrations engineered in CybiconZ's architectural palette
 * (Obsidian #0C0B0E, Warm Stone #F5F2EC, Sunset Ember #FF4D3D, Coastal Teal #14B8A6).
 */

export function FragmentedLeakIllustration() {
  return (
    <svg viewBox="0 0 360 110" className="w-full h-[96px] mb-5" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="358" height="108" rx="10" fill="#ECE7DF" stroke="#111014" strokeOpacity="0.1" />
      {/* Disconnected broken blocks */}
      <rect x="22" y="24" width="66" height="34" rx="6" fill="#FBF9F5" stroke="#111014" strokeOpacity="0.2" strokeDasharray="3 3" />
      <text x="55" y="45" textAnchor="middle" fill="#5C5863" fontSize="9" fontFamily="DM Mono, monospace">SLOW SITE</text>

      <rect x="146" y="16" width="68" height="34" rx="6" fill="#FBF9F5" stroke="#111014" strokeOpacity="0.2" strokeDasharray="3 3" />
      <text x="180" y="37" textAnchor="middle" fill="#5C5863" fontSize="9" fontFamily="DM Mono, monospace">RANDOM ADS</text>

      <rect x="272" y="28" width="66" height="34" rx="6" fill="#FBF9F5" stroke="#111014" strokeOpacity="0.2" strokeDasharray="3 3" />
      <text x="305" y="49" textAnchor="middle" fill="#5C5863" fontSize="9" fontFamily="DM Mono, monospace">NO FOLLOWUP</text>

      {/* Broken gap X marks */}
      <path d="M108 36 L124 46 M124 36 L108 46" stroke="#111014" strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M235 36 L251 46 M251 36 L235 46" stroke="#111014" strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round" />

      {/* Downward leaking arrows */}
      <path d="M55 62 L55 92 M49 86 L55 92 L61 86" stroke="#111014" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M180 56 L180 92 M174 86 L180 92 L186 86" stroke="#111014" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M305 66 L305 92 M299 86 L305 92 L311 86" stroke="#111014" strokeOpacity="0.28" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

      <text x="180" y="103" textAnchor="middle" fill="#5C5863" fontSize="8" fontFamily="DM Mono, monospace" letterSpacing="1.6">
        LOST LEADS &amp; PLATFORM FEES
      </text>
    </svg>
  );
}

export function UnifiedEngineIllustration() {
  return (
    <svg viewBox="0 0 360 110" className="w-full h-[96px] mb-5" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="358" height="108" rx="10" fill="#15141A" stroke="rgba(255,255,255,0.12)" />

      {/* Glowing connecting pipeline */}
      <motion.path
        d="M66 55 L146 55 M214 55 L294 55"
        stroke="#FF4D3D"
        strokeWidth="2"
        strokeDasharray="6 4"
        initial={{ strokeDashoffset: 20 }}
        animate={{ strokeDashoffset: 0 }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
      />

      {/* Left Node: Web + SEO */}
      <rect x="18" y="34" width="66" height="42" rx="7" fill="#1D1B24" stroke="rgba(255,255,255,0.18)" />
      <circle cx="28" cy="44" r="2.5" fill="#14B8A6" />
      <text x="51" y="59" textAnchor="middle" fill="#F5F2EC" fontSize="8.5" fontFamily="DM Mono, monospace">WEB + SEO</text>

      {/* Center Core: AI & Revenue Hub */}
      <rect x="134" y="24" width="92" height="62" rx="10" fill="#FF4D3D" fillOpacity="0.16" stroke="#FF4D3D" strokeWidth="1.5" />
      <text x="180" y="51" textAnchor="middle" fill="#F5F2EC" fontSize="10" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">CYBICONZ</text>
      <text x="180" y="67" textAnchor="middle" fill="#FF4D3D" fontSize="8" fontFamily="DM Mono, monospace">AI + REVENUE</text>

      {/* Right Node: Content + Ads */}
      <rect x="276" y="34" width="66" height="42" rx="7" fill="#1D1B24" stroke="rgba(255,255,255,0.18)" />
      <circle cx="286" cy="44" r="2.5" fill="#FF4D3D" />
      <text x="309" y="59" textAnchor="middle" fill="#F5F2EC" fontSize="8.5" fontFamily="DM Mono, monospace">BRAND+ADS</text>

      {/* Compounding arc loop */}
      <path d="M309 30 C260 6, 100 6, 51 30" stroke="#14B8A6" strokeOpacity="0.55" strokeWidth="1.25" strokeDasharray="3 3" />
      <text x="180" y="100" textAnchor="middle" fill="#14B8A6" fontSize="8" fontFamily="DM Mono, monospace" letterSpacing="1.6">
        COMPOUNDING CLIENT ENGINE
      </text>
    </svg>
  );
}

export function ProcessStepIllustration({ step }: { step: number }) {
  if (step === 0) {
    // Discovery Radar Blueprint
    return (
      <svg viewBox="0 0 180 68" className="w-full h-[64px] mb-5 rounded-[8px] bg-[#F5F2EC] border border-[#111014]/10" fill="none" aria-hidden="true">
        <circle cx="90" cy="34" r="24" stroke="#111014" strokeOpacity="0.14" />
        <circle cx="90" cy="34" r="14" stroke="#FF4D3D" strokeOpacity="0.55" strokeDasharray="3 3" />
        <circle cx="90" cy="34" r="4" fill="#FF4D3D" />
        <line x1="20" y1="34" x2="160" y2="34" stroke="#111014" strokeOpacity="0.08" />
        <line x1="90" y1="6" x2="90" y2="62" stroke="#111014" strokeOpacity="0.08" />
        <circle cx="110" cy="24" r="3" fill="#14B8A6" />
        <circle cx="72" cy="45" r="2.5" fill="#111014" fillOpacity="0.45" />
      </svg>
    );
  }
  if (step === 1) {
    // Design Layered Wireframes
    return (
      <svg viewBox="0 0 180 68" className="w-full h-[64px] mb-5 rounded-[8px] bg-[#F5F2EC] border border-[#111014]/10" fill="none" aria-hidden="true">
        <rect x="28" y="14" width="76" height="44" rx="5" fill="#FBF9F5" stroke="#111014" strokeOpacity="0.2" />
        <rect x="36" y="22" width="32" height="6" rx="2" fill="#111014" fillOpacity="0.75" />
        <rect x="36" y="33" width="56" height="4" rx="2" fill="#111014" fillOpacity="0.15" />
        <rect x="36" y="42" width="44" height="4" rx="2" fill="#111014" fillOpacity="0.15" />
        <rect x="86" y="20" width="66" height="38" rx="5" fill="#111014" />
        <rect x="94" y="28" width="22" height="22" rx="4" fill="#FF4D3D" />
        <rect x="122" y="30" width="22" height="5" rx="2" fill="#F5F2EC" fillOpacity="0.85" />
        <rect x="122" y="40" width="16" height="4" rx="2" fill="#14B8A6" />
      </svg>
    );
  }
  if (step === 2) {
    // Build Live Code & Pipeline Nodes
    return (
      <svg viewBox="0 0 180 68" className="w-full h-[64px] mb-5 rounded-[8px] bg-[#111014] border border-white/10" fill="none" aria-hidden="true">
        <rect x="16" y="14" width="62" height="40" rx="5" fill="#1C1A24" stroke="rgba(255,255,255,0.12)" />
        <rect x="23" y="22" width="28" height="3.5" rx="1.5" fill="#FF4D3D" />
        <rect x="23" y="30" width="44" height="3.5" rx="1.5" fill="#F5F2EC" fillOpacity="0.55" />
        <rect x="23" y="38" width="34" height="3.5" rx="1.5" fill="#14B8A6" />
        <path d="M84 34 L112 34" stroke="#FF4D3D" strokeWidth="1.6" strokeDasharray="3 3" />
        <rect x="116" y="18" width="48" height="32" rx="5" fill="#FF4D3D" fillOpacity="0.16" stroke="#FF4D3D" />
        <text x="140" y="37" textAnchor="middle" fill="#F5F2EC" fontSize="8" fontFamily="DM Mono, monospace">LIVE</text>
      </svg>
    );
  }
  // Launch Growth Trajectory
  return (
    <svg viewBox="0 0 180 68" className="w-full h-[64px] mb-5 rounded-[8px] bg-[#F5F2EC] border border-[#111014]/10" fill="none" aria-hidden="true">
      <path d="M18 54 L54 44 L88 46 L124 24 L160 14" stroke="#FF4D3D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 54 L54 44 L88 46 L124 24 L160 14 L160 58 L18 58 Z" fill="#FF4D3D" fillOpacity="0.09" />
      <circle cx="160" cy="14" r="4" fill="#14B8A6" />
      <circle cx="124" cy="24" r="3" fill="#FF4D3D" />
    </svg>
  );
}

export function GeoRadarBackdrop() {
  return (
    <svg viewBox="0 0 320 200" className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" fill="none" aria-hidden="true">
      <circle cx="245" cy="80" r="88" stroke="#14B8A6" strokeOpacity="0.35" strokeDasharray="4 4" />
      <circle cx="245" cy="80" r="52" stroke="#FF4D3D" strokeOpacity="0.45" />
      <circle cx="245" cy="80" r="18" fill="#FF4D3D" fillOpacity="0.22" stroke="#FF4D3D" />
      <path d="M0 140 Q110 95 245 80 T320 40" stroke="rgba(245,242,236,0.22)" strokeWidth="1" />
      <path d="M30 200 Q140 130 245 80" stroke="rgba(20,184,166,0.35)" strokeWidth="1" />
    </svg>
  );
}
