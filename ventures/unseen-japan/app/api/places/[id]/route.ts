import { NextResponse } from 'next/server';
import { getKnowledgePlace } from '@/src/data/knowledge';

/** GET /api/places/[id] — full Knowledge Map record for one place. */
export const runtime = 'nodejs';

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const place = getKnowledgePlace(decodeURIComponent(params.id));
  if (!place) {
    return NextResponse.json(
      { ok: false, error: `No place with id "${params.id}".` },
      { status: 404 },
    );
  }
  return NextResponse.json(
    { ok: true, place },
    { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' } },
  );
}
