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
 *
 * Knowledge Hub grounding: every question is also matched against the
 * 917-place knowledge base (src/data/knowledge.ts, server-only) by place
 * name, prefecture/region, category intent (food, onsen, hidden, …),
 * station and season. The top matches are woven into the answer as
 * markdown-style links — [Name](/places/id) — with why-famous, station
 * and food facts, and are included in the LLM grounding context too.
 * components/Assistant.tsx renders those links as anchors.
 */

import { PREFECTURES } from "@/src/data/prefectures";
import { FOODS } from "@/src/data/foods";
import { TRAINS } from "@/src/data/trains";
import { PLACES } from "@/src/data/places";
import {
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_PLACES,
  KNOWLEDGE_REGIONS,
  PREFECTURES_47,
  type KnowledgeCategory,
  type KnowledgePlace,
} from "@/src/data/knowledge";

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
// Knowledge Hub grounding (917 places, server-side only)
// ---------------------------------------------------------------------------

export interface AssistantPlace {
  id: string;
  name: string;
  /** Site-relative URL, e.g. /places/nishiki-market (client adds BASE). */
  url: string;
}

const CATEGORY_INTENT: Array<[KnowledgeCategory, string[]]> = [
  ["Food", ["food", "eat", "dish", "cuisine", "restaurant", "taste", "snack", "market", "ramen", "sushi", "sake", "matcha", "noodle", "street food"]],
  ["Hidden", ["hidden", "secret", "quiet", "off the beaten", "lesser known", "undiscovered", "local gem", "avoid crowds", "crowds"]],
  ["Onsen", ["onsen", "hot spring", "hot springs", "bath town", "rotenburo"]],
  ["Island", ["island", "islands", "beach", "coast", "ferry"]],
  ["Anime/Manga", ["anime", "manga", "ghibli", "pokemon", "cosplay", "otaku"]],
  ["Samurai/History", ["samurai", "castle", "shogun", "edo", "history", "historical", "battlefield"]],
  ["Festival", ["festival", "matsuri", "fireworks", "hanabi"]],
  ["Nature", ["nature", "mountain", "lake", "waterfall", "forest", "garden", "hiking", "hike", "volcano", "gorge"]],
  ["Heritage", ["heritage", "unesco", "world heritage", "shrine", "temple"]],
  ["Station", ["station", "train station", "railway", "shinkansen station"]],
  ["Dark History", ["dark history", "war", "atomic", "memorial", "ruins"]],
  ["Famous", ["famous", "must see", "must-see", "iconic", "landmark", "top sights", "best places"]],
  ["City", ["city", "town", "neighbourhood", "neighborhood", "district", "shopping"]],
];

const SEASON_INTENT: Array<[string, string[]]> = [
  ["spring", ["spring", "sakura", "cherry blossom", "hanami", "april", "march"]],
  ["summer", ["summer", "july", "august", "beach season"]],
  ["autumn", ["autumn", "fall", "red leaves", "momiji", "october", "november"]],
  ["winter", ["winter", "snow", "ski", "december", "january", "february"]],
];

const NAME_STOPWORDS = new Set([
  "japan", "japanese", "city", "town", "station", "area", "district",
  "the", "and", "with", "from", "near", "what", "where", "when", "which",
  "should", "visit", "place", "places", "best", "good", "tell", "about",
  "food", "eat", "famous", "known", "things", "there", "this", "that",
  ...PREFECTURES_47.map((p) => p.toLowerCase()),
  ...KNOWLEDGE_REGIONS.map((r) => r.toLowerCase()),
]);

const firstSentence = (text: string, max = 180): string => {
  const clean = text.replace(/\s+/g, " ").trim();
  const cut = clean.split(/(?<=[.!?])\s/)[0] ?? clean;
  return cut.length <= max ? cut : `${cut.slice(0, max - 1).trimEnd()}…`;
};

/**
 * Rank knowledge-base places for a question. A place only qualifies with
 * a real anchor — a named prefecture/region/place, a category or season
 * intent, or a food/station term — so generic questions (budget,
 * emergency) get no forced place links.
 */
