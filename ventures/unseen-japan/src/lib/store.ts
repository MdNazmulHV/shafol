/**
 * Unseen Japan — persistence layer.
 *
 * Default backend: a single JSON file.
 *   - Location: `$DATA_DIR/store.json` when DATA_DIR is set (if DATA_DIR
 *     itself ends in `.json` it is treated as the file path), otherwise
 *     `.data/store.json` relative to the process working directory.
 *   - If that location is not writable (e.g. Vercel's read-only deployment
 *     filesystem), writes fall back to
 *     `os.tmpdir()/unseen-japan-store.json`, and if even that fails the
 *     data is kept in an in-memory cache for the life of the process.
 *     Note: tmpdir / in-memory storage on serverless hosts is ephemeral —
 *     it survives warm invocations only and is NOT durable. It exists so
 *     the site keeps working, not as a production database.
 *
 * Production path (Supabase / Postgres):
 *   1. Create a Supabase project (or any Postgres database) and run
 *      `schema.sql` from the repo root in the SQL editor / psql.
 *   2. Set `DATABASE_URL` to the Postgres connection string
 *      (Supabase: Project Settings -> Database -> Connection string;
 *      use the pooled/"transaction" string on serverless hosts).
 *   3. Replace the bodies of `readStore` / `writeStore` / `updateStore`
 *      below with queries against those tables (e.g. via `pg`,
 *      `postgres`, or `@supabase/supabase-js` with the service-role key,
 *      server-side only). The exported types and function signatures are
 *      the swap point: API routes only ever call these three functions,
 *      so nothing else in the app needs to change.
 *
 * No external dependencies are used here.
 */

import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Trip {
  id: string;
  title: string;
  days: number;
  travellers: number;
  stops: string[];
  budgetYen: number;
  /** Free-form itinerary/plan payload produced by the planner UI. */
  plan?: unknown;
  createdAt: string;
}

export interface QuizScore {
  id: string;
  name: string;
  score: number;
  total: number;
  game: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  title: string;
  qty: number;
  priceYen: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  name: string;
  email: string;
  totalYen: number;
  status: string;
  createdAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface Profile {
  name: string;
  homeCity: string;
  updatedAt?: string;
}

export interface StoreData {
  visitedPrefectures: string[];
  visitedCountries: string[];
  savedFoodIds: string[];
  trips: Trip[];
  quizScores: QuizScore[];
  orders: Order[];
  messages: Message[];
  profile: Profile | null;
}

export function emptyStore(): StoreData {
  return {
    visitedPrefectures: [],
    visitedCountries: [],
    savedFoodIds: [],
    trips: [],
    quizScores: [],
    orders: [],
    messages: [],
    profile: null,
  };
}

// ---------------------------------------------------------------------------
// File locations
// ---------------------------------------------------------------------------

function primaryPath(): string {
  const dataDir = process.env.DATA_DIR?.trim();
  if (dataDir) {
    return dataDir.endsWith(".json")
      ? path.resolve(dataDir)
      : path.join(path.resolve(dataDir), "store.json");
  }
  return path.join(process.cwd(), ".data", "store.json");
}

function fallbackPath(): string {
  return path.join(os.tmpdir(), "unseen-japan-store.json");
}

// ---------------------------------------------------------------------------
// In-memory cache + write serialisation
// ---------------------------------------------------------------------------

let cache: StoreData | null = null;
/** Path that last succeeded for a read/write, so we stop probing. */
let resolvedPath: string | null = null;
/** Promise chain serialising updates within this process. */
let queue: Promise<unknown> = Promise.resolve();

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

// ---------------------------------------------------------------------------
// Normalisation — tolerate hand-edited / partially-written JSON files.
// ---------------------------------------------------------------------------

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string");
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function normalize(raw: unknown): StoreData {
  const base = emptyStore();
  if (!raw || typeof raw !== "object") return base;
  const data = raw as Partial<Record<keyof StoreData, unknown>>;
  const profile = data.profile;
  return {
    visitedPrefectures: asStringArray(data.visitedPrefectures),
    visitedCountries: asStringArray(data.visitedCountries),
    savedFoodIds: asStringArray(data.savedFoodIds),
    trips: asArray<Trip>(data.trips),
    quizScores: asArray<QuizScore>(data.quizScores),
    orders: asArray<Order>(data.orders),
    messages: asArray<Message>(data.messages),
    profile:
      profile &&
      typeof profile === "object" &&
      typeof (profile as Profile).name === "string" &&
      typeof (profile as Profile).homeCity === "string"
        ? (profile as Profile)
        : null,
  };
}

// ---------------------------------------------------------------------------
// Disk IO
// ---------------------------------------------------------------------------

async function tryReadFile(filePath: string): Promise<StoreData | null> {
  try {
    const text = await fs.readFile(filePath, "utf8");
    if (!text.trim()) return null;
    return normalize(JSON.parse(text) as unknown);
  } catch {
    return null;
  }
}

async function tryWriteFile(filePath: string, data: StoreData): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    // Write-then-rename so a crash mid-write cannot corrupt the store.
    const tmpPath = `${filePath}.${process.pid}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tmpPath, filePath);
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Public API — the swap point for a Supabase/Postgres implementation.
// ---------------------------------------------------------------------------

export async function readStore(): Promise<StoreData> {
  if (cache) return clone(cache);

  const candidates = resolvedPath
    ? [resolvedPath]
    : [primaryPath(), fallbackPath()];
  for (const candidate of candidates) {
    const data = await tryReadFile(candidate);
    if (data) {
      cache = data;
      resolvedPath = candidate;
      return clone(cache);
    }
  }

  cache = emptyStore();
  return clone(cache);
}

export async function writeStore(data: StoreData): Promise<void> {
  const normalized = normalize(data);
  // Cache first: even if every disk write fails (read-only FS), reads in
  // this process stay consistent.
  cache = clone(normalized);

  const candidates = resolvedPath
    ? [resolvedPath, primaryPath(), fallbackPath()]
    : [primaryPath(), fallbackPath()];
  const tried = new Set<string>();
  for (const candidate of candidates) {
    if (tried.has(candidate)) continue;
    tried.add(candidate);
    if (await tryWriteFile(candidate, normalized)) {
      resolvedPath = candidate;
      return;
    }
  }
  // All writes failed: keep serving from the in-memory cache.
}

export type StoreUpdater = (
  data: StoreData,
) => StoreData | void | Promise<StoreData | void>;

/**
 * Read-modify-write as one serialised step. The updater may mutate the
 * draft it receives and return nothing, or return a replacement object.
 * Returns the stored data (a copy).
 */
export async function updateStore(fn: StoreUpdater): Promise<StoreData> {
  const run = async (): Promise<StoreData> => {
    const draft = await readStore();
    const result = await fn(draft);
    const next = normalize(result ?? draft);
    await writeStore(next);
    return clone(next);
  };
  // Chain onto the queue so concurrent requests cannot interleave a
  // read-modify-write and lose each other's changes (within one process).
  const pending = queue.then(run, run);
  queue = pending.catch(() => undefined);
  return pending;
}
