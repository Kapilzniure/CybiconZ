import SiteShell from "@/components/site/SiteShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePageMeta } from "@/hooks/usePageMeta";

const culture = [
  { n: "01", t: "Senior Ownership", d: "Focused specialist teams with direct ownership of every product and campaign shipped." },
  { n: "02", t: "Global Impact", d: "Live commercial builds for ambitious businesses across North America, Europe & Asia." },
  { n: "03", t: "Async First", d: "Deep craft time protected. High-trust remote collaboration without meeting theater." },
  { n: "04", t: "Full-Stack Craft", d: "Work across custom engineering, brand systems, AI workflows, and growth strategy." },
];

const positions = [
  {
    role: "Full-Stack & AI Engineer",
    type: "Full-time",
    loc: "Remote · Global",
    desc: "Architect fast React + TypeScript web applications, e-commerce platforms, and automated AI workflows for international clients.",
    reqs: [
      "Strong React, TypeScript & modern frontend architecture",
      "Eye for high-craft UI, speed & technical SEO",
      "Proven track record shipping production web applications",
    ],
  },
  {
    role: "Brand & UI/UX Designer",
    type: "Contract / Full-time",
    loc: "Remote · Global",
    desc: "Craft category-defining brand identities, Figma design systems, and interactive digital interfaces alongside our engineering team.",
    reqs: [
      "Strong Figma, typography & design-system mastery",
      "Portfolio of shipped brand and web product work",
      "Comfortable collaborating directly with engineers",
    ],
  },
  {
    role: "Creative Production & Growth Strategist",
    type: "Full-time",
    loc: "Remote · Global",
    desc: "Lead full-funnel social media campaigns, editorial visual production, short-form video, and performance Meta/Google ad strategy.",
    reqs: [
      "Hands-on campaign direction, social strategy & video production",
      "Data-driven Meta/Google Ads & analytics literacy",
      "Sharp client communication and strategic instincts",
    ],
  },
];

export default function Careers() {
  usePageMeta({
    title: "Careers — Join CybiconZ",
    description:
      "Senior ownership, global projects, zero corporate theater. Join CybiconZ across engineering, brand UI/UX, and digital growth.",
  });

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative studio-stone pt-32 sm:pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-5">
            Careers · CybiconZ Agency
          </p>
          <h1
            className="font-display font-extrabold text-[#111014] leading-[0.91] max-w-4xl"
            style={{ fontSize: "clamp(42px, 7vw, 86px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              Build what the
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-[#111014]/45" delay={0.16}>
              future runs on.
            </SplitText>
          </h1>
          <p className="text-[#5C5863] text-[17px] mt-6 max-w-xl leading-[1.7]">
            We hire high-ownership engineers, designers, and growth strategists who care deeply about measurable commercial craft.
          </p>
        </div>
      </section>

      {/* CULTURE */}
      <section className="py-20 sm:py-24 studio-stone-alt border-t border-[#111014]/10">
        <div className="container">
          <div className="pb-10 border-b border-[#111014]/12 mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium">
              Culture
            </p>
            <h2
              className="font-display font-extrabold text-[#111014] mt-3 leading-[0.95]"
              style={{ fontSize: "clamp(30px, 4.5vw, 52px)", letterSpacing: "-0.035em" }}
            >
              How our team operates.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {culture.map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="editorial-card rounded-[14px] p-6"
              >
                <span className="font-mono text-xs font-bold text-[#FF4D3D] block mb-4">
                  {c.n}
                </span>
                <h3 className="font-display font-bold text-lg text-[#111014]">
                  {c.t}
                </h3>
                <p className="text-[14px] mt-2 leading-relaxed text-[#5C5863]">
                  {c.d}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="py-20 sm:py-24 studio-stone border-t border-[#111014]/10">
        <div className="container max-w-4xl">
          <div className="mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium">
              Open Roles
            </p>
            <h2
              className="font-display font-extrabold text-[#111014] mt-3 leading-[0.95]"
              style={{ fontSize: "clamp(30px, 4.5vw, 52px)", letterSpacing: "-0.035em" }}
            >
              Current opportunities.
            </h2>
          </div>

          <Accordion type="single" collapsible defaultValue={positions[0].role} className="space-y-4">
            {positions.map((pos) => (
              <AccordionItem
                key={pos.role}
                value={pos.role}
                className="editorial-card rounded-[14px] px-6 border border-[#111014]/12"
              >
                <AccordionTrigger className="py-5 hover:no-underline">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full pr-4 text-left gap-2">
                    <span className="font-display font-bold text-xl text-[#111014]">
                      {pos.role}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5C5863]">
                      {pos.type} · {pos.loc}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pt-1">
                  <p className="text-[15px] text-[#5C5863] leading-[1.7] mb-5">
                    {pos.desc}
                  </p>
                  <ul className="space-y-2.5 mb-7">
                    {pos.reqs.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 text-[14px] text-[#111014]">
                        <Check className="w-4 h-4 text-[#FF4D3D] shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <MagneticButton
                    href={`mailto:cybiconz@gmail.com?subject=${encodeURIComponent(`Application — ${pos.role}`)}`}
                    external
                    variant="primary"
                  >
                    Apply For This Role →
                  </MagneticButton>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </SiteShell>
  );
}
