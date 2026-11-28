import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Layers,
  Film,
  Image as ImageIcon,
  Music2,
} from "lucide-react";
import type { MediaAsset } from "@/data/johnniesCaseStudy";
import { CONTENT_PILLARS } from "@/data/johnniesCaseStudy";
import { lenisInstance } from "@/hooks/useLenis";
import { isGlobalMusicPlaying, pauseGlobalMusic } from "@/hooks/useMusic";
import {
  POSTER_TRACKS,
  posterSoundtrackEngine,
  type PosterTrackId,
} from "@/lib/posterSoundtracks";

/** Call synchronously inside a click handler when opening a silent poster/carousel. */
export function startPosterMusicOnGesture(trackId?: PosterTrackId): boolean {
  if (!trackId) return false;
  if (isGlobalMusicPlaying()) {
    pauseGlobalMusic();
  }
  return posterSoundtrackEngine.play(trackId);
}

interface MediaLightboxProps {
  items: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

function formatTime(sec: number): string {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: MediaLightboxProps) {
  const item = activeIndex !== null ? items[activeIndex] ?? null : null;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [posterMusicPlaying, setPosterMusicPlaying] = useState(false);
  const [posterMusicMuted, setPosterMusicMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  // Reset per-item playback / slide state when active item changes
  useEffect(() => {
    setSlideIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
    setIsMuted(false);
  }, [item?.id]);

  // Manage per-poster music lifecycle (only for silent posters/carousels with soundtrackId; reels keep native audio)
  useEffect(() => {
    if (!item) {
      posterSoundtrackEngine.stop();
      setPosterMusicPlaying(false);
      return;
    }

    if (item.format === "reel" || !item.soundtrackId) {
      // Reels already have native audio — stop poster soundtrack and pause global site music
      posterSoundtrackEngine.stop(true);
      if (item.format === "reel") pauseGlobalMusic();
      setPosterMusicPlaying(false);
      return;
    }

    // Poster or Carousel with its own assigned track
    if (posterMusicMuted) {
      posterSoundtrackEngine.stop(true);
      setPosterMusicPlaying(false);
      return;
    }

    if (isGlobalMusicPlaying()) {
      pauseGlobalMusic();
    }
    const ok = posterSoundtrackEngine.play(item.soundtrackId);
    setPosterMusicPlaying(ok);
  }, [item, posterMusicMuted]);

  // Stop soundtrack on unmount
  useEffect(() => {
    return () => {
      posterSoundtrackEngine.stop(true);
    };
  }, []);

  // Lock body & Lenis scroll while modal is open
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenisInstance?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      lenisInstance?.start();
    };
  }, [item]);

  // Auto-play video when opened (fallback to muted if browser blocks unmuted autoplay)
  useEffect(() => {
    if (!item || item.format !== "reel") return;
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
        })
        .catch(() => {
          v.muted = true;
          setIsMuted(true);
          v.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        });
    }
  }, [item]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const togglePosterMusic = useCallback(() => {
    if (!item?.soundtrackId) return;
    if (posterSoundtrackEngine.isPlaying()) {
      setPosterMusicMuted(true);
      setPosterMusicPlaying(false);
      posterSoundtrackEngine.stop();
    } else {
      setPosterMusicMuted(false);
      if (isGlobalMusicPlaying()) pauseGlobalMusic();
      const ok = posterSoundtrackEngine.play(item.soundtrackId);
      setPosterMusicPlaying(ok);
    }
  }, [item?.soundtrackId]);

  const handlePrevItem = useCallback(() => {
    if (activeIndex === null || items.length <= 1) return;
    onNavigate((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  const handleNextItem = useCallback(() => {
    if (activeIndex === null || items.length <= 1) return;
    onNavigate((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onNavigate]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (item.format === "carousel" && item.slides && slideIndex > 0) {
          setSlideIndex((s) => s - 1);
        } else {
          handlePrevItem();
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (
          item.format === "carousel" &&
          item.slides &&
          slideIndex < item.slides.length - 1
        ) {
          setSlideIndex((s) => s + 1);
        } else {
          handleNextItem();
        }
      } else if (e.key === " " && item.format === "reel") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        if (item.format === "reel") {
          toggleMute();
        } else {
          togglePosterMusic();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    item,
    slideIndex,
    onClose,
    handlePrevItem,
    handleNextItem,
    togglePlay,
    toggleMute,
    togglePosterMusic,
  ]);

  const pillarMeta = item
    ? CONTENT_PILLARS.find((p) => p.id === item.pillar)
    : null;
  const trackMeta = item?.soundtrackId ? POSTER_TRACKS[item.soundtrackId] : null;
  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {item && activeIndex !== null && (
        <motion.div
          key="media-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 md:p-8"
          style={{
            background: "rgba(4, 4, 8, 0.92)",
            backdropFilter: "blur(18px)",
            cursor: "auto",
          }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          {/* Main Dialog Shell */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] rounded-[20px] overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] border border-white/[0.1] shadow-[0_32px_120px_rgba(0,0,0,0.85)]"
            style={{ background: "#0A0A12" }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close media viewer"
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-[10px] flex items-center justify-center bg-[#0F0F1C]/90 border border-white/15 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* LEFT: Media Stage */}
            <div className="relative bg-[#050508] flex flex-col items-center justify-center min-h-[340px] lg:max-h-[92vh] p-4 sm:p-6 select-none overflow-hidden">
              {/* Item Prev / Next arrows on stage edges */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevItem}
                    aria-label="Previous piece"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-[10px] bg-black/60 border border-white/15 text-white/80 hover:text-white hover:bg-black/85 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextItem}
                    aria-label="Next piece"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-[10px] bg-black/60 border border-white/15 text-white/80 hover:text-white hover:bg-black/85 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* REEL / VIDEO VIEW (plays its own native audio untouched) */}
              {item.format === "reel" && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                  <video
                    ref={videoRef}
                    key={item.src}
                    src={item.src}
                    poster={item.poster}
                    playsInline
                    loop
                    onClick={togglePlay}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="max-h-[48vh] lg:max-h-[76vh] max-w-full rounded-xl object-contain shadow-2xl cursor-pointer bg-black"
                  />

                  {/* Custom Video Control Bar */}
                  <div className="w-full max-w-md mt-4 px-3.5 py-2.5 rounded-xl bg-[#0F0F1C]/95 border border-white/10 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                    </button>

                    {/* Scrubber */}
                    <div className="flex-1 flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-white/60 w-8 text-right tabular-nums">
                        {formatTime(currentTime)}
                      </span>
                      <input
                        type="range"
                        min={0}
                        max={duration || 1}
                        step={0.05}
                        value={currentTime}
                        onChange={(e) => {
                          const t = parseFloat(e.target.value);
                          if (videoRef.current) videoRef.current.currentTime = t;
                          setCurrentTime(t);
                        }}
                        aria-label="Seek video timeline"
                        className="w-full h-1.5 accent-[#4F46E5] cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #4F46E5 ${progress}%, rgba(255,255,255,0.16) ${progress}%)`,
                        }}
                      />
                      <span className="font-mono text-[10px] text-white/45 w-8 tabular-nums">
                        {formatTime(duration)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5 text-amber-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => videoRef.current?.requestFullscreen?.()}
                      aria-label="Fullscreen video"
                      className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* STATIC POSTER VIEW */}
              {item.format === "poster" && (
                <div className="w-full flex flex-col items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="max-h-[48vh] lg:max-h-[74vh] max-w-full rounded-xl object-contain shadow-2xl"
                  />

                  {/* Instagram-Style Now Playing Song Pill */}
                  {trackMeta && (
                    <button
                      type="button"
                      onClick={togglePosterMusic}
                      aria-label={posterMusicPlaying ? "Mute song" : "Play song"}
                      className="mt-4 inline-flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-[#0F0F1C]/95 border border-white/15 hover:border-white/30 text-white/90 hover:text-white transition-all shadow-lg cursor-pointer max-w-full"
                    >
                      <img
                        src={trackMeta.artwork}
                        alt={trackMeta.title}
                        className={`w-7 h-7 rounded-full object-cover shrink-0 border border-white/20 ${
                          posterMusicPlaying ? "animate-[spin_10s_linear_infinite]" : "opacity-60"
                        }`}
                      />
                      {posterMusicPlaying ? (
                        <>
                          <span className="flex items-end gap-[2px] h-3 shrink-0" aria-hidden>
                            <motion.span
                              animate={{ height: ["35%", "100%", "45%"] }}
                              transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
                              className="w-[2px] rounded-full bg-[#818CF8]"
                            />
                            <motion.span
                              animate={{ height: ["100%", "30%", "85%"] }}
                              transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                              className="w-[2px] rounded-full bg-[#818CF8]"
                            />
                            <motion.span
                              animate={{ height: ["50%", "95%", "30%"] }}
                              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                              className="w-[2px] rounded-full bg-[#818CF8]"
                            />
                          </span>
                          <span className="font-sans text-[12px] font-semibold truncate">
                            {trackMeta.title}{" "}
                            <span className="font-normal text-white/55">· {trackMeta.artist}</span>
                          </span>
                          <Volume2 className="w-3.5 h-3.5 text-[#818CF8] shrink-0" />
                        </>
                      ) : (
                        <>
                          <Music2 className="w-3.5 h-3.5 text-white/55 shrink-0" />
                          <span className="font-sans text-[12px] text-white/65 truncate">
                            {trackMeta.title} · Paused
                          </span>
                          <VolumeX className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {/* MULTI-SLIDE INTERACTIVE CAROUSEL VIEW */}
              {item.format === "carousel" && item.slides && item.slides.length > 0 && (
                <div className="w-full h-full flex flex-col items-center justify-center">
                  <div className="relative flex items-center justify-center">
                    <img
                      key={item.slides[slideIndex].src}
                      src={item.slides[slideIndex].src}
                      alt={`${item.title} — ${item.slides[slideIndex].label}`}
                      className="max-h-[40vh] lg:max-h-[62vh] max-w-full rounded-xl object-contain shadow-2xl"
                    />
                  </div>

                  {/* Slide controls & counter */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((s) =>
                          s > 0 ? s - 1 : item.slides!.length - 1
                        )
                      }
                      className="px-3 py-1.5 rounded-[10px] bg-white/[0.06] border border-white/10 text-white/85 hover:bg-white/15 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      ← Slide
                    </button>
                    <span className="font-mono text-[11px] text-white/75 tracking-wider px-2 tabular-nums">
                      {String(slideIndex + 1).padStart(2, "0")} /{" "}
                      {String(item.slides.length).padStart(2, "0")} ·{" "}
                      <span className="text-white">{item.slides[slideIndex].label}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((s) => (s + 1) % item.slides!.length)
                      }
                      className="px-3 py-1.5 rounded-[10px] bg-white/[0.06] border border-white/10 text-white/85 hover:bg-white/15 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Slide →
                    </button>
                    {trackMeta && (
                      <button
                        type="button"
                        onClick={togglePosterMusic}
                        aria-label={posterMusicPlaying ? "Mute song" : "Play song"}
                        className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-[#0F0F1C] border border-white/15 hover:border-white/30 font-sans text-[11px] font-medium text-white/90 cursor-pointer"
                      >
                        <img
                          src={trackMeta.artwork}
                          alt={trackMeta.title}
                          className={`w-5 h-5 rounded-full object-cover ${
                            posterMusicPlaying ? "animate-[spin_10s_linear_infinite]" : "opacity-60"
                          }`}
                        />
                        {posterMusicPlaying ? (
                          <>
                            <span className="truncate max-w-[160px]">
                              {trackMeta.title} · <span className="text-white/55">{trackMeta.artist}</span>
                            </span>
                            <Volume2 className="w-3.5 h-3.5 text-[#818CF8] shrink-0" />
                          </>
                        ) : (
                          <>
                            <span className="text-white/65">Paused</span>
                            <VolumeX className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Mini Thumbnail Strip */}
                  <div className="mt-3 flex items-center gap-1.5 max-w-full overflow-x-auto pb-1 px-2 no-scrollbar">
                    {item.slides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`View slide ${idx + 1}: ${slide.label}`}
                        className={`shrink-0 w-10 h-12 rounded-md overflow-hidden border transition-all cursor-pointer ${
                          idx === slideIndex
                            ? "border-[#4F46E5] ring-1 ring-[#4F46E5] opacity-100"
                            : "border-white/10 opacity-45 hover:opacity-85"
                        }`}
                      >
                        <img
                          src={slide.src}
                          alt={slide.label}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: Editorial Metadata Rail */}
            <div className="flex flex-col justify-between p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-white/[0.07] lg:overflow-y-auto lg:max-h-[92vh]">
              <div>
                {/* Top Eyebrow Badges */}
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider bg-[#4F46E5]/15 border border-[#4F46E5]/30 text-[#818CF8]">
                    {item.format === "reel" ? (
                      <Film className="w-3 h-3" />
                    ) : item.format === "carousel" ? (
                      <Layers className="w-3 h-3" />
                    ) : (
                      <ImageIcon className="w-3 h-3" />
                    )}
                    {item.format === "reel"
                      ? `Video Reel${item.duration ? ` · ${item.duration}` : ""}`
                      : item.format === "carousel"
                      ? `Carousel · ${item.slides?.length ?? 0} Slides`
                      : "Static Graphic"}
                  </span>
                  <span className="px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-white/65">
                    {item.phase}
                  </span>
                </div>

                {/* Pillar label */}
                {pillarMeta && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 mt-5">
                    {pillarMeta.label}
                  </p>
                )}

                {/* Title */}
                <h3 className="font-display font-bold text-white text-[22px] sm:text-[26px] leading-tight mt-2">
                  {item.title}
                </h3>

                {/* Narrative / Creative Rationale */}
                <p className="font-sans text-[14px] text-white/70 leading-relaxed mt-4">
                  {item.subtitle}
                </p>

                {/* Active slide caption when viewing carousel */}
                {item.format === "carousel" && item.slides?.[slideIndex]?.caption && (
                  <div className="mt-5 p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[#818CF8] mb-1">
                      Slide {slideIndex + 1} · {item.slides[slideIndex].label}
                    </p>
                    <p className="text-[13px] text-white/80 leading-relaxed">
                      {item.slides[slideIndex].caption}
                    </p>
                  </div>
                )}

                {/* Specs Grid */}
                <div className="mt-6 pt-5 border-t border-white/[0.07] grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      Aspect Ratio
                    </p>
                    <p className="font-sans font-semibold text-[13px] text-white mt-1">
                      {item.aspect.replace("/", ":")}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/40">
                      {trackMeta ? "Soundtrack" : "Audio"}
                    </p>
                    <p className="font-sans font-semibold text-[13px] text-white mt-1">
                      {trackMeta ? `${trackMeta.title} — ${trackMeta.artist}` : "Original Video Audio"}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-white/65"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Counter + Keyboard Hint */}
              <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-white/45 font-mono text-[10px] uppercase tracking-wider">
                <span>
                  Asset {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
                <span className="hidden sm:inline">
                  ←/→ Navigate · {item.format === "reel" ? "Space Play · " : ""}M Sound · Esc Close
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
