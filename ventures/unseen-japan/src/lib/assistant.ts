/**
 * Unseen Japan — travel assistant.
 *
 * A rule-based engine over the site's own data (src/data/*): prefectures,
 * foods, trains and places. It answers questions about a prefecture, food
 * in a place, trains between cities, best season, budget, emergency
 * numbers, and greetings, with a helpful fallback for anything else.
 *
 * Optional upgrade: if `OPENAI_API_KEY` is set in the environment, the
 * question (plus a small grounding context built from the same data) is
 * sent to OpenAI chat completions with a short timeout. Any error,
 * timeout, or empty reply silently falls back to the rule-based answer,
 * so the assistant works with no key and no external service.
 */

import { PREFECTURES } from "@/src/data/prefectures";
import { FOODS } from "@/src/data/foods";
import { TRAINS } from "@/src/data/trains";
import { PLACES } from "@/src/data/places";

// ---------------------------------------------------------------------------
// Loose views over the data contracts. The data modules own their exact
// types; here we only rely on the contracted fields and coerce defensively
// (a field may be a string or a list of strings).
// ---------------------------------------------------------------------------

interface PrefectureLike {
  name: string;
  places?: unknown;
  food?: unknown;
  bestSeason?: unknown;
  access?: unknown;
  costPerDayYen?: unknown;
  emergency?: unknown;
  [key: string]: unknown;
}

interface FoodLike {
  name: string;
  prefecture?: unknown;
  description?: unknown;
  [key: string]: unknown;
}

interface TrainLike {
  from?: unknown;
  to?: unknown;
  duration?: unknown;
  fareYen?: unknown;
  name?: unknown;
  line?: unknown;
  [key: string]: unknown;
}

interface PlaceLike {
  name: string;
  category?: unknown;
  prefecture?: unknown;
  city?: unknown;
  description?: unknown;
  [key: string]: unknown;
}

const prefectures = PREFECTURES as unknown as PrefectureLike[];
const foods = FOODS as unknown as FoodLike[];
const trains = TRAINS as unknown as TrainLike[];
const places = PLACES as unknown as PlaceLike[];

// ---------------------------------------------------------------------------
// Small coercion / matching helpers
// ---------------------------------------------------------------------------

function asText(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (Array.isArray(value)) {
    return value.map(asText).filter(Boolean).join(", ");
  }
  if (value && typeof value === "object") {
    return Object.values(value as Record<string, unknown>)
      .map(asText)
      .filter(Boolean)
      .join(", ");
  }
  return "";
}

function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(asText).filter(Boolean);
  const text = asText(value);
  return text ? [text] : [];
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
}

function yen(value: unknown): string {
  const n = asNumber(value);
  return n === null ? "" : `¥${Math.round(n).toLocaleString("en-US")}`;
}

