/**
 * Knowledge Hub data helpers (server-side only).
 *
 * Imports the full knowledge dataset via src/data/knowledge.ts, so this
 * module must never be imported from a client component — that would ship
 * knowledge.json in the browser bundle. Client pieces under components/hub
 * receive plain serialisable props from server pages instead.
 */
import {
  KNOWLEDGE_PLACES, KNOWLEDGE_REGIONS, KNOWLEDGE_CATEGORIES, KNOWLEDGE_SEASONS,
  PREFECTURES_47,
  type KnowledgePlace, type KnowledgeSummary, type KnowledgeCategory,
  type KnowledgeSeason,
} from '@/src/data/knowledge';

/** Base path when hosted under a subpath; '' standalone (mirrors shared.tsx). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/* ------------------------------------------------------------------ slugs */

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const bySlug = <T extends string>(values: readonly T[]): Map<string, T> =>
  new Map(values.map((v) => [slugify(v), v]));

const REGION_BY_SLUG = bySlug(KNOWLEDGE_REGIONS);
const PREFECTURE_BY_SLUG = bySlug(PREFECTURES_47);
const CATEGORY_BY_SLUG = bySlug(KNOWLEDGE_CATEGORIES);
const SEASON_BY_SLUG = bySlug(KNOWLEDGE_SEASONS);

export const regionFromSlug = (slug: string): string | undefined =>
  REGION_BY_SLUG.get(slugify(slug));
export const prefectureFromSlug = (slug: string): string | undefined =>
  PREFECTURE_BY_SLUG.get(slugify(slug));
export const categoryFromSlug = (slug: string): KnowledgeCategory | undefined =>
  CATEGORY_BY_SLUG.get(slugify(slug));
export const seasonFromSlug = (slug: string): KnowledgeSeason | undefined =>
  SEASON_BY_SLUG.get(slugify(slug));

export const regionSlug = (region: string): string => slugify(region);
export const prefectureSlug = (prefecture: string): string => slugify(prefecture);
export const categorySlug = (category: string): string => slugify(category);

/* ------------------------------------------------------------------- urls */

export const homeUrl = (hash = ''): string => `${BASE}/${hash}`;
export const hubUrl = (hash = ''): string => `${BASE}/hub${hash}`;
export const knowledgeMapUrl = (): string => `${BASE}/knowledge-map`;
export const searchUrl = (): string => `${BASE}/search`;
export const plannerUrl = (): string => `${BASE}/#planner`;
export const placeUrl = (place: KnowledgePlace | string): string =>
  `${BASE}/places/${typeof place === 'string' ? place : place.id}`;
export const regionUrl = (region: string): string =>
  `${BASE}/regions/${regionSlug(region)}`;
export const prefectureUrl = (prefecture: string): string =>
  `${BASE}/prefectures/${prefectureSlug(prefecture)}`;
export const categoryUrl = (category: string): string =>
  `${BASE}/explore/${categorySlug(category)}`;

/* --------------------------------------------------------------- geography */

