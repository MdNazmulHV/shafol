'use client';
import { useEffect, useState } from 'react';
import { BASE } from './shared';
import type { SiteImage } from '@/src/lib/images';

/**
 * Client-side manifest access without bundling the manifest.
 *
 * Home-page client components (hero, food, prefecture guide, diary,
 * trains, shop, hub tiles) share one cached GET /api/images request for
 * every hub:* entry plus the Mt Fuji place candidates for the home
 * hero. Place images elsewhere arrive on /api/places payloads; the
 * saved page asks /api/images for its own place keys. Until the fetch
 * lands (or if it fails) components render their existing fallback —
 * gradient, or the correctly-matched legacy hero photo — inside the
 * same aspect-ratio box, so nothing shifts.
 */

export type ImageMap = Record<string, SiteImage>;

/** Mt Fuji place keys the home hero may use (mirrors HOME_HERO_KEYS). */
const HOME_PLACE_KEYS = [
  'place:fujiyoshida-and-chureito-pagoda',
  'place:mt-fuji-yoshida-trail-fifth-station',
  'place:fujinomiya-and-mt-fuji-shizuoka-side',
  'place:fujiyoshida-chureito-pagoda',
];

let hubCache: ImageMap | null = null;
let hubPromise: Promise<ImageMap> | null = null;

async function fetchImages(query: string): Promise<ImageMap> {
  try {
    const res = await fetch(`${BASE}/api/images?${query}`);
    if (!res.ok) return {};
    const data = (await res.json()) as { images?: ImageMap };
    return data.images ?? {};
  } catch {
    return {};
  }
}

function loadHubImages(): Promise<ImageMap> {
  if (hubCache) return Promise.resolve(hubCache);
  if (!hubPromise) {
    const keys = HOME_PLACE_KEYS.map(encodeURIComponent).join(',');
    hubPromise = fetchImages(`prefix=${encodeURIComponent('hub:')}&keys=${keys}`)
      .then((images) => {
        hubCache = images;
        return images;
      });
  }
  return hubPromise;
}

/** All hub:* manifest images (+ home-hero place candidates), once loaded. */
export function useHubImages(): ImageMap {
  const [images, setImages] = useState<ImageMap>(hubCache ?? {});
  useEffect(() => {
    let alive = true;
    loadHubImages().then((loaded) => {
      if (alive) setImages(loaded);
    });
    return () => { alive = false; };
  }, []);
  return images;
}

/** Specific manifest keys (e.g. the saved page's place ids). */
export function useImagesByKeys(keys: string[]): ImageMap {
  const [images, setImages] = useState<ImageMap>({});
  const joined = keys.join(',');
  useEffect(() => {
    if (!joined) {
      setImages({});
      return;
    }
    let alive = true;
    fetchImages(`keys=${joined.split(',').map(encodeURIComponent).join(',')}`)
      .then((loaded) => {
        if (alive) setImages(loaded);
      });
    return () => { alive = false; };
  }, [joined]);
  return images;
}

/** Slug convention shared with src/lib/images.ts / src/lib/hub.ts. */
export function clientImageSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const hubKeyImage = (
  images: ImageMap,
  key: string,
): SiteImage | null => images[`hub:${key}`] ?? null;

export const firstKeyImage = (
  images: ImageMap,
  keys: string[],
): SiteImage | null => {
  for (const key of keys) {
    const image = images[key];
    if (image) return image;
  }
  return null;
};

/** Home hero: dedicated hero, Mt Fuji place, then hub index (see images.ts). */
export const homeHeroFromMap = (images: ImageMap): SiteImage | null =>
  firstKeyImage(images, [
    'hub:home-hero',
    ...HOME_PLACE_KEYS,
    'hub:hub-index-hero',
  ]);
