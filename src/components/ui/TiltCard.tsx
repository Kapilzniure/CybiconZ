import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareColor?: string;
}

/**
 * Lusion fluid spring inertia + Eiko Ojala directional studio lighting
 * + Cartier museum-artifact angled 3D inspection card.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 8,
  glareColor = "rgba(255, 158, 68, 0.20)",
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotX, { stiffness: 180, damping: 22, mass: 0.6 });
  const rotateY = useSpring(rawRotY, { stiffness: 180, damping: 22, mass: 0.6 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 28 });

  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, ${glareColor}, transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotX.set((0.5 - py) * maxTilt * 2);
    rawRotY.set((px - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotX.set(0);
    rawRotY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
          style={{
            background: glareBg,
            opacity: smoothGlareOpacity,
          }}
        />
      </motion.div>
    </div>
  );
}
