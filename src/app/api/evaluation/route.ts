import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import os from "os";

export interface EvaluationEntry {
  id: string;
  timestamp: string;
  type: "pretest" | "posttest" | "feedback";
  participantName: string;
  role: string;
  score?: number;
  totalQuestions?: number;
  ratings?: {
    immersion: number;
    educational: number;
    usability: number;
  };
  comment?: string;
}

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "vr-f1-museum-data")
  : path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "evaluations.json");

const RESEARCHER_PIN = process.env.DASHBOARD_PIN || "F1VR2026";

function isAuthorized(request: NextRequest): boolean {
  const headerKey = request.headers.get("x-researcher-key");
  const queryKey = request.nextUrl.searchParams.get("key");
  const provided = headerKey || queryKey || "";
  return provided.length > 0 && provided === RESEARCHER_PIN;
}

async function readEntries(): Promise<EvaluationEntry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(raw) as EvaluationEntry[];
  } catch {
    return [];
  }
}

async function writeEntries(entries: EvaluationEntry[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), "utf8");
}

function escapeCsv(val: string | number | undefined): string {
  const s = String(val ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function computeStats(entries: EvaluationEntry[]) {
  const preTests = entries.filter(
    (e) => e.type === "pretest" && typeof e.score === "number"
  );
  const postTests = entries.filter(
    (e) => e.type === "posttest" && typeof e.score === "number"
  );
  const feedbacks = entries.filter((e) => e.type === "feedback" && e.ratings);

  const preTestAvg =
    preTests.length > 0
      ? Number(
          (
            preTests.reduce((acc, cur) => acc + (cur.score ?? 0), 0) /
            preTests.length
          ).toFixed(1)
        )
      : null;

  const postTestAvg =
    postTests.length > 0
      ? Number(
          (
            postTests.reduce((acc, cur) => acc + (cur.score ?? 0), 0) /
            postTests.length
          ).toFixed(1)
        )
      : null;

  const avgRating =
    feedbacks.length > 0
      ? Number(
          (
            feedbacks.reduce(
              (acc, cur) =>
                acc +
                ((cur.ratings?.immersion ?? 0) +
                  (cur.ratings?.educational ?? 0) +
                  (cur.ratings?.usability ?? 0)) /
                  3,
              0
            ) / feedbacks.length
          ).toFixed(1)
        )
      : null;

  return {
    totalResponses: entries.length,
    preTestCount: preTests.length,
    postTestCount: postTests.length,
    feedbackCount: feedbacks.length,
    preTestAvg,
    postTestAvg,
    avgRating,
  };
}

export async function GET(request: NextRequest) {
  const entries = await readEntries();
  const format = request.nextUrl.searchParams.get("format");
  const scope = request.nextUrl.searchParams.get("scope");

  if (format === "csv") {
    if (!isAuthorized(request)) {
      return NextResponse.json(
        { error: "Unauthorized: Researcher PIN required to export CSV." },
        { status: 401 }
      );
    }

    const header = [
      "ID",
      "Timestamp",
      "Type",
      "Participant",
      "Role",
      "Score",
      "TotalQuestions",
      "ImmersionRating",
      "EducationalRating",
      "UsabilityRating",
      "Comment",
    ].join(",");

    const rows = entries.map((e) =>
      [
        escapeCsv(e.id),
        escapeCsv(e.timestamp),
        escapeCsv(e.type),
        escapeCsv(e.participantName),
        escapeCsv(e.role),
        escapeCsv(e.score),
        escapeCsv(e.totalQuestions),
        escapeCsv(e.ratings?.immersion),
        escapeCsv(e.ratings?.educational),
        escapeCsv(e.ratings?.usability),
        escapeCsv(e.comment),
      ].join(",")
    );

    const csv = [header, ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="vr-f1-museum-evaluations.csv"',
      },
    });
  }

  const stats = computeStats(entries);

  if (scope === "all") {
    if (!isAuthorized(request)) {
      return NextResponse.json(
        { error: "Invalid Researcher PIN." },
        { status: 401 }
      );
    }
    return NextResponse.json({
      stats,
      entries: [...entries].reverse(),
    });
  }

  // Public response: strictly anonymous aggregate stats only
  return NextResponse.json({ stats });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const type = body?.type;
    if (type !== "pretest" && type !== "posttest" && type !== "feedback") {
      return NextResponse.json(
        { error: "Invalid evaluation type" },
        { status: 400 }
      );
    }

    const entry: EvaluationEntry = {
      id: `eval_${Date.now()}`,
      timestamp: new Date().toISOString(),
      type,
      participantName: String(body.participantName || "Anonymous").slice(0, 80),
      role: String(body.role || "Participant").slice(0, 60),
      ...(type === "feedback"
        ? {
            ratings: {
              immersion: Number(body.ratings?.immersion) || 5,
              educational: Number(body.ratings?.educational) || 5,
              usability: Number(body.ratings?.usability) || 5,
            },
            comment: String(body.comment || "").slice(0, 500),
          }
        : {
            score: Number(body.score) || 0,
            totalQuestions: Number(body.totalQuestions) || 10,
          }),
    };

    const entries = await readEntries();
    entries.push(entry);
    await writeEntries(entries);

    return NextResponse.json({ ok: true, entry }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save evaluation entry" },
      { status: 500 }
    );
  }
}
