import { useEffect, useRef } from "react";

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  basevx: number; basevy: number;
  radius: number;
  baseOpacity: number;
  phase: number;
  colorIndex: 0 | 1 | 2 | 3;
}

// Refined Warm Golden-Hour Dust & Architectural Motes (Subtle, Mature, Atmospheric)
const COLORS = [
  (a: number) => `rgba(245, 242, 236, ${a})`,     // Warm Alabaster
  (a: number) => `rgba(255, 122, 56, ${a})`,      // Golden-Hour Amber
  (a: number) => `rgba(255, 77, 61, ${a})`,       // Sunset Ember
  (a: number) => `rgba(20, 184, 166, ${a * 0.8})`,// Subtle Coastal Teal
];

function pickColorIndex(): 0 | 1 | 2 | 3 {
  const r = Math.random();
  if (r < 0.62) return 0;
  if (r < 0.82) return 1;
  if (r < 0.94) return 2;
  return 3;
}

export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const COUNT = prefersReduced ? 24 : isMobile ? 28 : 110;

    let W = 0, H = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let scrollY = 0;
    let opacityMultiplier = 0;
    let rafId = 0;
    let startTime = performance.now();
    let isVisible = true;

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      particles = Array.from({ length: COUNT }, () => {
        const bvx = (Math.random() - 0.5) * 0.22;
        const bvy = (Math.random() - 0.5) * 0.22 - 0.05;
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: bvx, vy: bvy,
          basevx: bvx, basevy: bvy,
          radius: 0.7 + Math.random() * 1.5,
          baseOpacity: prefersReduced ? 0.1 : 0.14 + Math.random() * 0.32,
          phase: Math.random() * Math.PI * 2,
          colorIndex: pickColorIndex(),
        };
      });
    };

    const REPEL_RADIUS = 150;

    const renderFrame = () => {
      if (!isVisible) return;
      rafId = requestAnimationFrame(renderFrame);
      ctx.clearRect(0, 0, W, H);

      const elapsed = (performance.now() - startTime) / 1000;
      opacityMultiplier = Math.min(1, opacityMultiplier + 0.014);
      const scrollFade = Math.max(0, 1 - scrollY / 680);
      const globalAlpha = opacityMultiplier * scrollFade;
      if (globalAlpha <= 0) return;

      for (const p of particles) {
        if (!isMobile && !prefersReduced) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < REPEL_RADIUS && dist > 0) {
            const force = ((REPEL_RADIUS - dist) / REPEL_RADIUS) * 1.25;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            const maxV = 2.6;
            const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            if (speed > maxV) {
              p.vx = (p.vx / speed) * maxV;
              p.vy = (p.vy / speed) * maxV;
            }
          }
        }

        p.vx = p.vx * 0.94 + p.basevx * 0.06;
        p.vy = p.vy * 0.94 + p.basevy * 0.06;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const breathe = 0.55 + 0.45 * Math.sin(elapsed * 0.8 + p.phase);
        const alpha = p.baseOpacity * breathe * globalAlpha;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = COLORS[p.colorIndex](alpha);
        ctx.fill();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onScroll = () => { scrollY = window.scrollY; };

    const ro = new ResizeObserver(() => { resize(); initParticles(); });
    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        startTime = performance.now();
        cancelAnimationFrame(rafId);
        renderFrame();
      }
    }, { rootMargin: "100px" });

    io.observe(canvas);
    resize();
    initParticles();

    if (!isMobile && !prefersReduced) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 2 }}
      aria-hidden="true"
    />
  );
}
