import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import InteractiveCraftLab from "@/components/sections/InteractiveCraftLab";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { services } from "@/data/services";
import SplitText from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { ServiceVisualStage } from "@/components/ui/ServiceVisualStage";
import { usePageMeta } from "@/hooks/usePageMeta";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function ServicesPage() {
  usePageMeta({
    title: "Services — 8 Full-Stack Web, E-Commerce, AI & Growth Capabilities | CybiconZ",
    description:
      "Custom websites with technical SEO, zero-fee e-commerce, AI automation, AI commercial video, paid Meta ads, brand UI/UX, custom web apps, and CRO audits.",
  });

  return (
    <SiteShell>
      <ServiceJsonLd
        name="Full-Stack Web Engineering, AI Automation & Digital Growth"
        description="Custom websites, technical SEO, zero-fee e-commerce, AI workflows, AI video production, and paid growth marketing built by CybiconZ."
        url="https://cybiconz.com/services"
      />

      {/* HERO */}
      <section
        data-section="hero-section"
        className="relative studio-stone pt-32 sm:pt-40 pb-16 sm:pb-20 overflow-hidden"
      >
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-5">
            08 Full-Stack Capabilities · CybiconZ Agency
          </p>

          <h1
            className="font-display font-extrabold text-[#111014] leading-[0.91] mt-4 max-w-5xl"
            style={{ fontSize: "clamp(42px, 7vw, 88px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              What we build,
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-[#111014]/45" delay={0.16}>
              and how we scale you.
            </SplitText>
          </h1>

          <p className="mt-6 max-w-xl leading-[1.7] text-[17px] text-[#5C5863]">
            Eight tightly integrated agency capabilities scoped around measurable business outcomes — zero templates, zero bloated retainers.
          </p>
        </div>
      </section>

      {/* 8 SERVICE BLOCKS WITH LIVE BESPOKE SERVICE VISUAL STAGES */}
      <section className="border-t border-[#111014]/10">
        {services.map((service, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={service.id}
              className={`py-20 sm:py-24 relative overflow-hidden border-b border-[#111014]/10 ${
                isEven ? "studio-stone" : "studio-stone-alt"
              }`}
            >
              <div className="container relative z-10">
                <div
                  className={`flex flex-col ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-10 lg:gap-16 items-center`}
                >
                  <motion.div className="flex-1 w-full" {...fadeUp(0)}>
                    <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span className="text-[#FF4D3D] font-bold">{service.id}</span>
                      <span className="text-[#111014]/25">/</span>
                      <span className="text-[#5C5863]">{service.category} · {service.timeline}</span>
                    </div>

                    <h2
                      className="font-display font-extrabold text-[#111014] leading-[0.95]"
                      style={{ fontSize: "clamp(30px, 4vw, 48px)", letterSpacing: "-0.035em" }}
                    >
                      {service.name}
                    </h2>

                    <p className="mt-4 text-[16px] text-[#5C5863] leading-[1.7]">
                      {service.description}
                    </p>

                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-[#14B8A6] font-semibold">
                      Target Impact: {service.outcomeMetric}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.delivers.map((item, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2.5 p-3 rounded-[10px] bg-[#FBF9F5] border border-[#111014]/10 text-[13.5px] text-[#111014] leading-snug"
                        >
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#FF4D3D]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {service.note && (
                      <div className="mt-5 pl-4 border-l-2 border-[#FF4D3D] text-[13px] text-[#5C5863] font-medium">
                        {service.note}
                      </div>
                    )}

                    <div className="mt-8">
                      <MagneticButton
                        href={`/contact?service=${encodeURIComponent(service.name)}`}
                        variant="primary"
                      >
                        Scope This Service →
                      </MagneticButton>
                    </div>
                  </motion.div>

                  {/* Directly-Related Live Service Visual Stage */}
                  <motion.div className="flex-1 w-full" {...fadeUp(0.08)}>
                    <TiltCard maxTilt={4} glareColor="rgba(255, 122, 56, 0.14)">
                      <div className="relative rounded-[16px] p-2.5 editorial-card">
                        <div className="rounded-[11px] overflow-hidden bg-[#0C0B0E] h-[340px] sm:h-[380px]">
                          <ServiceVisualStage slug={service.slug} />
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <InteractiveCraftLab />
      <Process />
      <FAQ heading="Technical & Process FAQs" />
      <ClosingCTA />
    </SiteShell>
  );
}
