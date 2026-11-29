import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import CostOfStatusQuo from "@/components/sections/CostOfStatusQuo";
import IndustriesWeScale from "@/components/sections/IndustriesWeScale";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import ClosingCTA from "@/components/sections/ClosingCTA";
import SplitText from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePageMeta } from "@/hooks/usePageMeta";

const ENGAGEMENT_MODELS = [
  {
    code: "MODEL 01",
    name: "Flagship Launch Sprint",
    tag: "Fixed-Scope Build",
    timeline: "2–6 Weeks",
    bestFor: "Businesses launching a new custom website, technical SEO foundation, or zero-fee e-commerce storefront.",
    includes: [
      "Custom visual architecture & conversion copywriting",
      "Full technical SEO, JSON-LD schema & Core Web Vitals",
      "Zero-fee WhatsApp or Stripe checkout (if e-commerce)",
      "Complete 100% source code & domain ownership + walkthrough",
    ],
    cta: "Scope a Launch Sprint",
  },
  {
    code: "MODEL 02",
    name: "Full-Funnel Growth Partner",
    tag: "Most Popular · Monthly",
    timeline: "Monthly Retainer",
    bestFor: "Retailers and ambitious brands wanting our team running monthly social campaigns, brand creative, SEO & paid ads.",
    includes: [
      "Monthly campaign posters, carousels, photography direction & Reels",
      "Instagram & Facebook management + daily interactive Stories",
      "Precision geo-targeted Meta & Google Ads around peak demand",
      "Local Google Business Profile growth, QR review & VIP loops",
    ],
    featured: true,
    cta: "Apply For Growth Partnership",
  },
  {
    code: "MODEL 03",
    name: "AI Systems & Product Engineering",
    tag: "Custom Software",
    timeline: "4–8 Weeks",
    bestFor: "Teams replacing manual workflows with custom React web apps, client portals, dashboards, and AI automation.",
    includes: [
      "Workflow & bottleneck audit with clear ROI architecture",
      "Full-stack React/TypeScript portals, dashboards & APIs",
      "24/7 AI lead qualification, CRM sync & automated follow-ups",
      "Cloud deployment, testing & full team documentation",
    ],
    cta: "Architect an AI System",
  },
];

const GUARANTEES = [
  { title: "100% Ownership", desc: "Every line of code, creative master, domain, and ad account stays in your name." },
  { title: "Fixed Upfront Scope", desc: "Clear deliverables, honest timelines, and zero surprise agency markups." },
  { title: "Weekly Live Staging", desc: "Inspect real progress on live URLs every single week — never a black box." },
  { title: "Free 15-Min Audit", desc: "Not sure where to start? We send a tailored teardown video before you spend a dollar." },
];

export default function SolutionsPage() {
  usePageMeta({
    title: "Solutions & Playbooks — Turnkey Web, AI & Growth Systems | CybiconZ",
    description:
      "Explore how CybiconZ scales local retail, e-commerce storefronts, B2B firms, and startups with fixed-scope builds, AI automation, and full-funnel growth retainers.",
  });

  return (
    <SiteShell>
      {/* HERO */}
      <section
        data-section="hero-section"
        className="relative studio-stone pt-32 sm:pt-40 pb-20 overflow-hidden"
      >
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-5">
            Solutions &amp; Engagement Models
          </p>

          <h1
            className="font-display font-extrabold text-[#111014] leading-[0.91] max-w-5xl"
            style={{ fontSize: "clamp(42px, 6.8vw, 86px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              Clear systems built
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-[#111014]/45" delay={0.16}>
              to win your market.
            </SplitText>
          </h1>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <p className="max-w-xl text-[17px] text-[#5C5863] leading-[1.7]">
              Whether you need a high-converting web flagship, zero-fee online ordering, automated AI workflows, or full-funnel social &amp; ad growth — our team packages everything into clear, outcome-driven engagements.
            </p>
            <MagneticButton href="/contact?service=Free%2015-Min%20Website%20%26%20Growth%20Audit" variant="primary">
              Claim Free 15-Min Audit →
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 3 ENGAGEMENT MODELS */}
      <section className="py-20 sm:py-28 studio-obsidian border-t border-white/[0.08]">
        <div className="container">
          <div className="pb-10 border-b border-white/10 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-3">
                How Clients Engage CybiconZ
              </p>
              <h2
                className="headline text-[#F5F2EC]"
                style={{ fontSize: "clamp(32px, 4.6vw, 56px)" }}
              >
                Three clear ways to work with us.
              </h2>
            </div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#14B8A6]">
              Taking on select new projects
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <motion.div
                key={model.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-[16px] p-7 sm:p-8 flex flex-col justify-between border ${
                  model.featured
                    ? "bg-[#1A1820] border-[#FF4D3D] shadow-[0_24px_60px_rgba(255,77,61,0.14)]"
                    : "console-panel"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5 font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#FF4D3D] font-semibold">{model.code}</span>
                    <span
                      className={`px-2.5 py-1 rounded-[5px] ${
                        model.featured
                          ? "bg-[#FF4D3D] text-white font-semibold"
                          : "bg-white/[0.07] text-[#F5F2EC]/70"
                      }`}
                    >
                      {model.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl text-[#F5F2EC] leading-tight">
                    {model.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#14B8A6] mt-2">
                    Timeline: {model.timeline}
                  </p>

                  <p className="text-[14px] text-[#F5F2EC]/68 leading-[1.68] mt-4">
                    {model.bestFor}
                  </p>

                  <ul className="mt-6 pt-6 border-t border-white/10 space-y-3">
                    {model.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-[13.5px] text-[#F5F2EC]/90 leading-snug">
                        <Check className="w-4 h-4 text-[#FF4D3D] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(model.name)}`}
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[10px] font-semibold text-sm transition-colors ${
                    model.featured
                      ? "bg-[#FF4D3D] hover:bg-[#E63B2E] text-white"
                      : "bg-[#F5F2EC] hover:bg-[#FF4D3D] text-[#0C0B0E] hover:text-white"
                  }`}
                >
                  {model.cta}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Risk-Reversal Guarantee Bar */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
            {GUARANTEES.map((g) => (
              <div key={g.title} className="p-5 border-r border-b border-white/10 bg-white/[0.02]">
                <div className="flex items-center gap-2 text-[#14B8A6] font-mono text-[10.5px] uppercase tracking-[0.16em] font-semibold mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {g.title}
                </div>
                <p className="text-[13px] text-[#F5F2EC]/65 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IndustriesWeScale />
      <CostOfStatusQuo />
      <Process />
      <FAQ heading="Engagement & ROI Questions" />
      <ClosingCTA />
    </SiteShell>
  );
}
