import { NextResponse } from "next/server";
import { readStore, updateStore, type Profile } from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ profile: store.profile });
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

  await updateStore((data) => {
    data.profile = profile;
  });

  return NextResponse.json({ ok: true, profile });
}

/** Alias so clients using PUT for save-state work too. */
export const PUT = POST;
