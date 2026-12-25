import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  isAdminRequest,
  persistenceStatus,
  readStore,
  updateStore,
  type Order,
  type OrderItem,
} from "@/src/lib/store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Orders contain names/emails, so they are not publicly readable.
 * GET only works for an admin request (UJ_ADMIN_TOKEN configured and
 * sent as x-admin-token / Bearer); otherwise 405. POST stays public.
 */
export async function GET(request: Request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json(
      { ok: false, error: "Orders are not publicly readable. Use POST to place an order." },
      { status: 405, headers: { Allow: "POST" } },
    );
  }
  const store = await readStore();
  return NextResponse.json({ orders: store.orders });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object") {
    return badRequest("Expected { items, name, email, totalYen }.");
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
  const totalYen = input.totalYen;
  if (typeof totalYen !== "number" || !Number.isFinite(totalYen) || totalYen < 0) {
    return badRequest("totalYen must be a non-negative number.");
  }
  if (!Array.isArray(input.items) || input.items.length === 0 || input.items.length > 100) {
    return badRequest("items must be a non-empty array of up to 100 items.");
  }

  const items: OrderItem[] = [];
  for (const raw of input.items) {
    if (!raw || typeof raw !== "object") {
      return badRequest("Each item must be an object { id, title, qty, priceYen }.");
    }
    const item = raw as Record<string, unknown>;
    const id = typeof item.id === "string" ? item.id.trim() : "";
    const title = typeof item.title === "string" ? item.title.trim() : "";
    if (!id || id.length > 100 || !title || title.length > 200) {
      return badRequest("Each item needs an id and a title.");
    }
    const qty = item.qty;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return badRequest("Each item qty must be an integer between 1 and 99.");
    }
    const priceYen = item.priceYen;
    if (typeof priceYen !== "number" || !Number.isFinite(priceYen) || priceYen < 0) {
      return badRequest("Each item priceYen must be a non-negative number.");
    }
    items.push({
      id,
      title,
      qty,
      priceYen: Math.round(priceYen),
    });
  }

  const order: Order = {
    id: randomUUID(),
    items,
    name,
    email,
    totalYen: Math.round(totalYen),
    status: "received",
    createdAt: new Date().toISOString(),
  };

  await updateStore((data) => {
    data.orders.push(order);
  });

  const { durable } = await persistenceStatus();
  return NextResponse.json({ ok: true, durable, orderId: order.id, order }, { status: 201 });
}
