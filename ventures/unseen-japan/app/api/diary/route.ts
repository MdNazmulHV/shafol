import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  applyUserCookie,
  getOrCreateUserKey,
  readStore,
  updateStore,
  type DiaryEntry,
} from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

const MAX_ENTRIES_PER_DEVICE = 500;

/**
 * Personal travel-diary entries, scoped to this device by the anonymous
 * uj_user_key cookie. GET returns { entries } newest first.
 */
export async function GET(request: Request) {
  const ctx = getOrCreateUserKey(request);
  const store = await readStore(ctx.userKey);
  const entries = [...store.diaryEntries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  return applyUserCookie(NextResponse.json({ entries }), ctx);
}

/** POST { title?, body, place? } -> 201 { ok, entry }. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { title?, body, place? }.");
  }
  const input = body as Record<string, unknown>;

  const text = typeof input.body === "string" ? input.body.trim() : "";
  if (!text || text.length > 5000) {
    return badRequest("body is required (max 5000 characters).");
  }
  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (title.length > 120) {
    return badRequest("title must be at most 120 characters.");
  }
  const place = typeof input.place === "string" ? input.place.trim() : "";
  if (place.length > 120) {
    return badRequest("place must be at most 120 characters.");
  }

  const entry: DiaryEntry = {
    id: randomUUID(),
    title: title || "Untitled entry",
    body: text,
    ...(place ? { place } : {}),
    createdAt: new Date().toISOString(),
  };

  const ctx = getOrCreateUserKey(request);
  await updateStore((data) => {
    data.diaryEntries.push(entry);
    // Keep the newest entries if a device writes without bound.
    if (data.diaryEntries.length > MAX_ENTRIES_PER_DEVICE) {
      data.diaryEntries = data.diaryEntries.slice(-MAX_ENTRIES_PER_DEVICE);
    }
  }, ctx.userKey);

  return applyUserCookie(
    NextResponse.json({ ok: true, entry }, { status: 201 }),
    ctx,
  );
}
