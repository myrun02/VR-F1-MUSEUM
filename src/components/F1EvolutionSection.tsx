"use client";

import { useRef, useState } from "react";
import { Pause, Play, Shield, Volume2, Wind } from "lucide-react";
import { f1Eras, galleryShowcase } from "@/data/project";
import { TelemetryReveal } from "@/components/TelemetryMotion";

export default function F1EvolutionSection() {
  const [selectedEraId, setSelectedEraId] = useState<"1950" | "1990" | "2025">("2025");
  const [playingEra, setPlayingEra] = useState<string | null>(null);
  const [galleryTab, setGalleryTab] = useState<"circuits" | "champions" | "cars">("circuits");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeEra = f1Eras.find((e) => e.id === selectedEraId) ?? f1Eras[2];

  const handleToggleAudio = (eraId: string, audioPath: string) => {
    if (playingEra === eraId && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlayingEra(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }

    const audio = new Audio(audioPath);
    audioRef.current = audio;
    setPlayingEra(eraId);
    audio.play().catch(() => setPlayingEra(null));
    audio.onended = () => setPlayingEra(null);
  };

  return (
    <section id="f1-evolution" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-eraGold">
            03 // DISCOVER FORMULA 1 ENGINEERING
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
            75 Years of Speed: 1950 · 1990 · 2025
          </h2>
          <p className="mt-3 text-zinc-400">
            Switch between the three Formula 1 eras featured in our VR Museum,
            compare their iconic machines, and tap to hear each era&apos;s authentic
            engine sound!
          </p>
        </div>

        {/* Era Selector Tabs (Matched to Unity Workshop Gold / Red / Cyan cards) */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {f1Eras.map((era) => {
            const isActive = era.id === selectedEraId;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setSelectedEraId(era.id)}
                style={{
                  borderColor: isActive ? era.accentHex : "rgba(255,255,255,0.1)",
                }}
                className={`rounded-2xl border p-4 text-left transition ${
                  isActive
                    ? "bg-carbon-800 shadow-lg"
                    : "bg-carbon-900/60 hover:bg-carbon-800/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-bold ${era.accentClass}`}>
                    {era.code}
                  </span>
                  {isActive && (
                    <span
                      style={{ backgroundColor: era.accentHex }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                  )}
                </div>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  {era.name}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">{era.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Era Telemetry Card */}
        <div className="telemetry-panel mt-6 rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span
                className={`inline-block rounded-full border px-3 py-1 font-mono text-xs font-semibold ${activeEra.badgeClass}`}
              >
                {activeEra.code}
              </span>
              <h3 className="mt-3 font-display text-3xl font-bold text-white">
                {activeEra.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {activeEra.summary}
              </p>

              {/* Engine Sound Preview */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-carbon-950 p-4">
                <div className="flex items-center gap-3">
                  <div
                    style={{ backgroundColor: `${activeEra.accentHex}22` }}
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                  >
                    <Volume2
                      className="h-5 w-5"
                      style={{ color: activeEra.accentHex }}
                    />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      AUTHENTIC VR ENGINE AUDIO
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {activeEra.audioLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleToggleAudio(activeEra.id, activeEra.audioPath)
                  }
                  style={{ backgroundColor: activeEra.accentHex }}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-bold text-carbon-950 transition hover:opacity-90"
                >
                  {playingEra === activeEra.id ? (
                    <>
                      <Pause className="h-4 w-4" /> STOP ENGINE
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" /> HEAR ENGINE
                    </>
                  )}
                </button>
              </div>

              {/* Key Tech Highlights */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {activeEra.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-white/10 bg-carbon-900/90 p-3.5"
                  >
                    <p className="font-mono text-[10px] text-zinc-500">{h.label}</p>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      {h.value}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{h.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2 Featured Cars + Breakthroughs */}
            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {activeEra.cars.map((car) => (
                  <div
                    key={car.name}
                    className="overflow-hidden rounded-xl border border-white/10 bg-carbon-950"
                  >
                    <img
                      src={car.image}
                      alt={car.name}
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <div className="p-3.5">
                      <p className="font-display text-base font-bold text-white">
                        {car.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-400">
                        {car.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-3">
                {activeEra.engineeringBreakthroughs.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-carbon-900/80 p-4"
                  >
                    <h4 className={`font-display text-base font-bold ${activeEra.accentClass}`}>
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Lobby Interactive Booths Preview: Wind Tunnel & F1 Heritage Gallery */}
        <TelemetryReveal delay={0.1}>
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="telemetry-panel rounded-2xl p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-eraCyan">
              <Wind className="h-5 w-5" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest">
                LOBBY BOOTH · AERO & SAFETY
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              Mini Wind Tunnel & Safety Evolution
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Inside the VR Lobby, switch between 1990 wing aerodynamics and 2025
              ground-effect Venturi airflow, open the DRS flap to watch streamlines
              shift in real time, and inspect 3D safety milestones:
            </p>
            <img
              src="/media/ui/aero-blueprint.png"
              alt="Formula 1 Aerodynamics Blueprint"
              className="mt-4 w-full rounded-xl border border-white/10 object-cover"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {["HANS Device", "Carbon Survival Pod", "Titanium Halo", "DRS Airflow"].map(
                (prop) => (
                  <span
                    key={prop}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-carbon-950 px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    <Shield className="h-3.5 w-3.5 text-eraCyan" />
                    {prop}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="telemetry-panel rounded-2xl p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-f1red">
                  LOBBY BOOTH · F1 GALLERY PREVIEW
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  Legends, Circuits & Championship Cars
                </h3>
              </div>

              <div className="flex rounded-xl border border-white/10 bg-carbon-950 p-1">
                {(["circuits", "champions", "cars"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setGalleryTab(tab)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs uppercase transition ${
                      galleryTab === tab
                        ? "bg-f1red text-white"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {galleryShowcase[galleryTab].map((item) => (
                <div
                  key={item.name}
                  className="overflow-hidden rounded-xl border border-white/10 bg-carbon-950"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="font-display text-base font-bold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-400">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </TelemetryReveal>
      </div>
    </section>
  );
}
