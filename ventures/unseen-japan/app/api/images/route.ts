import { NextResponse } from 'next/server';
import { allImages, imageByKey, type SiteImage } from '@/src/lib/images';

/**
 * GET /api/images — manifest lookup for client components, so the full
 * src/data/images.json never ships in a browser bundle.
 *
 * Query params (combinable):
 *   prefix=hub:                 every entry whose key starts with the prefix
 *   keys=place:<id>,hub:<key>   specific entries
 * Returns { images: { "<key>": SiteImage } } with BASE-resolved urls.
 * Missing keys are simply absent — callers keep their gradient fallback.
 */
export const runtime = 'nodejs';

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const prefix = (params.get('prefix') ?? '').trim();
  const keys = (params.get('keys') ?? '')
    .split(',')
    .map((key) => key.trim())
    .filter(Boolean)
    .slice(0, 200);

  const images: Record<string, SiteImage> = {};
  if (prefix) {
    for (const image of allImages()) {
      if (image.key.startsWith(prefix)) images[image.key] = image;
    }
  }
  for (const key of keys) {
    const image = imageByKey(key);
    if (image) images[key] = image;
  }

  return NextResponse.json(
    { images },
    { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' } },
  );
}