export function matchedKnowledgePlaces(question: string, limit = 4): KnowledgePlace[] {
  const q = norm(question);
  if (!q) return [];
  const qTokens = new Set(q.split(" ").filter((t) => t.length >= 4 && !NAME_STOPWORDS.has(t)));

  const prefectureHit = PREFECTURES_47.find((p) => mentions(q, p)) ?? null;
  const regionHit = KNOWLEDGE_REGIONS.find(
    (r) => r !== "Nationwide" && (
      mentions(q, r.replace(" & ", " and "))
      // "Kyushu" or "Okinawa" alone should anchor "Kyushu & Okinawa".
      || r.split(" & ").some((part) => mentions(q, part))
    ),
  ) ?? null;
  const categoryHits = CATEGORY_INTENT
    .filter(([, words]) => hasAny(q, words))
    .map(([category]) => category)
    .filter((c) => (KNOWLEDGE_CATEGORIES as readonly string[]).includes(c));
  const seasonHits = SEASON_INTENT
    .filter(([, words]) => hasAny(q, words))
    .map(([season]) => season);
  const foodIntent = categoryHits.includes("Food");

  const scored: Array<{ place: KnowledgePlace; score: number }> = [];
  for (const place of KNOWLEDGE_PLACES) {
    let score = 0;
    let anchored = false;

    if (prefectureHit && place.prefecture === prefectureHit) { score += 50; anchored = true; }
    if (regionHit && place.region === regionHit) { score += 35; anchored = true; }

    const nameNorm = norm(place.name);
    if (nameNorm.length >= 5 && q.includes(nameNorm)) {
      score += 90; anchored = true;
    } else {
      const nameTokens = nameNorm.split(" ")
        .filter((t) => t.length >= 4 && !NAME_STOPWORDS.has(t));
      const hits = nameTokens.filter((t) => qTokens.has(t)).length;
      if (hits > 0 && hits >= Math.min(2, nameTokens.length)) {
        score += 14 * hits; anchored = true;
      }
    }

    for (const category of categoryHits) {
      if (place.categories.includes(category)) { score += 30; anchored = true; }
    }
    for (const season of seasonHits) {
      if (place.seasons.includes(season as KnowledgePlace["seasons"][number])) {
        score += 15; anchored = true;
      } else if (place.seasons.includes("year-round")) {
        score += 4;
      }
    }

    if (qTokens.size) {
      const foodText = norm(place.foodNearby);
      const stationText = norm(`${place.stationHub} ${place.nearestStation}`);
      let foodHits = 0;
      let stationHits = 0;
      for (const token of qTokens) {
        if (foodText.includes(token)) foodHits += 1;
        if (stationText.includes(token)) stationHits += 1;
      }
      if (foodHits) { score += 10 * Math.min(foodHits, 3); anchored = true; }
      if (stationHits && hasAny(q, ["station", "train", "near", "reach", "get to"])) {
        score += 10 * Math.min(stationHits, 2); anchored = true;
      }
    }

    if (!anchored) continue;
    // A named prefecture should not drag in unrelated places from it:
    // require a category/season/food/name signal on top, unless the
    // question is a general "what to see in X" (no other intent at all).
    const hasIntent = categoryHits.length > 0 || seasonHits.length > 0;
    if (prefectureHit && place.prefecture === prefectureHit && hasIntent && score <= 50) continue;
    if (place.categories.includes("Famous")) score += 3;
    if (foodIntent && place.foodNearby.trim()) score += 4;
    if (foodIntent && place.categories[0] === "Food") score += 6;
    scored.push({ place, score });
  }

  scored.sort((a, b) => b.score - a.score || a.place.name.localeCompare(b.place.name));

  const picked: KnowledgePlace[] = [];
  const seenNames = new Set<string>();
  const perPrefecture = new Map<string, number>();
  for (const { place } of scored) {
    const key = norm(place.name.split(",")[0] ?? place.name);
    if (seenNames.has(key)) continue;
    if (!prefectureHit && (perPrefecture.get(place.prefecture) ?? 0) >= 2) continue;
    seenNames.add(key);
    perPrefecture.set(place.prefecture, (perPrefecture.get(place.prefecture) ?? 0) + 1);
    picked.push(place);
    if (picked.length >= limit) break;
  }
  return picked;
}

const placeLink = (place: KnowledgePlace): string => `[${place.name}](/places/${place.id})`;

