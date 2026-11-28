import SiteShell from "@/components/site/SiteShell";
import Hero from "@/components/sections/Hero";
import CostOfStatusQuo from "@/components/sections/CostOfStatusQuo";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import IndustriesWeScale from "@/components/sections/IndustriesWeScale";
import InteractiveCraftLab from "@/components/sections/InteractiveCraftLab";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { ScrollRevealText } from "@/components/ui/ScrollRevealText";
import { usePageMeta } from "@/hooks/usePageMeta";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/JsonLd";

/**
 * Full Psychological Client-Conversion Architecture:
 * 1. Hero (Instant Clarity + Proof + Seamless 3D Robot)
 * 2. Scroll Thesis (Positioning)
 * 3. Cost of Status Quo (Loss Aversion & Contrast)
 * 4. 8-Service Capabilities Index with Live Service-Matched Visuals + 3D Switch (What We Can Do)
 * 5. Shipped Monograph Portfolio (What We Did — Real Results)
 * 6. Industries We Scale Playbooks (Self-Identification)
 * 7. Interactive Scope Console & Workshop Desk (Active Buy-In / IKEA Effect)
 * 8. Why CybiconZ + 3D Core (Trust & Differentiation)
 * 9. 4-Sprint Process (Removes Fear of Unknown)
 * 10. Client Voices + FAQ (Social Proof & Objection Handling)
 * 11. Closing CTA with Free 15-Min Audit + 3D Robot (Low-Friction Conversion)
 */
export default function Index() {
  usePageMeta({
    title: "CybiconZ — Full-Stack Digital Agency | Web, E-Commerce, AI & Growth",
    description:
      "CybiconZ is a full-stack digital agency in Tokyo helping ambitious businesses globally scale with custom websites, technical SEO, zero-fee e-commerce, AI automation, and AI video growth campaigns.",
  });
  return (
    <SiteShell>
      <OrganizationJsonLd />
      <WebsiteJsonLd />
      <Hero />

      {/* Asymmetric Swiss Locomotive Scroll-Illuminated Thesis */}
      <section className="relative studio-stone py-24 sm:py-32 border-t border-[#111014]/10 overflow-hidden">
        <div className="container grid grid-cols-1 lg:grid-cols-[0.28fr_0.72fr] gap-8 items-start">
          <div className="pt-2 space-y-4">
            <div className="w-14 h-14 rounded-[12px] overflow-hidden bg-[#0A0C11] border border-[#111014]/15 shadow-md">
              <img
                src="/cybiconz-logo.png"
                alt="CybiconZ Emblem"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5C5863]">
              <span className="text-[#FF4D3D] block mb-1">00 / Agency Creed</span>
              CybiconZ Manifesto
            </div>
          </div>
          <ScrollRevealText
            text="The future is built on what we build. We engineer custom websites, zero-fee storefronts, AI workflows, and cinema-grade campaigns that turn attention into measurable revenue."
            highlightWords={["future", "built", "build.", "measurable", "revenue."]}
            className="text-[28px] sm:text-[42px] lg:text-[52px]"
          />
        </div>
      </section>

      <div className="flex flex-col">
        <CostOfStatusQuo />
        <Services />
        <Portfolio />
        <IndustriesWeScale />
        <InteractiveCraftLab />
        <WhyUs />
        <Process />
        <Testimonials />
        <FAQ heading="Common Questions Before We Start" />
        <ClosingCTA />
      </div>
    </SiteShell>
  );
}
