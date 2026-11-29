import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const items = [
  {
    index: "01",
    badge: "Website + Technical SEO + Full-Funnel Growth",
    quote:
      "Our online presence finally matches the store. Direct communication every step — they actually pick up the phone.",
    name: "Owner, Johnnie’s Liquor Store",
    role: "Austin, TX",
    logo: "/johnnies-logo.jpg",
    poster: "/visuals/testimonial-austin.jpg",
    metric: "33,500+ Views · 67+ Pieces",
    to: "/work/johnnies-liquor",
  },
  {
    index: "02",
    badge: "Custom E-Commerce + Zero-Fee Checkout",
    quote:
      "We update prices straight from our phones and take local orders through WhatsApp with zero monthly platform cuts.",
    name: "Little Nepal Team",
    role: "Coventry, UK",
    logo: "/littlenepal-logo.png",
    poster: "/visuals/testimonial-coventry.jpg",
    metric: "0% Platform Fees · 10s CMS",
    to: "/work/little-nepal",
  },
];

export default function Testimonials() {
  return (
    <section
      data-section="testimonials-section"
      className="py-24 sm:py-28 relative overflow-hidden studio-stone-alt border-t border-[#111014]/10"
    >
      <div className="container relative z-10">
        <div className="pb-10 border-b border-[#111014]/12 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              Client Proof &amp; Reviews
            </p>
            <h2
              className="headline text-[#111014]"
              style={{ fontSize: "clamp(32px, 4.6vw, 54px)" }}
            >
              Real words from real partners.
            </h2>
          </div>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5C5863]">
            Verified Outcomes
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-card rounded-[16px] overflow-hidden flex flex-col justify-between group"
            >
              {/* Editorial Poster Header Strip with Official Partner Logo (No Reused Screenshots) */}
              <div className="relative h-36 bg-[#0C0B0E] overflow-hidden border-b border-[#111014]/10">
                <img
                  src={t.poster}
                  alt={t.badge}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(12,11,14,0.88) 0%, rgba(12,11,14,0.25) 65%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between gap-3">
                  <div className="px-2.5 py-1 rounded-[6px] bg-white/95 shadow-sm">
                    <img src={t.logo} alt={t.name} className="h-5 w-auto object-contain" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F2EC] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-[5px] border border-white/15">
                    {t.metric}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5863] mb-4">
                    <span className="text-[#FF4D3D] font-semibold">{t.index}</span>
                    <span>{t.badge}</span>
                  </div>

                  <blockquote className="font-display font-bold text-[#111014] text-[20px] sm:text-[23px] leading-[1.28] tracking-[-0.025em]">
                    “{t.quote}”
                  </blockquote>
                </div>

                <div className="mt-7 pt-5 border-t border-[#111014]/10 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-sans font-bold text-[#111014] text-[14px]">
                      {t.name}
                    </div>
                    <div className="font-mono text-[#5C5863] text-[10px] uppercase tracking-[0.16em] mt-0.5">
                      {t.role}
                    </div>
                  </div>
                  <Link
                    to={t.to}
                    className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] font-semibold text-[#111014] hover:text-[#FF4D3D] transition-colors shrink-0"
                  >
                    Case Study
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
