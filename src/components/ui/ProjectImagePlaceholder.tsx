import React from "react";

interface ProjectImagePlaceholderProps {
  projectName: string;
  serviceColor: string;
  className?: string;
}

export function ProjectImagePlaceholder({
  projectName,
  serviceColor,
  className = "",
}: ProjectImagePlaceholderProps) {
  return (
    <div
      className={className}
      style={{ position: "relative", width: "100%", height: "100%", minHeight: 240, overflow: "hidden" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${serviceColor}24 0%, #EEF2FF 55%, #FFF7ED 100%)`,
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <div
          className="font-display font-bold text-slate-900"
          style={{ fontSize: "clamp(24px, 4vw, 38px)", letterSpacing: "-0.03em" }}
        >
          {projectName}
        </div>
        <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
          Preview loading
        </div>
      </div>
    </div>
  );
}
