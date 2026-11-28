import SiteShell from "@/components/site/SiteShell";
import { usePageMeta } from "@/hooks/usePageMeta";

const sections = [
  {
    title: "Services",
    body: "CybiconZ provides custom digital services including website development, technical SEO, e-commerce systems, AI automation workflows, brand design, and growth marketing. Each engagement is scoped individually in writing before work begins.",
  },
  {
    title: "Payment",
    body: "Projects are invoiced according to the terms agreed in the project proposal. Typically this involves an upfront deposit and milestone-based payments. All prices are in USD unless otherwise stated.",
  },
  {
    title: "Ownership",
    body: "Upon full payment, the client owns all custom work produced for their project — code, designs, and content. CybiconZ retains no ongoing claim to deliverables. We may reference completed projects in our portfolio unless requested otherwise in writing.",
  },
  {
    title: "Revisions and changes",
    body: "Revision rounds and change requests are defined clearly in each project scope. Work outside the agreed scope is quoted separately before starting.",
  },
  {
    title: "Limitation of liability",
    body: "CybiconZ is not liable for indirect or consequential damages arising from the use of delivered work. Total liability in any matter is limited to the amount paid for the relevant project.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of Japan. Any disputes will be resolved first through good-faith discussion.",
  },
  {
    title: "Contact",
    body: "Questions about these terms? Email cybiconz@gmail.com.",
  },
];

export default function Terms() {
  usePageMeta({
    title: "Terms of Service — CybiconZ",
    description: "CybiconZ terms of service. Straightforward and honest.",
  });

  return (
    <SiteShell>
      <section className="relative aurora-hero pt-32 sm:pt-40 pb-24 overflow-hidden">
        <div className="container relative max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-600 font-semibold">
            Legal
          </span>
          <h1
            className="font-display font-extrabold text-slate-900 mt-3 leading-[0.95]"
            style={{ fontSize: "clamp(38px, 6vw, 60px)", letterSpacing: "-0.04em" }}
          >
            Terms of Service
          </h1>
          <p className="mt-3 text-[13px] font-mono text-slate-500">
            Clear terms, zero hidden clauses.
          </p>

          <div className="mt-10 rounded-[20px] p-7 sm:p-10 bg-white border border-slate-200/90 shadow-sm flex flex-col gap-9">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display font-bold text-slate-900 text-[20px] mb-2.5">
                  {s.title}
                </h2>
                <p className="text-[15px] text-slate-600 leading-[1.8]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
