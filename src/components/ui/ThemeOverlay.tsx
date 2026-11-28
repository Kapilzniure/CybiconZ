import { useScrollTheme } from "@/hooks/useScrollTheme";

export function ThemeOverlay() {
  const { index, glow } = useScrollTheme();
  const odd = index % 2 === 1;
  const position = odd ? "18% 82%" : "82% 18%";

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        background: `radial-gradient(900px 700px at ${position}, ${glow}, transparent 70%)`,
        transition: "background 800ms ease",
      }}
    />
  );
}
