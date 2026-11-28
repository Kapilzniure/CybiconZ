import { Link } from "react-router-dom";

export default function Logo({
  className = "",
  light = false,
  showMantra = false,
}: {
  className?: string;
  light?: boolean;
  showMantra?: boolean;
}) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="CybiconZ Home"
    >
      <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-[9px] overflow-hidden bg-[#0A0C11] border border-white/15 shadow-[0_6px_18px_rgba(0,0,0,0.28)] shrink-0 flex items-center justify-center group-hover:border-[#FF4D3D]/70 transition-colors">
        <img
          src="/cybiconz-logo.png"
          alt="CybiconZ Emblem"
          className="w-[126%] h-[126%] object-cover object-top scale-[1.06] group-hover:scale-[1.12] transition-transform duration-300"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display font-extrabold text-xl sm:text-[22px] tracking-[-0.04em] inline-flex items-center">
          <span className={light ? "text-[#F5F2EC]" : "text-[#111014]"}>Cybicon</span>
          <span className="text-[#FF4D3D]">Z</span>
        </span>
        {showMantra && (
          <span
            className={`font-mono text-[8.5px] uppercase tracking-[0.18em] mt-1 ${
              light ? "text-[#F5F2EC]/50" : "text-[#5C5863]"
            }`}
          >
            The future is built on what we build
          </span>
        )}
      </span>
    </Link>
  );
}
