import { useEffect, useRef } from "react";

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const el = ref.current;
      if (!el) return;
      const scrolled = window.scrollY;
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(scrolled / total, 1);
      el.style.transform = `scaleX(${progress})`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        zIndex: 9999,
        background: "transparent",
      }}
    >
      <div
        ref={ref}
        style={{
          height: "100%",
          background: "#FF4D3D",
          transformOrigin: "left",
          transform: "scaleX(0)",
          transition: "transform 0.08s linear",
        }}
      />
    </div>
  );
}
