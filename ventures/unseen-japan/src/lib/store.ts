/**
 * Unseen Japan — persistence layer.
 *
 * Data is split into two scopes:
 *   - Global: quiz leaderboard, orders, contact messages. Orders/messages
 *     are write-only from the public API (see app/api/orders|messages).
 *   - Per-device user data: visited prefectures/countries, saved foods,
 *     trips, profile, diary entries. Scoped by an anonymous `user_key`
 *     held in an HttpOnly cookie (`uj_user_key`); no account or password.
 *     Clearing cookies = a fresh device identity.
 *
 * Backends, in order:
 *   1. Vercel KV / Upstash Redis over its REST API, when either pair of
 *      env vars is set (server-side only, never NEXT_PUBLIC_*):
 *        KV_REST_API_URL + KV_REST_API_TOKEN          (Vercel KV)
 *        UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (Upstash)
 *      Global data lives under `uj:v2:global`, each device under
 *      `uj:v2:user:<user_key>`, as JSON blobs. This is the only durable
 *      option on serverless hosts. Note: read-modify-write is serialised
 *      within one process only; simultaneous writes from different
 *      instances are last-write-wins.
 *   2. A single JSON file: `$DATA_DIR/store.json` when DATA_DIR is set
 *      (a DATA_DIR ending in `.json` is the file path), otherwise
 *      `.data/store.json` under the working directory. Good for local
 *      dev / a long-lived server with a writable disk.
 *   3. Ephemeral fallback: `os.tmpdir()/unseen-japan-store.json`, then
 *      pure in-memory. Survives warm invocations only — NOT durable.
 *      `persistenceStatus()` (surfaced by GET /api/health) reports which
 *      mode is actually in effect so this is never silent.
 *
 * Legacy (v1) flat store files are migrated in place: quiz/orders/
 * messages stay global; the old single-bucket user fields are preserved
 * under a reserved, unreachable user key rather than handed to whichever
 * device asks first, so one visitor's profile/visited list is not
 * disclosed to the next. They are not deleted.
 *
 * No external dependencies are used here (KV is plain fetch).
 */

import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { randomUUID, timingSafeEqual } from "node:crypto";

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

export interface DiaryEntry {
  id: string;
  title: string;
  body: string;
  /** Optional free-form place label the entry is about. */
  place?: string;
  createdAt: string;
}

/** Data shared by every visitor (leaderboard + write-only inboxes). */
export interface GlobalData {
  quizScores: QuizScore[];
  orders: Order[];
  messages: Message[];
}

/** Data belonging to one anonymous device (cookie `uj_user_key`). */
export interface UserData {
  /** Prefecture ids (e.g. "kyoto"), never display names. */
  visitedPrefectures: string[];
  visitedCountries: string[];
  savedFoodIds: string[];
  trips: Trip[];
  profile: Profile | null;
  diaryEntries: DiaryEntry[];
}

/**
 * Merged view returned to API routes: global fields plus (when a
 * user_key is supplied) that device's fields. Kept flat so existing
 * route code and response shapes are unchanged.
 */
export interface StoreData extends GlobalData, UserData {}

export function emptyGlobal(): GlobalData {
  return { quizScores: [], orders: [], messages: [] };
}

export function emptyUser(): UserData {
  return {
    visitedPrefectures: [],
    visitedCountries: [],
    savedFoodIds: [],
    trips: [],
    profile: null,
    diaryEntries: [],
  };
}

export function emptyStore(): StoreData {
  return { ...emptyGlobal(), ...emptyUser() };
}

// ---------------------------------------------------------------------------
// Prefecture ids — canonical form everywhere (API, store, client state).
// Mirrors PREFECTURES_47 in src/data/knowledge-shared.ts (display names);
// each id is the lowercase name. Kept local so this module stays
// dependency-free.
// ---------------------------------------------------------------------------

