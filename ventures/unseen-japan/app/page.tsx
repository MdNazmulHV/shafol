import React from 'react';
import HomeClient from '@/components/HomeClient';
import { homeHeroImage, imageByKey, type SiteImage } from '@/src/lib/images';
import type { ImageMap } from '@/components/images-client';

/**
 * Server home page: resolves the hero + hub tile images from the
 * manifest at build time and passes only those few entries to the
 * client shell. Before, the client fetched /api/images (all 231 hub
 * entries) after hydration and swapped the hero in late, downloading
 * the legacy external Fuji photo first and the wired hero second.
 */
const HUB_TILE_KEYS = [
  'hub:hub-index-hero', 'hub:category-famous-hero', 'hub:category-hidden-hero',
  'hub:category-food-hero', 'hub:search-hero', 'hub:category-city-hero',
  'hub:diary-first-week-japan',
];

export default function Page() {
  const hubImages: ImageMap = {};
  for (const key of HUB_TILE_KEYS) {
    const image: SiteImage | null = imageByKey(key);
    if (image) hubImages[key] = image;
  }
  return <HomeClient heroImage={homeHeroImage()} hubImages={hubImages} />;
}
