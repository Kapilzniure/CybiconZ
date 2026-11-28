import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

const SPRING_CONFIG = { stiffness: 260, damping: 28 };

export function Cursor() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, SPRING_CONFIG);
  const ringY = useSpring(mouseY, SPRING_CONFIG);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    setIsDesktop(media.matches);
    if (!media.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isView = Boolean(target.closest("[data-cursor='view']"));
      const isHover = Boolean(target.closest("a, button, [role='button']"));
      setCursorState(isView ? "view" : isHover ? "hover" : "default");
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!isDesktop) return null;

  // Keep native system cursor intact and add a refined subtle glowing follower badge on interactive cards
  return (
    <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
      <AnimatePresence>
        {cursorState === "view" && (
          <motion.div
            key="view-pill"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18 }}
            style={{
              x: ringX,
              y: ringY,
              translateX: "14px",
              translateY: "14px",
              background: "linear-gradient(135deg, #4F46E5, #06B6D4)",
              boxShadow: "0 8px 24px rgba(79,70,229,0.35)",
            }}
            className="absolute px-3 py-1 rounded-full text-[10px] font-mono font-semibold uppercase tracking-widest text-white"
          >
            View ↗
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
