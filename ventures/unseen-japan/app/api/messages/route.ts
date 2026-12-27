import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  isAdminRequest,
  persistenceStatus,
  readStore,
  updateStore,
  type Message,
} from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Messages contain names/emails, so they are not publicly readable.
 * GET only works for an admin request (UJ_ADMIN_TOKEN configured and
 * sent as x-admin-token / Bearer); otherwise 405. POST stays public.
 */
export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Messages are not publicly readable. Use POST to send one." },
      { status: 405, headers: { Allow: "POST" } },
    );
  }
  const store = await readStore();
  return NextResponse.json({
    count: store.messages.length,
    messages: store.messages,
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
    return badRequest("Expected { name, email, message }.");
  }
  const input = body as Record<string, unknown>;

  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (!name || name.length > 100) {
    return badRequest("name is required (max 100 characters).");
  }
  const email = typeof input.email === "string" ? input.email.trim() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return badRequest("A valid email is required.");
  }
  const message = typeof input.message === "string" ? input.message.trim() : "";
  if (!message || message.length > 5000) {
    return badRequest("message is required (max 5000 characters).");
  }

  const record: Message = {
    id: randomUUID(),
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  };

  await updateStore((data) => {
    data.messages.push(record);
  });

  const { durable } = await persistenceStatus();
  return NextResponse.json({ ok: true, durable, id: record.id }, { status: 201 });
}