export const PREFECTURE_IDS = [
  "hokkaido", "aomori", "iwate", "miyagi", "akita", "yamagata",
  "fukushima", "ibaraki", "tochigi", "gunma", "saitama", "chiba",
  "tokyo", "kanagawa", "niigata", "toyama", "ishikawa", "fukui",
  "yamanashi", "nagano", "gifu", "shizuoka", "aichi", "mie", "shiga",
  "kyoto", "osaka", "hyogo", "nara", "wakayama", "tottori", "shimane",
  "okayama", "hiroshima", "yamaguchi", "tokushima", "kagawa", "ehime",
  "kochi", "fukuoka", "saga", "nagasaki", "kumamoto", "oita",
  "miyazaki", "kagoshima", "okinawa",
] as const;

const PREFECTURE_ID_SET = new Set<string>(PREFECTURE_IDS);

/**
 * Normalize a prefecture reference — id ("kyoto"), display name
 * ("Kyoto"), or suffixed form ("Kyoto Prefecture", "Tokyo-to",
 * "Osaka-fu", "Hokkaido-do") — to its canonical id, or null when it is
 * not one of the 47 (e.g. "Nationwide").
 */
export function normalizePrefectureId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  let slug = value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z]+/g, "-")
    .replace(/^-+|-+$/g, "");
  slug = slug.replace(/-(prefecture|ken|fu|to|do)$/, "");
  return PREFECTURE_ID_SET.has(slug) ? slug : null;
}

/** Normalize + dedupe a list of prefecture references to ids, dropping unknowns. */
export function normalizePrefectureIds(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  const out: string[] = [];
  for (const value of values) {
    const id = normalizePrefectureId(value);
    if (id && !out.includes(id)) out.push(id);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Anonymous per-device identity (cookie)
// ---------------------------------------------------------------------------

export const USER_COOKIE = "uj_user_key";

/** Reserved bucket for migrated v1 user data; never issued as a cookie. */
const LEGACY_USER_KEY = "__legacy__";

const USER_KEY_RE = /^[A-Za-z0-9_-]{16,64}$/;

export interface UserKeyContext {
  userKey: string;
  /** True when this request had no (valid) cookie and one was minted. */
  isNew: boolean;
}

/**
 * Read the device's user_key from the request cookie, minting a fresh
 * anonymous one when absent/invalid. Callers must pass the response
 * through `applyUserCookie` so a minted key reaches the browser.
 */
export function getOrCreateUserKey(request: Request): UserKeyContext {
  const header = request.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq < 0) continue;
    if (part.slice(0, eq).trim() !== USER_COOKIE) continue;
    let value = part.slice(eq + 1).trim();
    try {
      value = decodeURIComponent(value);
    } catch {
      /* keep raw value; validation below decides */
    }
    if (USER_KEY_RE.test(value) && value !== LEGACY_USER_KEY) {
      return { userKey: value, isNew: false };
    }
  }
  return { userKey: randomUUID(), isNew: true };
}

/** Set the user_key cookie on a response when it was newly minted. */
export function applyUserCookie<T extends { headers: Headers }>(
  response: T,
  ctx: UserKeyContext,
): T {
  if (ctx.isNew) {
    const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
    response.headers.append(
      "Set-Cookie",
      `${USER_COOKIE}=${encodeURIComponent(ctx.userKey)}; Path=/; ` +
        `Max-Age=${60 * 60 * 24 * 365}; HttpOnly; SameSite=Lax${secure}`,
    );
  }
  return response;
}

/**
 * Optional admin gate for reading orders/messages: only when
 * UJ_ADMIN_TOKEN (or ADMIN_TOKEN) is configured AND the request carries
 * it as `x-admin-token` (or `Authorization: Bearer <token>`). With no
 * token configured, reads are always refused.
 */
