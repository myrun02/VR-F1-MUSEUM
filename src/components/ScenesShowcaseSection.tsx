"use client";

import { useState } from "react";
import { Box, Check, Cpu } from "lucide-react";
import { unityScenes } from "@/data/project";

export default function ScenesShowcaseSection() {
  const [activeId, setActiveId] = useState(unityScenes[1].id);
  const activeScene =
    unityScenes.find((s) => s.id === activeId) ?? unityScenes[0];

  return (
    <section
      id="scenes"
      className="border-b border-white/10 bg-carbon-950/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-f1red">
            04 // INSIDE THE UNITY 6 VR APPLICATION
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
            4 Connected Interactive VR Scenes
          </h2>
          <p className="mt-3 text-zinc-400">
            Every scene shares a unified OpenXR XR Origin rig, world-space
            TextMeshPro UI, and persistent VR Comfort Settings for smooth standalone
            performance on Meta Quest 3.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Scene Selector Sidebar */}
          <div className="space-y-3 lg:col-span-4">
            {unityScenes.map((scene) => {
              const isSelected = scene.id === activeId;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveId(scene.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-f1red bg-carbon-800 shadow-lg shadow-f1red/10"
                      : "border-white/10 bg-carbon-900/70 hover:border-white/25 hover:bg-carbon-800/60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-eraCyan">
                      {scene.sceneName}
                    </span>
                    <Box
                      className={`h-4 w-4 ${
                        isSelected ? "text-f1red" : "text-zinc-500"
                      }`}
                    />
                  </div>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    {scene.name}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Scene Detail Panel */}
          <div className="telemetry-panel rounded-2xl p-6 lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-carbon-950">
              <img
                src={activeScene.image}
                alt={activeScene.name}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-bold text-white">
                {activeScene.name}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-eraCyan/30 bg-eraCyan/10 px-3 py-1 font-mono text-xs text-cyan-300">
                <Cpu className="h-3.5 w-3.5" />
                {activeScene.sceneName}
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {activeScene.summary}
            </p>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {activeScene.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-carbon-900/80 p-3 text-xs leading-relaxed text-zinc-200"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-telemetryGreen" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
