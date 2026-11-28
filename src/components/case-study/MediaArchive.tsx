import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, Layers, Sparkles, Film, Image as ImageIcon, Volume2 } from "lucide-react";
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
        duration: 0.4,
        delay: Math.min((index % 4) * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      data-cursor="view"
      className="group relative block w-full text-left break-inside-avoid mb-5 rounded-[18px] overflow-hidden border border-white/[0.08] bg-[#0F0F1C] transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_20px_50px_rgba(0,0,0,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] cursor-pointer"
    >
      {/* Aspect-Ratio Preserving Visual Container */}
      <div className={`relative w-full overflow-hidden bg-[#06060A] ${ASPECT_CLASS_MAP[item.aspect]}`}>
        {/* Base lightweight image (poster or video thumbnail) */}
        <img
          src={item.format === "reel" ? item.poster || item.src : item.src}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Lazy Hover Video Preview — only mounts on pointer hover for zero initial bandwidth */}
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
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-white">
              <Play className="w-2.5 h-2.5 fill-white" />
              {item.duration || "Reel"}
            </span>
          )}
          {item.format === "carousel" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#4F46E5]/85 backdrop-blur-md border border-white/20 font-mono text-[10px] uppercase tracking-wider text-white">
              <Layers className="w-2.5 h-2.5" />
              {item.slides?.length} Slides
            </span>
          )}
          {item.featured && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-400/35 font-mono text-[9px] uppercase tracking-wider text-amber-200">
              <Sparkles className="w-2.5 h-2.5" />
              Featured
            </span>
          )}
        </div>

        {/* Top-Right Phase Pill */}
        <div className="absolute top-3 right-3 z-20">
          <span className="px-2 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 font-mono text-[9px] uppercase tracking-widest text-white/75">
            {item.phase === "Month 1" ? "M1" : "M2"}
          </span>
        </div>

        {/* Center Play Cue on Video Cards */}
        {item.format === "reel" && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md border border-white/25 transition-all duration-300 ${
                hovered
                  ? "bg-[#4F46E5]/90 scale-105 opacity-95"
                  : "bg-black/55 opacity-85"
              }`}
            >
              {hovered ? (
                <Volume2 className="w-4 h-4 text-white" />
              ) : (
                <Play className="w-4 h-4 text-white fill-white ml-0.5" />
              )}
            </div>
          </div>
        )}

        {/* Bottom Scrim */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(6,6,10,0.94) 0%, rgba(6,6,10,0.45) 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Card Editorial Footer */}
      <div className="p-4 bg-[#0F0F1C] border-t border-white/[0.06]">
        <h4 className="font-display font-bold text-[15px] text-white leading-snug line-clamp-2 group-hover:text-[#A5B4FC] transition-colors">
          {item.title}
        </h4>
        <p className="font-sans text-[12px] text-white/55 leading-relaxed mt-1.5 line-clamp-2">
          {item.subtitle}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07] text-white/60"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] text-white/45 group-hover:text-white transition-colors shrink-0">
            {item.format === "reel"
              ? "Play →"
              : item.format === "carousel"
              ? "Swipe →"
              : "Inspect →"}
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

  // Keep initial "All Work" grid crisp & fast with a 16-item preview + one-click expand to all 50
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
      className="relative py-20 sm:py-28 bg-[#060608] overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      {/* Subtle Ambient Indigo Glow */}
      <div
        aria-hidden
        className="absolute top-0 right-1/4 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: "rgba(79,70,229,0.09)", filter: "blur(140px)" }}
      />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-5 h-[2px] bg-[#4F46E5]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8]">
                Content Production Archive
              </span>
            </div>
            <h2
              className="font-display font-extrabold text-white leading-[0.94]"
              style={{
                fontSize: "clamp(34px, 5vw, 62px)",
                letterSpacing: "-0.04em",
              }}
            >
              Every reel, AI film &amp; graphic.
              <span className="block text-white/45 mt-1">
                Audited, deduplicated &amp; filterable.
              </span>
            </h2>
          </div>

          {/* Deduplication / Media Audit Readout Pill */}
          <div className="p-4 rounded-2xl bg-[#0F0F1C] border border-white/[0.08] flex flex-wrap items-center gap-5 shrink-0">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                Unique Productions
              </p>
              <p className="font-display font-bold text-white text-[22px] leading-tight mt-0.5">
                {audit.uniqueShowcased}
              </p>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                Reels &amp; AI Video
              </p>
              <p className="font-display font-bold text-white text-[22px] leading-tight mt-0.5">
                {audit.reelsCount}
              </p>
            </div>
            <div className="w-[1px] h-8 bg-white/10" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                Posters &amp; Carousels
              </p>
              <p className="font-display font-bold text-white text-[22px] leading-tight mt-0.5">
                {audit.postersCount + audit.carouselsCount}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Bar: Content Pillars */}
        <div className="rounded-2xl p-4 sm:p-5 bg-[#0A0A12] border border-white/[0.07] mb-10">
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
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#4F46E5] text-white shadow-[0_8px_24px_rgba(79,70,229,0.35)]"
                      : "bg-white/[0.03] border border-white/[0.08] text-white/70 hover:text-white hover:border-white/20"
                  }`}
                >
                  <span>{pillar.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] tabular-nums ${
                      isActive ? "bg-white/20 text-white" : "bg-white/[0.06] text-white/50"
                    }`}
                  >
                    {pillarCounts[pillar.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Description + Format Quick-Toggle */}
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="font-sans text-[13px] text-white/60 leading-relaxed max-w-2xl">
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
                        ? "bg-white text-black font-semibold"
                        : "bg-white/[0.03] border border-white/[0.08] text-white/65 hover:text-white"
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

        {/* Editorial Masonry Grid (preserves natural 9:16, 4:5, 1:1, 16:9 aspect ratios with zero cropping) */}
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

        {/* Expand Remaining Items Button (when viewing All Work initially capped to 16) */}
        {shouldCap && (
          <div className="mt-12 flex flex-col items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAllInAllTab(true)}
              className="px-7 py-3.5 rounded-[10px] bg-[#4F46E5] hover:bg-[#4338CA] text-white font-sans font-semibold text-[14px] transition-all shadow-[0_8px_28px_rgba(79,70,229,0.35)] cursor-pointer"
            >
              Load All {filteredItems.length} Creative Productions ({filteredItems.length - visibleItems.length} more) →
            </button>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              Hover any reel to preview · Click any card for cinema lightbox &amp; sound
            </p>
          </div>
        )}
      </div>

      {/* Click-to-Play Cinema Lightbox */}
      <MediaLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
