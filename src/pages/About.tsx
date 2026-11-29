import { motion } from "framer-motion";
import SiteShell from "@/components/site/SiteShell";
import ClosingCTA from "@/components/sections/ClosingCTA";
import SplineAbout from "@/components/sections/SplineAbout";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { usePageMeta } from "@/hooks/usePageMeta";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const values = [
  {
    number: "01",
    title: "We engineer to completion.",
    body: "Fast, tested, SEO-ready, and built to generate real commercial outcomes — never unfinished mockups.",
  },
  {
    number: "02",
    title: "Direct access to our team.",
    body: "Honest scope before day one — zero account-manager telephone games or bloated agency retainers.",
  },
  {
    number: "03",
    title: "100% client ownership.",
    body: "Every launch includes source code, domains, creative masters & walkthrough documentation.",
  },
];

export default function About() {
  usePageMeta({
    title: "About — CybiconZ Creative Tech Studio",
    description:
      "CybiconZ is a founder-led digital engineering and AI creative studio in Tokyo partnering with businesses globally.",
  });

  return (
    <SiteShell>
      {/* HERO */}
      <section
        data-section="hero-section"
        className="relative studio-stone overflow-hidden pt-32 sm:pt-40 pb-20"
      >
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-3 mb-5">
                <img
                  src="/cybiconz-logo.png"
                  alt="CybiconZ Emblem"
                  className="w-9 h-9 rounded-[8px] object-cover border border-[#111014]/15 bg-[#0A0C11]"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium">
                  About CybiconZ · The future is built on what we build
                </p>
              </div>

              <h1
                className="font-display font-extrabold text-[#111014] leading-[0.91]"
                style={{ fontSize: "clamp(44px, 6.8vw, 86px)", letterSpacing: "-0.045em" }}
              >
                A focused lab.
                <span className="block text-[#111014]/45 mt-1">
                  Shipping real growth.
                </span>
              </h1>

              <p className="mt-6 text-[17px] leading-[1.7] text-[#5C5863] max-w-lg">
                Founded in Tokyo and partnering globally across North America, Europe &amp; Asia. We unite custom web engineering, e-commerce, brand UI/UX, AI workflows, and full-funnel marketing under one roof.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <MagneticButton href="/contact" variant="primary">
                  Start a project →
                </MagneticButton>
                <a
                  href="mailto:cybiconz@gmail.com"
                  className="font-mono text-[12.5px] font-medium text-[#111014] hover:text-[#FF4D3D] transition-colors underline decoration-[#111014]/25 underline-offset-4"
                >
                  cybiconz@gmail.com
                </a>
              </div>
            </div>

            {/* Founder Portrait */}
            <motion.div {...fade(0.1)} className="flex justify-center lg:justify-end">
              <TiltCard maxTilt={5} glareColor="rgba(255, 122, 56, 0.14)" className="w-full max-w-[400px]">
                <div className="relative p-2.5 rounded-[16px] editorial-card">
                  <div className="relative rounded-[11px] overflow-hidden aspect-square bg-[#0C0B0E]">
                    <img
                      src="/founder.jpg"
                      alt="Niure Kapil — Founder, CybiconZ"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-2/5 pointer-events-none"
                      style={{ background: "linear-gradient(to top, rgba(12,11,14,0.9) 0%, transparent 100%)" }}
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                      <div>
                        <div className="font-display font-bold text-lg text-[#F5F2EC]">
                          Niure Kapil
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF4D3D] mt-0.5">
                          Founder · Tokyo, Japan
                        </div>
                      </div>
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#F5F2EC]/70">
                        Global Clients
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3D SPLINE ABOUT ROBOT + STUDIO WORKSHOP DESK */}
      <section className="py-24 sm:py-28 studio-obsidian border-t border-white/[0.08]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-16 items-center">
            <div className="relative rounded-[16px] overflow-hidden border border-white/10 bg-[#141318] h-[380px] sm:h-[440px]">
              <SplineAbout />
              <div className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2EC]/55 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-[6px] border border-white/10">
                3D Studio Unit · 04
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium">
                  How We Operate
                </p>
                <h2
                  className="font-display font-extrabold text-[#F5F2EC] mt-3 leading-[0.95]"
                  style={{ fontSize: "clamp(32px, 4.8vw, 56px)", letterSpacing: "-0.04em" }}
                >
                  Engineering precision meets{" "}
                  <span className="text-[#F5F2EC]/45">creative speed.</span>
                </h2>
              </div>

              <div className="rounded-[14px] overflow-hidden border border-white/10 aspect-[16/8] bg-[#0C0B0E]">
                <img
                  src="/visuals/industry-startup.jpg"
                  alt="CybiconZ Tokyo Studio Loft"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 border-t border-l border-white/10">
                {[
                  { stat: "Senior Team", desc: "Direct Builders" },
                  { stat: "8 Services", desc: "Web + AI + Ads" },
                  { stat: "Global", desc: "US · UK · JP" },
                ].map((row) => (
                  <div
                    key={row.stat}
                    className="p-4 border-r border-b border-white/10 bg-white/[0.02]"
                  >
                    <p className="font-display font-extrabold text-xl sm:text-2xl text-[#F5F2EC] leading-none">
                      {row.stat}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#F5F2EC]/50 mt-2">
                      {row.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-24 sm:py-28 studio-stone border-t border-[#111014]/10">
        <div className="container">
          <div className="pb-10 border-b border-[#111014]/12 mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium">
              Foundations
            </p>
            <h2
              className="font-display font-extrabold text-[#111014] mt-3 leading-[0.95]"
              style={{ fontSize: "clamp(32px, 4.8vw, 56px)", letterSpacing: "-0.04em" }}
            >
              Our non-negotiables.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fade(i * 0.08)}
                className="editorial-card rounded-[14px] p-7"
              >
                <span className="font-mono text-xs font-bold text-[#FF4D3D] tracking-[0.18em] block mb-5">
                  {v.number}
                </span>
                <h3 className="font-display font-bold text-[#111014] text-[21px] leading-snug mb-2">
                  {v.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-[#5C5863]">
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </SiteShell>
  );
}
