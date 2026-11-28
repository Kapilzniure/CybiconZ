import { ReactNode } from "react";

interface BrowserFrameProps {
  url: string;
  children: ReactNode;
  accentColor?: string;
}

export function BrowserFrame({ url, children, accentColor }: BrowserFrameProps) {
  return (
    <div className="group/browser rounded-[14px] overflow-hidden border border-slate-200/90 shadow-[0_18px_48px_rgba(15,23,42,0.09)] bg-white relative">
      {/* Top Browser Strip */}
      <div
        className="h-[34px] bg-slate-50 border-b border-slate-200/80 flex items-center px-3.5 relative z-20"
        style={{ borderTop: accentColor ? `3px solid ${accentColor}` : undefined }}
      >
        <div className="flex gap-1.5">
          <div className="w-[8px] h-[8px] rounded-full bg-[#FF5F57]" />
          <div className="w-[8px] h-[8px] rounded-full bg-[#FEBC2E]" />
          <div className="w-[8px] h-[8px] rounded-full bg-[#28C840]" />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 w-[52%] h-[20px] bg-white border border-slate-200/90 rounded-md flex items-center justify-center px-3 overflow-hidden shadow-sm">
          <span className="font-mono text-[10px] text-slate-500 truncate">
            {url}
          </span>
        </div>
      </div>

      {/* Content area */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