function norm(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function mentions(questionNorm: string, name: string): boolean {
  const target = norm(name);
  if (!target) return false;
  return ` ${questionNorm} `.includes(` ${target} `) || questionNorm.includes(target);
}

/** Longest-name-first match so "Kyoto" wins over a shorter substring. */
function findPrefecture(q: string): PrefectureLike | null {
  const sorted = [...prefectures].sort((a, b) => b.name.length - a.name.length);
  return sorted.find((p) => mentions(q, p.name)) ?? null;
}

function findFood(q: string): FoodLike | null {
  const sorted = [...foods].sort((a, b) => b.name.length - a.name.length);
  return sorted.find((f) => mentions(q, f.name)) ?? null;
}

function foodsIn(prefectureName: string): FoodLike[] {
  const target = norm(prefectureName);
  return foods.filter((f) => norm(asText(f.prefecture)) === target);
}

function placesIn(prefectureName: string): PlaceLike[] {
  const target = norm(prefectureName);
  return places.filter(
    (p) =>
      norm(asText(p.prefecture)) === target || norm(asText(p.city)) === target,
  );
}

function hasAny(q: string, words: string[]): boolean {
  return words.some((w) => q.includes(w));
}

// ---------------------------------------------------------------------------
// Answer builders
// ---------------------------------------------------------------------------

function prefectureAnswer(p: PrefectureLike, q: string): string {
  const parts: string[] = [];

  if (hasAny(q, ["season", "when", "weather", "visit", "best time", "month"])) {
    const season = asText(p.bestSeason);
    if (season) parts.push(`The best season to visit ${p.name} is ${season}.`);
  }
  if (hasAny(q, ["budget", "cost", "expensive", "cheap", "price", "money", "yen", "per day"])) {
    const cost = yen(p.costPerDayYen);
    if (cost) {
      parts.push(
        `Budget around ${cost} per day in ${p.name} for food, local transport and sights (before hotels and long-distance trains).`,
      );
    }
  }
  if (hasAny(q, ["get to", "get there", "access", "reach", "travel to", "airport", "station"])) {
    const access = asText(p.access);
    if (access) parts.push(`Getting to ${p.name}: ${access}`);
  }
  if (hasAny(q, ["food", "eat", "dish", "cuisine", "restaurant", "try"])) {
    const local = foodsIn(p.name).map((f) => f.name);
    const listed = asList(p.food).flatMap((s) => s.split(",").map((x) => x.trim()).filter(Boolean));
    const seen = new Set<string>();
    const all = [...local, ...listed]
      .filter((x) => {
        const k = x.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, 6);
    if (all.length) parts.push(`Food to try in ${p.name}: ${all.join(", ")}.`);
  }
  if (hasAny(q, ["place", "see", "sight", "visit", "attraction", "do in", "things to do", "spot"])) {
    const local = placesIn(p.name).map((pl) => pl.name);
    const listed = asList(p.places);
    const all = [...new Set([...listed, ...local])].slice(0, 6);
    if (all.length) parts.push(`Places to see in ${p.name}: ${all.join(", ")}.`);
  }

  if (parts.length) return parts.join(" ");

  // General overview.
  const overview: string[] = [`${p.name} is one of Japan's 47 prefectures.`];
  const sights = asList(p.places).slice(0, 4);
  if (sights.length) overview.push(`Known for ${sights.join(", ")}.`);
  const food = asList(p.food).slice(0, 3);
  if (food.length) overview.push(`Try ${food.join(", ")}.`);
  const season = asText(p.bestSeason);
  if (season) overview.push(`Best season: ${season}.`);
  const cost = yen(p.costPerDayYen);
  if (cost) overview.push(`Typical daily budget: about ${cost}.`);
  const access = asText(p.access);
  if (access) overview.push(`Access: ${access}`);
  overview.push(
    `Ask me about food, places, trains, seasons or budget in ${p.name} for more detail.`,
  );
  return overview.join(" ");
}

function trainAnswer(q: string): string | null {
  const cityMentioned = (value: unknown): boolean => {
    const city = asText(value);
    return city.length > 0 && mentions(q, city);
  };

  const bothEnds = trains.filter(
    (t) => cityMentioned(t.from) && cityMentioned(t.to),
  );
  const oneEnd = trains.filter(
    (t) => cityMentioned(t.from) || cityMentioned(t.to),
  );
  const matches = (bothEnds.length ? bothEnds : oneEnd).slice(0, 5);
  if (!matches.length) return null;

  const lines = matches.map((t) => {
    const route = `${asText(t.from)} → ${asText(t.to)}`;
    const duration = asText(t.duration);
    const fare = yen(t.fareYen);
    const name = asText(t.name) || asText(t.line);
    const details = [
      name,
      duration ? `about ${duration}` : "",
      fare ? `around ${fare}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    return details ? `${route} (${details})` : route;
  });

  return bothEnds.length
    ? `Train options: ${lines.join("; ")}. Times and fares are typical values — check the departure board or a route planner on the day.`
    : `Trains involving that city include: ${lines.join("; ")}. Tell me both cities (for example, "train from Tokyo to Kyoto") and I will narrow it down.`;
}

function budgetAnswer(): string {
  const withCost = prefectures
    .map((p) => ({ name: p.name, cost: asNumber(p.costPerDayYen) }))
    .filter((p): p is { name: string; cost: number } => p.cost !== null)
    .sort((a, b) => a.cost - b.cost);
  if (!withCost.length) {
    return "Daily costs vary a lot by city. As a rough guide, budget ¥8,000–¥15,000 per day for food, local transport and sights in big cities, less in rural areas — hotels and long-distance trains are extra.";
  }
  const cheapest = withCost.slice(0, 3);
  const priciest = withCost.slice(-3).reverse();
  const avg = Math.round(
    withCost.reduce((sum, p) => sum + p.cost, 0) / withCost.length,
  );
  const fmt = (list: { name: string; cost: number }[]) =>
    list.map((p) => `${p.name} (${yen(p.cost)})`).join(", ");
  return (
    `Across the prefectures I track, a typical day (food, local transport, sights; hotels and long-distance trains extra) averages about ${yen(avg)}. ` +
    `Cheapest: ${fmt(cheapest)}. Most expensive: ${fmt(priciest)}. ` +
    `Ask about a specific prefecture, like "budget for Kyoto", for its number.`
  );
}

function seasonAnswer(): string {
  const sample = prefectures
    .filter((p) => asText(p.bestSeason))
    .slice(0, 5)
    .map((p) => `${p.name}: ${asText(p.bestSeason)}`);
  const base =
    "Japan is a four-season country: spring (late March–April) for cherry blossom, autumn (October–November) for red leaves, winter for snow in the north and mountains, and summer for festivals and the coasts — though summer is hot and humid.";
  return sample.length
    ? `${base} A few examples — ${sample.join("; ")}. Ask about any prefecture for its best season.`
    : base;
}

function emergencyAnswer(p: PrefectureLike | null): string {
  const base =
    "In Japan, call 110 for police and 119 for fire or ambulance. Both are free, work from any phone, and 119 can usually connect you to English support. For non-urgent medical advice in English, the Japan Visitor Hotline (050-3816-2787) runs 24 hours.";
  const local = p ? asText(p.emergency) : "";
  return local ? `${base} In ${p?.name}: ${local}` : base;
}

function placeAnswer(q: string): string | null {
  const categories = [
    ...new Set(places.map((p) => asText(p.category)).filter(Boolean)),
  ];
  const matchedCategory = categories.find((c) => mentions(q, c));
  const keyword = [
    "temple", "shrine", "castle", "museum", "park", "garden", "beach",
    "mountain", "onsen", "market", "tower", "lake", "waterfall", "island",
  ].find((k) => q.includes(k));

  const term = matchedCategory ?? keyword;
  if (!term) return null;
  const matches = places
    .filter(
      (p) =>
        norm(asText(p.category)).includes(norm(term)) ||
        norm(p.name).includes(norm(term)),
    )
    .slice(0, 6);
  if (!matches.length) return null;
  const list = matches
    .map((p) => {
      const where = asText(p.prefecture) || asText(p.city);
      return where ? `${p.name} (${where})` : p.name;
    })
    .join(", ");
  return `Some ${term} spots to look at: ${list}. Open the prefecture guide for details, or ask me about a specific prefecture.`;
}

const FALLBACK =
  "I can help with Japan travel basics from this site's guides. Try asking: " +
  '"What should I see in Kyoto?", "What food is Osaka famous for?", ' +
  '"Train from Tokyo to Kyoto?", "When is the best season for Hokkaido?", ' +
  '"How much budget per day in Okinawa?", or "Emergency numbers in Japan".';

// ---------------------------------------------------------------------------
// Rule-based engine
// ---------------------------------------------------------------------------

export function ruleBasedAnswer(question: string): string {
  const q = norm(question);
  if (!q) return FALLBACK;

  if (/^(hi|hello|hey|konnichiwa|ohayo|good morning|good afternoon|good evening)\b/.test(q)) {
    return "Konnichiwa! I am the Unseen Japan assistant. Ask me about a prefecture, local food, trains between cities, the best season to visit, daily budgets, or emergency numbers.";
  }
  if (hasAny(q, ["thank", "arigato", "thanks"])) {
    return "You're welcome — dou itashimashite! Anything else about Japan I can help with?";
  }

  const prefecture = findPrefecture(q);

  if (hasAny(q, ["emergency", "police", "ambulance", "fire department", "hospital", "110", "119", "accident"])) {
    return emergencyAnswer(prefecture);
  }

  const wantsTrain = hasAny(q, [
    "train", "shinkansen", "bullet train", "rail", "how to get from",
    "get from", "travel from", "go from",
  ]);
  if (wantsTrain) {
    const answer = trainAnswer(q);
    if (answer) return answer;
    if (!prefecture) {
      return "Tell me the two cities, for example \"train from Tokyo to Kyoto\", and I will look up the route, typical duration and fare.";
    }
  }

  const food = findFood(q);
  if (food && !prefecture) {
    const where = asText(food.prefecture);
    const description = asText(food.description);
    return (
      `${food.name}${where ? ` is a speciality of ${where}` : " is a Japanese dish"}.` +
      (description ? ` ${description}` : "") +
      (where ? ` Ask me what else to eat in ${where}.` : "")
    );
  }

  if (prefecture) return prefectureAnswer(prefecture, q);

  if (hasAny(q, ["budget", "cost", "expensive", "cheap", "how much money", "per day"])) {
    return budgetAnswer();
  }
  if (hasAny(q, ["season", "when to visit", "best time", "cherry blossom", "sakura", "autumn leaves", "weather"])) {
    return seasonAnswer();
  }
  if (hasAny(q, ["food", "eat", "dish", "cuisine", "restaurant"])) {
    const sample = foods
      .slice(0, 6)
      .map((f) => {
        const where = asText(f.prefecture);
        return where ? `${f.name} (${where})` : f.name;
      })
      .join(", ");
    return sample
      ? `Every prefecture has its own speciality. A few to start with: ${sample}. Ask "what food is <prefecture> famous for?" for a local list.`
      : "Every prefecture has its own speciality — ask me about food in a specific prefecture, like Kyoto or Osaka.";
  }

  const place = placeAnswer(q);
  if (place) return place;

  if (hasAny(q, ["prefecture", "47", "how many"])) {
    const names = prefectures.slice(0, 8).map((p) => p.name).join(", ");
    return `Japan has 47 prefectures${names ? `, including ${names}` : ""}. Ask about any one of them — places, food, seasons, access or budget.`;
  }

  return FALLBACK;
}

// ---------------------------------------------------------------------------
// Optional OpenAI upgrade (only when OPENAI_API_KEY is set)
// ---------------------------------------------------------------------------

function groundingContext(question: string): string {
  const q = norm(question);
  const lines: string[] = [];
  const p = findPrefecture(q);
  if (p) {
    lines.push(
      `Prefecture ${p.name}: places=${asText(p.places)}; food=${asText(p.food)}; bestSeason=${asText(p.bestSeason)}; access=${asText(p.access)}; costPerDayYen=${asText(p.costPerDayYen)}; emergency=${asText(p.emergency)}`,
    );
    const localFoods = foodsIn(p.name).map((f) => f.name);
    if (localFoods.length) lines.push(`Foods in ${p.name}: ${localFoods.join(", ")}`);
  }
  const train = trainAnswer(q);
  if (train) lines.push(train);
  lines.push(`Rule-based draft answer: ${ruleBasedAnswer(question)}`);
  return lines.join("\n");
}

async function openAiAnswer(question: string, apiKey: string): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 400,
        messages: [
          {
            role: "system",
            content:
              "You are the Unseen Japan travel assistant. Answer briefly and helpfully about travel in Japan, grounded in the context provided. If the context does not cover it, say what you know generally and suggest a related topic. Never invent prices or emergency numbers: police is 110, fire/ambulance is 119.",
          },
          {
            role: "user",
            content: `Context:\n${groundingContext(question)}\n\nQuestion: ${question}`,
          },
        ],
      }),
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const answer = data.choices?.[0]?.message?.content?.trim();
    return answer ? answer : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

/** Answer a question: OpenAI when configured and reachable, else rules. */
export async function answerQuestion(question: string): Promise<string> {
  const trimmed = question.trim();
  if (!trimmed) return FALLBACK;
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (apiKey) {
    const ai = await openAiAnswer(trimmed, apiKey);
    if (ai) return ai;
  }
  return ruleBasedAnswer(trimmed);
}