/** "From the Knowledge Hub:" block with linked, fact-carrying place lines. */
function knowledgeBlock(places: KnowledgePlace[], question: string): string {
  const q = norm(question);
  const foodIntent = hasAny(q, ["food", "eat", "dish", "cuisine", "restaurant", "taste", "try"]);
  const lines = places.map((place) => {
    const facts = [
      firstSentence(place.whyFamous),
      place.stationHub ? `🚉 ${place.stationHub}` : "",
      place.foodNearby.trim()
        ? `🍜 ${firstSentence(place.foodNearby, foodIntent ? 140 : 90)}`
        : "",
    ].filter(Boolean).join(" ");
    return `• ${placeLink(place)} (${place.prefecture}) — ${facts}`;
  });
  return `From the Knowledge Hub (${KNOWLEDGE_PLACES.length} places):\n${lines.join("\n")}`;
}

// ---------------------------------------------------------------------------
// Rule-based engine
// ---------------------------------------------------------------------------

function ruleBasedAnswerCore(question: string): string {
  const q = norm(question);
  if (!q) return FALLBACK;

  if (/^(hi|hello|hey|konnichiwa|ohayo|good morning|good afternoon|good evening)\b/.test(q)) {
    return "Konnichiwa! I am Unseen Guide, your guide to the Japan most visitors never see. Ask me about a prefecture, local food, trains between cities, the best season to visit, daily budgets, or emergency numbers.";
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

/**
 * Rule-based answer with Knowledge Hub grounding woven in: the classic
 * rule answer first, then the top matched places as [Name](/places/id)
 * links with why-famous / station / food facts. Greetings, thanks and
 * emergency answers stay link-free; a fallback with matches leads with
 * the places instead.
 */
export function ruleBasedAnswer(question: string): string {
  const base = ruleBasedAnswerCore(question);
  const q = norm(question);
  if (
    /^(hi|hello|hey|konnichiwa|ohayo|good morning|good afternoon|good evening)\b/.test(q)
    || hasAny(q, ["thank", "arigato", "emergency", "police", "ambulance", "accident"])
  ) {
    return base;
  }
  const matches = matchedKnowledgePlaces(question);
  if (!matches.length) return base;
  const block = knowledgeBlock(matches, question);
  if (base === FALLBACK) {
    return `${block}\n\n${FALLBACK}`;
  }
  return `${base}\n\n${block}`;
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
  const matches = matchedKnowledgePlaces(question, 5);
  if (matches.length) {
    lines.push(
      "Knowledge Hub places matched to this question (cite them as markdown links exactly like [Name](/places/id); never invent other place links):",
    );
    for (const place of matches) {
      lines.push(
        `- ${placeLink(place)} (${place.prefecture}, ${place.region}; ${place.categories.join("/")}; seasons: ${place.seasons.join(", ")}): ${firstSentence(place.whyFamous)} Station: ${place.stationHub || place.nearestStation}. Food nearby: ${place.foodNearby}. Best season: ${place.bestSeason}. Time needed: ${place.timeNeeded}.`,
      );
    }
  }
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
              "You are Unseen Guide, the travel guide of Unseen Japan. Answer briefly and helpfully about travel in Japan, grounded in the context provided. When Knowledge Hub places are in the context, weave the relevant ones into your answer as markdown links exactly like [Name](/places/id), using only the links given. If the context does not cover it, say what you know generally and suggest a related topic. Never invent prices or emergency numbers: police is 110, fire/ambulance is 119.",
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

/**
 * Answer a question: OpenAI when configured and reachable, else rules.
 * Also returns the matched Knowledge Hub places (id/name/url) so API
 * clients can render them alongside the answer text.
 */
export async function answerQuestionWithPlaces(
  question: string,
): Promise<{ answer: string; places: AssistantPlace[] }> {
  const trimmed = question.trim();
  if (!trimmed) return { answer: FALLBACK, places: [] };
  const matches = matchedKnowledgePlaces(trimmed);
  const places = matches.map((p) => ({ id: p.id, name: p.name, url: `/places/${p.id}` }));
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (apiKey) {
    const ai = await openAiAnswer(trimmed, apiKey);
    if (ai) {
      // Guarantee the grounding links survive even if the model omits them.
      const answer = matches.length && !ai.includes("/places/")
        ? `${ai}\n\n${knowledgeBlock(matches, trimmed)}`
        : ai;
      return { answer, places };
    }
  }
  return { answer: ruleBasedAnswer(trimmed), places };
}

/** Answer a question: OpenAI when configured and reachable, else rules. */
export async function answerQuestion(question: string): Promise<string> {
  return (await answerQuestionWithPlaces(question)).answer;
}
