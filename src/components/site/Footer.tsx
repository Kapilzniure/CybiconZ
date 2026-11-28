import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative bg-[#0C0B0E] text-[#F5F2EC] border-t border-white/[0.08] pt-16 sm:pt-20 pb-10 overflow-hidden">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 mb-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo light showMantra />
            <p className="text-[#F5F2EC]/60 text-sm mt-4 leading-relaxed max-w-sm">
              The future is built on what we build. Full-stack web engineering, zero-fee e-commerce, AI automation, and cinema-grade growth systems.
            </p>
            <a
              href="mailto:cybiconz@gmail.com"
              className="text-[#F5F2EC] hover:text-[#FF4D3D] text-sm mt-4 inline-block font-medium underline underline-offset-4 decoration-white/25 hover:decoration-[#FF4D3D] transition-all"
            >
              cybiconz@gmail.com
            </a>

            <div className="flex items-center gap-2.5 mt-5">
              {[
                {
                  href: "https://www.facebook.com/profile.php?id=61587433456616",
                  label: "Facebook",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  ),
                },
                {
                  href: "https://www.instagram.com/cybiconz_/",
                  label: "Instagram",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  href: "https://www.tiktok.com/@cybiconz_",
                  label: "TikTok",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-[8px] bg-white/[0.05] border border-white/10 text-[#F5F2EC]/70 hover:text-white hover:border-[#FF4D3D] flex items-center justify-center transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Capabilities"
            links={[
              { label: "Web & Technical SEO", to: "/services" },
              { label: "Zero-Fee E-Commerce", to: "/services" },
              { label: "AI Automation & Workflows", to: "/services" },
              { label: "AI Video & Paid Meta Ads", to: "/services" },
              { label: "Custom Web Apps & CRO", to: "/services" },
            ]}
          />

          <FooterCol
            title="Agency"
            links={[
              { label: "Solutions & Playbooks", to: "/solutions" },
              { label: "Case Studies", to: "/work" },
              { label: "About CybiconZ", to: "/about" },
              { label: "Careers", to: "/careers" },
              { label: "Book Free Audit", to: "/contact" },
            ]}
          />

          <FooterCol
            title="Selected Partners"
            links={[
              { label: "Johnnie’s Liquor Store", to: "/work/johnnies-liquor" },
              { label: "Little Nepal", to: "/work/little-nepal" },
              { label: "ZenHost (Partner)", to: "/about" },
            ]}
          />
        </div>

        <div className="border-t border-white/[0.08] pt-7 flex flex-col lg:flex-row items-center justify-between text-xs text-[#F5F2EC]/45 gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span>© {new Date().getFullYear()} CybiconZ</span>
            <span className="hidden sm:inline text-white/20">·</span>
            <Link to="/privacy" className="hover:text-[#F5F2EC] transition-colors">
              Privacy
            </Link>
            <span className="hidden sm:inline text-white/20">·</span>
            <Link to="/terms" className="hover:text-[#F5F2EC] transition-colors">
              Terms
            </Link>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2EC]/45">
            The future is built on what we build · Tokyo, Japan
          </div>
        </div>

        {/* Oversized Architectural Agency Signature */}
        <div
          aria-hidden
          className="mt-10 pt-4 border-t border-white/[0.06] select-none overflow-hidden flex items-center justify-between gap-6 opacity-[0.14]"
        >
          <span className="font-display font-extrabold tracking-[-0.06em] leading-none text-[#F5F2EC] text-[clamp(48px,11vw,148px)]">
            CYBICONZ
          </span>
          <img
            src="/cybiconz-logo.png"
            alt=""
            className="hidden sm:block w-24 h-24 rounded-[16px] object-cover opacity-90"
          />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h4 className="label-eyebrow text-[#F5F2EC]/45 mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              to={l.to}
              className="text-[13.5px] text-[#F5F2EC]/70 hover:text-[#FF4D3D] transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
