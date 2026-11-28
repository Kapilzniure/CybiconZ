import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { MusicToggle } from "@/components/ui/MusicToggle";

interface NavItem {
  to: string;
  label: string;
  tag: string;
  preview: string;
}

const links: NavItem[] = [
  { to: "/services", label: "Services", tag: "01 · 8 Disciplines", preview: "/johnnies-website.png" },
  { to: "/solutions", label: "Solutions", tag: "02 · Playbooks & Audits", preview: "/little-nepal.png" },
  { to: "/work", label: "Work", tag: "03 · Case Studies", preview: "/johnnies-contents/thumbs/world-cup-2026-usa-vs-turkiye.jpg" },
  { to: "/about", label: "About", tag: "04 · CybiconZ Team", preview: "/visuals/studio-workshop.jpg" },
  { to: "/blog", label: "Journal", tag: "05 · Field Notes", preview: "/visuals/brand-uiux.jpg" },
  { to: "/contact", label: "Contact", tag: "06 · Free Audit", preview: "/visuals/ai-video-growth.jpg" },
];

/**
 * Unseen Studio–inspired architectural navigation:
 * Crisp Swiss bar with live editorial preview card on link hover/focus.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<NavItem | null>(null);
  const loc = useLocation();
  const isDarkHero = loc.pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHoveredLink(null);
  }, [loc.pathname]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setHoveredLink(null);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      onMouseLeave={() => setHoveredLink(null)}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isDarkHero
          ? "bg-[#0C0B0E]/65 backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-[#F5F2EC]/90 backdrop-blur-xl border-b border-[#111014]/[0.09]"
      }`}
    >
      <div className="container h-16 sm:h-[72px] flex items-center justify-between relative">
        <div className="flex items-center gap-6">
          <Logo light={isDarkHero} />
          <span
            className={`hidden xl:inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] ${
              isDarkHero ? "text-[#F5F2EC]/45" : "text-[#111014]/45"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] animate-pulse-dot" />
            Tokyo · Global
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 lg:gap-8 relative">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onMouseEnter={() => setHoveredLink(l)}
              onFocus={() => setHoveredLink(l)}
              className={({ isActive }) =>
                `relative text-[13.5px] font-medium tracking-[-0.01em] transition-colors py-2 ${
                  isDarkHero
                    ? isActive
                      ? "text-[#F5F2EC]"
                      : "text-[#F5F2EC]/65 hover:text-[#F5F2EC]"
                    : isActive
                    ? "text-[#111014]"
                    : "text-[#111014]/60 hover:text-[#111014]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <span className="absolute -bottom-[1px] left-0 right-0 h-[1.5px] bg-[#FF4D3D]" />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Unseen Studio Editorial Hover Preview Card */}
          <AnimatePresence>
            {hoveredLink && (
              <motion.div
                key={hoveredLink.to}
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute top-[62px] left-1/2 -translate-x-1/2 w-[264px] rounded-[12px] p-2 bg-[#111014] border border-white/12 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <div className="relative rounded-[8px] overflow-hidden aspect-[16/9] bg-[#0C0B0E]">
                  <img
                    src={hoveredLink.preview}
                    alt={hoveredLink.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#FF4D3D]">
                        {hoveredLink.tag}
                      </p>
                      <p className="font-display font-bold text-[#F5F2EC] text-sm leading-tight">
                        {hoveredLink.label}
                      </p>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F5F2EC]/80" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <div className="flex items-center gap-3">
          <MusicToggle light={isDarkHero} />
          <Link
            to="/contact"
            className={`hidden md:inline-flex items-center gap-1.5 font-semibold text-[13px] px-4 py-2 rounded-[8px] transition-all ${
              isDarkHero
                ? "bg-[#F5F2EC] text-[#0C0B0E] hover:bg-[#FF4D3D] hover:text-white"
                : "bg-[#111014] text-[#F5F2EC] hover:bg-[#FF4D3D] hover:text-white"
            }`}
          >
            Start a project
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`md:hidden p-2 -mr-2 rounded-lg transition-colors cursor-pointer ${
              isDarkHero ? "text-[#F5F2EC] hover:bg-white/10" : "text-[#111014] hover:bg-black/5"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d={open ? "M6 6l12 12M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="md:hidden bg-[#0C0B0E] border-t border-white/10 shadow-2xl"
        >
          <div className="container py-6 flex flex-col divide-y divide-white/[0.08]">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `flex items-center justify-between py-3.5 transition-colors ${
                    isActive ? "text-[#FF4D3D]" : "text-[#F5F2EC]"
                  }`
                }
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2EC]/45 block">
                    {l.tag}
                  </span>
                  <span className="text-xl font-display font-bold">{l.label}</span>
                </div>
                <img
                  src={l.preview}
                  alt={l.label}
                  className="w-16 h-10 rounded-[6px] object-cover border border-white/10"
                />
              </NavLink>
            ))}
            <div className="pt-5">
              <Link
                to="/contact"
                className="block text-center bg-[#FF4D3D] text-white font-semibold px-5 py-3.5 rounded-[10px]"
              >
                Start a project →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
