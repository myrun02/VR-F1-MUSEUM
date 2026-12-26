"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Box,
  ClipboardCheck,
  Flame,
  Glasses,
  Target,
} from "lucide-react";
import { projectMeta } from "@/data/project";
import { TelemetryReveal } from "@/components/TelemetryMotion";

const portalCards = [
  {
    href: "/objectives",
    code: "01 // PURPOSE",
    title: "Project Objectives",
    desc: "Problem statements, scope, and the 3 core FYP objectives.",
    icon: Target,
    accent: "group-hover:border-eraGold/60",
    iconColor: "text-eraGold",
  },
  {
    href: "/demo-guide",
    code: "02 // BOOTH GUIDE",
    title: "How to Try the VR Demo",
    desc: "Meta Quest 3 controls cheat sheet & 5-step walkthrough.",
    icon: Glasses,
    accent: "group-hover:border-eraCyan/60",
    iconColor: "text-eraCyan",
  },
  {
    href: "/f1-evolution",
    code: "03 // 1950 · 1990 · 2025",
    title: "F1 Engineering Evolution",
    desc: "Compare 6 iconic F1 cars & listen to real V12, V10 & V6 engines.",
    icon: Flame,
    accent: "group-hover:border-f1red/60",
    iconColor: "text-f1red",
  },
  {
    href: "/inside-vr",
    code: "04 // UNITY 6",
    title: "Inside the 4 VR Scenes",
    desc: "Main Menu, Sepang Lobby, Engineering Workshop & Assessment Garage.",
    icon: Box,
    accent: "group-hover:border-eraCyan/60",
    iconColor: "text-eraCyan",
  },
  {
    href: "/examiners",
    code: "05 // ACADEMIC",
    title: "For Examiners",
    desc: "VR App Comparison, CTML Framework & 6-Phase Prototyping Model.",
    icon: BookOpen,
    accent: "group-hover:border-eraGold/60",
    iconColor: "text-eraGold",
  },
  {
    href: "/evaluate",
    code: "06 // OBJECTIVE 3",
    title: "Pre/Post-Test & Feedback",
    desc: "Complete the Table 3.5 questionnaire or leave booth feedback.",
    icon: ClipboardCheck,
    accent: "group-hover:border-telemetryGreen/60",
    iconColor: "text-telemetryGreen",
  },
];

export default function HeroSection() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10 carbon-grid">
        <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-f1red/15 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-eraCyan/10 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-f1red/40 bg-f1red/10 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-red-300">
                <span className="h-2 w-2 rounded-full bg-f1red animate-pulse" />
                {projectMeta.badge}
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {projectMeta.title}
                <span className="block bg-gradient-to-r from-f1red via-red-400 to-amber-400 bg-clip-text text-transparent">
                  {projectMeta.titleAccent}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {projectMeta.tagline}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/demo-guide"
                  className="inline-flex items-center gap-2 rounded-xl bg-f1red px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-f1red/25 transition hover:bg-red-600"
                >
                  <Glasses className="h-4 w-4" />
                  How to Try the VR Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/objectives"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-carbon-800/80 px-5 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:border-white/30 hover:bg-carbon-700"
                >
                  <Target className="h-4 w-4 text-eraCyan" />
                  Project Objectives
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {projectMeta.platformSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-white/10 bg-carbon-800/70 px-3.5 py-3"
                  >
                    <p className="font-mono text-[10px] tracking-widest text-zinc-400">
                      {spec.label}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="telemetry-panel relative overflow-hidden rounded-2xl p-3">
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-eraGold" />
                    <span className="h-2.5 w-2.5 rounded-full bg-f1red" />
                    <span className="h-2.5 w-2.5 rounded-full bg-eraCyan" />
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-zinc-400">
                    1950 · 1990 · 2025 EVOLUTION
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-carbon-950">
                  <img
                    src="/media/cars/2025-mclaren-mcl39.jpg"
                    alt="2025 McLaren MCL39 Modern Hybrid F1 Car"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-eraCyan">
                        FEATURED 1:1 VR EXHIBIT
                      </p>
                      <p className="font-display text-lg font-bold text-white">
                        2025 McLaren MCL39
                      </p>
                    </div>
                    <span className="rounded-md border border-eraCyan/40 bg-carbon-950/80 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                      EXPLODED VIEW READY
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <Link
                    href="/f1-evolution"
                    className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 transition hover:bg-amber-500/20"
                  >
                    <p className="font-mono text-xs font-bold text-amber-300">1950</p>
                    <p className="text-[11px] text-zinc-300">Early V12</p>
                  </Link>
                  <Link
                    href="/f1-evolution"
                    className="rounded-lg border border-f1red/40 bg-f1red/10 p-2 transition hover:bg-f1red/20"
                  >
                    <p className="font-mono text-xs font-bold text-red-300">1990</p>
                    <p className="text-[11px] text-zinc-300">Aero V10</p>
                  </Link>
                  <Link
                    href="/f1-evolution"
                    className="rounded-lg border border-eraCyan/40 bg-eraCyan/10 p-2 transition hover:bg-eraCyan/20"
                  >
                    <p className="font-mono text-xs font-bold text-cyan-300">2025</p>
                    <p className="text-[11px] text-zinc-300">Hybrid ERS</p>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pit-Wall Navigation Portal */}
      <section className="border-b border-white/10 bg-carbon-950/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TelemetryReveal>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-f1red">
                  PIT-WALL DIRECTORY
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                  Choose Where to Explore
                </h2>
              </div>
              <p className="text-sm text-zinc-400">
                Select any module below or use the top navigation menu.
              </p>
            </div>
          </TelemetryReveal>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portalCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <TelemetryReveal key={card.href} delay={i * 0.06}>
                  <Link
                    href={card.href}
                    className={`group telemetry-panel flex h-full flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1 ${card.accent}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] tracking-widest text-zinc-400">
                          {card.code}
                        </span>
                        <Icon className={`h-5 w-5 ${card.iconColor}`} />
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        {card.desc}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-300 transition group-hover:text-white">
                      OPEN MODULE
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </TelemetryReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
