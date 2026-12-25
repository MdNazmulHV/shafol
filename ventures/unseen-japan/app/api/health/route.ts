import { NextResponse } from "next/server";
import { persistenceStatus } from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  // persistence.mode: "kv" (durable) | "file" (durable local disk) |
  // "ephemeral" (tmpdir/memory — data will not survive restarts).
  const persistence = await persistenceStatus();
  return NextResponse.json({
    ok: true,
    service: "unseen-japan",
    time: new Date().toISOString(),
    persistence,
  });
}
