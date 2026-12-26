"use client";

import { useState } from "react";
import { BookOpen, GitBranch, Table2 } from "lucide-react";
import {
  comparisonRows,
  ctmlPrinciples,
  methodologyPhases,
} from "@/data/project";

type TabKey = "comparison" | "ctml" | "methodology";

export default function ExaminerDetailsSection() {
  const [tab, setTab] = useState<TabKey>("comparison");

  return (
    <section id="examiners" className="border-b border-white/10 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-eraCyan">
              05 // EXAMINER TECHNICAL & ACADEMIC REFERENCE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              Research Gap, CTML Theory & Methodology
            </h2>
            <p className="mt-3 text-zinc-400">
              A concise overview of how the project compares to existing VR racing
              apps, applies Mayer&apos;s Cognitive Theory of Multimedia Learning
              (CTML), and follows the 6-phase Prototyping Model.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-carbon-900 p-1.5">
            <button
              type="button"
              onClick={() => setTab("comparison")}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition ${
                tab === "comparison"
                  ? "bg-f1red text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <Table2 className="h-4 w-4" />
              App Comparison
            </button>
            <button
              type="button"
              onClick={() => setTab("ctml")}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition ${
                tab === "ctml"
                  ? "bg-f1red text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              CTML Framework
            </button>
            <button
              type="button"
              onClick={() => setTab("methodology")}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition ${
                tab === "methodology"
                  ? "bg-f1red text-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              <GitBranch className="h-4 w-4" />
              Prototyping Model
            </button>
          </div>
        </div>

        <div className="telemetry-panel mt-8 rounded-2xl p-6 sm:p-8">
          {tab === "comparison" && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    <th className="py-3 pr-4">Feature</th>
                    <th className="px-4 py-3">F1 Racing VR</th>
                    <th className="px-4 py-3">Assetto Corsa</th>
                    <th className="px-4 py-3">Project CARS</th>
                    <th className="rounded-t-lg bg-f1red/15 px-4 py-3 text-red-300">
                      Proposed F1 VR Museum
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-4 pr-4 font-display font-bold text-white">
                        {row.feature}
                      </td>
                      <td className="px-4 py-4 text-zinc-400">{row.f1RacingVr}</td>
                      <td className="px-4 py-4 text-zinc-400">{row.assettoCorsa}</td>
                      <td className="px-4 py-4 text-zinc-400">{row.projectCars}</td>
                      <td className="bg-f1red/10 px-4 py-4 font-medium text-white">
                        {row.proposed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "ctml" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {ctmlPrinciples.map((item) => (
                <div
                  key={item.element}
                  className="rounded-xl border border-white/10 bg-carbon-900/90 p-5"
                >
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-eraCyan">
                    CTML // IMMERSION
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                    {item.element}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {item.implementation}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === "methodology" && (
            <div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {methodologyPhases.map((m) => (
                  <div
                    key={m.phase}
                    className="rounded-xl border border-white/10 bg-carbon-900/90 p-5"
                  >
                    <span className="font-mono text-xs font-bold text-eraGold">
                      PHASE {m.phase}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                      {m.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                <span className="font-mono text-xs text-zinc-400">
                  DEVELOPMENT STACK:
                </span>
                {[
                  "Unity 6 (URP)",
                  "OpenXR & XR Interaction Toolkit",
                  "Blender 3D",
                  "C# (VS Code)",
                  "Mixamo NPC",
                  "Meta Quest 3",
                ].map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-carbon-950 px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
