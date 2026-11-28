import SiteShell from "@/components/site/SiteShell";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SplitText from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePageMeta } from "@/hooks/usePageMeta";

const culture = [
  { t: "Direct Impact", d: "Small team, real ownership of every product and campaign you ship.", grad: "linear-gradient(135deg, #4F46E5, #06B6D4)" },
  { t: "Real Projects", d: "No fake agency concepts. Live clients, measurable results.", grad: "linear-gradient(135deg, #7C3AED, #EC4899)" },
  { t: "Remote Flexible", d: "Async by default. Meetings only when they earn it.", grad: "linear-gradient(135deg, #059669, #06B6D4)" },
  { t: "Grow Fast", d: "Generalists welcome. Learn across web, AI, and creative.", grad: "linear-gradient(135deg, #F97316, #EC4899)" },
];

const positions = [
  {
    role: "Frontend & AI Engineer",
    type: "Full-time",
    loc: "Remote",
    desc: "Build fast React + TypeScript sites, interactive UX, and AI-powered automation tools for global clients.",
    reqs: [
      "Strong React, TypeScript & Tailwind CSS craft",
      "Eye for modern visual polish and performance",
      "Experience shipping production web applications",
    ],
  },
  {
    role: "Brand & UI/UX Designer",
    type: "Contract",
    loc: "Remote",
    desc: "Craft vibrant interfaces, visual identities, and social content systems alongside our engineering team.",
    reqs: [
      "Strong Figma & design-system proficiency",
      "Portfolio of shipped brand and digital product work",
      "Comfortable collaborating closely with developers",
    ],
  },
  {
    role: "AI Video & Growth Strategist",
    type: "Full-time",
    loc: "Remote",
    desc: "Lead full-funnel social media engines, generative AI video production, and paid local Meta campaigns.",
    reqs: [
      "Hands-on Reels, short-form video & creative direction experience",
      "Data-driven Meta Ads & analytics literacy",
      "Clear client communication skills",
    ],
  },
];

export default function Careers() {
  usePageMeta({
    title: "Careers — Join CybiconZ",
    description:
      "Small team. Real projects. Direct impact. We’re looking for engineers, designers, and AI growth strategists who ship work that matters.",
  });

  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative aurora-hero pt-32 sm:pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-overlay pointer-events-none opacity-80" />
        <div className="container relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 font-mono text-[10.5px] uppercase tracking-[0.18em] text-indigo-600 font-semibold shadow-sm mb-5">
            Join CybiconZ
          </div>
          <h1
            className="font-display font-extrabold text-slate-900 leading-[0.94] max-w-4xl"
            style={{ fontSize: "clamp(42px, 7vw, 84px)", letterSpacing: "-0.045em" }}
          >
            <SplitText as="span" className="block">
              Build the Future
            </SplitText>
            <SplitText as="span" className="block" innerClassName="text-gradient" delay={0.18}>
              of Digital Systems.
            </SplitText>
          </h1>
          <p className="text-slate-600 text-[17px] mt-6 max-w-xl leading-[1.75]">
            We hire carefully and treat people like owners. Lean studio, zero corporate theater, real client outcomes.
          </p>
        </div>
      </section>

      {/* CULTURE */}
      <section className="py-20 bg-white border-t border-slate-200/70">
        <div className="container">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-600 font-semibold">
            Culture
          </span>
          <h2
            className="font-display font-extrabold text-slate-900 mt-3 mb-10"
            style={{ fontSize: "clamp(30px, 4.5vw, 52px)", letterSpacing: "-0.035em" }}
          >
            How we work.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {culture.map((c, i) => (
              <motion.div
                key={c.t}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="relative rounded-[18px] p-6 bg-slate-50/80 border border-slate-200/90 hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[3px]"
                  style={{ background: c.grad }}
                />
                <h3 className="font-display font-bold text-lg text-slate-900 mt-1">
                  {c.t}
                </h3>
                <p className="text-[14px] mt-2 leading-relaxed text-slate-600">
                  {c.d}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="py-20 aurora-soft border-t border-slate-200/70">
        <div className="container max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-indigo-600 font-semibold">
            Open Roles
          </span>
          <h2
            className="font-display font-extrabold text-slate-900 mt-3 mb-10"
            style={{ fontSize: "clamp(32px, 4.5vw, 52px)", letterSpacing: "-0.035em" }}
          >
            Roles we’re hiring for.
          </h2>

          <Accordion type="single" collapsible className="space-y-3">
            {positions.map((p, i) => (
              <AccordionItem
                key={p.role}
                value={`p-${i}`}
                className="bg-white border border-slate-200/90 rounded-[16px] px-6 shadow-sm"
              >
                <AccordionTrigger className="hover:no-underline py-5">
                  <div className="flex flex-wrap items-center gap-2.5 text-left">
                    <span className="font-display font-bold text-slate-900 text-lg">
                      {p.role}
                    </span>
                    <span className="text-[10.5px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 font-semibold">
                      {p.type}
                    </span>
                    <span className="text-[10.5px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {p.loc}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pb-5">
                    <p className="text-slate-600 leading-relaxed text-[14.5px]">{p.desc}</p>
                    <h4 className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-semibold mt-5 mb-2.5">
                      What we look for
                    </h4>
                    <ul className="space-y-2 mb-7">
                      {p.reqs.map((r) => (
                        <li key={r} className="text-sm text-slate-700 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                    <MagneticButton href="/contact" variant="primary">
                      Apply for this role →
                    </MagneticButton>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="bg-white border border-slate-200/90 rounded-[20px] p-7 sm:p-8 mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-sm">
            <div>
              <h3 className="font-display font-bold text-slate-900 text-xl">
                Don’t see your exact role?
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                Tell us what you love building. We’re always glad to meet sharp builders.
              </p>
            </div>
            <MagneticButton href="/contact" variant="primary">
              Say hello →
            </MagneticButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
