import SiteShell from "@/components/site/SiteShell";
import { usePageMeta } from "@/hooks/usePageMeta";

const sections = [
  {
    title: "What we collect",
    body: "When you use our contact form, we receive your name, email address, and the details you provide about your project. We do not use tracking pixels, analytics cookies, or third-party data collection tools beyond what is standard to web hosting.",
  },
  {
    title: "How we use it",
    body: "Your information is used only to respond to your inquiry and manage our working relationship. We do not sell, rent, or share your data with any third parties. We do not add you to mailing lists without explicit consent.",
  },
  {
    title: "Data retention",
    body: "We retain project-related communications for the duration of the engagement and a reasonable period afterward for reference. You may request deletion of your data at any time by emailing us directly.",
  },
  {
    title: "Your rights",
    body: "You have the right to access, correct, or request deletion of any personal data we hold about you. To exercise these rights, contact us at cybiconz@gmail.com.",
  },
  {
    title: "Contact",
    body: "Questions about this policy? Email cybiconz@gmail.com. We'll respond within one business day.",
  },
];

export default function Privacy() {
  usePageMeta({
    title: "Privacy Policy — CybiconZ",
    description: "How CybiconZ handles your personal data. Simple, honest, and to the point.",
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
            Privacy Policy
          </h1>
          <p className="mt-3 text-[13px] font-mono text-slate-500">
            Simple, honest, and transparent.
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
