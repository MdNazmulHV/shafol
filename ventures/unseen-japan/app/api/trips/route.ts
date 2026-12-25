import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  applyUserCookie,
  getOrCreateUserKey,
  persistenceStatus,
  readStore,
  updateStore,
  type Trip,
} from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/** Per-device (anonymous uj_user_key cookie): only this device's trips. */
export async function GET(request: Request) {
  const ctx = getOrCreateUserKey(request);
  const store = await readStore(ctx.userKey);
  return applyUserCookie(NextResponse.json({ trips: store.trips }), ctx);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { trip: { title, days, travellers, stops, budgetYen } }.");
  }
  // Accept { trip: {...} } per contract, or the trip object directly.
  const raw =
    "trip" in body && (body as { trip: unknown }).trip !== undefined
      ? (body as { trip: unknown }).trip
      : body;
  if (!raw || typeof raw !== "object") {
    return badRequest("trip must be an object.");
  }
  const input = raw as Record<string, unknown>;

  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (!title || title.length > 200) {
    return badRequest("trip.title is required (max 200 characters).");
  }
  const days = input.days;
  if (!isFiniteNumber(days) || !Number.isInteger(days) || days < 1 || days > 365) {
    return badRequest("trip.days must be an integer between 1 and 365.");
  }
  const travellers = input.travellers;
  if (
    !isFiniteNumber(travellers) ||
    !Number.isInteger(travellers) ||
    travellers < 1 ||
    travellers > 100
  ) {
    return badRequest("trip.travellers must be an integer between 1 and 100.");
  }
  if (!Array.isArray(input.stops) || input.stops.length > 50) {
    return badRequest("trip.stops must be an array of up to 50 stop names.");
  }
  const stops: string[] = [];
  for (const stop of input.stops) {
    if (typeof stop !== "string" || !stop.trim() || stop.trim().length > 100) {
      return badRequest("trip.stops must contain non-empty names.");
    }
    stops.push(stop.trim());
  }
  const budgetYen = input.budgetYen;
  if (!isFiniteNumber(budgetYen) || budgetYen < 0) {
    return badRequest("trip.budgetYen must be a non-negative number.");
  }

  const trip: Trip = {
    id: randomUUID(),
    title,
    days,
    travellers,
    stops,
    budgetYen: Math.round(budgetYen),
    ...(input.plan !== undefined ? { plan: input.plan } : {}),
    createdAt: new Date().toISOString(),
  };

  const ctx = getOrCreateUserKey(request);
  await updateStore((data) => {
    data.trips.push(trip);
  }, ctx.userKey);

  const { durable } = await persistenceStatus();
  return applyUserCookie(
    NextResponse.json({ ok: true, durable, trip }, { status: 201 }),
    ctx,
  );
}
