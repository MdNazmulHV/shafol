import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { persistenceStatus, readStore, updateStore, type QuizScore } from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function GET() {
  const store = await readStore();
  const scores = [...store.quizScores]
    .sort((a, b) => b.score - a.score || b.createdAt.localeCompare(a.createdAt))
    .slice(0, 50);
  return NextResponse.json({ scores });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { name, score, total, game }.");
  }
  const input = body as Record<string, unknown>;

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name || name.length > 60) {
    return badRequest("name is required (max 60 characters).");
  }
  const game = typeof input.game === "string" ? input.game.trim() : "";
  if (!game || game.length > 60) {
    return badRequest("game is required (max 60 characters).");
  }
  const { score, total } = input;
  if (
    typeof score !== "number" ||
    !Number.isFinite(score) ||
    typeof total !== "number" ||
    !Number.isFinite(total) ||
    total <= 0 ||
    score < 0 ||
    score > total
  ) {
    return badRequest("score and total must be numbers with 0 <= score <= total and total > 0.");
  }

  const record: QuizScore = {
    id: randomUUID(),
    name,
    score,
    total,
    game,
    createdAt: new Date().toISOString(),
  };

  await updateStore((data) => {
    data.quizScores.push(record);
  });

  const { durable } = await persistenceStatus();
  return NextResponse.json({ ok: true, durable, score: record }, { status: 201 });
}
