"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Film,
  Image as ImageIcon,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { demoJourney, vrControls } from "@/data/project";
import { TelemetryReveal } from "@/components/TelemetryMotion";

function getYouTubeEmbedUrl(url: string): string | null {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return null;
  }
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "").trim();
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        return url;
      }
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export default function DemoGuideSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoStatus, setVideoStatus] = useState<
    "checking" | "ready" | "missing"
  >("checking");
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const activeItem = demoJourney[activeIndex] ?? demoJourney[0];
  const youtubeEmbedUrl = getYouTubeEmbedUrl(activeItem.videoSrc);

  useEffect(() => {
    setIsPlaying(false);
    if (youtubeEmbedUrl) {
      setVideoStatus("ready");
      return;
    }
    setVideoStatus("checking");
    const videoEl = videoRef.current;
    if (videoEl) {
      if (videoEl.error) {
        setVideoStatus("missing");
      } else if (videoEl.readyState >= 1) {
        setVideoStatus("ready");
      }
    }
  }, [activeItem.videoSrc, youtubeEmbedUrl]);

  const handleSelectStep = (index: number, scrollOnMobile = false) => {
    setActiveIndex(index);
    if (
      scrollOnMobile &&
      typeof window !== "undefined" &&
      window.innerWidth < 1024 &&
      playerContainerRef.current
    ) {
      playerContainerRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  const handlePlayClick = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.play().catch(() => {
      setIsPlaying(false);
    });
  };

  return (
    <section
      id="demo-guide"
      className="border-b border-white/10 bg-carbon-950/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-eraCyan">
              02 // VISITOR QUICK-START GUIDE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              How to Try the Meta Quest 3 VR Demo
            </h2>
            <p className="mt-3 text-zinc-400">
              First time in VR? No problem! Review these 6 controller actions before
              putting on the headset — the experience is calm, room-scale, and
              designed to prevent motion sickness.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-telemetryGreen/30 bg-telemetryGreen/10 px-4 py-2 font-mono text-xs text-green-300">
            <ShieldCheck className="h-4 w-4" />
            COMFORT MODE: SNAP TURN + LEFT/RIGHT HAND SUPPORT
          </div>
        </div>

        {/* Controller Cheat Sheet */}
        <TelemetryReveal delay={0.08}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vrControls.map((ctrl) => (
              <div
                key={ctrl.name}
                className="telemetry-panel flex gap-4 rounded-2xl p-5 transition hover:border-eraCyan/40"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-carbon-950 p-2">
                  {ctrl.icon ? (
                    <img
                      src={ctrl.icon}
                      alt={ctrl.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="font-mono text-sm font-bold text-eraCyan">
                      {ctrl.name.startsWith("B") ? "B" : "A+X"}
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-white">
                      {ctrl.name}
                    </h3>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-eraCyan">
                      {ctrl.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {ctrl.action}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </TelemetryReveal>

        {/* 5-Step Booth Walkthrough + Interactive Video Showcase */}
        <TelemetryReveal delay={0.14}>
          <div className="mt-12 rounded-2xl border border-white/10 bg-carbon-800/60 p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Compass className="h-5 w-5 text-f1red" />
                  <h3 className="font-display text-2xl font-bold uppercase text-white">
                    5-Step Booth Experience Roadmap
                  </h3>
                </div>
                <p className="mt-1 text-sm text-zinc-400">
                  Select any of the 5 demo stages to watch its VR walkthrough preview.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-eraGold" />
                RECOMMENDED DEMO TIME: ~8–10 MINUTES
              </span>
            </div>

            {/* Mobile Quick-Step Selector Pills */}
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {demoJourney.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    className={`shrink-0 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition ${
                      isSelected
                        ? "border-f1red bg-f1red text-white shadow-md shadow-f1red/25"
                        : "border-white/10 bg-carbon-900/90 text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    STEP {item.step}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid items-start gap-6 lg:mt-6 lg:grid-cols-12">
              {/* Left Sidebar: 5 Interactive Demo Cards */}
              <div className="order-2 space-y-3 lg:order-1 lg:col-span-5">
                {demoJourney.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => handleSelectStep(idx, true)}
                      className={`group w-full rounded-xl border p-4 text-left transition ${
                        isSelected
                          ? "border-f1red bg-carbon-900 shadow-lg shadow-f1red/15"
                          : "border-white/10 bg-carbon-900/60 hover:border-white/25 hover:bg-carbon-900/90"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                              isSelected
                                ? "bg-f1red text-white"
                                : "bg-white/10 text-f1red group-hover:bg-f1red/20"
                            }`}
                          >
                            {item.step}
                          </span>
                          <span className="font-display text-base font-bold text-white">
                            {item.scene}
                          </span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                          <Clock className="h-3 w-3 text-eraCyan" />
                          {item.duration}
                        </span>
                      </div>

                      <p className="mt-2 font-mono text-[11px] text-eraCyan/90">
                        {item.highlight}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold ${
                            isSelected
                              ? "text-f1red"
                              : "text-zinc-400 group-hover:text-zinc-200"
                          }`}
                        >
                          <Play className="h-3 w-3 fill-current" />
                          {isSelected ? "SELECTED DEMO STAGE" : "WATCH DEMO CLIP"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Panel: Large 16:9 Video Showcase + Active Step Description */}
              <div
                ref={playerContainerRef}
                className="telemetry-panel order-1 rounded-2xl p-4 sm:p-6 lg:order-2 lg:col-span-7"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-f1red px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                      STEP {activeItem.step} / 05
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      DURATION: {activeItem.duration.toUpperCase()}
                    </span>
                  </div>

                  {videoStatus === "ready" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-telemetryGreen/40 bg-telemetryGreen/10 px-3 py-0.5 font-mono text-[11px] text-green-300">
                      <Film className="h-3.5 w-3.5" />
                      VR DEMO VIDEO
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-eraCyan/30 bg-eraCyan/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
                      <ImageIcon className="h-3.5 w-3.5" />
                      VR SCENE PREVIEW
                    </span>
                  )}
                </div>

                {/* 16:9 Media Stage */}
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-carbon-950">
                  {youtubeEmbedUrl ? (
                    <iframe
                      key={youtubeEmbedUrl}
                      src={youtubeEmbedUrl}
                      title={`${activeItem.scene} VR Demo`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <>
                      {/* Fallback / Poster Image (shown while checking or if MP4 file is not added yet) */}
                      {videoStatus !== "ready" && (
                        <div className="relative h-full w-full">
                          <img
                            src={activeItem.poster}
                            alt={activeItem.scene}
                            className="h-full w-full object-cover"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-950/85 via-transparent to-carbon-950/20" />
                          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="rounded-lg border border-white/15 bg-carbon-950/85 px-3 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
                              {activeItem.highlight}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Native HTML5 Video Player (revealed automatically once step-0X.mp4 is present) */}
                      {videoStatus !== "missing" && (
                        <video
                          ref={videoRef}
                          key={activeItem.videoSrc}
                          src={activeItem.videoSrc}
                          poster={activeItem.poster}
                          controls={videoStatus === "ready" && isPlaying}
                          playsInline
                          preload="metadata"
                          onLoadedMetadata={() => setVideoStatus("ready")}
                          onCanPlay={() => setVideoStatus("ready")}
                          onPlay={() => setIsPlaying(true)}
                          onPause={() => setIsPlaying(false)}
                          onEnded={() => setIsPlaying(false)}
                          onError={() => setVideoStatus("missing")}
                          className={`h-full w-full object-cover ${
                            videoStatus === "ready"
                              ? "opacity-100"
                              : "pointer-events-none absolute inset-0 opacity-0"
                          }`}
                        />
                      )}

                      {/* Custom Big Play Overlay before playback starts */}
                      {videoStatus === "ready" && !isPlaying && (
                        <button
                          type="button"
                          onClick={handlePlayClick}
                          aria-label={`Play ${activeItem.scene} demo video`}
                          className="group absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition hover:bg-black/25"
                        >
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-f1red text-white shadow-[0_0_30px_rgba(225,6,0,0.65)] transition duration-200 group-hover:scale-110">
                            <Play className="ml-1 h-7 w-7 fill-current" />
                          </span>
                          <span className="mt-3 rounded-full border border-white/15 bg-carbon-950/85 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
                            PLAY STEP {activeItem.step} DEMO
                          </span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                {/* Active Step Details & Prev/Next Controls */}
                <div className="mt-5">
                  <h4 className="font-display text-2xl font-bold text-white">
                    {activeItem.scene}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-eraCyan">
                    {activeItem.highlight}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {activeItem.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectStep(
                        (activeIndex - 1 + demoJourney.length) %
                          demoJourney.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-carbon-900 px-3.5 py-2 font-mono text-xs font-semibold text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    PREV STEP
                  </button>

                  <div className="flex items-center gap-1.5">
                    {demoJourney.map((item, idx) => (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        aria-label={`Go to Step ${item.step}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-6 bg-f1red"
                            : "w-2 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectStep((activeIndex + 1) % demoJourney.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-carbon-900 px-3.5 py-2 font-mono text-xs font-semibold text-zinc-300 transition hover:border-white/25 hover:text-white"
                  >
                    NEXT STEP
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </TelemetryReveal>
      </div>
    </section>
  );
}
