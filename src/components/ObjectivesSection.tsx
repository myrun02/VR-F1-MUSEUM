"use client";

import { AlertTriangle, CheckCircle2, Layers } from "lucide-react";
import { problemStatements, projectObjectives } from "@/data/project";
import { TelemetryReveal } from "@/components/TelemetryMotion";

export default function ObjectivesSection() {
  return (
    <section id="objectives" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-f1red">
            01 // PROJECT PURPOSE & ACADEMIC FOUNDATION
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
            Why Build a VR Formula 1 Engineering Museum?
          </h2>
          <p className="mt-3 text-zinc-400">
            Designed for engineering students, automotive learners, educators, and
            motorsport fans — transforming passive 2D theory into hands-on 1:1
            spatial exploration inside Meta Quest 3.
          </p>
        </div>

        {/* Problem Statements */}
        <TelemetryReveal delay={0.08}>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {problemStatements.map((item) => (
              <div
                key={item.code}
                className="telemetry-panel rounded-2xl p-6 transition hover:border-f1red/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-f1red/15 text-f1red">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-red-400">{item.code}</span>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </TelemetryReveal>

        {/* 3 Project Objectives */}
        <TelemetryReveal delay={0.14}>
          <div className="mt-12">
          <div className="mb-5 flex items-center gap-2">
            <Layers className="h-5 w-5 text-eraCyan" />
            <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
              Core Project Objectives
            </h3>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {projectObjectives.map((obj, idx) => (
              <div
                key={obj.code}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-carbon-800/80 p-6 transition hover:border-white/25"
              >
                <div
                  className={`absolute left-0 top-0 h-1 w-full ${
                    idx === 0
                      ? "bg-eraGold"
                      : idx === 1
                      ? "bg-f1red"
                      : "bg-eraCyan"
                  }`}
                />
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs font-bold text-zinc-200">
                    {obj.code}
                  </span>
                  <CheckCircle2 className="h-5 w-5 text-telemetryGreen" />
                </div>

                <h4 className="mt-4 font-display text-xl font-bold text-white">
                  {obj.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {obj.description}
                </p>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                    IMPLEMENTED DELIVERABLE
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-200">
                    {obj.deliverable}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        </TelemetryReveal>
      </div>
    </section>
  );
}
