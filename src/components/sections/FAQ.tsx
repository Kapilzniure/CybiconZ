import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do you work with clients who already have a website?",
    a: "Yes. We audit what’s working, preserve your SEO equity, and rebuild the design, speed, and conversion architecture from there.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Just your business goals — no technical brief required. We handle strategy, architecture, visual craft, and engineering.",
  },
  {
    q: "How do you price your work?",
    a: "Fixed upfront pricing and timeline scoped to your exact goals — zero mystery retainers or hidden cuts.",
  },
  {
    q: "Can you combine web development with AI automation and marketing?",
    a: "Yes — like our full-funnel build for Johnnie’s Liquor Store in Austin (33,500+ views, 67+ pieces & full SEO overhaul).",
  },
  {
    q: "How long does a typical project take?",
    a: "Websites + SEO: 2–4 weeks. E-commerce or AI workflows: 3–6 weeks. AI video & growth retainers run in monthly sprints.",
  },
  {
    q: "Do I own everything after launch?",
    a: "100% ownership of source code, domains, accounts, and creative masters — with walkthrough videos and zero lock-in.",
  },
];

export default function FAQ({ heading = "Questions We Get Asked" }: { heading?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 sm:py-28 studio-stone-alt border-t border-[#111014]/10">
      <div className="container max-w-3xl">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
            Straight Answers
          </p>
          <h2
            className="headline text-[#111014]"
            style={{ fontSize: "clamp(32px, 4.8vw, 52px)" }}
          >
            {heading}
          </h2>
        </div>

        <div className="divide-y divide-[#111014]/12 border-t border-b border-[#111014]/12">
          {faqs.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-6 flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[11px] font-bold text-[#FF4D3D] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-[#111014] group-hover:text-[#FF4D3D] transition-colors text-[17px] sm:text-[18px]">
                      {item.q}
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-[#111014]/15 flex items-center justify-center shrink-0 text-[#111014]">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-9 text-[15px] text-[#5C5863] leading-[1.72] max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
