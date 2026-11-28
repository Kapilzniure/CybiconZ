import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";

const PLAYBOOKS = [
  {
    id: "local",
    label: "Local Retail & Hospitality",
    eyebrow: "PLAYBOOK 01 · BRICK-AND-MORTAR DOMINANCE",
    headline: "Turn neighborhood searches & scrolling into daily foot traffic.",
    summary:
      "We pair a fast local-SEO website with Google Business Profile optimization, AI commercial Reels, and geo-fenced Meta ads timed around peak weekends and holidays.",
    proof: "Proven on Johnnie’s Liquor Store (Austin, TX): 33,500+ views & 67+ creative pieces in 60 days.",
    timeline: "2–4 Weeks Launch + Monthly Growth",
    stack: [
      "Custom local-SEO website with FAQ & LocalBusiness JSON-LD",
      "Weekly cinema-grade AI Reels, product spotlights & seasonal posters",
      "Geo-targeted Meta ads focused within your exact local radius",
      "In-store QR review cards & VIP Club automated email signup",
    ],
    visual: "/johnnies-website.png",
    ctaQuery: "Local Retail & Hospitality Growth System",
  },
  {
    id: "ecom",
    label: "E-Commerce & Specialty Stores",
    eyebrow: "PLAYBOOK 02 · HIGH-MARGIN COMMERCE",
    headline: "Sell online smoothly without losing margin to monthly SaaS cuts.",
    summary:
      "We engineer custom mobile-first storefronts with instant filtering, zero-fee WhatsApp or Stripe checkouts, and phone-friendly dashboards your staff can update in seconds.",
    proof: "Proven on Little Nepal (Coventry, UK): 0% platform fees & 10-second mobile inventory control.",
    timeline: "3–6 Weeks Full Launch",
    stack: [
      "Bespoke storefront engineered for sub-second mobile browsing",
      "Zero-fee WhatsApp checkout or direct Stripe payment routing",
      "Mobile Admin CMS for instant price, stock & category updates",
      "Automated order summaries, trust badges & repeat-buyer flows",
    ],
    visual: "/little-nepal.png",
    ctaQuery: "E-Commerce & Zero-Fee Storefront",
  },
  {
    id: "b2b",
    label: "Service & B2B Companies",
    eyebrow: "PLAYBOOK 03 · AUTHORITY & LEAD ENGINE",
    headline: "Look like the #1 authority in your category — and qualify leads 24/7.",
    summary:
      "We replace outdated brochure sites with sharp conversion architecture, interactive calculators, AI concierge routing, and technical SEO that captures high-intent buyers.",
    proof: "Built to convert high-ticket inquiries with automated booking & CRM sync.",
    timeline: "3–5 Weeks End-to-End",
    stack: [
      "Authority-grade brand positioning & interactive case study architecture",
      "Interactive ROI / scope calculators that pre-qualify serious buyers",
      "AI assistant & automated CRM email/SMS instant lead response",
      "Technical SEO structure targeting high-intent service keywords",
    ],
    visual: "/visuals/web-engineering.jpg",
    ctaQuery: "Service & B2B Authority Website + AI Lead Engine",
  },
  {
    id: "startup",
    label: "Startups & Digital Products",
    eyebrow: "PLAYBOOK 04 · PRODUCT & LAUNCH VELOCITY",
    headline: "Ship your web app, brand identity, and launch campaign under one roof.",
    summary:
      "Our engineering and design teams build production React/TypeScript web apps, dashboards, and launch-day visual campaigns so you move faster than funded competitors.",
    proof: "Full-stack React, TypeScript, 3D WebGL & automated cloud delivery — 100% IP ownership.",
    timeline: "4–8 Weeks MVP to Launch",
    stack: [
      "Full-stack custom web apps, client portals & analytics dashboards",
      "Interactive Figma design systems & motion-first product UI",
      "Product launch video reels, 3D visuals & conversion landing pages",
      "Clean, documented codebase with zero vendor lock-in",
    ],
    visual: "/visuals/ai-automation.jpg",
    ctaQuery: "Startup Web App, Brand & Launch System",
  },
];

/**
 * Psychological Self-Identification Section ("Is CybiconZ for my business?"):
 * Lets visitors immediately pick their business model and see the exact blueprint
 * CybiconZ deploys to grow their revenue.
 */
export default function IndustriesWeScale() {
  const [activeId, setActiveId] = useState(PLAYBOOKS[0].id);
  const current = PLAYBOOKS.find((p) => p.id === activeId) ?? PLAYBOOKS[0];

  return (
    <section
      data-section="industries-section"
      className="relative studio-stone py-24 sm:py-32 border-t border-[#111014]/10 overflow-hidden"
    >
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#111014]/12 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              Who We Scale · Growth Playbooks
            </p>
            <h2
              className="headline text-[#111014]"
              style={{ fontSize: "clamp(34px, 5vw, 64px)" }}
            >
              Select your business.
              <span className="block text-[#111014]/45">See what we deploy.</span>
            </h2>
          </div>

          <Link
            to="/solutions"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] font-semibold text-[#111014] hover:text-[#FF4D3D] transition-colors"
          >
            Explore All Solutions
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Industry Selector Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8">
          {PLAYBOOKS.map((pb, idx) => {
            const active = pb.id === activeId;
            return (
              <button
                key={pb.id}
                type="button"
                onClick={() => setActiveId(pb.id)}
                className={`text-left p-4 rounded-[10px] border transition-all cursor-pointer ${
                  active
                    ? "bg-[#111014] border-[#111014] text-[#F5F2EC]"
                    : "bg-[#FBF9F5] border-[#111014]/12 text-[#111014] hover:border-[#FF4D3D]"
                }`}
              >
                <span
                  className={`font-mono text-[9.5px] uppercase tracking-[0.18em] block ${
                    active ? "text-[#FF4D3D]" : "text-[#5C5863]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="font-display font-bold text-[15px] leading-snug mt-1 block">
                  {pb.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Playbook Detail Spread */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="editorial-card rounded-[16px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]"
          >
            <div className="p-7 sm:p-10 flex flex-col justify-between bg-[#FBF9F5]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D3D] font-semibold">
                  {current.eyebrow}
                </span>
                <h3 className="font-display font-extrabold text-[#111014] text-[26px] sm:text-[34px] leading-[1.02] mt-3">
                  {current.headline}
                </h3>
                <p className="text-[15px] text-[#5C5863] leading-[1.7] mt-4">
                  {current.summary}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {current.stack.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] text-[#111014]">
                      <Check className="w-4 h-4 text-[#FF4D3D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pl-4 border-l-2 border-[#14B8A6] text-[13px] text-[#5C5863] font-medium">
                  {current.proof}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#111014]/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#5C5863] block">
                    Typical Rollout
                  </span>
                  <span className="font-display font-bold text-[#111014] text-sm">
                    {current.timeline}
                  </span>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(current.ctaQuery)}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#FF4D3D] hover:bg-[#E63B2E] text-white font-semibold text-sm transition-colors"
                >
                  Build This For My Business
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative min-h-[280px] bg-[#0C0B0E] border-t lg:border-t-0 lg:border-l border-[#111014]/10 overflow-hidden">
              <img
                src={current.visual}
                alt={current.label}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, rgba(12,11,14,0.8) 0%, transparent 50%)",
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/80">
                <span>CybiconZ Turnkey Blueprint</span>
                <span className="text-[#14B8A6]">100% Custom</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
