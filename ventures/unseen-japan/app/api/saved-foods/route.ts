import { NextResponse } from "next/server";
import {
  applyUserCookie,
  getOrCreateUserKey,
  persistenceStatus,
  readStore,
  updateStore,
} from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

/** Per-device (anonymous uj_user_key cookie): only this device's foods. */
export async function GET(request: Request) {
  const ctx = getOrCreateUserKey(request);
  const store = await readStore(ctx.userKey);
  return applyUserCookie(
    NextResponse.json({ foodIds: store.savedFoodIds }),
    ctx,
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { foodIds: string[] }.");
  }
  const { foodIds } = body as Record<string, unknown>;
  if (!Array.isArray(foodIds) || foodIds.length > 500) {
    return badRequest("foodIds must be an array of up to 500 ids.");
  }
  const parsed: string[] = [];
  for (const id of foodIds) {
    if (typeof id !== "string" || !id.trim() || id.trim().length > 100) {
      return badRequest("foodIds must contain non-empty id strings.");
    }
    const trimmed = id.trim();
    if (!parsed.includes(trimmed)) parsed.push(trimmed);
  }

  const ctx = getOrCreateUserKey(request);
  const store = await updateStore((data) => {
    data.savedFoodIds = parsed;
  }, ctx.userKey);

  const { durable } = await persistenceStatus();
  return applyUserCookie(
    NextResponse.json({ ok: true, durable, foodIds: store.savedFoodIds }),
    ctx,
  );
}

/** Alias so clients using PUT for save-state work too. */
export const PUT = POST;
