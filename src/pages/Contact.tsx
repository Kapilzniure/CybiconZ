import SiteShell from "@/components/site/SiteShell";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Clock, Loader2, AlertCircle } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";

type Step = 1 | 2 | "sent";

const SERVICES = [
  { code: "01", label: "Website & Technical SEO", desc: "Custom high-converting site & Google visibility" },
  { code: "02", label: "E-Commerce & Online Storefront", desc: "WhatsApp / Stripe checkout & mobile CMS" },
  { code: "03", label: "Brand Identity & UI/UX Design", desc: "Logos, Figma systems & visual direction" },
  { code: "04", label: "Custom Web App / AI Workflows", desc: "Portals, dashboards & 24/7 automation" },
  { code: "05", label: "Social Media, Content & Paid Ads", desc: "Campaigns, posters, video & Meta/Google ads" },
  { code: "06", label: "Free 15-Min Website & Growth Audit", desc: "Actionable teardown video & 90-day roadmap" },
];

const BUDGETS = ["$3k–$5k", "$5k–$15k", "$15k–$50k", "Monthly Retainer", "Custom Scope"];
const EASE = [0.22, 1, 0.36, 1] as const;

const FORM_ENDPOINT = "https://formsubmit.co/ajax/cybiconz@gmail.com";

export default function Contact() {
  usePageMeta({
    title: "Contact — Start a Conversation | CybiconZ",
    description:
      "Tell our team what you're building. Taking on select new projects across web engineering, e-commerce, brand systems, AI workflows, and growth marketing.",
  });

  const [searchParams] = useSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("");
  const [honey, setHoney] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Project Inquiry — ${service || "New Build"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nFocus: ${service}${
        budget ? `\nBudget: ${budget}` : ""
      }\n\nBrief:\n${brief}`
    );
    window.location.href = `mailto:cybiconz@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (!trimmedName) {
      setErrorMsg("Please enter your name so our team knows who to reply to.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedBrief.length < 8) {
      setErrorMsg("Please share a few words about your project or goals.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          service: service || "General Inquiry",
          budget: budget || "Not specified",
          message: trimmedBrief,
          _subject: `CybiconZ New Inquiry — ${service || "Project Brief"} (${trimmedName})`,
          _template: "table",
          _captcha: "false",
          _honey: honey,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || (data && data.success === "false")) {
        throw new Error(data?.message || "Unable to send inquiry right now.");
      }

      setStep("sent");
    } catch {
      setErrorMsg(
        "We couldn't reach the submission service from your network. You can retry or send directly via email below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <section className="relative studio-stone pt-32 sm:pt-40 pb-24 overflow-hidden min-h-[88vh] flex items-center">
        <div className="absolute inset-0 hairline-grid-light pointer-events-none opacity-80" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-12 lg:gap-20 items-start">
            {/* LEFT */}
            <div className="lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5C5863] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse-dot" />
                Limited spots open for new builds
              </p>

              <h1
                className="font-display font-extrabold text-[#111014] leading-[0.91] mb-6"
                style={{ fontSize: "clamp(42px, 7vw, 88px)", letterSpacing: "-0.045em" }}
              >
                Let’s build
                <span className="block text-[#111014]/45">your next chapter.</span>
              </h1>

              <p className="text-[16px] text-[#5C5863] leading-[1.7] max-w-md mb-8">
                Tell our team what you’re launching or scaling. We reply within 24 hours with honest scope, timeline, and clear next steps.
              </p>

              <div className="rounded-[12px] overflow-hidden border border-[#111014]/12 mb-6 max-w-md aspect-[16/7] relative bg-[#0C0B0E]">
                <img
                  src="/visuals/contact-desk.jpg"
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

            {/* RIGHT — Real In-Page 2-Step Brief Form (Works on AstraCloud Static Hosting) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            >
              <div className="editorial-card rounded-[16px] p-6 sm:p-10">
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
                              setErrorMsg(null);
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
                    <motion.form
                      key="s2"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {/* Spam honeypot (hidden from real users) */}
                      <input
                        type="text"
                        name="_honey"
                        value={honey}
                        onChange={(e) => setHoney(e.target.value)}
                        className="hidden"
                        tabIndex={-1}
                        autoComplete="off"
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg(null);
                          setStep(1);
                        }}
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
                            <label
                              htmlFor="contact-name"
                              className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-2"
                            >
                              Your Name *
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              className="w-full bg-[#F5F2EC] border border-[#111014]/15 rounded-[10px] px-4 py-3 text-[#111014] focus:outline-none focus:border-[#FF4D3D] focus:bg-white transition-colors text-[15px]"
                              placeholder="Alex Morgan"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-2"
                            >
                              Email Address *
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-[#F5F2EC] border border-[#111014]/15 rounded-[10px] px-4 py-3 text-[#111014] focus:outline-none focus:border-[#FF4D3D] focus:bg-white transition-colors text-[15px]"
                              placeholder="alex@company.com"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-brief"
                            className="block font-mono text-[10px] uppercase tracking-widest text-[#5C5863] mb-2"
                          >
                            Project Brief *
                          </label>
                          <textarea
                            id="contact-brief"
                            rows={4}
                            required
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

                        {errorMsg && (
                          <div className="p-4 rounded-[10px] bg-[#FF4D3D]/10 border border-[#FF4D3D]/30 text-[13px] text-[#111014] flex flex-col gap-2">
                            <div className="flex items-start gap-2.5">
                              <AlertCircle className="w-4 h-4 text-[#FF4D3D] shrink-0 mt-0.5" />
                              <span>{errorMsg}</span>
                            </div>
                            <button
                              type="button"
                              onClick={openMailtoFallback}
                              className="self-start ml-6 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#FF4D3D] hover:underline cursor-pointer"
                            >
                              Open in Email App Instead →
                            </button>
                          </div>
                        )}

                        <div className="pt-2">
                          <button
                            type="submit"
                            disabled={submitting}
                            className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-[10px] bg-[#FF4D3D] hover:bg-[#E63B2E] disabled:opacity-65 text-white font-semibold text-sm transition-all cursor-pointer shadow-[0_10px_28px_rgba(255,77,61,0.26)]"
                          >
                            {submitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Sending directly to CybiconZ...
                              </>
                            ) : (
                              <>Send Project Inquiry →</>
                            )}
                          </button>
                          <p className="font-mono text-[10px] text-[#5C5863] text-center mt-3">
                            Submits directly in-page — no email app popup required.
                          </p>
                        </div>
                      </div>
                    </motion.form>
                  )}

                  {step === "sent" && (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <div className="w-14 h-14 rounded-[12px] bg-[#111014] flex items-center justify-center mx-auto mb-6 text-[#14B8A6]">
                        <Check className="w-7 h-7" />
                      </div>
                      <h2 className="font-display font-extrabold text-[#111014] text-3xl mb-3">
                        Brief Received
                      </h2>
                      <p className="text-[#5C5863] leading-relaxed max-w-sm mx-auto text-[15px]">
                        Thanks, <strong className="text-[#111014]">{name}</strong>. Your inquiry for{" "}
                        <strong className="text-[#111014]">{service}</strong> has been sent straight to our team — expect a reply at{" "}
                        <span className="underline decoration-[#111014]/25">{email}</span> within 24 hours.
                      </p>

                      <div className="mt-7 pt-6 border-t border-[#111014]/10 flex flex-wrap items-center justify-center gap-5">
                        <button
                          type="button"
                          onClick={() => {
                            setName("");
                            setEmail("");
                            setBrief("");
                            setBudget("");
                            setService("");
                            setErrorMsg(null);
                            setStep(1);
                          }}
                          className="font-mono text-xs uppercase tracking-wider text-[#FF4D3D] hover:text-[#111014] font-semibold cursor-pointer"
                        >
                          Send another inquiry
                        </button>
                      </div>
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
