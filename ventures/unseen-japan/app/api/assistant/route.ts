import { NextResponse } from "next/server";
import { answerQuestionWithPlaces } from "@/src/lib/assistant";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

// Simple in-memory per-IP rate limit (per server instance; resets on
// redeploy and is not shared across instances — enough to stop casual
// hammering, not a distributed quota).
const RATE_LIMIT = 30; // requests
const RATE_WINDOW_MS = 60_000; // per minute
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Returns seconds to wait when limited, or 0 when the request may proceed. */
function rateLimitRetryAfter(request: Request): number {
  const now = Date.now();
  const ip = clientIp(request);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - (recent[0] ?? now))) / 1000));
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) {
    // Opportunistic prune so the map cannot grow without bound.
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return 0;
}

export async function POST(request: Request) {
  const retryAfter = rateLimitRetryAfter(request);
  if (retryAfter > 0) {
    return NextResponse.json(
      { ok: false, error: "Too many questions — please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }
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

  // { answer } as before, plus the matched Knowledge Hub places
  // (id/name/url) for clients that want to render them separately.
  const { answer, places } = await answerQuestionWithPlaces(question);
  return NextResponse.json({ answer, places });
}
