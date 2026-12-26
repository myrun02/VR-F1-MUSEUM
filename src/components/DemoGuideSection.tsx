"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Film,
  Gamepad2,
  Lightbulb,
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

  const activeControl = vrControls[activeIndex] ?? vrControls[0];
  const youtubeEmbedUrl = getYouTubeEmbedUrl(activeControl.videoSrc);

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
  }, [activeControl.videoSrc, youtubeEmbedUrl]);

  const handleSelectControl = (index: number, scrollOnMobile = false) => {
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
              First time in VR? No problem! Select any of these 6 controller actions
              to watch how it works before putting on the headset — the experience
              is calm, room-scale, and designed to prevent motion sickness.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-telemetryGreen/30 bg-telemetryGreen/10 px-4 py-2 font-mono text-xs text-green-300">
            <ShieldCheck className="h-4 w-4" />
            COMFORT MODE: SNAP TURN + LEFT/RIGHT HAND SUPPORT
          </div>
        </div>

        {/* 6 Meta Quest 3 Controller Cards + Interactive Tutorial Video Player */}
        <TelemetryReveal delay={0.08}>
          {/* Mobile Quick-Control Pills */}
          <div className="mt-8 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {vrControls.map((ctrl, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={ctrl.name}
                  type="button"
                  onClick={() => handleSelectControl(idx)}
                  className={`shrink-0 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold transition ${
                    isSelected
                      ? "border-eraCyan bg-eraCyan/20 text-white shadow-md shadow-eraCyan/15"
                      : "border-white/10 bg-carbon-900/90 text-zinc-300 hover:border-white/25"
                  }`}
                >
                  {ctrl.step} · {ctrl.name}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid items-start gap-6 lg:mt-10 lg:grid-cols-12">
            {/* Left Side: 6 Interactive Controller Cards (2x3 Grid) */}
            <div className="order-2 grid gap-3.5 sm:grid-cols-2 lg:order-1 lg:col-span-6">
              {vrControls.map((ctrl, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={ctrl.name}
                    type="button"
                    onClick={() => handleSelectControl(idx, true)}
                    className={`group telemetry-panel flex flex-col justify-between rounded-2xl p-4 text-left transition ${
                      isSelected
                        ? "!border-eraCyan bg-carbon-800 shadow-lg shadow-eraCyan/15 ring-1 ring-eraCyan/40"
                        : "hover:border-eraCyan/40"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-carbon-950 p-2">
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

                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
                            isSelected
                              ? "bg-eraCyan text-carbon-950"
                              : "bg-white/10 text-zinc-400"
                          }`}
                        >
                          CTRL {ctrl.step}
                        </span>
                      </div>

                      <div className="mt-3">
                        <h3 className="font-display text-lg font-bold text-white">
                          {ctrl.name}
                        </h3>
                        <span className="mt-1 inline-block rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-wider text-eraCyan">
                          {ctrl.badge}
                        </span>
                      </div>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-300">
                        {ctrl.action}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
                      <Play
                        className={`h-3 w-3 fill-current ${
                          isSelected
                            ? "text-eraCyan"
                            : "text-zinc-400 group-hover:text-eraCyan"
                        }`}
                      />
                      <span
                        className={`font-mono text-[11px] font-semibold ${
                          isSelected
                            ? "text-eraCyan"
                            : "text-zinc-400 group-hover:text-zinc-200"
                        }`}
                      >
                        {isSelected ? "SELECTED TUTORIAL" : "WATCH HOW TO USE"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Side: Large 16:9 First-Time VR Controller Video Showcase */}
            <div
              ref={playerContainerRef}
              className="telemetry-panel order-1 rounded-2xl p-4 sm:p-6 lg:order-2 lg:col-span-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-eraCyan px-2.5 py-0.5 font-mono text-xs font-bold text-carbon-950">
                    CONTROL {activeControl.step} / 06
                  </span>
                  <span className="font-mono text-xs text-zinc-300">
                    {activeControl.hand}
                  </span>
                </div>

                {videoStatus === "ready" ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-telemetryGreen/40 bg-telemetryGreen/10 px-3 py-0.5 font-mono text-[11px] text-green-300">
                    <Film className="h-3.5 w-3.5" />
                    VR TUTORIAL VIDEO
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-eraCyan/30 bg-eraCyan/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
                    <Gamepad2 className="h-3.5 w-3.5" />
                    CONTROLLER GUIDE
                  </span>
                )}
              </div>

              {/* 16:9 Video / Visual Controller Guide Stage */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-carbon-950">
                {youtubeEmbedUrl ? (
                  <iframe
                    key={youtubeEmbedUrl}
                    src={youtubeEmbedUrl}
                    title={`${activeControl.name} VR Control Tutorial`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <>
                    {/* Visual Controller HUD Fallback (shown until control-0X.mp4 is added) */}
                    {videoStatus !== "ready" && (
                      <div className="relative h-full w-full">
                        <img
                          src={activeControl.poster}
                          alt={activeControl.name}
                          className="h-full w-full object-cover opacity-55"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/45 to-carbon-950/30" />

                        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-eraCyan/50 bg-carbon-950/90 p-3.5 shadow-[0_0_30px_rgba(6,182,212,0.25)] backdrop-blur-md">
                            {activeControl.icon ? (
                              <img
                                src={activeControl.icon}
                                alt={activeControl.name}
                                className="h-full w-full object-contain"
                              />
                            ) : (
                              <span className="font-mono text-2xl font-bold text-eraCyan">
                                {activeControl.name.startsWith("B")
                                  ? "B"
                                  : "A+X"}
                              </span>
                            )}
                          </div>
                          <span className="mt-3 rounded-full border border-eraCyan/40 bg-carbon-950/85 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-cyan-300 backdrop-blur-sm">
                            {activeControl.badge}
                          </span>
                          <p className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                            {activeControl.name}
                          </p>
                          <p className="font-mono text-[11px] text-zinc-300">
                            {activeControl.hand}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Native HTML5 Video Player (revealed automatically once control-0X.mp4 exists) */}
                    {videoStatus !== "missing" && (
                      <video
                        ref={videoRef}
                        key={activeControl.videoSrc}
                        src={activeControl.videoSrc}
                        poster={activeControl.poster}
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

                    {/* Custom Play Overlay before playback starts */}
                    {videoStatus === "ready" && !isPlaying && (
                      <button
                        type="button"
                        onClick={handlePlayClick}
                        aria-label={`Play ${activeControl.name} tutorial video`}
                        className="group absolute inset-0 flex flex-col items-center justify-center bg-black/40 transition hover:bg-black/25"
                      >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-f1red text-white shadow-[0_0_30px_rgba(225,6,0,0.65)] transition duration-200 group-hover:scale-110">
                          <Play className="ml-1 h-7 w-7 fill-current" />
                        </span>
                        <span className="mt-3 rounded-full border border-white/15 bg-carbon-950/85 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
                          WATCH {activeControl.name.toUpperCase()} DEMO
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Active Control Details + Beginner Tip */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeControl.name}
                  </h3>
                  <span className="rounded bg-eraCyan/15 px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wider text-eraCyan">
                    {activeControl.badge}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {activeControl.action}
                </p>

                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-eraCyan/25 bg-eraCyan/10 p-3.5">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-eraCyan" />
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-eraCyan">
                      FIRST-TIME VR TIP
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-200">
                      {activeControl.beginnerTip}
                    </p>
                  </div>
                </div>
              </div>

              {/* Prev / Next Control Navigation */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectControl(
                      (activeIndex - 1 + vrControls.length) % vrControls.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-carbon-900 px-3.5 py-2 font-mono text-xs font-semibold text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  PREV
                </button>

                <div className="flex items-center gap-1.5">
                  {vrControls.map((ctrl, idx) => (
                    <button
                      key={ctrl.name}
                      type="button"
                      onClick={() => handleSelectControl(idx)}
                      aria-label={`Select ${ctrl.name}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-6 bg-eraCyan"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectControl((activeIndex + 1) % vrControls.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-carbon-900 px-3.5 py-2 font-mono text-xs font-semibold text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  NEXT
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </TelemetryReveal>

        {/* Restored 5-Step Booth Walkthrough */}
        <TelemetryReveal delay={0.14}>
          <div className="mt-12 rounded-2xl border border-white/10 bg-carbon-800/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-f1red" />
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  5-Step Booth Experience Roadmap
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 text-eraGold" />
                RECOMMENDED DEMO TIME: ~8–10 MINUTES
              </span>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-5">
              {demoJourney.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-xl border border-white/10 bg-carbon-900/90 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-bold text-f1red">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {item.duration}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-bold text-white">
                    {item.scene}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </TelemetryReveal>
      </div>
    </section>
  );
}