export function isAdminRequest(request: Request): boolean {
  const expected = (
    process.env.UJ_ADMIN_TOKEN ??
    process.env.ADMIN_TOKEN ??
    ""
  ).trim();
  if (!expected) return false;
  const bearer = request.headers.get("authorization") ?? "";
  const provided = (
    request.headers.get("x-admin-token") ??
    (bearer.toLowerCase().startsWith("bearer ") ? bearer.slice(7) : "")
  ).trim();
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

// ---------------------------------------------------------------------------
// Normalisation — tolerate hand-edited / partially-written JSON.
// ---------------------------------------------------------------------------

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((v): v is string => typeof v === "string");
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function normalizeProfile(value: unknown): Profile | null {
  return value &&
    typeof value === "object" &&
    typeof (value as Profile).name === "string" &&
    typeof (value as Profile).homeCity === "string"
    ? (value as Profile)
    : null;
}

function normalizeGlobal(raw: unknown): GlobalData {
  const base = emptyGlobal();
  if (!raw || typeof raw !== "object") return base;
  const data = raw as Partial<Record<keyof GlobalData, unknown>>;
  return {
    quizScores: asArray<QuizScore>(data.quizScores),
    orders: asArray<Order>(data.orders),
    messages: asArray<Message>(data.messages),
  };
}

function normalizeUser(raw: unknown): UserData {
  const base = emptyUser();
  if (!raw || typeof raw !== "object") return base;
  const data = raw as Partial<Record<keyof UserData, unknown>>;
  return {
    // Stored names from before the id migration become ids here.
    visitedPrefectures: normalizePrefectureIds(data.visitedPrefectures),
    visitedCountries: asStringArray(data.visitedCountries),
    savedFoodIds: asStringArray(data.savedFoodIds),
    trips: asArray<Trip>(data.trips),
    profile: normalizeProfile(data.profile),
    diaryEntries: asArray<DiaryEntry>(data.diaryEntries).filter(
      (e) => e && typeof e.id === "string" && typeof e.body === "string",
    ),
  };
}

function normalizeStore(raw: unknown): StoreData {
  return { ...normalizeGlobal(raw), ...normalizeUser(raw) };
}

interface StoreDoc {
  version: 2;
  global: GlobalData;
  users: Record<string, UserData>;
}

function emptyDoc(): StoreDoc {
  return { version: 2, global: emptyGlobal(), users: {} };
}

/** Accept a v2 doc, or migrate a legacy v1 flat store object. */
function normalizeDoc(raw: unknown): StoreDoc {
  if (!raw || typeof raw !== "object") return emptyDoc();
  const data = raw as Record<string, unknown>;
  if (data.version === 2 && data.global && typeof data.global === "object") {
    const users: Record<string, UserData> = {};
    if (data.users && typeof data.users === "object") {
      for (const [key, value] of Object.entries(
        data.users as Record<string, unknown>,
      )) {
        users[key] = normalizeUser(value);
      }
    }
    return { version: 2, global: normalizeGlobal(data.global), users };
  }
  // v1: one flat bucket for everybody. Global fields carry over; user
  // fields are parked under the reserved legacy key (preserved, but
  // never served to a device — see file header).
  const doc = emptyDoc();
  doc.global = normalizeGlobal(data);
  doc.users[LEGACY_USER_KEY] = normalizeUser(data);
  return doc;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

// ---------------------------------------------------------------------------
// Backend 1: Vercel KV / Upstash Redis REST
// ---------------------------------------------------------------------------

interface KvConfig {
  url: string;
  token: string;
}

function kvConfig(): KvConfig | null {
  const url = (
    process.env.KV_REST_API_URL ??
    process.env.UPSTASH_REDIS_REST_URL ??
    ""
  ).trim();
  const token = (
    process.env.KV_REST_API_TOKEN ??
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    ""
  ).trim();
  return url && token ? { url: url.replace(/\/+$/, ""), token } : null;
}

const KV_GLOBAL_KEY = "uj:v2:global";
const kvUserKey = (userKey: string) => `uj:v2:user:${userKey}`;

/** Last KV failure, for health reporting; cleared on success. */
let kvLastError: string | null = null;

async function kvCommand(args: string[]): Promise<unknown> {
  const config = kvConfig();
  if (!config) throw new Error("KV is not configured");
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(5000),
    cache: "no-store",
  });
  const payload = (await res.json().catch(() => null)) as {
    result?: unknown;
    error?: string;
  } | null;
  if (!res.ok || !payload || payload.error) {
    throw new Error(
      `KV ${args[0]} failed (${res.status})${payload?.error ? `: ${payload.error}` : ""}`,
    );
  }
  kvLastError = null;
  return payload.result ?? null;
}

async function kvGetJson(key: string): Promise<unknown> {
  const result = await kvCommand(["GET", key]);
  if (typeof result !== "string" || !result) return null;
  try {
    return JSON.parse(result) as unknown;
  } catch {
    return null;
  }
}

