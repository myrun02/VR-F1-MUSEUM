"use client";

import { Compass, ShieldCheck, Sparkles } from "lucide-react";
import { demoJourney, vrControls } from "@/data/project";
import { TelemetryReveal } from "@/components/TelemetryMotion";

export default function DemoGuideSection() {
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

        {/* 5-Step Booth Walkthrough */}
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
