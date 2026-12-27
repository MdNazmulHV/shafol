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
  .replace(/[\u0300-\u036f]/g, '');

// Words that carry no search signal; dropping them keeps natural
// queries ("temples in kyoto", "food near osaka station") working
// under AND matching instead of failing on the filler word.
const STOPWORDS = new Set([
  'a', 'an', 'the', 'in', 'of', 'to', 'near', 'and', 'or', 'for',
  'with', 'at', 'on', 'by', 'from',
]);

/**
 * Split a query into search tokens: multi-word queries match with AND
 * semantics — every token must appear somewhere in the place — so
 * "kyoto temple" and "temple kyoto" both work and word order does not
 * matter. Punctuation is a separator ("Mt. Fuji" -> ["mt", "fuji"]);
 * Japanese text tokenises on whitespace/punctuation as before.
 */
export function tokenizeQuery(q: string): string[] {
  const tokens = norm(q)
    .split(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff]+/)
    .filter(Boolean);
  const meaningful = tokens.filter((t) => !STOPWORDS.has(t));
  return meaningful.length ? meaningful : tokens;
}

interface SearchFields {
  name: string;
  japanese: string;
  prefecture: string;
  region: string;
  stationHub: string;
  hay: string;
}

const searchFieldsCache = new WeakMap<KnowledgePlace, SearchFields>();
function searchFields(p: KnowledgePlace): SearchFields {
  let fields = searchFieldsCache.get(p);
  if (!fields) {
    fields = {
      name: norm(p.name),
      japanese: norm(p.japanese),
      prefecture: norm(p.prefecture),
      region: norm(p.region),
      stationHub: norm(p.stationHub),
      hay: norm(`${p.type} ${p.whyFamous} ${p.foodNearby} ${p.nearestStation} ${p.categories.join(' ')}`),
    };
    searchFieldsCache.set(p, fields);
  }
  return fields;
}

function tokenScore(fields: SearchFields, token: string): number {
  if (fields.name === token) return 100;
  if (fields.name.startsWith(token)) return 80;
  if (fields.name.includes(token)) return 60;
  if (fields.japanese.includes(token)) return 55;
  if (fields.prefecture.includes(token) || fields.region.includes(token)) return 40;
  if (fields.stationHub.includes(token)) return 35;
  return fields.hay.includes(token) ? 20 : -1;
}

/**
 * Score a place against tokenised query terms. Returns -1 unless EVERY
 * token matches somewhere (AND). A whole-phrase name match still ranks
 * first via the phrase bonus.
 */
function searchScore(p: KnowledgePlace, tokens: string[], phrase: string): number {
  const fields = searchFields(p);
  let score = 0;
  for (const token of tokens) {
    const s = tokenScore(fields, token);
    if (s < 0) return -1;
    score += s;
  }
  if (tokens.length > 1 && phrase && fields.name.includes(phrase)) score += 50;
  return score;
}

export function queryPlaces(query: PlaceQuery): {
  total: number; limit: number; offset: number; results: KnowledgeSummary[];
} {
  const q = norm((query.q ?? '').trim());
  const region = (query.region ?? '').trim();
  const prefecture = (query.prefecture ?? '').trim();
  const category = (query.category ?? '').trim();
  const season = (query.season ?? '').trim().toLowerCase();
  const limit = Math.min(1000, Math.max(1, Math.floor(query.limit ?? 60) || 60));
  const offset = Math.max(0, Math.floor(query.offset ?? 0) || 0);

  const sameFacet = (value: string, wanted: string) =>
    norm(value) === norm(wanted)
    || norm(value).replace(/[^a-z0-9]+/g, '-') === norm(wanted).replace(/[^a-z0-9]+/g, '-');
  let rows = KNOWLEDGE_PLACES.filter((p) =>
    (!region || sameFacet(p.region, region))
    && (!prefecture || sameFacet(p.prefecture, prefecture))
    && (!category || (p.categories as string[]).some((c) => sameFacet(c, category)))
    // A year-round place is visitable in any season, so it matches season filters.
    && (!season || (p.seasons as string[]).includes(season)
      || (season !== 'year-round' && p.seasons.includes('year-round'))));

  const tokens = q ? tokenizeQuery(q) : [];
  if (tokens.length) {
    rows = rows
      .map((p) => ({ p, score: searchScore(p, tokens, q) }))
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

let facetsCache: ReturnType<typeof computeFacets> | null = null;
/** Counts for filter chips / region stats; dataset is static, compute once. */
export function knowledgeFacets() {
  if (!facetsCache) facetsCache = computeFacets();
  return facetsCache;
}
function computeFacets() {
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
