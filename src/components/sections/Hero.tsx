import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import SplineHero from "@/components/sections/SplineHero";
import HeroParticles from "@/components/sections/HeroParticles";
import { useScrollVelocity } from "@/hooks/useScrollVelocity";

function useTokyoClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const TICKER = [
  "THE FUTURE IS BUILT ON WHAT WE BUILD",
  "CUSTOM WEBSITES & TECHNICAL SEO",
  "ZERO-FEE E-COMMERCE STOREFRONTS",
  "CUSTOM WEB APPS & DASHBOARDS",
  "BRAND IDENTITY & UI/UX DESIGN",
  "AI AUTOMATION & SMART WORKFLOWS",
  "SOCIAL CONTENT, PHOTO & VIDEO",
  "PAID META & GOOGLE GROWTH ADS",
];

/**
 * Architectural Full-Bleed Obsidian Hero:
 * No boxed container trapping the 3D robot — the Spline 3D robot lives seamlessly
 * in the full-bleed studio stage alongside subtle golden-hour horizon light and Swiss editorial typography.
 */
export default function Hero() {
  const velocity = useScrollVelocity();
  const skew = Math.min(6, velocity * 0.35);
  const tokyoTime = useTokyoClock();

  return (
    <section
      data-section="hero-section"
      className="relative min-h-[100svh] studio-obsidian pt-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Architectural Grid & Golden-Hour Horizon Rim */}
      <div className="absolute inset-0 hairline-grid-dark pointer-events-none opacity-65" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-[-8%] w-[780px] h-[520px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,77,61,0.22) 0%, rgba(255,138,61,0.10) 42%, transparent 72%)",
          filter: "blur(68px)",
        }}
      />

      {/* Atmospheric Golden-Hour Motes */}
      <HeroParticles />

      {/* FULL-BLEED 3D SPLINE ROBOT LAYER (Seamless Right-Half Stage on Desktop, Clean Focal Above Fold on Mobile) */}
      <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] h-[340px] sm:h-[420px] lg:h-full z-[3] order-2 lg:order-none">
        <SplineHero />
        {/* Soft left fade so headline stays 100% crisp over the 3D canvas */}
        <div
          aria-hidden
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-36"
          style={{
            background: "linear-gradient(to right, #0C0B0E 0%, transparent 100%)",
          }}
        />
      </div>

      {/* FOREGROUND EDITORIAL TYPOGRAPHY LAYER */}
      <div className="container relative z-10 flex-1 flex flex-col justify-center py-8 sm:py-12 lg:py-16 pointer-events-none">
        <div className="max-w-[660px] pointer-events-auto">
          {/* Swiss Studio Telemetry Row with Official CybiconZ Crest */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F2EC]/60"
          >
            <span className="inline-flex items-center gap-2 text-[#F5F2EC]/90">
              <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse-dot" />
              Taking on select new projects
            </span>
            <span className="hidden sm:inline text-white/20">/</span>
            <span className="tabular-nums">TYO {tokyoTime || "18:00:00"} JST</span>
          </motion.div>

          {/* Iconic Signature Brand Mantra */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 px-3 py-1.5 rounded-[10px] bg-white/[0.04] border border-white/10 mb-6"
          >
            <img
              src="/cybiconz-logo.png"
              alt="CybiconZ Emblem"
              className="w-6 h-6 rounded-[5px] object-cover object-top"
            />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#F5F2EC]/85">
              The future is built on what we build.
            </span>
          </motion.div>

          {/* Oversized Architectural Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold text-[#F5F2EC] leading-[0.89]"
            style={{
              fontSize: "clamp(46px, 7vw, 100px)",
              letterSpacing: "-0.048em",
            }}
          >
            The future is
            <span className="block">built on</span>
            <span className="block text-[#FF4D3D]">what we build.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-[16px] sm:text-[18px] text-[#F5F2EC]/74 leading-[1.65] max-w-lg"
          >
            We are CybiconZ — a full-stack digital agency crafting custom websites, e-commerce stores, web apps, brand identities, AI automation, and digital growth campaigns under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="/contact?service=Free%2015-Min%20Website%20%26%20Growth%20Audit" variant="primary">
              Book Free 15-Min Audit →
            </MagneticButton>
            <MagneticButton href="/work" variant="glass">
              <Play className="w-3.5 h-3.5 fill-current mr-1.5 text-[#FF4D3D]" />
              See Client Results
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM ASYMMETRIC INDEX BAR (Flagship Proof Ledger + Velocity Ticker) */}
      <div className="relative z-10 border-t border-white/[0.09] bg-[#0C0B0E]/80 backdrop-blur-md">
        <div className="container grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          <Link
            to="/work/johnnies-liquor"
            className="group py-4 md:pr-6 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[6px] bg-white p-1 border border-white/10 shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src="/johnnies-logo.jpg"
                  alt="Johnnie’s Liquor Store"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#FF4D3D] block">
                  Case 01 · Web + SEO + Growth
                </span>
                <span className="font-display font-bold text-sm text-[#F5F2EC] truncate block">
                  Johnnie’s Liquor — 33.5k+ Views
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#F5F2EC]/45 group-hover:text-[#FF4D3D] transition-colors shrink-0" />
          </Link>

          <Link
            to="/work/little-nepal"
            className="group py-4 md:px-6 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-[6px] bg-white p-1 border border-white/10 shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src="/littlenepal-logo.png"
                  alt="Little Nepal"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#14B8A6] block">
                  Case 02 · E-Commerce + CMS
                </span>
                <span className="font-display font-bold text-sm text-[#F5F2EC] truncate block">
                  Little Nepal — 0% SaaS Fees
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#F5F2EC]/45 group-hover:text-[#FF4D3D] transition-colors shrink-0" />
          </Link>

          {/* Velocity-Reactive Marquee Cell */}
          <div className="py-4 md:pl-6 flex items-center overflow-hidden">
            <div
              className="flex whitespace-nowrap animate-marquee will-change-transform"
              style={{ transform: `skewX(${-skew}deg)`, transition: "transform 0.15s ease-out" }}
            >
              {[...TICKER, ...TICKER].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-4 mx-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#F5F2EC]/55"
                >
                  <span className="w-1 h-1 rounded-full bg-[#FF4D3D]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
