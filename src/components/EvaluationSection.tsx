"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  MessageSquare,
  Star,
} from "lucide-react";
import { prePostQuestions } from "@/data/project";

interface EvalStats {
  totalResponses: number;
  preTestAvg: number | null;
  postTestAvg: number | null;
  avgRating: number | null;
}

export default function EvaluationSection() {
  const [mode, setMode] = useState<"pretest" | "posttest" | "feedback">("pretest");
  const [participantName, setParticipantName] = useState("");
  const [role, setRole] = useState("Participant / Student");
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [immersion, setImmersion] = useState(5);
  const [educational, setEducational] = useState(5);
  const [usability, setUsability] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [stats, setStats] = useState<EvalStats>({
    totalResponses: 0,
    preTestAvg: null,
    postTestAvg: null,
    avgRating: null,
  });

  const loadStats = async () => {
    try {
      const res = await fetch("/api/evaluation");
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
      }
    } catch {
      // Ignore offline fetch issues
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResultMsg(null);

    let score = 0;
    prePostQuestions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) score += 1;
    });

    try {
      const res = await fetch("/api/evaluation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: mode,
          participantName: participantName.trim() || "Anonymous",
          role,
          score,
          totalQuestions: prePostQuestions.length,
          answers,
        }),
      });
      if (res.ok) {
        setResultMsg(
          `Saved! Your ${mode === "pretest" ? "Pre-Test" : "Post-Test"} score is ${score} / ${prePostQuestions.length} (${Math.round(
            (score / prePostQuestions.length) * 100
          )}%).`
        );
        setAnswers({});
        await loadStats();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResultMsg(null);

    try {
      const res = await fetch("/api/evaluation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "feedback",
          participantName: participantName.trim() || "Anonymous",
          role,
          ratings: { immersion, educational, usability },
          comment: comment.trim(),
        }),
      });
      if (res.ok) {
        setResultMsg("Thank you! Your booth evaluation feedback has been recorded.");
        setComment("");
        await loadStats();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="evaluate"
      className="border-b border-white/10 bg-carbon-950/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-telemetryGreen">
            06 // OBJECTIVE 3 · BOOTH EVALUATION HUB
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
            Pre-Test, Post-Test & Visitor Feedback
          </h2>
          <p className="mt-3 text-zinc-400">
            Help evaluate our FYP! Take the 10-question Pre-Test before trying the
            Meta Quest 3 VR Museum, complete the Post-Test afterward, or leave
            quick examiner/visitor feedback.
          </p>
        </div>

        {/* Live Summary Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-carbon-900 p-4">
            <p className="font-mono text-[10px] text-zinc-500">TOTAL ENTRIES</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">
              {stats.totalResponses}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-carbon-900 p-4">
            <p className="font-mono text-[10px] text-zinc-500">PRE-TEST AVG</p>
            <p className="mt-1 font-display text-2xl font-bold text-amber-400">
              {stats.preTestAvg !== null ? `${stats.preTestAvg}/10` : "—"}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-carbon-900 p-4">
            <p className="font-mono text-[10px] text-zinc-500">POST-TEST AVG</p>
            <p className="mt-1 font-display text-2xl font-bold text-telemetryGreen">
              {stats.postTestAvg !== null ? `${stats.postTestAvg}/10` : "—"}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-carbon-900 p-4">
            <p className="font-mono text-[10px] text-zinc-500">AVG RATING</p>
            <p className="mt-1 font-display text-2xl font-bold text-eraCyan">
              {stats.avgRating !== null ? `${stats.avgRating} / 5` : "—"}
            </p>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("pretest");
              setResultMsg(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold transition ${
              mode === "pretest"
                ? "bg-eraGold text-carbon-950"
                : "border border-white/10 bg-carbon-900 text-zinc-300 hover:text-white"
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            PRE-TEST (BEFORE VR)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("posttest");
              setResultMsg(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold transition ${
              mode === "posttest"
                ? "bg-telemetryGreen text-carbon-950"
                : "border border-white/10 bg-carbon-900 text-zinc-300 hover:text-white"
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            POST-TEST (AFTER VR)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("feedback");
              setResultMsg(null);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-bold transition ${
              mode === "feedback"
                ? "bg-f1red text-white"
                : "border border-white/10 bg-carbon-900 text-zinc-300 hover:text-white"
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            VISITOR / EXAMINER FEEDBACK
          </button>
        </div>

        <div className="telemetry-panel mt-5 rounded-2xl p-6 sm:p-8">
          {resultMsg && (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-telemetryGreen/40 bg-telemetryGreen/10 p-4 text-sm text-green-300">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>{resultMsg}</span>
            </div>
          )}

          {/* Common Participant Header */}
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block font-mono text-xs text-zinc-400">
                NAME OR PARTICIPANT ID (OPTIONAL)
              </label>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="e.g. P01 or Ahmad"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-carbon-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-f1red focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-mono text-xs text-zinc-400">
                YOUR ROLE
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-carbon-950 px-3.5 py-2.5 text-sm text-white focus:border-f1red focus:outline-none"
              >
                <option>Participant / Student</option>
                <option>Examiner / Lecturer</option>
                <option>Booth Visitor / F1 Fan</option>
              </select>
            </div>
          </div>

          {mode !== "feedback" ? (
            <form onSubmit={handleSubmitQuiz} className="space-y-5">
              {prePostQuestions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-white/10 bg-carbon-900/80 p-4"
                >
                  <p className="font-display text-base font-bold text-white">
                    <span className="mr-2 font-mono text-xs text-f1red">
                      Q{q.id.toString().padStart(2, "0")}
                    </span>
                    {q.question}
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const checked = answers[q.id] === optIdx;
                      return (
                        <label
                          key={opt}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs transition ${
                            checked
                              ? "border-eraCyan bg-eraCyan/15 text-white"
                              : "border-white/10 bg-carbon-950/80 text-zinc-300 hover:border-white/25"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${q.id}`}
                            checked={checked}
                            onChange={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className="mt-0.5 accent-cyan-400"
                            required
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-f1red px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600 disabled:opacity-50 sm:w-auto"
              >
                {submitting
                  ? "Submitting..."
                  : mode === "pretest"
                  ? "Submit Pre-Test & View Score"
                  : "Submit Post-Test & View Score"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmitFeedback} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "VR Immersion & Visuals", val: immersion, set: setImmersion },
                  { label: "F1 Educational Value", val: educational, set: setEducational },
                  { label: "Ease of Controls & Comfort", val: usability, set: setUsability },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/10 bg-carbon-900 p-4"
                  >
                    <p className="font-mono text-xs text-zinc-300">{metric.label}</p>
                    <div className="mt-3 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => metric.set(star)}
                          className="p-1 transition hover:scale-110"
                          aria-label={`Rate ${star} out of 5`}
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= metric.val
                                ? "fill-amber-400 text-amber-400"
                                : "text-zinc-600"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block font-mono text-xs text-zinc-400">
                  COMMENTS OR SUGGESTIONS (OPTIONAL)
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="What impressed you most about the VR Formula 1 Museum?"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-carbon-950 p-3.5 text-sm text-white placeholder-zinc-500 focus:border-f1red focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-f1red px-6 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600 disabled:opacity-50 sm:w-auto"
              >
                {submitting ? "Saving Feedback..." : "Submit Booth Feedback"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
