import { motion } from "framer-motion";
import { X, Check, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  FragmentedLeakIllustration,
  UnifiedEngineIllustration,
} from "@/components/ui/EditorialIllustrations";

const FRAGMENTED = [
  "Slow template website that fails to rank locally or convert mobile visitors",
  "Disconnected freelancers: one builds the site, another posts generic social graphics",
  "Bleeding 3–15% margin to monthly e-commerce SaaS & third-party platform fees",
  "Leads wait hours for replies with zero automated CRM follow-up or review loops",
  "Locked into vague retainers without owning your code, ad accounts, or creative masters",
];

const CYBICONZ_ENGINE = [
  "Sub-second custom website engineered with JSON-LD technical SEO & conversion funnels",
  "One unified agency: web, AI workflows, cinema-grade AI reels & Meta ads synced together",
  "Zero-fee WhatsApp or direct Stripe checkout so you keep 100% of every sale",
  "24/7 AI lead capture, VIP club automation & automated 5-star Google review pipelines",
  "Fixed upfront scope, weekly live staging builds & 100% ownership of every asset we ship",
];

/**
 * Psychological Loss-Aversion & Contrast Framing Section:
 * Clearly surfaces the hidden cost of a fragmented digital presence and positions
 * CybiconZ as the unified full-stack growth engine.
 */
export default function CostOfStatusQuo() {
  return (
    <section
      data-section="contrast-section"
      className="relative studio-stone-alt py-24 sm:py-32 border-t border-[#111014]/10 overflow-hidden"
    >
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#111014]/12 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              The Reality Check
            </p>
            <h2
              className="headline text-[#111014]"
              style={{ fontSize: "clamp(34px, 5vw, 62px)" }}
            >
              Pretty websites don’t pay bills.
              <span className="block text-[#111014]/45">Connected systems do.</span>
            </h2>
          </div>

          <p className="text-[15.5px] text-[#5C5863] leading-[1.68] max-w-md">
            Most businesses don’t have a traffic problem — they have a disconnected digital setup leaking calls, orders, and repeat customers every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* LEFT: Status Quo / Fragmented Setup */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="rounded-[16px] p-7 sm:p-9 bg-[#F5F2EC] border border-[#111014]/12 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#111014]/10 mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C5863]">
                  Before CybiconZ
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[5px] bg-[#111014]/8 text-[#5C5863]">
                  Fragmented &amp; Leaking
                </span>
              </div>

              <FragmentedLeakIllustration />

              <ul className="space-y-4">
                {FRAGMENTED.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-[14.5px] text-[#5C5863] leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#111014]/10 text-[#111014]/55 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#111014]/10 font-mono text-[11px] text-[#5C5863]">
              Result: Paying more for tools &amp; retainers while competitors win local search and attention.
            </div>
          </motion.div>

          {/* RIGHT: The CybiconZ Unified Growth Engine */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[16px] p-7 sm:p-9 studio-obsidian border border-white/10 flex flex-col justify-between shadow-[0_24px_60px_rgba(12,11,14,0.18)]"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-5">
                <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D3D] font-semibold">
                  <img
                    src="/cybiconz-logo.png"
                    alt="CybiconZ"
                    className="w-6 h-6 rounded-[5px] object-cover object-top border border-white/15"
                  />
                  With CybiconZ
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[5px] bg-[#14B8A6]/15 text-[#14B8A6]">
                  Unified Revenue Engine
                </span>
              </div>

              <UnifiedEngineIllustration />

              <ul className="space-y-4">
                {CYBICONZ_ENGINE.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 text-[14.5px] text-[#F5F2EC]/90 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-[#FF4D3D] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-[#F5F2EC]/65">
                Every channel built to feed the next.
              </span>
              <Link
                to="/contact?service=Conversion%20Optimization%20%26%20Growth%20Audits"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] font-semibold text-[#FF4D3D] hover:text-white transition-colors shrink-0"
              >
                Get Free 15-Min Audit
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
