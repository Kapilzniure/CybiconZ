import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ProcessStepIllustration } from "@/components/ui/EditorialIllustrations";

const steps = [
  {
    n: "01",
    name: "Discovery",
    d: "Align on commercial goals, audience, and measurable outcomes.",
    guarantee: "No cost. No commitment.",
    youGet: ["Honest scope assessment", "Fixed upfront pricing", "Zero pressure to proceed"],
  },
  {
    n: "02",
    name: "Design",
    d: "Visual direction, 3D craft & prototypes signed off before code.",
    guarantee: "Approved before engineering.",
    youGet: ["Custom system in Figma", "2 focused revision rounds", "Interactive motion direction"],
  },
  {
    n: "03",
    name: "Build",
    d: "Live staging previews & milestone demos — never a black box.",
    guarantee: "Weekly updates. Direct access.",
    youGet: ["Live staging URL anytime", "Direct access to our builders", "SEO & speed baked in"],
  },
  {
    n: "04",
    name: "Launch",
    d: "Fast live launch, full asset ownership & clean team handoff.",
    guarantee: "You own 100% of everything.",
    youGet: ["Recorded video walkthrough", "Plain-English docs", "30-day post-launch support"],
  },
];

export default function Process() {
  return (
    <section
      data-section="process-section"
      className="relative py-24 sm:py-28 studio-stone border-t border-[#111014]/10 overflow-hidden"
    >
      <div className="container relative z-10">
        <div className="pb-10 border-b border-[#111014]/12 mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
            Execution Sequence
          </p>
          <h2
            className="headline text-[#111014]"
            style={{ fontSize: "clamp(34px, 5vw, 58px)" }}
          >
            Four focused sprints.
            <span className="block text-[#111014]/45">Zero surprises.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-card rounded-[14px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4 font-mono text-[11px]">
                  <span className="font-bold text-[#FF4D3D]">{step.n}</span>
                  <span className="uppercase tracking-wider text-[#5C5863]">Phase {i + 1}/4</span>
                </div>

                <ProcessStepIllustration step={i} />

                <h3 className="font-display font-extrabold text-[#111014] text-[22px]">
                  {step.name}
                </h3>
                <p className="text-[14px] text-[#5C5863] leading-[1.65] mt-2">
                  {step.d}
                </p>

                <ul className="mt-5 pt-4 border-t border-[#111014]/10 space-y-2">
                  {step.youGet.map((g) => (
                    <li key={g} className="flex items-start gap-2 text-[13px] text-[#111014]">
                      <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#FF4D3D]" />
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3.5 border-t border-[#111014]/10 font-mono text-[10.5px] text-[#5C5863]">
                {step.guarantee}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
