import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useLoadingManager } from "@/contexts/LoadingContext";

/**
 * Theatrical 2026 Split-Curtain Studio Entry:
 * Features the official CybiconZ chrome shield emblem, the signature brand mantra
 * ("The future is built on what we build."), live architectural telemetry counter,
 * and a smooth split-door curtain reveal into the full-bleed 3D Hero.
 */
export function Preloader({ onComplete }: { onComplete: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerStageRef = useRef<HTMLDivElement>(null);
  const { isReady, forceReady } = useLoadingManager();
  const [count, setCount] = useState(0);

  // Smooth rapid numeric counter (0 -> 100 in ~850ms)
  useEffect(() => {
    const start = performance.now();
    const duration = 820;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        forceReady();
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [forceReady]);

  useEffect(() => {
    if (!isReady || count < 100) return;
    const wrap = wrapRef.current;
    const top = topCurtainRef.current;
    const bottom = bottomCurtainRef.current;
    const center = centerStageRef.current;
    if (!wrap || !top || !bottom || !center) return;

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
        wrap.style.display = "none";
      },
    });

    tl.to(center, {
      opacity: 0,
      scale: 0.96,
      duration: 0.34,
      ease: "power3.in",
      delay: 0.12,
    })
      .to(
        top,
        {
          yPercent: -100,
          duration: 0.68,
          ease: "power4.inOut",
        },
        "-=0.05"
      )
      .to(
        bottom,
        {
          yPercent: 100,
          duration: 0.68,
          ease: "power4.inOut",
        },
        "<"
      );

    return () => {
      tl.kill();
    };
  }, [isReady, count, onComplete]);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        pointerEvents: "all",
      }}
    >
      {/* Top & Bottom Architectural Split Curtains */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#090A0F] border-b border-white/[0.08]"
      />
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#090A0F] border-t border-white/[0.08]"
      />

      {/* Center Theatrical Brand Reveal */}
      <div
        ref={centerStageRef}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Subtle Warm Horizon Halo Behind Emblem */}
        <div
          aria-hidden
          className="absolute w-[320px] h-[320px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,77,61,0.20) 0%, rgba(20,184,166,0.12) 48%, transparent 72%)",
            filter: "blur(42px)",
          }}
        />

        {/* Official CybiconZ Chrome Emblem */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[20px] overflow-hidden bg-[#0A0C11] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.75)] mb-7">
          <img
            src="/cybiconz-logo.png"
            alt="CybiconZ"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Brand Signature Mantra */}
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#FF4D3D] mb-2">
          CybiconZ · Digital Engineering &amp; AI Agency
        </p>
        <h2 className="font-display font-extrabold text-[#F5F2EC] text-xl sm:text-3xl tracking-[-0.03em] max-w-xl">
          The future is built on what we build.
        </h2>

        {/* Architectural Progress Bar & Counter */}
        <div className="w-full max-w-xs mt-8">
          <div className="w-full h-[2px] bg-white/12 overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${count}%`,
                background: "linear-gradient(90deg, #FF4D3D 0%, #FF8A3D 65%, #14B8A6 100%)",
              }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="text-[#F5F2EC]/45">Entering Studio</span>
            <span className="text-[#F5F2EC] tabular-nums font-semibold">
              {String(count).padStart(3, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
