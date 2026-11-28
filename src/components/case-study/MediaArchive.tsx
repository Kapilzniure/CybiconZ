import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, Layers, Sparkles, Film, Image as ImageIcon, Volume2, Music2 } from "lucide-react";
import {
  CONTENT_PILLARS,
  JOHNNIES_CASE_STUDY,
  JOHNNIES_MEDIA,
  type ContentPillar,
  type MediaAsset,
} from "@/data/johnniesCaseStudy";
import { MediaLightbox, startPosterMusicOnGesture } from "./MediaLightbox";

type FormatFilter = "all" | "reel" | "static";

const ASPECT_CLASS_MAP: Record<MediaAsset["aspect"], string> = {
  "9/16": "aspect-[9/16]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
};

function MediaCard({
  item,
  index,
  onOpen,
}: {
  item: MediaAsset;
  index: number;
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: Math.min((index % 4) * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      data-cursor="view"
      className="group relative block w-full text-left break-inside-avoid mb-5 rounded-[18px] overflow-hidden border border-slate-200/90 bg-white shadow-[0_8px_26px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-[0_20px_48px_rgba(79,70,229,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
    >
      {/* Visual Container */}
      <div className={`relative w-full overflow-hidden bg-slate-900 ${ASPECT_CLASS_MAP[item.aspect]}`}>
        <img
          src={item.format === "reel" ? item.poster || item.src : item.src}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Hover muted preview for reels */}
        {item.format === "reel" && hovered && (
          <video
            src={item.src}
            poster={item.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover z-10"
          />
        )}

        {/* Top-Left Format Pill */}
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
          {item.format === "reel" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white">
              <Play className="w-2.5 h-2.5 fill-white" />
              {item.duration || "Reel"}
            </span>
          )}
          {item.format === "carousel" && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider text-white shadow-sm"
              style={{ background: "linear-gradient(135deg, #4F46E5, #EC4899)" }}
            >
              <Layers className="w-2.5 h-2.5" />
              {item.slides?.length} Slides
            </span>
          )}
          {item.format === "poster" && item.soundtrackId && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/15 font-mono text-[9.5px] uppercase tracking-wider text-white">
              <Music2 className="w-2.5 h-2.5 text-cyan-300" />
              Song
            </span>
          )}
          {item.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/95 font-mono text-[9px] uppercase tracking-wider text-slate-950 font-bold shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
              Featured
            </span>
          )}
        </div>

        {/* Top-Right Phase Pill */}
        <div className="absolute top-3 right-3 z-20">
          <span className="px-2 py-1 rounded-md bg-slate-950/70 backdrop-blur-md border border-white/15 font-mono text-[9px] uppercase tracking-widest text-white">
            {item.phase === "Month 1" ? "M1" : "M2"}
          </span>
        </div>

        {/* Center Play Cue on Video Cards */}
        {item.format === "reel" && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30 transition-all duration-300 shadow-lg ${
                hovered ? "scale-110" : "bg-slate-950/60"
              }`}
              style={
                hovered
                  ? { background: "linear-gradient(135deg, #4F46E5, #06B6D4)" }
                  : undefined
              }
            >
              {hovered ? (
                <Volume2 className="w-4 h-4 text-white" />
              ) : (
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Crisp White Editorial Card Footer */}
      <div className="p-4 bg-white border-t border-slate-100">
        <h4 className="font-display font-bold text-[15px] text-slate-900 leading-snug line-clamp-2 group-hover:text-indigo-700 transition-colors">
          {item.title}
        </h4>
        <p className="font-sans text-[12px] text-slate-600 leading-relaxed mt-1.5 line-clamp-2">
          {item.subtitle}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200/70 text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform shrink-0">
            {item.format === "reel"
              ? "Play →"
              : item.format === "carousel"
              ? "Swipe →"
              : "Open →"}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function MediaArchive() {
  const [activePillar, setActivePillar] = useState<ContentPillar>("all");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const pillarCounts = useMemo(() => {
    const counts: Record<ContentPillar, number> = {
      all: JOHNNIES_MEDIA.length,
      "ai-motion": 0,
      "product-spotlights": 0,
      educational: 0,
      campaigns: 0,
      storytelling: 0,
    };
    for (const item of JOHNNIES_MEDIA) {
      counts[item.pillar] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    return JOHNNIES_MEDIA.filter((item) => {
      if (activePillar !== "all" && item.pillar !== activePillar) return false;
      if (formatFilter === "reel" && item.format !== "reel") return false;
      if (formatFilter === "static" && item.format === "reel") return false;
      return true;
    });
  }, [activePillar, formatFilter]);

  const shouldCap =
    activePillar === "all" &&
    formatFilter === "all" &&
    !showAllInAllTab &&
    filteredItems.length > 16;

  const visibleItems = shouldCap ? filteredItems.slice(0, 16) : filteredItems;
  const activePillarMeta = CONTENT_PILLARS.find((p) => p.id === activePillar)!;
  const audit = JOHNNIES_CASE_STUDY.mediaAuditSummary;

  return (
    <section
      id="creative-archive"
      className="relative py-20 sm:py-28 aurora-warm overflow-hidden border-t border-slate-200/70"
    >
      <div className="container relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-6 h-[2.5px] rounded-full"
                style={{ background: "linear-gradient(90deg, #F97316, #EC4899)" }}
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-rose-600 font-semibold">
                Content Production Archive
              </span>
            </div>
            <h2
              className="font-display font-extrabold text-slate-900 leading-[0.94]"
              style={{
                fontSize: "clamp(34px, 5vw, 60px)",
                letterSpacing: "-0.04em",
              }}
            >
              Every reel, AI film &amp; graphic.
              <span className="block text-gradient-warm mt-1">
                Audited, deduplicated &amp; filterable.
              </span>
            </h2>
          </div>

          {/* Audit Summary Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-wrap items-center gap-5 shrink-0">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Unique Productions
              </p>
              <p className="font-display font-extrabold text-indigo-700 text-[22px] leading-tight mt-0.5">
                {audit.uniqueShowcased}
              </p>
            </div>
            <div className="w-[1px] h-8 bg-slate-200" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Reels &amp; AI Video
              </p>
              <p className="font-display font-extrabold text-slate-900 text-[22px] leading-tight mt-0.5">
                {audit.reelsCount}
              </p>
            </div>
            <div className="w-[1px] h-8 bg-slate-200" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                Posters &amp; Carousels
              </p>
              <p className="font-display font-extrabold text-slate-900 text-[22px] leading-tight mt-0.5">
                {audit.postersCount + audit.carouselsCount}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="rounded-[20px] p-4 sm:p-5 bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.05)] mb-10">
          <div className="flex flex-wrap gap-2">
            {CONTENT_PILLARS.map((pillar) => {
              const isActive = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    setActivePillar(pillar.id);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer font-medium ${
                    isActive
                      ? "text-white shadow-[0_8px_22px_rgba(79,70,229,0.28)]"
                      : "bg-slate-50 border border-slate-200/80 text-slate-600 hover:text-indigo-700 hover:border-indigo-300"
                  }`}
                  style={
                    isActive
                      ? { background: "linear-gradient(135deg, #4F46E5, #7C3AED, #0EA5E9)" }
                      : undefined
                  }
                >
                  <span>{pillar.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] tabular-nums ${
                      isActive ? "bg-white/20 text-white" : "bg-white text-slate-500 border border-slate-200/70"
                    }`}
                  >
                    {pillarCounts[pillar.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="font-sans text-[13.5px] text-slate-600 leading-relaxed max-w-2xl">
              {activePillarMeta.description}
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              {(
                [
                  { id: "all", label: "All Formats", icon: null },
                  { id: "reel", label: "Video Reels", icon: Film },
                  { id: "static", label: "Posters & Carousels", icon: ImageIcon },
                ] as const
              ).map((fmt) => {
                const active = formatFilter === fmt.id;
                const Icon = fmt.icon;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setFormatFilter(fmt.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? "bg-slate-900 text-white font-semibold"
                        : "bg-slate-50 border border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {Icon && <Icon className="w-3 h-3" />}
                    {fmt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5">
          {visibleItems.map((item, idx) => (
            <MediaCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={() => {
                if (item.format !== "reel" && item.soundtrackId) {
                  startPosterMusicOnGesture(item.soundtrackId);
                }
                const fullIdx = filteredItems.findIndex((x) => x.id === item.id);
                setLightboxIndex(fullIdx >= 0 ? fullIdx : idx);
              }}
            />
          ))}
        </div>

        {shouldCap && (
          <div className="mt-12 flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllInAllTab(true)}
              className="px-7 py-3.5 rounded-[12px] text-white font-sans font-semibold text-[14px] transition-all hover:brightness-110 shadow-[0_12px_30px_rgba(79,70,229,0.28)] cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #4F46E5, #7C3AED, #0EA5E9)",
              }}
            >
              Load All {filteredItems.length} Creative Productions ({filteredItems.length - visibleItems.length} more) →
            </button>
            <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
              Hover any reel to preview · Click any card for lightbox &amp; sound
            </p>
          </div>
        )}
      </div>

      <MediaLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
