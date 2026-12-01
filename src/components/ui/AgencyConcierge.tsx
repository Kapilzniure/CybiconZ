import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { X, Send, ArrowUpRight } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  action?: { label: string; to: string };
}

const QUICK_PROMPTS = [
  {
    label: "Website + Technical SEO",
    reply:
      "We build custom React websites with full Technical SEO, JSON-LD schema & conversion architecture delivered in 2–4 weeks.",
    action: { label: "Scope Website →", to: "/contact?service=Website%20%26%20Technical%20SEO" },
  },
  {
    label: "Brand, Apps & E-Commerce",
    reply:
      "We design cohesive brand systems, custom React/TypeScript web apps, and zero-fee online storefronts with mobile inventory control.",
    action: { label: "Explore 8 Services →", to: "/services" },
  },
  {
    label: "Social, Content & Paid Ads",
    reply:
      "For Johnnie’s Liquor Store in Austin, our website, SEO, posters, Reels & local Meta ads delivered 92,500+ views and 67+ pieces in 60 days.",
    action: { label: "Inspect Case Study →", to: "/work/johnnies-liquor" },
  },
  {
    label: "AI Automation Workflows",
    reply:
      "Custom lead capture, CRM sync, VIP follow-ups & automated 5-star review loops with 100% code ownership.",
    action: { label: "Plan Workflow →", to: "/contact?service=AI%20Automation%20%26%20Business%20Workflows" },
  },
];

function matchFreeText(input: string): { reply: string; action: { label: string; to: string } } {
  const q = input.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("budget") || q.includes("quote")) {
    return {
      reply:
        "We offer clear upfront pricing scoped to your exact goals — no mystery retainers. Send your brief and our CybiconZ team replies within 24 hours.",
      action: { label: "Request Scope →", to: "/contact" },
    };
  }
  if (q.includes("johnnie") || q.includes("video") || q.includes("reel") || q.includes("ads") || q.includes("marketing")) {
    return {
      reply:
        "Johnnie’s Liquor Store generated 92,500+ views & 67+ content pieces across AI video, editorial posters & local Meta campaigns.",
      action: { label: "View Case Study →", to: "/work/johnnies-liquor" },
    };
  }
  if (q.includes("shop") || q.includes("store") || q.includes("ecom") || q.includes("whatsapp")) {
    return {
      reply:
        "We build custom e-commerce storefronts with zero-fee WhatsApp checkout or Stripe, plus mobile inventory management.",
      action: { label: "Scope Storefront →", to: "/contact?service=E-Commerce%20System" },
    };
  }
  return {
    reply:
      "We’re taking on select new projects across web engineering, e-commerce, AI workflows & growth. Let’s send your brief straight to our team.",
    action: { label: "Open Direct Brief →", to: `/contact?brief=${encodeURIComponent(input)}` },
  };
}

/**
 * Textura Assistant–inspired Minimal Editorial Studio Concierge.
 */
export function AgencyConcierge() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "CybiconZ Studio Desk. Pick a topic below or type what you’re building — I’ll point you to the right case study or scope.",
    },
  ]);
  const [caption, setCaption] = useState("Studio Desk · Direct Routing");
  const listRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  const handleQuickPrompt = (item: (typeof QUICK_PROMPTS)[number]) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: item.label },
      { id: `a-${Date.now() + 1}`, sender: "ai", text: item.reply, action: item.action },
    ]);
    setCaption(`Topic: ${item.label}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const match = matchFreeText(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "user", text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: "ai", text: match.reply, action: match.action },
    ]);
    setCaption("Direct brief ready");
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[336px] sm:w-[376px] rounded-[16px] overflow-hidden bg-[#111014] border border-white/12 shadow-[0_28px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-8 h-8 rounded-[7px] overflow-hidden bg-[#0A0C11] border border-white/15 shrink-0">
                  <img
                    src="/cybiconz-logo.png"
                    alt="CybiconZ"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#14B8A6] ring-2 ring-[#111014]" />
                </div>
                <div className="min-w-0">
                  <span className="font-display font-bold text-[#F5F2EC] text-sm block leading-none">
                    CybiconZ Desk
                  </span>
                  <span className="font-mono text-[10px] text-[#F5F2EC]/50 truncate block mt-1">
                    {caption}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close concierge"
                className="w-8 h-8 rounded-[8px] bg-white/[0.06] hover:bg-white/15 text-[#F5F2EC]/70 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={listRef}
              className="px-4 py-4 max-h-[260px] overflow-y-auto space-y-3 no-scrollbar"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-[12px] text-[13px] leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#FF4D3D] text-white font-medium"
                        : "bg-white/[0.06] border border-white/[0.08] text-[#F5F2EC]/90"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.action && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        navigate(msg.action!.to);
                      }}
                      className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[11px] font-mono uppercase tracking-wider font-semibold bg-[#F5F2EC] text-[#0C0B0E] hover:bg-[#FF4D3D] hover:text-white transition-colors cursor-pointer"
                    >
                      {msg.action.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="px-4 pb-3 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleQuickPrompt(item)}
                  className="px-2.5 py-1.5 rounded-[8px] bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-[11px] font-medium text-[#F5F2EC]/80 hover:text-white transition-all cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="px-3.5 py-3 border-t border-white/10 flex items-center gap-2 bg-black/30"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about scope, timeline, reels..."
                className="flex-1 bg-white/[0.06] border border-white/12 rounded-[8px] px-3 py-2 text-[13px] text-[#F5F2EC] placeholder:text-[#F5F2EC]/35 focus:outline-none focus:border-[#FF4D3D]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-[8px] bg-[#FF4D3D] hover:bg-[#E63B2E] flex items-center justify-center text-white shrink-0 cursor-pointer transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-[#111014] text-[#F5F2EC] border border-white/15 shadow-[0_14px_38px_rgba(0,0,0,0.45)] hover:border-[#FF4D3D]/80 transition-all cursor-pointer"
        aria-label="Open CybiconZ Desk"
      >
        <span className="relative w-7 h-7 rounded-full overflow-hidden bg-[#0A0C11] border border-white/15 shrink-0">
          <img
            src="/cybiconz-logo.png"
            alt="CybiconZ"
            className="w-full h-full object-cover object-top"
          />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] font-medium">
          {open ? "Close Desk" : "Ask CybiconZ"}
        </span>
      </button>
    </div>
  );
}
