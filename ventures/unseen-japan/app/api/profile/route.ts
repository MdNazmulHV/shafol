import { NextResponse } from "next/server";
import {
  applyUserCookie,
  getOrCreateUserKey,
  readStore,
  updateStore,
  type Profile,
} from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

/** Per-device (anonymous uj_user_key cookie): only this device's profile. */
export async function GET(request: Request) {
  const ctx = getOrCreateUserKey(request);
  const store = await readStore(ctx.userKey);
  return applyUserCookie(NextResponse.json({ profile: store.profile }), ctx);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { name, homeCity }.");
  }
  const input = body as Record<string, unknown>;

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name || name.length > 100) {
    return badRequest("name is required (max 100 characters).");
  }
  const homeCity = typeof input.homeCity === "string" ? input.homeCity.trim() : "";
  if (!homeCity || homeCity.length > 100) {
    return badRequest("homeCity is required (max 100 characters).");
  }

  const profile: Profile = {
    name,
    homeCity,
    updatedAt: new Date().toISOString(),
  };

  const ctx = getOrCreateUserKey(request);
  await updateStore((data) => {
    data.profile = profile;
  }, ctx.userKey);

  return applyUserCookie(NextResponse.json({ ok: true, profile }), ctx);
}

/** Alias so clients using PUT for save-state work too. */
export const PUT = POST;
