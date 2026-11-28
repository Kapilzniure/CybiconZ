import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export const sectionThemes: Record<string, { primary: string; secondary: string; glow: string }> = {
  "hero-section":         { primary: "#FF4D3D", secondary: "#F59E0B", glow: "rgba(255,77,61,0.06)"  },
  "services-section":     { primary: "#FF4D3D", secondary: "#14B8A6", glow: "rgba(255,122,56,0.05)" },
  "craft-lab-section":    { primary: "#FF4D3D", secondary: "#14B8A6", glow: "rgba(20,184,166,0.05)" },
  "why-us-section":       { primary: "#FF7A38", secondary: "#FF4D3D", glow: "rgba(255,122,56,0.05)" },
  "process-section":      { primary: "#FF4D3D", secondary: "#F59E0B", glow: "rgba(255,77,61,0.05)"  },
  "portfolio-section":    { primary: "#111014", secondary: "#FF4D3D", glow: "rgba(17,16,20,0.03)"   },
  "testimonials-section": { primary: "#FF4D3D", secondary: "#111014", glow: "rgba(255,77,61,0.04)"  },
  "cta-section":          { primary: "#FF4D3D", secondary: "#FF8A3D", glow: "rgba(255,77,61,0.08)"  },
};

const SECTION_ORDER = Object.keys(sectionThemes);
type ThemeState = { sectionId: string; primary: string; secondary: string; glow: string; index: number };
const defaultId = "hero-section";

const ThemeContext = createContext<ThemeState>({
  sectionId: defaultId,
  ...sectionThemes[defaultId],
  index: 0,
});

export function useScrollTheme() {
  return useContext(ThemeContext);
}

type RGB = { r: number; g: number; b: number };
function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
}
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }
function lerpRgb(a: RGB, b: RGB, t: number): RGB {
  return { r: Math.round(lerp(a.r, b.r, t)), g: Math.round(lerp(a.g, b.g, t)), b: Math.round(lerp(a.b, b.b, t)) };
}
function easeInOut(t: number) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

export function ScrollThemeProvider({ children }: { children: ReactNode }) {
  const [sectionId, setSectionId] = useState<string>(defaultId);
  const currentRef = useRef<{ p: RGB; s: RGB }>({
    p: hexToRgb(sectionThemes[defaultId].primary),
    s: hexToRgb(sectionThemes[defaultId].secondary),
  });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!sections.length) return;
    const ratios = new Map<string, number>();

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const id = (e.target as HTMLElement).dataset.section!;
          ratios.set(id, e.intersectionRatio);
        });
        let bestId: string | null = null;
        let best = -1;
        ratios.forEach((r, id) => {
          if (r > best && sectionThemes[id]) { best = r; bestId = id; }
        });
        if (bestId) setSectionId((prev) => (prev === bestId ? prev : (bestId as string)));
      },
      { threshold: [0, 0.2, 0.4, 0.6, 1] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const theme = sectionThemes[sectionId] ?? sectionThemes[defaultId];
    const target = { p: hexToRgb(theme.primary), s: hexToRgb(theme.secondary) };
    const from = { p: { ...currentRef.current.p }, s: { ...currentRef.current.s } };
    const start = performance.now();
    const duration = 500;
    const root = document.documentElement.style;
    root.setProperty("--theme-glow", theme.glow);

    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      const e = easeInOut(k);
      const p = lerpRgb(from.p, target.p, e);
      const s = lerpRgb(from.s, target.s, e);
      currentRef.current = { p, s };
      root.setProperty("--theme-primary", `rgb(${p.r},${p.g},${p.b})`);
      root.setProperty("--theme-secondary", `rgb(${s.r},${s.g},${s.b})`);
      if (k < 1) rafRef.current = requestAnimationFrame(tick);
    };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [sectionId]);

  const theme = sectionThemes[sectionId] ?? sectionThemes[defaultId];
  const idx = SECTION_ORDER.indexOf(sectionId);
  return <ThemeContext.Provider value={{ sectionId, ...theme, index: idx < 0 ? 0 : idx }}>{children}</ThemeContext.Provider>;
}
