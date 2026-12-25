import { NextResponse } from 'next/server';
import { knowledgeFacets, queryPlaces } from '@/src/data/knowledge';
import { placeImage } from '@/src/lib/images';

/**
 * GET /api/places — Knowledge Map search.
 * Query params: q, region, prefecture, category, season, limit (1–1000,
 * default 60), offset. Season filters also match year-round places.
 * Returns { total, limit, offset, results, facets } where results are
 * summaries; full records come from GET /api/places/[id].
 */
export const runtime = 'nodejs';

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const num = (key: string) => {
    const raw = params.get(key);
    if (raw === null || raw.trim() === '') return undefined;
    const n = Number(raw);
    return Number.isFinite(n) ? n : undefined;
  };
  const { total, limit, offset, results } = queryPlaces({
    q: params.get('q') ?? undefined,
    region: params.get('region') ?? undefined,
    prefecture: params.get('prefecture') ?? undefined,
    category: params.get('category') ?? undefined,
    season: params.get('season') ?? undefined,
    limit: num('limit'),
    offset: num('offset'),
  });
  return NextResponse.json(
    {
      total, limit, offset,
      results: results.map((place) => ({ ...place, image: placeImage(place.id) })),
      // Facets are ~3 KB and only the map filters need them; opt-in.
      ...(params.get('facets') === '1' ? { facets: knowledgeFacets() } : {}),
    },
    { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' } },
  );
}
