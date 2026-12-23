import { NextResponse } from "next/server";
import { answerQuestion } from "@/src/lib/assistant";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { question }.");
  }
  const { question } = body as Record<string, unknown>;
  if (typeof question !== "string" || !question.trim() || question.length > 1000) {
    return badRequest("question is required (max 1000 characters).");
  }

  const answer = await answerQuestion(question);
  return NextResponse.json({ answer });
}
