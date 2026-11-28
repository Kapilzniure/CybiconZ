import SiteShell from "@/components/site/SiteShell";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Clock } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Step = 1 | 2 | "sent";

const SERVICES = [
  { code: "01", label: "Website & Technical SEO", desc: "Custom high-converting site & Google visibility" },
  { code: "02", label: "E-Commerce & Zero-Fee Storefront", desc: "WhatsApp / Stripe checkout & mobile CMS" },
  { code: "03", label: "AI Automation & Smart Workflows", desc: "Lead capture, CRM sync & 24/7 automation" },
  { code: "04", label: "AI Video, Reels & Paid Meta Ads", desc: "Commercial spots, social growth & local GBP" },
  { code: "05", label: "Custom Web App / Brand UI/UX", desc: "Portals, dashboards & full brand systems" },
  { code: "06", label: "Free 15-Min Website & Growth Audit", desc: "Actionable teardown video & 90-day roadmap" },
];

const BUDGETS = ["Under $5k", "$5–15k", "$15–50k", "Monthly Retainer", "Let’s discuss"];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  usePageMeta({
    title: "Contact — Start a Conversation",
    description:
      "Tell us about your project. Taking on select new projects across web engineering, e-commerce, AI automation, and growth marketing.",
  });

  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const qService = searchParams.get("service");
    const qBrief = searchParams.get("brief");
    if (qService) {
      setService(qService);
      setStep(2);
    }
    if (qBrief) {
      setBrief(qBrief);
      if (!qService) setService("Custom Full-Stack Scope");
      setStep(2);
    }
  }, [searchParams]);

  return (
    <SiteShell>
      <section className="relative studio-stone pt-32 sm:pt-40 pb-24 overflow-hidden min-h-[88vh] flex items-center">
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-14 lg:gap-20 items-start">
            {/* LEFT */}
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5863] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse-dot" />
                Limited spots open for new builds
              </p>

              <h1
                className="font-display font-extrabold text-[#111014] leading-[0.91] mb-6"
                style={{ fontSize: "clamp(46px, 7vw, 88px)", letterSpacing: "-0.045em" }}
              >
                Let’s build
                <span className="block text-[#111014]/45">your next chapter.</span>
              </h1>

              <p className="text-[16px] text-[#5C5863] leading-[1.7] max-w-md mb-8">
                Tell our team what you’re launching or scaling. We reply within 24 hours with honest scope, timeline, and clear next steps.
              </p>

              <div className="rounded-[12px] overflow-hidden border border-[#111014]/12 mb-6 max-w-md aspect-[16/7] relative bg-[#0C0B0E]">
                <img
                  src="/visuals/studio-workshop.jpg"
                  alt="CybiconZ Tokyo Studio Desk"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2EC]/80">
                  Tokyo Studio · Direct Desk
                </span>
              </div>

              <div className="space-y-3 max-w-md">
                <a
                  href="mailto:cybiconz@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-[12px] bg-[#FBF9F5] border border-[#111014]/12 hover:border-[#FF4D3D] transition-all group"
                >
                  <span className="w-9 h-9 rounded-[8px] bg-[#111014] group-hover:bg-[#FF4D3D] flex items-center justify-center text-[#F5F2EC] shrink-0 transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C5863]">
                      Direct Email
                    </p>
                    <p className="font-sans font-bold text-[#111014] group-hover:text-[#FF4D3D] transition-colors">
                      cybiconz@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-[12px] bg-[#FBF9F5] border border-[#111014]/10">
                  <span className="w-9 h-9 rounded-[8px] bg-[#ECE7DF] flex items-center justify-center text-[#111014] shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#5C5863]">
                      Response Time
                    </p>
                    <p className="font-sans font-semibold text-[#111014] text-sm">
                      Taking on select new projects · Replies under 24h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT — Clean Editorial 2-Step Brief */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            >
              <div className="editorial-card rounded-[16px] p-7 sm:p-10">
                {step !== "sent" && (
                  <div className="flex items-center justify-between mb-8 pb-5 border-b border-[#111014]/10">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D3D] font-semibold">
                      Step 0{step} / 02
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-[3px] bg-[#111014]" />
                      <span
                        className={`w-8 h-[3px] transition-colors ${
                          step === 2 ? "bg-[#FF4D3D]" : "bg-[#111014]/15"
                        }`}
                      />
                    </div>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="s1"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <h2 className="font-display font-bold text-[#111014] text-[26px] sm:text-[30px] mb-2">
                        What are we building?
                      </h2>
                      <p className="text-[#5C5863] text-sm mb-7">
                        Pick the closest discipline — we regularly combine multiple systems.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {SERVICES.map((svc) => (
                          <button
                            key={svc.label}
                            type="button"
                            onClick={() => {
                              setService(svc.label);
                              setStep(2);
                            }}
                            className="text-left p-5 rounded-[12px] bg-[#F5F2EC] border border-[#111014]/10 hover:bg-white hover:border-[#FF4D3D] transition-all group cursor-pointer"
                          >
                            <span className="font-mono text-[10.5px] font-bold text-[#FF4D3D] block mb-2.5">
                              {svc.code}
                            </span>
                            <span className="block font-display font-bold text-[17px] text-[#111014] group-hover:text-[#FF4D3D] transition-colors">
                              {svc.label}
                            </span>
                            <span className="block text-[12.5px] text-[#5C5863] mt-1.5 leading-relaxed">
                              {svc.desc}
                            </span>
                            <span className="inline-block mt-4 text-[11px] text-[#111014] group-hover:text-[#FF4D3D] font-mono font-semibold uppercase tracking-wider">
                              Select →
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="s2"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="font-mono text-[11px] text-[#5C5863] uppercase tracking-widest mb-5 hover:text-[#FF4D3D] transition-colors cursor-pointer"
                      >
                        ← Change Focus ({service})
                      </button>
                      <h2 className="font-display font-bold text-[#111014] text-[26px] sm:text-[30px] mb-7">
                        Project details
                      </h2>

                      <div className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-2">
                              Your Name
                            </label>
                            <input
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full bg-[#F5F2EC] border border-[#111014]/15 rounded-[10px] px-4 py-3 text-[#111014] focus:outline-none focus:border-[#FF4D3D] focus:bg-white transition-colors text-[15px]"
                              placeholder="Alex Morgan"
                            />
                          </div>
                          <div>
                            <label className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-2">
                              Email Address
                            </label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-[#F5F2EC] border border-[#111014]/15 rounded-[10px] px-4 py-3 text-[#111014] focus:outline-none focus:border-[#FF4D3D] focus:bg-white transition-colors text-[15px]"
                              placeholder="alex@company.com"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-2">
                            Project Brief
                          </label>
                          <textarea
                            rows={4}
                            value={brief}
                            onChange={(e) => setBrief(e.target.value)}
                            className="w-full bg-[#F5F2EC] border border-[#111014]/15 rounded-[10px] px-4 py-3 text-[#111014] focus:outline-none focus:border-[#FF4D3D] focus:bg-white transition-colors text-[15px] resize-none"
                            placeholder="Share your goals, timeline, current URL, or what you want to launch..."
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-3">
                            Estimated Budget
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {BUDGETS.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setBudget(b)}
                                className={`px-4 py-2 rounded-[8px] text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer font-medium ${
                                  budget === b
                                    ? "bg-[#111014] text-[#F5F2EC]"
                                    : "bg-[#F5F2EC] text-[#5C5863] border border-[#111014]/12 hover:border-[#111014] hover:text-[#111014]"
                                }`}
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2">
                          <MagneticButton
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              const subject = encodeURIComponent(`Project Inquiry — ${service}`);
                              const body = encodeURIComponent(
                                `Name: ${name}\nEmail: ${email}\nFocus: ${service}${
                                  budget ? `\nBudget: ${budget}` : ""
                                }\n\nBrief:\n${brief}`
                              );
                              window.location.href = `mailto:cybiconz@gmail.com?subject=${subject}&body=${body}`;
                              setStep("sent");
                            }}
                            variant="primary"
                            className="w-full"
                          >
                            Send Project Inquiry →
                          </MagneticButton>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === "sent" && (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-14 h-14 rounded-[12px] bg-[#111014] flex items-center justify-center mx-auto mb-6 text-[#FF4D3D]">
                        <Check className="w-7 h-7" />
                      </div>
                      <h2 className="font-display font-bold text-[#111014] text-3xl mb-3">
                        Inquiry Ready
                      </h2>
                      <p className="text-[#5C5863] leading-relaxed max-w-sm mx-auto text-[15px]">
                        Your project brief has been pre-filled in your email client. Hit send and we’ll reply within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="mt-7 font-mono text-xs uppercase tracking-wider text-[#FF4D3D] hover:text-[#111014] font-semibold cursor-pointer"
                      >
                        Start another inquiry
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