async function kvSetJson(key: string, value: unknown): Promise<void> {
  await kvCommand(["SET", key, JSON.stringify(value)]);
}

// ---------------------------------------------------------------------------
// Backend 2/3: JSON file, tmpdir, then in-memory (ephemeral)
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

let docCache: StoreDoc | null = null;
/** Path that last succeeded for a read/write, so we stop probing. */
let resolvedPath: string | null = null;
/** True once a write has only succeeded in memory (no writable file). */
let memoryOnly = false;

async function tryReadDoc(filePath: string): Promise<StoreDoc | null> {
  try {
    const text = await fs.readFile(filePath, "utf8");
    if (!text.trim()) return null;
    return normalizeDoc(JSON.parse(text) as unknown);
  } catch {
    return null;
  }
}

async function tryWriteDoc(filePath: string, doc: StoreDoc): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    // Write-then-rename so a crash mid-write cannot corrupt the store.
    const tmpPath = `${filePath}.${process.pid}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(doc, null, 2), "utf8");
    await fs.rename(tmpPath, filePath);
    return true;
  } catch {
    return false;
  }
}

async function loadDoc(): Promise<StoreDoc> {
  if (docCache) return docCache;
  const candidates = resolvedPath
    ? [resolvedPath]
    : [primaryPath(), fallbackPath()];
  for (const candidate of candidates) {
    const doc = await tryReadDoc(candidate);
    if (doc) {
      docCache = doc;
      resolvedPath = candidate;
      return docCache;
    }
  }
  docCache = emptyDoc();
  return docCache;
}

async function saveDoc(doc: StoreDoc): Promise<void> {
  docCache = clone(doc);
  const candidates = resolvedPath
    ? [resolvedPath, primaryPath(), fallbackPath()]
    : [primaryPath(), fallbackPath()];
  const tried = new Set<string>();
  for (const candidate of candidates) {
    if (tried.has(candidate)) continue;
    tried.add(candidate);
    if (await tryWriteDoc(candidate, docCache)) {
      resolvedPath = candidate;
      memoryOnly = false;
      return;
    }
  }
  memoryOnly = true; // serving from the in-memory cache only
}

// ---------------------------------------------------------------------------
// Scope IO — KV when configured, file/memory otherwise (and as the
// ephemeral fallback if KV is configured but unreachable).
// ---------------------------------------------------------------------------

async function readGlobal(): Promise<GlobalData> {
  if (kvConfig()) {
    try {
      return normalizeGlobal(await kvGetJson(KV_GLOBAL_KEY));
    } catch (err) {
      kvLastError = err instanceof Error ? err.message : String(err);
    }
  }
  return clone((await loadDoc()).global);
}

async function writeGlobal(data: GlobalData): Promise<void> {
  const normalized = normalizeGlobal(data);
  if (kvConfig()) {
    try {
      await kvSetJson(KV_GLOBAL_KEY, normalized);
      return;
    } catch (err) {
      kvLastError = err instanceof Error ? err.message : String(err);
    }
  }
  const doc = await loadDoc();
  doc.global = normalized;
  await saveDoc(doc);
}

async function readUser(userKey: string): Promise<UserData> {
  if (kvConfig()) {
    try {
      return normalizeUser(await kvGetJson(kvUserKey(userKey)));
    } catch (err) {
      kvLastError = err instanceof Error ? err.message : String(err);
    }
  }
  const doc = await loadDoc();
  return clone(doc.users[userKey] ?? emptyUser());
}

async function writeUser(userKey: string, data: UserData): Promise<void> {
  const normalized = normalizeUser(data);
  if (kvConfig()) {
    try {
      await kvSetJson(kvUserKey(userKey), normalized);
      return;
    } catch (err) {
      kvLastError = err instanceof Error ? err.message : String(err);
    }
  }
  const doc = await loadDoc();
  doc.users[userKey] = normalized;
  await saveDoc(doc);
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Read the merged store. With a userKey, user fields are that device's;
 * without one they are empty (global-only reads: leaderboard, admin
 * order/message listing).
 */
export async function readStore(userKey?: string): Promise<StoreData> {
  const [global, user] = await Promise.all([
    readGlobal(),
    userKey ? readUser(userKey) : Promise.resolve(emptyUser()),
  ]);
  return { ...global, ...user };
}

/**
 * Persist a merged store. Global fields always write; user fields write
 * only when a userKey is given (so a global-only write can never clobber
 * a device's data with the empty user slice it was read with).
 */
export async function writeStore(
  data: StoreData,
  userKey?: string,
): Promise<void> {
  const normalized = normalizeStore(data);
  await writeGlobal(normalized);
  if (userKey) await writeUser(userKey, normalized);
}

export type StoreUpdater = (
  data: StoreData,
) => StoreData | void | Promise<StoreData | void>;

/** Promise chain serialising updates within this process. */
let queue: Promise<unknown> = Promise.resolve();

/**
 * Read-modify-write as one serialised step. The updater may mutate the
 * draft it receives and return nothing, or return a replacement object.
 * Pass the device userKey for user-scoped routes; omit it for
 * global-only writes (orders, messages, quiz scores). Returns the
 * stored data (a copy).
 */
export async function updateStore(
  fn: StoreUpdater,
  userKey?: string,
): Promise<StoreData> {
  const run = async (): Promise<StoreData> => {
    const draft = await readStore(userKey);
    // Deep copy: normalize* reuses array references, and the updater
    // mutates the draft in place, so a shallow snapshot would compare
    // equal to itself and the write would be skipped.
    const before = clone(normalizeStore(draft));
    const result = await fn(draft);
    const next = normalizeStore(result ?? draft);
    // Write only the slices that actually changed, so a user-scoped
    // update never rewrites (and cannot clobber) the global blob, and
    // vice versa.
    const globalChanged =
      JSON.stringify(normalizeGlobal(next)) !==
      JSON.stringify(normalizeGlobal(before));
    const userChanged =
      JSON.stringify(normalizeUser(next)) !==
      JSON.stringify(normalizeUser(before));
    if (globalChanged) await writeGlobal(next);
    if (userKey && userChanged) await writeUser(userKey, next);
    return clone(next);
  };
  // Chain onto the queue so concurrent requests cannot interleave a
  // read-modify-write and lose each other's changes (within one process).
  const pending = queue.then(run, run);
  queue = pending.catch(() => undefined);
  return pending;
}

// ---------------------------------------------------------------------------
// Persistence reporting (GET /api/health)
// ---------------------------------------------------------------------------

export type PersistenceMode = "kv" | "file" | "ephemeral";

export interface PersistenceStatus {
  mode: PersistenceMode;
  /** True when data survives restarts / new serverless instances. */
  durable: boolean;
  detail: string;
}

export async function persistenceStatus(): Promise<PersistenceStatus> {
  if (kvConfig()) {
    try {
      await kvCommand(["PING"]);
      return {
        mode: "kv",
        durable: true,
        detail: "Vercel KV / Upstash Redis REST is configured and reachable.",
      };
    } catch (err) {
      kvLastError = err instanceof Error ? err.message : String(err);
      return {
        mode: "ephemeral",
        durable: false,
        detail:
          "KV env vars are set but KV is unreachable; serving from " +
          `ephemeral fallback. Last error: ${kvLastError}`,
      };
    }
  }
  await loadDoc();
  if (resolvedPath && resolvedPath !== fallbackPath() && !memoryOnly) {
    return {
      mode: "file",
      durable: true,
      detail: `Local JSON file store at ${resolvedPath}.`,
    };
  }
  if (!resolvedPath && !memoryOnly) {
    // Nothing written yet: durable iff the primary location's directory
    // (or the working directory, for a not-yet-created .data/) is writable.
    for (const dir of [path.dirname(primaryPath()), process.cwd()]) {
      try {
        await fs.access(dir, fs.constants.W_OK);
        return {
          mode: "file",
          durable: true,
          detail: `Local JSON file store (will write to ${primaryPath()}).`,
        };
      } catch {
        /* try next */
      }
    }
  }
  return {
    mode: "ephemeral",
    durable: false,
    detail:
      "No KV env vars and no writable data directory: data is kept in " +
      "tmpdir/memory and will not survive restarts. Set " +
      "KV_REST_API_URL + KV_REST_API_TOKEN (Vercel KV) or " +
      "UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN for durability.",
  };
}
