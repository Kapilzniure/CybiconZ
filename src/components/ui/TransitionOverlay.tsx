import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const transitionRefs = {
  panel: null as HTMLElement | null,
  line: null as HTMLElement | null,
};

export function registerTransitionRefs(
  panel: HTMLElement | null,
  line: HTMLElement | null
) {
  transitionRefs.panel = panel;
  transitionRefs.line = line;
}

export function triggerTransition(onWipeComplete?: () => void) {
  const { panel, line } = transitionRefs;
  if (!panel || !line) return;

  window.dispatchEvent(new CustomEvent("transition:start"));
  const tl = gsap.timeline();

  tl.set(panel, { x: "-100%", opacity: 1 }, 0);
  tl.set(line, { clipPath: "inset(0 100% 0 0)", opacity: 1 }, 0);

  tl.to(line, { clipPath: "inset(0 0% 0 0)", duration: 0.32, ease: "power2.inOut" }, 0);
  tl.to(panel, { x: "0%", duration: 0.42, ease: "power3.inOut" }, 0.2);
  tl.call(() => { if (onWipeComplete) onWipeComplete(); }, [], 0.56);
}

export function triggerTransitionIn(
  pageRef: HTMLElement | null,
  onComplete?: () => void
) {
  const { panel, line } = transitionRefs;
  if (!panel || !line) return;

  const tl = gsap.timeline({
    onComplete: () => {
      window.dispatchEvent(new CustomEvent("transition:end"));
      if (onComplete) onComplete();
    },
  });

  if (pageRef) tl.set(pageRef, { opacity: 0, y: 16 }, 0);

  tl.to(panel, { x: "100%", duration: 0.45, ease: "power3.out" }, 0);
  tl.to(line, { opacity: 0, duration: 0.25, ease: "power1.out" }, 0.12);

  if (pageRef) {
    tl.to(pageRef, { opacity: 1, y: 0, duration: 0.48, ease: "power2.out" }, 0.2);
  }

  tl.set(panel, { x: "-100%" }, 0.46);
  if (onComplete) tl.call(onComplete, [], 0.7);
}

export function TransitionOverlay() {
  const panelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerTransitionRefs(panelRef.current, lineRef.current);
    if (panelRef.current) gsap.set(panelRef.current, { x: "-100%" });
    if (lineRef.current) gsap.set(lineRef.current, { clipPath: "inset(0 100% 0 0)", opacity: 1 });
    return () => registerTransitionRefs(null, null);
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, pointerEvents: "none" }}>
      <div
        ref={panelRef}
        data-transition-panel
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 30% 50%, #EEF2FF 0%, #FFFFFF 100%)",
          willChange: "transform",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "48px",
            background: "linear-gradient(to right, transparent, rgba(79,70,229,0.28))",
            pointerEvents: "none",
          }}
        />
      </div>

      <div
        ref={lineRef}
        data-transition-line
        style={{
          position: "absolute",
          top: "50%",
          left: 0,
          transform: "translateY(-50%)",
          height: "3px",
          width: "100%",
          background: "linear-gradient(to right, #4F46E5, #EC4899, #06B6D4)",
          clipPath: "inset(0 100% 0 0)",
          opacity: 1,
          pointerEvents: "none",
          willChange: "clip-path, opacity",
        }}
      />
    </div>
  );
}
