/**
 * Knowledge Map data layer (server-side).
 *
 * Imports the generated, in-repo dataset src/data/knowledge.json so the
 * Vercel build is self-contained. Regenerate it locally with
 * `npm run build:knowledge` (scripts/build-knowledge.mjs) whenever the
 * combined source data in ../unseen-japan-book changes — the final combined
 * JSON (base + lane entries + coordinates) drops in through that script,
 * then commit the regenerated knowledge.json and rebuild.
 *
 * Do NOT import this file from client components: it would bundle the whole
 * dataset. Client code uses /api/places plus knowledge-shared.ts constants.
 */
import data from './knowledge.json';
import {
  KNOWLEDGE_CATEGORIES, KNOWLEDGE_REGIONS, KNOWLEDGE_SEASONS, PREFECTURES_47,
  type KnowledgePlace, type KnowledgeSummary,
} from './knowledge-shared';

export * from './knowledge-shared';

interface KnowledgeFile {
  generatedAt: string;
  total: number;
  sources: string[];
  duplicatesMerged: number;
  exactCoords: number;
  places: KnowledgePlace[];
}

const file = data as unknown as KnowledgeFile;

export const KNOWLEDGE_META = {
  generatedAt: file.generatedAt,
  total: file.total,
  sources: file.sources,
  duplicatesMerged: file.duplicatesMerged,
  exactCoords: file.exactCoords,
};

export const KNOWLEDGE_PLACES: KnowledgePlace[] = file.places;

const byId = new Map(KNOWLEDGE_PLACES.map((p) => [p.id, p]));
export const getKnowledgePlace = (id: string): KnowledgePlace | undefined =>
  byId.get(id);

export interface PlaceQuery {
  q?: string;
  region?: string;
  prefecture?: string;
  category?: string;
  season?: string;
  limit?: number;
  offset?: number;
}

const norm = (s: string) => s.toLowerCase().normalize('NFKD')
  .replace(/[̀-ͯ]/g, '');

function searchScore(p: KnowledgePlace, q: string): number {
  const name = norm(p.name);
  if (name === q) return 100;
  if (name.startsWith(q)) return 80;
  if (name.includes(q)) return 60;
  if (norm(p.japanese).includes(q)) return 55;
  if (norm(p.prefecture).includes(q) || norm(p.region).includes(q)) return 40;
  if (norm(p.stationHub).includes(q)) return 35;
  const hay = norm(`${p.type} ${p.whyFamous} ${p.foodNearby} ${p.nearestStation} ${p.categories.join(' ')}`);
  return hay.includes(q) ? 20 : -1;
}

export function queryPlaces(query: PlaceQuery): {
  total: number; limit: number; offset: number; results: KnowledgeSummary[];
} {
  const q = norm((query.q ?? '').trim());
  const region = (query.region ?? '').trim();
  const prefecture = (query.prefecture ?? '').trim();
  const category = (query.category ?? '').trim();
  const season = (query.season ?? '').trim().toLowerCase();
  const limit = Math.min(2000, Math.max(1, Math.floor(query.limit ?? 60) || 60));
  const offset = Math.max(0, Math.floor(query.offset ?? 0) || 0);

  let rows = KNOWLEDGE_PLACES.filter((p) =>
    (!region || p.region === region)
    && (!prefecture || p.prefecture === prefecture)
    && (!category || (p.categories as string[]).includes(category))
    // A year-round place is visitable in any season, so it matches season filters.
    && (!season || (p.seasons as string[]).includes(season)
      || (season !== 'year-round' && p.seasons.includes('year-round'))));

  if (q) {
    rows = rows
      .map((p) => ({ p, score: searchScore(p, q) }))
      .filter((r) => r.score >= 0)
      .sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name))
      .map((r) => r.p);
  }

  const total = rows.length;
  const results = rows.slice(offset, offset + limit).map((p) => {
    const { story, hiddenTip, pairWith, foodNearby, caution, ...summary } = p;
    void story; void hiddenTip; void pairWith; void foodNearby; void caution;
    return summary;
  });
  return { total, limit, offset, results };
}

/** Counts for filter chips / region stats, computed over the full dataset. */
export function knowledgeFacets() {
  const count = (pick: (p: KnowledgePlace) => string[]) => {
    const acc: Record<string, number> = {};
    for (const p of KNOWLEDGE_PLACES) for (const k of pick(p)) acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  };
  return {
    total: KNOWLEDGE_PLACES.length,
    generatedAt: KNOWLEDGE_META.generatedAt,
    sources: KNOWLEDGE_META.sources,
    regionList: [...KNOWLEDGE_REGIONS],
    regionCounts: count((p) => [p.region]),
    prefectureCounts: count((p) => [p.prefecture]),
    categoryCounts: count((p) => p.categories as unknown as string[]),
    seasonCounts: count((p) => p.seasons as unknown as string[]),
    prefectures: [...PREFECTURES_47],
    categories: [...KNOWLEDGE_CATEGORIES],
    seasons: [...KNOWLEDGE_SEASONS],
  };
}
