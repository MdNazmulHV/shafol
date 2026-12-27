import { NextResponse } from "next/server";
import {
  applyUserCookie,
  getOrCreateUserKey,
  normalizePrefectureIds,
  persistenceStatus,
  readStore,
  updateStore,
} from "@/src/lib/store";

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

/**
 * Per-device (anonymous uj_user_key cookie). `prefectures` are always
 * prefecture ids (e.g. "kyoto"); POST also accepts display names
 * ("Kyoto", "Kyoto Prefecture") and normalizes them to ids, dropping
 * anything that is not one of the 47.
 */
export async function GET(request: Request) {
  const ctx = getOrCreateUserKey(request);
  const store = await readStore(ctx.userKey);
  return applyUserCookie(
    NextResponse.json({
      prefectures: store.visitedPrefectures,
      countries: store.visitedCountries,
    }),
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
    return badRequest("Expected an object with prefectures and/or countries.");
  }
  const { prefectures, countries } = body as Record<string, unknown>;
  if (prefectures === undefined && countries === undefined) {
    return badRequest("Provide prefectures and/or countries.");
  }

  const ctx = getOrCreateUserKey(request);
  let nextPrefectures: string[] | undefined;
  let nextCountries: string[] | undefined;
  if (prefectures !== undefined) {
    const parsed = parseStringArray(prefectures);
    if (!parsed) return badRequest("prefectures must be an array of names.");
    nextPrefectures = normalizePrefectureIds(parsed);
  }
  if (countries !== undefined) {
    const parsed = parseStringArray(countries);
    if (!parsed) return badRequest("countries must be an array of names.");
    nextCountries = parsed;
  }

  const store = await updateStore((data) => {
    if (nextPrefectures !== undefined) data.visitedPrefectures = nextPrefectures;
    if (nextCountries !== undefined) data.visitedCountries = nextCountries;
  }, ctx.userKey);

  const { durable } = await persistenceStatus();
  return applyUserCookie(
    NextResponse.json({
      ok: true,
      durable,
      prefectures: store.visitedPrefectures,
      countries: store.visitedCountries,
    }),
    ctx,
  );
}

/** Alias so clients using PUT for save-state work too. */
export const PUT = POST;
