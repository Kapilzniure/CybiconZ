import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import SplineClosingCTA from "@/components/sections/SplineClosingCTA";

export default function ClosingCTA() {
  return (
    <section
      data-section="cta-section"
      className="relative studio-obsidian overflow-hidden border-t border-white/[0.08]"
    >
      {/* Subtle Golden-Hour Horizon Rim */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-[22%] w-[640px] h-[360px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,77,61,0.24) 0%, rgba(255,138,61,0.09) 48%, transparent 72%)",
          filter: "blur(64px)",
        }}
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-8 py-20 sm:py-24"
        >
          {/* LEFT: Crisp Architectural Finale with Official CybiconZ Emblem */}
          <div>
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-[10px] overflow-hidden bg-[#0A0C11] border border-white/15 shadow-lg shrink-0">
                <img
                  src="/cybiconz-logo.png"
                  alt="CybiconZ Emblem"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#FF4D3D] font-semibold">
                  The future is built on what we build
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/50 mt-0.5">
                  Limited spots open for new builds
                </p>
              </div>
            </div>

            <h2
              className="headline text-[#F5F2EC]"
              style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
            >
              Let’s build something
              <span className="block text-[#F5F2EC]/40">impossible to ignore.</span>
            </h2>

            <p className="mt-6 text-[16px] sm:text-[17px] text-[#F5F2EC]/68 leading-[1.68] max-w-lg">
              Not sure where to start? Request a free 15-minute website &amp; growth audit — our team sends honest recommendations and an exact roadmap within 24 hours.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/contact?service=Free%2015-Min%20Website%20%26%20Growth%20Audit"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-[10px] bg-[#FF4D3D] hover:bg-[#E63B2E] text-white font-semibold text-sm transition-all"
              >
                Claim Free 15-Min Audit
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href="mailto:cybiconz@gmail.com"
                className="inline-flex items-center gap-2.5 px-6 py-4 rounded-[10px] bg-white/[0.05] hover:bg-white/[0.11] border border-white/14 text-[#F5F2EC] font-medium text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-[#FF4D3D]" />
                cybiconz@gmail.com
              </a>
            </div>
          </div>

          {/* RIGHT: Seamless Full-Bleed 3D Spline Closing Robot */}
          <div className="relative h-[340px] sm:h-[400px] lg:h-[460px] w-full">
            <SplineClosingCTA />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
