import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface ScrollRevealTextProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  dark?: boolean;
}

function IlluminatedWord({
  word,
  range,
  progress,
  highlight,
  dark,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  highlight: boolean;
  dark: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const y = useTransform(progress, range, [5, 0]);

  return (
    <span className="relative inline-block mr-[0.27em] mb-[0.06em]">
      <motion.span
        style={{ opacity, y }}
        className={`inline-block ${
          highlight
            ? "text-[#FF4D3D]"
            : dark
            ? "text-[#F5F2EC]"
            : "text-[#111014]"
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
}

/**
 * Locomotive-inspired scroll-driven word-by-word illumination.
 */
export function ScrollRevealText({
  text,
  highlightWords = [],
  className = "",
  dark = false,
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.88", "end 0.44"],
  });

  const words = text.split(" ");
  const normalizedHighlights = highlightWords.map((w) => w.toLowerCase());

  return (
    <p
      ref={containerRef}
      className={`font-display font-extrabold leading-[1.04] tracking-[-0.038em] ${className}`}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        const clean = word.toLowerCase().replace(/[^a-z0-9+]/g, "");
        const isHighlight = normalizedHighlights.includes(clean);
        return (
          <IlluminatedWord
            key={`${word}-${i}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            highlight={isHighlight}
            dark={dark}
          />
        );
      })}
    </p>
  );
}
