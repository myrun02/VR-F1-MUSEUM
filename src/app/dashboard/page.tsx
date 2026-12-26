"use client";

import { useState } from "react";
import {
  Download,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import PageShell from "@/components/PageShell";
import type { EvaluationEntry } from "@/app/api/evaluation/route";

interface DashboardStats {
  totalResponses: number;
  preTestCount: number;
  postTestCount: number;
  feedbackCount: number;
  preTestAvg: number | null;
  postTestAvg: number | null;
  avgRating: number | null;
}

export default function ResearcherDashboardPage() {
  const [pinInput, setPinInput] = useState("");
  const [activePin, setActivePin] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "pretest" | "posttest" | "feedback">("all");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [entries, setEntries] = useState<EvaluationEntry[]>([]);

  const fetchDashboard = async (pin: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/evaluation?scope=all", {
        headers: { "x-researcher-key": pin },
      });
      if (!res.ok) {
        setError("Incorrect Researcher PIN. Please try again.");
        setActivePin(null);
        return;
      }
      const data = await res.json();
      setStats(data.stats);
      setEntries(data.entries || []);
      setActivePin(pin);
    } catch {
      setError("Unable to load evaluation data.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) return;
    await fetchDashboard(pinInput.trim());
  };

  const handleLock = () => {
    setActivePin(null);
    setPinInput("");
    setEntries([]);
    setStats(null);
  };

  const filteredEntries =
    filter === "all" ? entries : entries.filter((e) => e.type === filter);

  const learningGain =
    stats && stats.preTestAvg !== null && stats.postTestAvg !== null
      ? Number((stats.postTestAvg - stats.preTestAvg).toFixed(1))
      : null;

  return (
    <PageShell showBackHome>
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!activePin ? (
            <div className="mx-auto max-w-md">
              <div className="telemetry-panel rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-f1red/15 text-f1red">
                  <Lock className="h-7 w-7" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-f1red">
                  RESTRICTED ACCESS
                </p>
                <h1 className="mt-1 font-display text-3xl font-bold uppercase text-white">
                  Researcher Dashboard
                </h1>
                <p className="mt-2 text-sm text-zinc-400">
                  Enter your Researcher PIN to view participant Pre/Post-Test
                  scores, feedback comments, and export Chapter 5 CSV data.
                </p>

                <form onSubmit={handleUnlock} className="mt-6 space-y-4">
                  <input
                    type="password"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter Researcher PIN"
                    autoFocus
                    className="w-full rounded-xl border border-white/15 bg-carbon-950 px-4 py-3 text-center font-mono text-sm tracking-widest text-white placeholder-zinc-500 focus:border-f1red focus:outline-none"
                  />
                  {error && (
                    <p className="font-mono text-xs text-red-400">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-f1red px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600 disabled:opacity-50"
                  >
                    {loading ? "Verifying..." : "Unlock Dashboard"}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
                    <ShieldCheck className="h-4 w-4" />
                    RESEARCHER MODE UNLOCKED
                  </div>
                  <h1 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                    FYP Evaluation Dashboard
                  </h1>
                  <p className="mt-1 text-sm text-zinc-400">
                    Private overview of Objective 3 Pre-Test, Post-Test, and
                    booth visitor feedback.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fetchDashboard(activePin)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-carbon-800 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white"
                  >
                    <RefreshCw className="h-4 w-4" />
                    REFRESH
                  </button>
                  <a
                    href={`/api/evaluation?format=csv&key=${encodeURIComponent(
                      activePin
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-eraCyan px-4 py-2.5 font-mono text-xs font-bold text-carbon-950 transition hover:opacity-90"
                  >
                    <Download className="h-4 w-4" />
                    EXPORT CSV FOR REPORT
                  </a>
                  <button
                    type="button"
                    onClick={handleLock}
                    className="inline-flex items-center gap-2 rounded-xl border border-f1red/40 bg-f1red/15 px-4 py-2.5 font-mono text-xs font-semibold text-red-200 transition hover:bg-f1red hover:text-white"
                  >
                    <LogOut className="h-4 w-4" />
                    LOCK
                  </button>
                </div>
              </div>

              {/* KPI Strip */}
              <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
                <div className="telemetry-panel rounded-2xl p-4">
                  <p className="font-mono text-[10px] text-zinc-500">TOTAL ENTRIES</p>
                  <p className="mt-1 font-display text-3xl font-bold text-white">
                    {stats?.totalResponses ?? 0}
                  </p>
                </div>
                <div className="telemetry-panel rounded-2xl p-4">
                  <p className="font-mono text-[10px] text-zinc-500">
                    PRE-TEST AVG ({stats?.preTestCount ?? 0})
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-amber-400">
                    {stats?.preTestAvg !== null && stats?.preTestAvg !== undefined
                      ? `${stats.preTestAvg}/10`
                      : "—"}
                  </p>
                </div>
                <div className="telemetry-panel rounded-2xl p-4">
                  <p className="font-mono text-[10px] text-zinc-500">
                    POST-TEST AVG ({stats?.postTestCount ?? 0})
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-telemetryGreen">
                    {stats?.postTestAvg !== null && stats?.postTestAvg !== undefined
                      ? `${stats.postTestAvg}/10`
                      : "—"}
                  </p>
                </div>
                <div className="telemetry-panel rounded-2xl p-4">
                  <p className="flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                    <TrendingUp className="h-3 w-3 text-eraCyan" />
                    LEARNING GAIN
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-eraCyan">
                    {learningGain !== null
                      ? `${learningGain >= 0 ? "+" : ""}${learningGain}`
                      : "—"}
                  </p>
                </div>
                <div className="telemetry-panel rounded-2xl p-4">
                  <p className="font-mono text-[10px] text-zinc-500">
                    AVG RATING ({stats?.feedbackCount ?? 0})
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold text-white">
                    {stats?.avgRating !== null && stats?.avgRating !== undefined
                      ? `${stats.avgRating} / 5`
                      : "—"}
                  </p>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="mt-8 flex flex-wrap gap-2">
                {(["all", "pretest", "posttest", "feedback"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilter(t)}
                    className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold uppercase transition ${
                      filter === t
                        ? "bg-f1red text-white"
                        : "border border-white/10 bg-carbon-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Submissions Table */}
              <div className="telemetry-panel mt-4 overflow-hidden rounded-2xl">
                {filteredEntries.length === 0 ? (
                  <div className="p-10 text-center text-sm text-zinc-400">
                    No evaluation entries recorded yet for this filter.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-carbon-950 font-mono text-xs uppercase text-zinc-400">
                          <th className="px-4 py-3">Time</th>
                          <th className="px-4 py-3">Type</th>
                          <th className="px-4 py-3">Participant</th>
                          <th className="px-4 py-3">Role</th>
                          <th className="px-4 py-3">Result / Ratings</th>
                          <th className="px-4 py-3">Comment</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {filteredEntries.map((entry) => (
                          <tr key={entry.id} className="hover:bg-white/[0.02]">
                            <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-zinc-400">
                              {new Date(entry.timestamp).toLocaleString()}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
                                  entry.type === "pretest"
                                    ? "bg-amber-500/15 text-amber-300"
                                    : entry.type === "posttest"
                                    ? "bg-green-500/15 text-green-300"
                                    : "bg-cyan-500/15 text-cyan-300"
                                }`}
                              >
                                {entry.type}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-medium text-white">
                              {entry.participantName}
                            </td>
                            <td className="px-4 py-3 text-zinc-300">{entry.role}</td>
                            <td className="px-4 py-3 font-mono text-xs text-white">
                              {entry.type === "feedback" && entry.ratings
                                ? `Imm: ${entry.ratings.immersion}/5 · Edu: ${entry.ratings.educational}/5 · Use: ${entry.ratings.usability}/5`
                                : `${entry.score ?? 0} / ${entry.totalQuestions ?? 10}`}
                            </td>
                            <td className="max-w-xs px-4 py-3 text-xs text-zinc-300">
                              {entry.comment || "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
