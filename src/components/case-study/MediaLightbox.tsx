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

  useEffect(() => {
    setSlideIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
    setIsMuted(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) {
      posterSoundtrackEngine.stop();
      setPosterMusicPlaying(false);
      return;
    }

    if (item.format === "reel" || !item.soundtrackId) {
      posterSoundtrackEngine.stop(true);
      if (item.format === "reel") pauseGlobalMusic();
      setPosterMusicPlaying(false);
      return;
    }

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

  useEffect(() => {
    return () => {
      posterSoundtrackEngine.stop(true);
    };
  }, []);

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
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 md:p-8"
          style={{
            background: "rgba(15, 23, 42, 0.72)",
            backdropFilter: "blur(16px)",
          }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          {/* Dialog Shell: Crisp White Editorial Rail + High-Contrast Cinema Stage */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] rounded-[20px] overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] border border-slate-200/90 shadow-[0_32px_100px_rgba(15,23,42,0.35)] bg-white"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close media viewer"
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-[10px] flex items-center justify-center bg-white/95 border border-slate-200 text-slate-700 hover:text-slate-950 hover:bg-slate-100 shadow-sm transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* LEFT: Cinema Media Stage */}
            <div className="relative bg-slate-950 flex flex-col items-center justify-center min-h-[340px] lg:max-h-[92vh] p-4 sm:p-6 select-none overflow-hidden">
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevItem}
                    aria-label="Previous piece"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-[10px] bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextItem}
                    aria-label="Next piece"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-[10px] bg-white/15 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* REEL */}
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
                    className="max-h-[48vh] lg:max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl cursor-pointer bg-black"
                  />

                  <div className="w-full max-w-md mt-4 px-3.5 py-2.5 rounded-xl bg-slate-900/95 border border-white/15 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                    </button>

                    <div className="flex-1 flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-white/75 w-8 text-right tabular-nums">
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
                        className="w-full h-1.5 accent-indigo-500 cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #6366F1 ${progress}%, rgba(255,255,255,0.2) ${progress}%)`,
                        }}
                      />
                      <span className="font-mono text-[10px] text-white/55 w-8 tabular-nums">
                        {formatTime(duration)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5 text-amber-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => videoRef.current?.requestFullscreen?.()}
                      aria-label="Fullscreen video"
                      className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white/85 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* POSTER */}
              {item.format === "poster" && (
                <div className="w-full flex flex-col items-center justify-center">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="max-h-[48vh] lg:max-h-[73vh] max-w-full rounded-xl object-contain shadow-2xl"
                  />

                  {trackMeta && (
                    <button
                      type="button"
                      onClick={togglePosterMusic}
                      aria-label={posterMusicPlaying ? "Mute song" : "Play song"}
                      className="mt-4 inline-flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all shadow-lg cursor-pointer max-w-full"
                    >
                      <img
                        src={trackMeta.artwork}
                        alt={trackMeta.title}
                        className={`w-7 h-7 rounded-full object-cover shrink-0 border border-white/30 ${
                          posterMusicPlaying ? "animate-[spin_10s_linear_infinite]" : "opacity-60"
                        }`}
                      />
                      {posterMusicPlaying ? (
                        <>
                          <span className="flex items-end gap-[2px] h-3 shrink-0" aria-hidden>
                            <motion.span
                              animate={{ height: ["35%", "100%", "45%"] }}
                              transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
                              className="w-[2px] rounded-full bg-cyan-300"
                            />
                            <motion.span
                              animate={{ height: ["100%", "30%", "85%"] }}
                              transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                              className="w-[2px] rounded-full bg-cyan-300"
                            />
                            <motion.span
                              animate={{ height: ["50%", "95%", "30%"] }}
                              transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                              className="w-[2px] rounded-full bg-cyan-300"
                            />
                          </span>
                          <span className="font-sans text-[12px] font-semibold truncate">
                            {trackMeta.title}{" "}
                            <span className="font-normal text-white/70">· {trackMeta.artist}</span>
                          </span>
                          <Volume2 className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                        </>
                      ) : (
                        <>
                          <Music2 className="w-3.5 h-3.5 text-white/70 shrink-0" />
                          <span className="font-sans text-[12px] text-white/80 truncate">
                            {trackMeta.title} · Paused
                          </span>
                          <VolumeX className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              {/* CAROUSEL */}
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

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((s) => (s > 0 ? s - 1 : item.slides!.length - 1))
                      }
                      className="px-3 py-1.5 rounded-[10px] bg-white/12 border border-white/20 text-white hover:bg-white/20 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      ← Slide
                    </button>
                    <span className="font-mono text-[11px] text-white/80 tracking-wider px-2 tabular-nums">
                      {String(slideIndex + 1).padStart(2, "0")} /{" "}
                      {String(item.slides.length).padStart(2, "0")} ·{" "}
                      <span className="text-white font-semibold">{item.slides[slideIndex].label}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((s) => (s + 1) % item.slides!.length)}
                      className="px-3 py-1.5 rounded-[10px] bg-white/12 border border-white/20 text-white hover:bg-white/20 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Slide →
                    </button>
                    {trackMeta && (
                      <button
                        type="button"
                        onClick={togglePosterMusic}
                        aria-label={posterMusicPlaying ? "Mute song" : "Play song"}
                        className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 font-sans text-[11px] font-medium text-white cursor-pointer"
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
                              {trackMeta.title} · <span className="text-white/70">{trackMeta.artist}</span>
                            </span>
                            <Volume2 className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                          </>
                        ) : (
                          <>
                            <span className="text-white/75">Paused</span>
                            <VolumeX className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 max-w-full overflow-x-auto pb-1 px-2 no-scrollbar">
                    {item.slides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`View slide ${idx + 1}: ${slide.label}`}
                        className={`shrink-0 w-10 h-12 rounded-md overflow-hidden border transition-all cursor-pointer ${
                          idx === slideIndex
                            ? "border-cyan-400 ring-1 ring-cyan-400 opacity-100"
                            : "border-white/20 opacity-50 hover:opacity-90"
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

            {/* RIGHT: Clean Light Editorial Metadata Rail */}
            <div className="flex flex-col justify-between p-6 sm:p-8 bg-white border-t lg:border-t-0 lg:border-l border-slate-200/80 lg:overflow-y-auto lg:max-h-[92vh]">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider text-white font-semibold"
                    style={{ background: "linear-gradient(135deg, #4F46E5, #06B6D4)" }}
                  >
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
                  <span className="px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider bg-slate-100 border border-slate-200 text-slate-600 font-medium">
                    {item.phase}
                  </span>
                </div>

                {pillarMeta && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-600 font-semibold mt-5">
                    {pillarMeta.label}
                  </p>
                )}

                <h3 className="font-display font-bold text-slate-900 text-[22px] sm:text-[26px] leading-tight mt-2">
                  {item.title}
                </h3>

                <p className="font-sans text-[14px] text-slate-600 leading-relaxed mt-4">
                  {item.subtitle}
                </p>

                {item.format === "carousel" && item.slides?.[slideIndex]?.caption && (
                  <div className="mt-5 p-4 rounded-xl bg-indigo-50/70 border border-indigo-100">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-indigo-700 font-semibold mb-1">
                      Slide {slideIndex + 1} · {item.slides[slideIndex].label}
                    </p>
                    <p className="text-[13px] text-slate-700 leading-relaxed">
                      {item.slides[slideIndex].caption}
                    </p>
                  </div>
                )}

                <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Aspect Ratio
                    </p>
                    <p className="font-sans font-semibold text-[13px] text-slate-900 mt-1">
                      {item.aspect.replace("/", ":")}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {trackMeta ? "Soundtrack" : "Audio"}
                    </p>
                    <p className="font-sans font-semibold text-[13px] text-slate-900 mt-1">
                      {trackMeta ? `${trackMeta.title} — ${trackMeta.artist}` : "Original Video Audio"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-slate-400 font-mono text-[10px] uppercase tracking-wider">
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
