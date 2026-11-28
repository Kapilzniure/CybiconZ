import { useMagneticButton } from "@/hooks/useMagneticButton";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "glass";
  className?: string;
  external?: boolean;
  strength?: number;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

const ArrowIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" className="ml-1">
    <motion.path
      d="M2 8H11M11 8L8 5M11 8L8 11"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      variants={{
        initial: { pathLength: 0, opacity: 0 },
        hover: { pathLength: 1, opacity: 1 },
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    />
  </svg>
);

const MotionLink = motion.create(Link);

export function MagneticButton({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
  strength = 0.22,
  onClick,
}: MagneticButtonProps) {
  const { ref, x, y, rotateX, rotateY, innerX, innerY } = useMagneticButton(strength);

  const variantConfigs = {
    primary: {
      className: `text-white font-semibold text-sm px-7 py-3.5 rounded-[10px] transition-all duration-300 hover:bg-[#E63B2E] ${className}`,
      style: {
        background: "#FF4D3D",
        boxShadow: "0 10px 28px rgba(255, 77, 61, 0.24)",
      },
    },
    secondary: {
      className: `text-[#111014] font-semibold text-sm px-7 py-3.5 rounded-[10px] bg-transparent border border-[#111014]/25 hover:border-[#111014] hover:bg-[#111014] hover:text-[#F5F2EC] transition-all duration-300 ${className}`,
      style: {},
    },
    glass: {
      className: `text-[#F5F2EC] font-medium text-sm px-7 py-3.5 rounded-[10px] bg-white/[0.06] backdrop-blur-md border border-white/18 hover:bg-white/[0.12] hover:border-white/35 transition-all duration-300 ${className}`,
      style: {},
    },
    ghost: {
      className: `text-[#111014] hover:text-[#FF4D3D] font-semibold text-sm px-0 py-2 transition-colors duration-200 ${className}`,
      style: { background: "transparent" },
    },
  };

  const config = variantConfigs[variant];

  const content = (
    <motion.span
      ref={ref as React.Ref<HTMLSpanElement>}
      initial="initial"
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        willChange: "transform",
        textDecoration: "none",
        cursor: "pointer",
        transformStyle: "preserve-3d",
        overflow: "hidden",
        ...config.style,
        x,
        y,
        rotateX,
        rotateY,
      }}
      className={config.className}
    >
      <motion.span
        className="flex items-center gap-1.5 pointer-events-none"
        style={{ x: innerX, y: innerY }}
      >
        <span className="relative">
          {children}
          {variant === "ghost" && (
            <motion.span
              className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-current origin-left"
              variants={{ initial: { scaleX: 0 }, hover: { scaleX: 1 } }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          )}
        </span>
        {variant === "ghost" && <ArrowIcon />}
      </motion.span>
    </motion.span>
  );

  const wrapperProps = {
    style: { display: "inline-block", perspective: "1000px" } as React.CSSProperties,
    "data-magnetic": "true",
    onClick,
  };

  if (external || href.startsWith("#")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...wrapperProps}
      >
        {content}
      </a>
    );
  }

  return (
    <MotionLink to={href} {...wrapperProps}>
      {content}
    </MotionLink>
  );
}
