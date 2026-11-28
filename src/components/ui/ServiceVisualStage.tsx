import { motion } from "framer-motion";
import { GeoRadarBackdrop } from "@/components/ui/EditorialIllustrations";
import {
  Search,
  ShoppingBag,
  Cpu,
  Film,
  MapPin,
  Palette,
  LayoutDashboard,
  TrendingUp,
  Check,
  Play,
  ArrowRight,
  Star,
  MessageCircle,
  Zap,
} from "lucide-react";

interface ServiceVisualStageProps {
  slug: string;
}

/**
 * Bespoke, directly-related live UI & media showcase for each of our 8 CybiconZ services.
 * Replaces abstract generic stock photos with unmistakable visual proof of what we build.
 */
export function ServiceVisualStage({ slug }: ServiceVisualStageProps) {
  switch (slug) {
    /* 01 — WEBSITE DEVELOPMENT & TECHNICAL SEO */
    case "websites":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="relative rounded-[10px] overflow-hidden border border-white/12 flex-1 bg-[#141318]">
            <div className="h-7 bg-[#1B1A20] border-b border-white/10 px-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF4D3D]" />
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-[9.5px] text-white/55">johnniesliquor.com</span>
              <span className="font-mono text-[9px] text-[#14B8A6]">HTTPS · SSL</span>
            </div>
            <img
              src="/johnnies-website.png"
              alt="Custom Website Built by CybiconZ"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E] via-transparent to-transparent" />
          </div>

          {/* Floating SEO + Speed Proof Strip */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-[8px] bg-white/[0.06] border border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase text-white/50">Speed</span>
                <Zap className="w-3 h-3 text-[#14B8A6]" />
              </div>
              <p className="font-display font-extrabold text-[#14B8A6] text-lg leading-none mt-1">
                99/100
              </p>
            </div>
            <div className="p-2.5 rounded-[8px] bg-white/[0.06] border border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase text-white/50">Schema</span>
                <Search className="w-3 h-3 text-[#FF4D3D]" />
              </div>
              <p className="font-display font-extrabold text-[#F5F2EC] text-sm leading-none mt-1.5">
                JSON-LD Ready
              </p>
            </div>
            <div className="p-2.5 rounded-[8px] bg-white/[0.06] border border-white/10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase text-white/50">Rank</span>
                <TrendingUp className="w-3 h-3 text-amber-400" />
              </div>
              <p className="font-display font-extrabold text-[#F5F2EC] text-sm leading-none mt-1.5">
                Top Local SEO
              </p>
            </div>
          </div>
        </div>
      );

    /* 02 — E-COMMERCE & ZERO-FEE STOREFRONTS */
    case "ecommerce":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="relative rounded-[10px] overflow-hidden border border-white/12 flex-1 bg-[#141318]">
            <img
              src="/little-nepal.png"
              alt="Little Nepal Custom E-Commerce Storefront"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E] via-[#0C0B0E]/20 to-transparent" />

            {/* Live Zero-Fee Order Card Overlay */}
            <motion.div
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute bottom-3 left-3 right-3 p-3 rounded-[10px] bg-[#141318]/95 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-[8px] bg-[#14B8A6]/15 text-[#14B8A6] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display font-bold text-[#F5F2EC] text-xs truncate">
                    WhatsApp Instant Order Routed
                  </p>
                  <p className="font-mono text-[9.5px] text-white/55">
                    £48.50 · 0% SaaS Commission Fee
                  </p>
                </div>
              </div>
              <span className="px-2 py-1 rounded-[6px] bg-[#14B8A6] text-[#0C0B0E] font-mono text-[9px] font-bold uppercase shrink-0">
                PAID
              </span>
            </motion.div>
          </div>

          <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-[8px] bg-white/[0.05] border border-white/10 font-mono text-[10px] text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <ShoppingBag className="w-3.5 h-3.5 text-[#FF4D3D]" />
              Mobile CMS: Edit Prices in 10s
            </span>
            <span className="text-[#14B8A6] font-semibold">0% Platform Cut</span>
          </div>
        </div>
      );

    /* 03 — AI AUTOMATION & SMART WORKFLOWS */
    case "ai-automation":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#FF4D3D] inline-flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              Live Automation Pipeline
            </span>
            <span className="text-[#14B8A6]">24/7 Active</span>
          </div>

          {/* Connected Workflow Nodes */}
          <div className="my-auto space-y-2.5">
            {[
              { step: "01", label: "Website / Instagram Lead Captured", tag: "0.4s", active: true },
              { step: "02", label: "AI Qualifies Intent & Routes to CRM", tag: "AUTO", active: true },
              { step: "03", label: "VIP Welcome Offer & Calendar Link Sent", tag: "EMAIL/SMS", active: true },
              { step: "04", label: "Post-Visit 5★ Google Review Loop", tag: "+42% REVIEWS", active: false },
            ].map((node, i) => (
              <motion.div
                key={node.step}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between gap-3 p-3 rounded-[10px] bg-white/[0.05] border border-white/10"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-[6px] bg-[#FF4D3D]/20 text-[#FF4D3D] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                    {node.step}
                  </span>
                  <span className="text-[#F5F2EC] text-xs font-medium truncate">
                    {node.label}
                  </span>
                </div>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded-[5px] bg-[#14B8A6]/15 text-[#14B8A6] shrink-0">
                  {node.tag}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-white/55 pt-2 border-t border-white/10">
            <span>Zero manual copy-pasting</span>
            <span className="text-[#F5F2EC]">15+ hrs saved / week</span>
          </div>
        </div>
      );

    /* 04 — AI VIDEO, COMMERCIAL REELS & MOTION */
    case "ai-video-content":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] mb-2.5">
            <span className="text-[#FF4D3D] inline-flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5" />
              Real Client AI Productions
            </span>
            <span className="text-white/60">9:16 Reels · 4K</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 flex-1">
            {[
              { title: "World Cup AI", img: "/johnnies-contents/thumbs/world-cup-2026-usa-vs-turkiye.jpg" },
              { title: "Moon Landing", img: "/johnnies-contents/thumbs/moon-landing-delivery-ai.jpg" },
              { title: "Skyline VFX", img: "/johnnies-contents/thumbs/austin-runs-on-good-drinks-vfx.jpg" },
            ].map((reel) => (
              <div
                key={reel.title}
                className="relative rounded-[10px] overflow-hidden border border-white/12 bg-[#141318] group"
              >
                <img
                  src={reel.img}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E]/90 via-transparent to-transparent" />
                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span className="absolute bottom-2 left-2 right-2 font-mono text-[9px] uppercase tracking-wider text-white truncate">
                  {reel.title}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="px-3 py-2 rounded-[8px] bg-white/[0.06] border border-white/10">
              <p className="font-display font-extrabold text-[#F5F2EC] text-base leading-none">33,500+</p>
              <p className="font-mono text-[9px] uppercase text-white/55 mt-1">Combined Views</p>
            </div>
            <div className="px-3 py-2 rounded-[8px] bg-white/[0.06] border border-white/10">
              <p className="font-display font-extrabold text-[#FF4D3D] text-base leading-none">67+ Pieces</p>
              <p className="font-mono text-[9px] uppercase text-white/55 mt-1">Shipped in 60 Days</p>
            </div>
          </div>
        </div>
      );

    /* 05 — PAID META ADS & LOCAL GOOGLE GROWTH */
    case "paid-ads-local-growth":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-5 flex flex-col justify-between overflow-hidden">
          <GeoRadarBackdrop />
          <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#14B8A6] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Geo-Targeted Local Growth
            </span>
            <span className="text-white/55">North Austin · 21+</span>
          </div>

          {/* Local Campaign Telemetry */}
          <div className="my-auto space-y-3">
            <div className="p-3.5 rounded-[10px] bg-white/[0.05] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase text-white/60">Meta Paid Amplification</span>
                <span className="font-mono text-[10px] text-[#14B8A6] font-bold">LIVE ROI</span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-display font-extrabold text-2xl text-[#F5F2EC] leading-none">28,000+</p>
                  <p className="font-mono text-[9.5px] text-white/50 mt-1">Month 2 Combined Reach</p>
                </div>
                <div className="text-right">
                  <p className="font-display font-bold text-lg text-[#FF4D3D] leading-none">$155 Spend</p>
                  <p className="font-mono text-[9.5px] text-white/50 mt-1">July 3–5 Peak Burst</p>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-[10px] bg-white/[0.05] border border-white/10 flex items-center justify-between">
              <div>
                <p className="font-display font-bold text-sm text-[#F5F2EC]">Google Business Profile</p>
                <p className="font-mono text-[10px] text-white/55 mt-0.5">
                  QR Review Cards + Local Map Pack SEO
                </p>
              </div>
              <div className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
            </div>
          </div>

          <div className="font-mono text-[10px] text-white/55 pt-2 border-t border-white/10 flex justify-between">
            <span>Hyper-local radius targeting</span>
            <span className="text-[#F5F2EC]">Foot Traffic + Calls</span>
          </div>
        </div>
      );

    /* 06 — BRAND IDENTITY & UI/UX SYSTEMS */
    case "brand-uiux":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#FF4D3D] inline-flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" />
              Design System Specimen
            </span>
            <span className="text-white/55">Figma → Production</span>
          </div>

          <div className="my-auto space-y-3">
            <div className="p-4 rounded-[10px] bg-[#F5F2EC] text-[#111014]">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF4D3D]">
                Aa · Display Typography System
              </span>
              <p className="font-display font-extrabold text-2xl leading-none mt-1.5 tracking-tight">
                Category-Defining Identity.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                { hex: "#0C0B0E", label: "Obsidian" },
                { hex: "#F5F2EC", label: "Stone" },
                { hex: "#FF4D3D", label: "Ember" },
                { hex: "#14B8A6", label: "Teal" },
              ].map((sw) => (
                <div key={sw.hex} className="p-2 rounded-[8px] bg-white/[0.05] border border-white/10">
                  <div className="h-7 rounded-[5px] border border-white/10" style={{ background: sw.hex }} />
                  <p className="font-mono text-[8.5px] text-white/70 mt-1.5 truncate">{sw.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-white/55 pt-2 border-t border-white/10">
            <span>Brand Book + UI Kit + Social System</span>
            <span className="text-[#F5F2EC]">100% Cohesive</span>
          </div>
        </div>
      );

    /* 07 — CUSTOM WEB APPS, DASHBOARDS & PORTALS */
    case "custom-web-apps":
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#FF4D3D] inline-flex items-center gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5" />
              Full-Stack Client Portal
            </span>
            <span className="text-[#14B8A6]">React · TypeScript · API</span>
          </div>

          <div className="my-auto p-4 rounded-[10px] bg-white/[0.04] border border-white/10 space-y-3">
            <div className="flex items-end justify-between">
              <div>
                <span className="font-mono text-[9.5px] uppercase text-white/50">Monthly Active Orders</span>
                <p className="font-display font-extrabold text-2xl text-[#F5F2EC] leading-none mt-1">
                  1,482 <span className="text-xs font-mono text-[#14B8A6]">+34%</span>
                </p>
              </div>
              <span className="font-mono text-[9px] px-2 py-1 rounded bg-white/10 text-white/75">LIVE SYNC</span>
            </div>

            {/* Clean Bar Chart Visualization */}
            <div className="h-20 flex items-end gap-2 pt-2">
              {[38, 52, 46, 68, 62, 82, 95].map((h, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  style={{
                    height: `${h}%`,
                    transformOrigin: "bottom",
                    background: idx === 6 ? "#FF4D3D" : "rgba(245,242,236,0.22)",
                  }}
                  className="flex-1 rounded-t-[4px]"
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-white/55 pt-2 border-t border-white/10">
            <span>Role-based access &amp; cloud APIs</span>
            <span className="text-[#F5F2EC]">Zero Per-Seat Fees</span>
          </div>
        </div>
      );

    /* 08 — CONVERSION OPTIMIZATION & GROWTH AUDITS */
    default:
      return (
        <div className="relative w-full h-full bg-[#0C0B0E] p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="text-[#FF4D3D] inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Conversion Funnel Teardown
            </span>
            <span className="text-[#14B8A6]">Audit → Fix</span>
          </div>

          <div className="my-auto space-y-2.5">
            {[
              { label: "Visitor Lands on Fast Page", before: "3.8s bounce", after: "0.9s instant" },
              { label: "Clear Value & Proof Above Fold", before: "Confused exit", after: "+2.8× scroll" },
              { label: "Frictionless Inquiry / Checkout", before: "1.1% conv.", after: "3.9% conv." },
            ].map((row) => (
              <div
                key={row.label}
                className="p-3 rounded-[10px] bg-white/[0.05] border border-white/10 flex items-center justify-between gap-2"
              >
                <span className="text-xs font-medium text-[#F5F2EC] truncate">{row.label}</span>
                <div className="flex items-center gap-1.5 font-mono text-[9.5px] shrink-0">
                  <span className="text-white/40 line-through">{row.before}</span>
                  <ArrowRight className="w-3 h-3 text-[#FF4D3D]" />
                  <span className="text-[#14B8A6] font-semibold">{row.after}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-white/55 pt-2 border-t border-white/10">
            <span className="inline-flex items-center gap-1">
              <Check className="w-3 h-3 text-[#14B8A6]" />
              Complimentary 15-min audit
            </span>
            <span className="text-[#F5F2EC]">Actionable Roadmap</span>
          </div>
        </div>
      );
  }
}
