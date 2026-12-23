import { NextResponse } from "next/server";
import { readStore, updateStore } from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

function parseStringArray(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length > 300) return null;
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string") return null;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > 100) return null;
    if (!out.includes(trimmed)) out.push(trimmed);
  }
  return out;
}

export async function GET() {
  const store = await readStore();
  return NextResponse.json({
    prefectures: store.visitedPrefectures,
    countries: store.visitedCountries,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected an object with prefectures and/or countries.");
  }
  const { prefectures, countries } = body as Record<string, unknown>;
  if (prefectures === undefined && countries === undefined) {
    return badRequest("Provide prefectures and/or countries.");
  }

  let nextPrefectures: string[] | undefined;
  let nextCountries: string[] | undefined;
  if (prefectures !== undefined) {
    const parsed = parseStringArray(prefectures);
    if (!parsed) return badRequest("prefectures must be an array of names.");
    nextPrefectures = parsed;
  }
  if (countries !== undefined) {
    const parsed = parseStringArray(countries);
    if (!parsed) return badRequest("countries must be an array of names.");
    nextCountries = parsed;
  }

  const store = await updateStore((data) => {
    if (nextPrefectures !== undefined) data.visitedPrefectures = nextPrefectures;
    if (nextCountries !== undefined) data.visitedCountries = nextCountries;
  });

  return NextResponse.json({
    prefectures: store.visitedPrefectures,
    countries: store.visitedCountries,
  });
}

/** Alias so clients using PUT for save-state work too. */
export const PUT = POST;
