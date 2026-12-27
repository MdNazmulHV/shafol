/**
 * Shared Knowledge Map constants + types.
 * Safe to import from client components: this file must NEVER import
 * knowledge.json (that would ship the whole dataset in the JS bundle).
 * The server-side data layer lives in knowledge.ts.
 */

export const KNOWLEDGE_REGIONS = [
  'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku',
  'Kyushu & Okinawa', 'Nationwide',
] as const;
export type KnowledgeRegion = (typeof KNOWLEDGE_REGIONS)[number];

/** The 8 geographic regions (Nationwide entries are guides, not places). */
export const GEOGRAPHIC_REGIONS = KNOWLEDGE_REGIONS.slice(0, 8);

export const PREFECTURES_47 = [
  'Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima',
  'Ibaraki', 'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa',
  'Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu',
  'Shizuoka', 'Aichi', 'Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara',
  'Wakayama', 'Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi',
  'Tokushima', 'Kagawa', 'Ehime', 'Kochi', 'Fukuoka', 'Saga', 'Nagasaki',
  'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima', 'Okinawa',
] as const;

export const KNOWLEDGE_CATEGORIES = [
  'Famous', 'Hidden', 'Station', 'Food', 'Festival', 'Anime/Manga',
  'Samurai/History', 'Island', 'Onsen', 'Nature', 'Dark History', 'City',
  'Heritage',
] as const;
export type KnowledgeCategory = (typeof KNOWLEDGE_CATEGORIES)[number];

export const KNOWLEDGE_SEASONS = [
  'spring', 'summer', 'autumn', 'winter', 'year-round',
] as const;
export type KnowledgeSeason = (typeof KNOWLEDGE_SEASONS)[number];

export type CoordPrecision =
  | 'exact' | 'approximate' | 'prefecture-centroid' | 'nationwide-anchor';

export interface KnowledgePlace {
  id: string;
  name: string;
  japanese: string;
  /** Normalized region (one of KNOWLEDGE_REGIONS). */
  region: string;
  /** Region string exactly as it arrived in the source data. */
  regionRaw: string;
  /** Primary prefecture (one of the 47, or 'Nationwide'). */
  prefecture: string;
  prefectureRaw: string;
  type: string;
  categories: KnowledgeCategory[];
  seasons: KnowledgeSeason[];
  whyFamous: string;
  story: string;
  hiddenTip: string;
  bestSeason: string;
  nearestStation: string;
  /** Extracted station hub, e.g. "Kyoto Station", for station-anchored views. */
  stationHub: string;
  timeNeeded: string;
  /** Rough visit length in hours parsed from timeNeeded; null if unknown. */
  timeHours: number | null;
  pairWith: string;
  foodNearby: string;
  caution: string;
  lat: number;
  lng: number;
  coordPrecision: CoordPrecision;
  source: string;
  /** Wired manifest hero, attached by /api/places (absent in the dataset). */
  image?: import('@/src/lib/images').SiteImage | null;
}

/** Lightweight shape returned by GET /api/places (list). */
export type KnowledgeSummary = Omit<
  KnowledgePlace, 'story' | 'hiddenTip' | 'pairWith' | 'foodNearby' | 'caution'
>;

export const CATEGORY_COLORS: Record<KnowledgeCategory, string> = {
  Famous: '#d94f2b', Hidden: '#1f7a6d', Station: '#2c3f74', Food: '#e8703f',
  Festival: '#c2185b', 'Anime/Manga': '#7b4bb7', 'Samurai/History': '#6d4c2f',
  Island: '#1b8fa8', Onsen: '#c94f6d', Nature: '#3e8e4f',
  'Dark History': '#3a3f4a', City: '#5468a8', Heritage: '#c9a24b',
};
