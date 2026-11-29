import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Play, Layers, Film, Image as ImageIcon, Volume2, Music2 } from "lucide-react";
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
        duration: 0.35,
        delay: Math.min((index % 4) * 0.04, 0.16),
        ease: [0.22, 1, 0.36, 1],
      }}
      data-cursor="view"
      className="group relative block w-full text-left break-inside-avoid mb-5 rounded-[14px] overflow-hidden editorial-card transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4D3D]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D3D] cursor-pointer"
    >
      {/* Visual Container */}
      <div className={`relative w-full overflow-hidden bg-[#0C0B0E] ${ASPECT_CLASS_MAP[item.aspect]}`}>
        <img
          src={item.format === "reel" ? item.poster || item.src : item.src}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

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
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#0C0B0E]/80 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-[#F5F2EC]">
              <Play className="w-2.5 h-2.5 fill-current text-[#FF4D3D]" />
              {item.duration || "Reel"}
            </span>
          )}
          {item.format === "carousel" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#FF4D3D] font-mono text-[10px] uppercase tracking-wider text-white font-semibold">
              <Layers className="w-2.5 h-2.5" />
              {item.slides?.length} Slides
            </span>
          )}
          {item.format === "poster" && item.soundtrackId && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#0C0B0E]/80 backdrop-blur-md border border-white/15 font-mono text-[9.5px] uppercase tracking-wider text-[#F5F2EC]">
              <Music2 className="w-2.5 h-2.5 text-[#14B8A6]" />
              Song
            </span>
          )}
          {item.featured && (
            <span className="px-2 py-1 rounded-[6px] bg-[#F5F2EC] font-mono text-[9px] uppercase tracking-wider text-[#111014] font-bold">
              Featured
            </span>
          )}
        </div>

        {/* Top-Right Phase Pill */}
        <div className="absolute top-3 right-3 z-20">
          <span className="px-2 py-1 rounded-[5px] bg-[#0C0B0E]/75 backdrop-blur-md border border-white/15 font-mono text-[9px] uppercase tracking-widest text-[#F5F2EC]">
            {item.phase === "Month 1" ? "M1" : "M2"}
          </span>
        </div>

        {/* Center Play Cue on Video Cards */}
        {item.format === "reel" && (
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md border border-white/25 transition-all duration-300 shadow-lg ${
                hovered ? "scale-110 bg-[#FF4D3D]" : "bg-[#0C0B0E]/65"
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
      </div>

      {/* Archival Card Footer */}
      <div className="p-4 bg-[#FBF9F5] border-t border-[#111014]/10">
        <h4 className="font-display font-bold text-[15px] text-[#111014] leading-snug line-clamp-2 group-hover:text-[#FF4D3D] transition-colors">
          {item.title}
        </h4>
        <p className="font-sans text-[12px] text-[#5C5863] leading-relaxed mt-1.5 line-clamp-2">
          {item.subtitle}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-[5px] bg-[#ECE7DF] text-[#5C5863]"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] font-semibold text-[#111014] group-hover:text-[#FF4D3D] transition-colors shrink-0">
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
    for (const item of JOHNNIES_MEDIA) counts[item.pillar] += 1;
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
      className="relative py-20 sm:py-28 studio-stone overflow-hidden border-t border-[#111014]/10"
    >
      <div className="container relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF4D3D] font-medium mb-4">
              Content Production Archive
            </p>
            <h2
              className="font-display font-extrabold text-[#111014] leading-[0.93]"
              style={{ fontSize: "clamp(34px, 5vw, 60px)", letterSpacing: "-0.04em" }}
            >
              Every reel, campaign &amp; graphic.
              <span className="block text-[#111014]/45 mt-1">
                Audited, deduplicated &amp; filterable.
              </span>
            </h2>
          </div>

          <div className="editorial-card p-4 sm:p-5 rounded-[14px] flex flex-wrap items-center gap-5 shrink-0">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#5C5863]">
                Unique Productions
              </p>
              <p className="font-display font-extrabold text-[#FF4D3D] text-[22px] leading-tight mt-0.5 tabular-nums">
                {audit.uniqueShowcased}
              </p>
            </div>
            <div className="w-[1px] h-8 bg-[#111014]/12" />
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#5C5863]">
                Video Reels
              </p>
              <p className="font-display font-extrabold text-[#111014] text-[22px] leading-tight mt-0.5 tabular-nums">
                {audit.reelsCount}
              </p>
            </div>
            <div className="w-[1px] h-8 bg-[#111014]/12" />
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#5C5863]">
                Posters &amp; Carousels
              </p>
              <p className="font-display font-extrabold text-[#111014] text-[22px] leading-tight mt-0.5 tabular-nums">
                {audit.postersCount + audit.carouselsCount}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="editorial-card rounded-[16px] p-4 sm:p-5 mb-10">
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
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] font-mono text-[10.5px] uppercase tracking-wider transition-all cursor-pointer font-medium ${
                    isActive
                      ? "bg-[#111014] text-[#F5F2EC]"
                      : "bg-[#F5F2EC] border border-[#111014]/10 text-[#5C5863] hover:border-[#111014] hover:text-[#111014]"
                  }`}
                >
                  <span>{pillar.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9.5px] tabular-nums ${
                      isActive ? "bg-[#FF4D3D] text-white" : "bg-[#ECE7DF] text-[#5C5863]"
                    }`}
                  >
                    {pillarCounts[pillar.id]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#111014]/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="font-sans text-[13.5px] text-[#5C5863] leading-relaxed max-w-2xl">
              {activePillarMeta.description}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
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
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? "bg-[#FF4D3D] text-white font-semibold"
                        : "bg-[#F5F2EC] border border-[#111014]/10 text-[#5C5863] hover:text-[#111014]"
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
              key={`${activePillar}-${formatFilter}-${item.id}`}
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
              className="px-7 py-3.5 rounded-[10px] bg-[#111014] hover:bg-[#FF4D3D] text-[#F5F2EC] font-sans font-semibold text-[14px] transition-colors cursor-pointer"
            >
              Load All {filteredItems.length} Creative Productions ({filteredItems.length - visibleItems.length} more) →
            </button>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#5C5863]">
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