export function haversineKm(
  aLat: number, aLng: number, bLat: number, bLng: number,
): number {
  const R = 6371;
  const d = Math.PI / 180;
  const h = Math.sin(((bLat - aLat) * d) / 2) ** 2
    + Math.cos(aLat * d) * Math.cos(bLat * d)
    * Math.sin(((bLng - aLng) * d) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export const isNationwide = (place: KnowledgePlace): boolean =>
  place.region === 'Nationwide' || place.prefecture === 'Nationwide';

export interface NearbyPlace {
  place: KnowledgePlace;
  km: number;
}

/**
 * Closest places by coordinates. Nationwide entries are guides anchored to
 * a nominal point, not physical places, so they have no meaningful
 * neighbours (and are never offered as neighbours of real places).
 */
export function nearbyPlaces(place: KnowledgePlace, n = 6): NearbyPlace[] {
  if (isNationwide(place)) return [];
  return KNOWLEDGE_PLACES
    .filter((p) => p.id !== place.id && !isNationwide(p))
    .map((p) => ({ place: p, km: haversineKm(place.lat, place.lng, p.lat, p.lng) }))
    .sort((a, b) => a.km - b.km || a.place.name.localeCompare(b.place.name))
    .slice(0, n);
}

/** Other places anchored to the same station hub, nearest first. */
export function sameStationCluster(place: KnowledgePlace, n = 8): NearbyPlace[] {
  if (!place.stationHub || place.stationHub === 'Nationwide') return [];
  return KNOWLEDGE_PLACES
    .filter((p) => p.id !== place.id && p.stationHub === place.stationHub)
    .map((p) => ({ place: p, km: haversineKm(place.lat, place.lng, p.lat, p.lng) }))
    .sort((a, b) => a.km - b.km || a.place.name.localeCompare(b.place.name))
    .slice(0, n);
}

/* --------------------------------------------------------------- pair-with */

const normText = (s: string): string => s
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/&/g, ' and ')
  .replace(/[^a-z0-9]+/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const STOP_TOKENS = new Set([
  'the', 'and', 'with', 'near', 'from', 'day', 'trip', 'area', 'city',
  'town', 'district', 'street', 'streets', 'shopping', 'station',
]);

export interface PairLink extends NearbyPlace {
  /** True when resolved from the pairWith text; false for nearby fallback. */
  matched: boolean;
}

/**
 * Resolve the free-text pairWith field to real place pages where possible:
 * exact name / name-before-comma substring matches first, then segment
 * token overlap. Remaining slots fall back to the nearest places so the
 * section is never empty or a dead end.
 */
export function resolvePairWith(place: KnowledgePlace, n = 4): PairLink[] {
  const pairNorm = ` ${normText(place.pairWith)} `;
  const segments = place.pairWith
    .split(/[,;.·•]|\band\b/i)
    .map((s) => normText(s))
    .filter((s) => s.length >= 4);

  const scored: Array<{ place: KnowledgePlace; score: number }> = [];
  for (const candidate of KNOWLEDGE_PLACES) {
    if (candidate.id === place.id) continue;
    const variants = [
      normText(candidate.name),
      normText(candidate.name.split(',')[0] ?? ''),
      normText(candidate.name.split('(')[0] ?? ''),
    ].filter((v, i, arr) => v.length >= 5 && arr.indexOf(v) === i);

    let score = 0;
    for (const variant of variants) {
      if (pairNorm.includes(` ${variant} `) || pairNorm.includes(variant)) {
        score = Math.max(score, 100 + variant.length);
      }
    }
    if (score === 0) {
      const nameTokens = new Set(
        normText(candidate.name).split(' ').filter((t) => t && !STOP_TOKENS.has(t)),
      );
      for (const segment of segments) {
        const segTokens = segment.split(' ')
          .filter((t) => t && !STOP_TOKENS.has(t));
        if (segTokens.length === 0) continue;
        const shared = segTokens.filter((t) => nameTokens.has(t)).length;
        const strongSingle = segTokens.length === 1
          && (segTokens[0]?.length ?? 0) >= 6 && shared === 1;
        if ((shared >= 2 && shared / segTokens.length >= 0.6) || strongSingle) {
          score = Math.max(score, 40 + shared * 8);
        }
      }
    }
    if (score > 0) {
      if (candidate.prefecture === place.prefecture) score += 12;
      else if (candidate.region === place.region) score += 5;
      scored.push({ place: candidate, score });
    }
  }

  const kmOf = (p: KnowledgePlace): number =>
    haversineKm(place.lat, place.lng, p.lat, p.lng);
  const matched: PairLink[] = scored
    .sort((a, b) => b.score - a.score || kmOf(a.place) - kmOf(b.place))
    .slice(0, n)
    .map(({ place: p }) => ({ place: p, km: kmOf(p), matched: true }));

  if (matched.length >= n) return matched;
  const seen = new Set(matched.map((m) => m.place.id));
  const fallbackPool: NearbyPlace[] = isNationwide(place)
    ? KNOWLEDGE_PLACES
      .filter((p) => p.id !== place.id && isNationwide(p))
      .map((p) => ({ place: p, km: kmOf(p) }))
    : nearbyPlaces(place, n + matched.length + 4);
  for (const item of fallbackPool) {
    if (matched.length >= n) break;
    if (seen.has(item.place.id)) continue;
    matched.push({ ...item, matched: false });
  }
  return matched;
}

/* -------------------------------------------------------------- collections */

export const placesInRegion = (region: string): KnowledgePlace[] =>
  KNOWLEDGE_PLACES.filter((p) => p.region === region);
export const placesInPrefecture = (prefecture: string): KnowledgePlace[] =>
  KNOWLEDGE_PLACES.filter((p) => p.prefecture === prefecture);
export const placesInCategory = (category: string): KnowledgePlace[] =>
  KNOWLEDGE_PLACES.filter((p) => (p.categories as string[]).includes(category));
export const placesInSeason = (season: string): KnowledgePlace[] =>
  KNOWLEDGE_PLACES.filter((p) => (p.seasons as string[]).includes(season));

/**
 * Canonical region for a prefecture: the region most of its places carry.
 * A few prefectures straddle the dataset's region lines (Mie, Yamanashi,
 * Okayama, Tokyo); the majority keeps every prefecture listed exactly once.
 */
const PREFECTURE_REGION = new Map<string, string>();
for (const prefecture of PREFECTURES_47) {
  const counts = new Map<string, number>();
  for (const p of KNOWLEDGE_PLACES) {
    if (p.prefecture === prefecture) {
      counts.set(p.region, (counts.get(p.region) ?? 0) + 1);
    }
  }
  const best = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  if (best) PREFECTURE_REGION.set(prefecture, best[0]);
}

export const regionOfPrefecture = (prefecture: string): string | undefined =>
  PREFECTURE_REGION.get(prefecture);

export interface PrefectureCount {
  prefecture: string;
  count: number;
}

/** Prefectures belonging to a region, in official order, with place counts. */
export function prefecturesInRegion(region: string): PrefectureCount[] {
  if (region === 'Nationwide') return [];
  return PREFECTURES_47
    .filter((prefecture) => PREFECTURE_REGION.get(prefecture) === region)
    .map((prefecture) => ({
      prefecture,
      count: KNOWLEDGE_PLACES.filter((p) => p.prefecture === prefecture).length,
    }));
}

export function countBy(
  places: KnowledgePlace[],
  pick: (place: KnowledgePlace) => string[],
): Array<{ key: string; count: number }> {
  const acc = new Map<string, number>();
  for (const place of places) {
    for (const key of pick(place)) acc.set(key, (acc.get(key) ?? 0) + 1);
  }
  return [...acc.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

export const categoryCountsFor = (places: KnowledgePlace[]) =>
  countBy(places, (p) => p.categories as unknown as string[]);
export const seasonCountsFor = (places: KnowledgePlace[]) =>
  countBy(places, (p) => p.seasons as unknown as string[]);

export function collectionStats(places: KnowledgePlace[]) {
  return {
    total: places.length,
    prefectures: new Set(
      places.map((p) => p.prefecture).filter((p) => p !== 'Nationwide'),
    ).size,
    stationHubs: new Set(
      places.map((p) => p.stationHub).filter((s) => s && s !== 'Nationwide'),
    ).size,
    hidden: places.filter((p) => p.categories.includes('Hidden')).length,
    food: places.filter((p) => p.categories.includes('Food')).length,
    festival: places.filter((p) => p.categories.includes('Festival')).length,
    famous: places.filter((p) => p.categories.includes('Famous')).length,
  };
}

/* ---------------------------------------------------------------- selectors */

const CATEGORY_WEIGHT: Partial<Record<KnowledgeCategory, number>> = {
  Famous: 5, Heritage: 2.5, City: 1.5, Nature: 1, Festival: 1, Food: 0.5,
  Island: 0.5, Onsen: 0.5, 'Samurai/History': 0.5, Station: 0.25,
  Hidden: -1, 'Dark History': 0.25, 'Anime/Manga': 0.5,
};

/** Editorial prominence score: famous first, story depth as a tie-breaker. */
export function prominenceScore(place: KnowledgePlace): number {
  const base = place.categories.reduce(
    (sum, c) => sum + (CATEGORY_WEIGHT[c] ?? 0), 0,
  );
  return base + Math.min(1.5, place.story.length / 600)
    + Math.min(0.5, place.whyFamous.length / 400);
}

interface PickOptions {
  excludeIds?: ReadonlySet<string>;
  /** Cap picks per prefecture on the first pass so grids stay varied. */
  maxPerPrefecture?: number;
}

function pick(
  places: KnowledgePlace[],
  n: number,
  score: (place: KnowledgePlace) => number,
  options: PickOptions = {},
): KnowledgePlace[] {
  const { excludeIds, maxPerPrefecture = 2 } = options;
  const ranked = places
    .filter((p) => !excludeIds?.has(p.id))
    .sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
  const chosen: KnowledgePlace[] = [];
  const perPrefecture = new Map<string, number>();
  for (const place of ranked) {
    if (chosen.length >= n) break;
    const used = perPrefecture.get(place.prefecture) ?? 0;
    if (used >= maxPerPrefecture) continue;
    perPrefecture.set(place.prefecture, used + 1);
    chosen.push(place);
  }
  if (chosen.length < n) {
    const seen = new Set(chosen.map((p) => p.id));
    for (const place of ranked) {
      if (chosen.length >= n) break;
      if (!seen.has(place.id)) chosen.push(place);
    }
  }
  return chosen;
}

export const topPlaces = (
  places: KnowledgePlace[], n = 6, options: PickOptions = {},
): KnowledgePlace[] => pick(places, n, prominenceScore, options);

export const hiddenPicks = (
  places: KnowledgePlace[], n = 6, options: PickOptions = {},
): KnowledgePlace[] => pick(
  places.filter((p) => p.categories.includes('Hidden')
    || !p.categories.includes('Famous')),
  n,
  (p) => (p.categories.includes('Hidden') ? 10 : 0) + prominenceScore(p),
  options,
);

export const foodHighlights = (
  places: KnowledgePlace[], n = 6, options: PickOptions = {},
): KnowledgePlace[] => pick(
  places.filter((p) => p.categories.includes('Food')),
  n,
  (p) => prominenceScore(p) + Math.min(1, p.foodNearby.length / 120),
  options,
);

export const festivalHighlights = (
  places: KnowledgePlace[], n = 6, options: PickOptions = {},
): KnowledgePlace[] => pick(
  places.filter((p) => p.categories.includes('Festival')),
  n,
  prominenceScore,
  options,
);

export const seasonHighlights = (
  season: KnowledgeSeason, n = 4,
): KnowledgePlace[] => topPlaces(placesInSeason(season), n);

/* ------------------------------------------------------------ presentation */

export const SEASON_LABELS: Record<KnowledgeSeason, string> = {
  spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter',
  'year-round': 'Year-round',
};

export const seasonLabel = (season: string): string =>
  SEASON_LABELS[season as KnowledgeSeason] ?? season;

export function formatKm(km: number): string {
  if (km < 1) return `${Math.max(50, Math.round(km * 1000 / 50) * 50)} m`;
  if (km < 10) return `${km.toFixed(1)} km`;
  return `${Math.round(km)} km`;
}

export function truncate(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : cut.length).trim()}…`;
}

/** The exact summary shape the Knowledge Map plan stores in localStorage. */
export function summaryOf(place: KnowledgePlace): KnowledgeSummary {
  const { story, hiddenTip, pairWith, foodNearby, caution, ...summary } = place;
  void story; void hiddenTip; void pairWith; void foodNearby; void caution;
  return summary;
}

/* ----------------------------------------------------------------- json-ld */

export interface Crumb {
  label: string;
  href?: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      ...(crumb.href ? { item: crumb.href } : {}),
    })),
  };
}

export function itemListJsonLd(
  name: string,
  places: KnowledgePlace[],
  url: string,
): Record<string, unknown> {
  return {
    '@type': 'ItemList',
    name,
    url,
    numberOfItems: places.length,
    itemListElement: places.map((place, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: place.name,
      url: placeUrl(place),
    })),
  };
}

export function jsonLdScript(data: Record<string, unknown>): string {
  return JSON.stringify({ '@context': 'https://schema.org', ...data })
    .replace(/</g, '\\u003c');
}

/* ---------------------------------------------------- stations and seasons */

export const stationsUrl = (): string => `${BASE}/stations`;
export const stationUrl = (stationHub: string): string =>
  `${BASE}/stations/${slugify(stationHub)}`;
export const seasonsUrl = (): string => `${BASE}/seasons/spring`;
export const seasonUrl = (season: string): string =>
  `${BASE}/seasons/${slugify(season)}`;
export const itinerariesUrl = (): string => `${BASE}/itineraries`;
export const itineraryUrl = (slug: string): string =>
  `${BASE}/itineraries/${slug}`;
export const savedUrl = (): string => `${BASE}/saved`;

export interface StationHub {
  name: string;
  slug: string;
  places: KnowledgePlace[];
  prefectures: string[];
  regions: string[];
  lat: number;
  lng: number;
}

const STATION_HUBS: StationHub[] = (() => {
  const groups = new Map<string, KnowledgePlace[]>();
  for (const place of KNOWLEDGE_PLACES) {
    if (!place.stationHub || place.stationHub === 'Nationwide') continue;
    const arr = groups.get(place.stationHub) ?? [];
    arr.push(place);
    groups.set(place.stationHub, arr);
  }
  return [...groups.entries()]
    .filter(([, places]) => places.length >= 3)
    .map(([name, places]) => ({
      name,
      slug: slugify(name),
      places: [...places].sort((a, b) => prominenceScore(b) - prominenceScore(a)),
      prefectures: [...new Set(places.map((p) => p.prefecture))],
      regions: [...new Set(places.map((p) => p.region))],
      lat: places.reduce((n, p) => n + p.lat, 0) / places.length,
      lng: places.reduce((n, p) => n + p.lng, 0) / places.length,
    }))
    .sort((a, b) => b.places.length - a.places.length || a.name.localeCompare(b.name));
})();

export const stationHubs = (): StationHub[] => STATION_HUBS;
export const stationHubFromSlug = (slug: string): StationHub | undefined =>
  STATION_HUBS.find((hub) => hub.slug === slugify(slug));
export const stationHubForPlace = (place: KnowledgePlace): StationHub | undefined =>
  STATION_HUBS.find((hub) => hub.name === place.stationHub);

export function nearbyStationHubs(hub: StationHub, n = 6): Array<{ hub: StationHub; km: number }> {
  return STATION_HUBS
    .filter((other) => other.slug !== hub.slug)
    .map((other) => ({ hub: other, km: haversineKm(hub.lat, hub.lng, other.lat, other.lng) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, n);
}

export const ALL_SEASONS = KNOWLEDGE_SEASONS;
export const ALL_REGIONS = KNOWLEDGE_REGIONS;
export const ALL_CATEGORIES = KNOWLEDGE_CATEGORIES;
export const ALL_PREFECTURES = PREFECTURES_47;
export const TOTAL_PLACES = KNOWLEDGE_PLACES.length;

export const creditsUrl = (): string => `${BASE}/credits`;
