import { Link } from "react-router-dom";
import SiteShell from "@/components/site/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="relative aurora-hero min-h-[75vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 grid-overlay pointer-events-none opacity-80" />
        <div className="container relative text-center">
          <div
            className="font-display font-extrabold text-gradient leading-none"
            style={{ fontSize: "clamp(110px, 18vw, 210px)", letterSpacing: "-0.05em" }}
          >
            404
          </div>
          <h1
            className="font-display font-extrabold text-slate-900 mt-4"
            style={{ fontSize: "clamp(26px, 4vw, 42px)" }}
          >
            Page not found.
          </h1>
          <p className="text-slate-600 mt-3 max-w-md mx-auto text-[15px]">
            The link you followed is either broken or this page has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex mt-8 text-white font-semibold text-sm px-7 py-3.5 rounded-[12px] shadow-[0_10px_28px_rgba(79,70,229,0.28)] hover:brightness-110 transition-all"
            style={{ background: "linear-gradient(135deg, #4F46E5, #7C3AED, #0EA5E9)" }}
          >
            ← Back home
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
