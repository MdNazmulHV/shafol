import type { MetadataRoute } from 'next';
import {
  KNOWLEDGE_CATEGORIES, KNOWLEDGE_META, KNOWLEDGE_PLACES,
  KNOWLEDGE_REGIONS, KNOWLEDGE_SEASONS, PREFECTURES_47,
} from '@/src/data/knowledge';
import { slugify, stationHubs } from '@/src/lib/hub';
import { ITINERARIES } from '@/src/lib/itineraries';
import { ARTICLES } from '@/src/data/diary';
import { allImages } from '@/src/lib/images';

/**
 * Sitemap for the whole site, Knowledge Hub included.
 *
 * Base URL comes from NEXT_PUBLIC_SITE_URL (set it to the production
 * origin, e.g. https://unseen-japan.vercel.app, or the main Shafol site
 * origin when integrated there); NEXT_PUBLIC_BASE_PATH is appended when
 * the site is served under a subpath such as /ventures/unseen-japan.
 *
 * Slug convention (shared with src/lib/hub.ts): lowercase, "&" becomes
 * "and", every other run of non-alphanumerics becomes one hyphen, hyphens
 * trimmed — e.g. "Kyushu & Okinawa" → kyushu-and-okinawa,
 * "Anime/Manga" → anime-manga, "Dark History" → dark-history.
 */

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://unseen-japan.vercel.app')
  .replace(/\/+$/, '');
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');
const ROOT = SITE_URL.endsWith(BASE_PATH) && BASE_PATH ? SITE_URL : `${SITE_URL}${BASE_PATH}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const generated = new Date(KNOWLEDGE_META.generatedAt);
  const lastModified = Number.isNaN(generated.getTime()) ? new Date() : generated;

  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'weekly',
  ): MetadataRoute.Sitemap[number] => ({
    url: `${ROOT}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  // Station hubs with at least 3 anchored places get their own page
  // (stationHubs() in src/lib/hub.ts applies that threshold).
  const hubs = stationHubs();

  return [
    entry('/', 1, 'weekly'),
    entry('/hub', 0.95, 'weekly'),
    entry('/knowledge-map', 0.9, 'weekly'),
    entry('/stations', 0.8, 'weekly'),
    entry('/itineraries', 0.85, 'weekly'),
    entry('/food', 0.85, 'weekly'),
    entry('/festivals', 0.85, 'weekly'),
    entry('/anime', 0.85, 'weekly'),
    entry('/samurai', 0.85, 'weekly'),
    entry('/practical', 0.85, 'weekly'),
    entry('/credits', 0.4, 'monthly'),
    // Paginated credits (96 per page).
    ...Array.from(
      { length: Math.max(0, Math.ceil(new Set(allImages().map((i) => i.src)).size / 96) - 1) },
      (_, i) => entry(`/credits/${i + 2}`, 0.3, 'monthly'),
    ),
    entry('/map', 0.9, 'weekly'),
    entry('/plan', 0.9, 'weekly'),
    entry('/train', 0.85, 'weekly'),
    entry('/quiz', 0.85, 'weekly'),
    entry('/famous', 0.85, 'weekly'),
    entry('/map-bundles', 0.8, 'weekly'),
    entry('/blog', 0.8, 'weekly'),
    entry('/about', 0.6, 'monthly'),
    entry('/guide', 0.9, 'weekly'),
    entry('/diary', 0.8, 'weekly'),
    // Index routes for the dynamic collections below.
    entry('/places', 0.85, 'weekly'),
    entry('/explore', 0.85, 'weekly'),
    entry('/prefectures', 0.85, 'weekly'),
    entry('/regions', 0.85, 'weekly'),
    entry('/seasons', 0.8, 'weekly'),

    // 917 place pages.
    ...KNOWLEDGE_PLACES.map((place) => entry(`/places/${place.id}`, 0.7, 'monthly')),
    // 9 regions (8 geographic + Nationwide guides).
    ...KNOWLEDGE_REGIONS.map((region) => entry(`/regions/${slugify(region)}`, 0.85, 'weekly')),
    // 47 prefectures.
    ...PREFECTURES_47.map((prefecture) => entry(`/prefectures/${slugify(prefecture)}`, 0.85, 'weekly')),
    // 13 explore categories.
    ...KNOWLEDGE_CATEGORIES.map((category) => entry(`/explore/${slugify(category)}`, 0.8, 'weekly')),
    // Station hubs with >= 3 places.
    ...hubs.map((hub) => entry(`/stations/${hub.slug}`, 0.65, 'monthly')),
    // 5 seasons.
    ...KNOWLEDGE_SEASONS.map((season) => entry(`/seasons/${slugify(season)}`, 0.75, 'weekly')),
    // Curated itineraries (thematic, regional and seasonal routes).
    ...ITINERARIES.map((itinerary) => entry(`/itineraries/${itinerary.slug}`, 0.8, 'weekly')),
    ...ARTICLES.map((article) => entry(`/blog/${article.slug}`, 0.7, 'monthly')),
  ];
}
