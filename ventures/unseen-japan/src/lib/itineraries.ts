/**
 * Ready-made itineraries generated from the knowledge dataset (server-side).
 * Stops are selected from real places by category / region / prefecture /
 * season, never hand-typed ids, so every stop always resolves to a live
 * place page. No prices are invented: only the dataset's own time-needed
 * estimates are totalled.
 */
import { KNOWLEDGE_PLACES, type KnowledgePlace } from '@/src/data/knowledge';
import {
  festivalHighlights, haversineKm, hiddenPicks, isNationwide, placesInCategory,
  placesInRegion, placesInSeason, slugify, topPlaces,
} from './hub';

export interface Itinerary {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  /** Suggested pacing, e.g. "3 days · 6 stops". */
  pacing: string;
  stops: KnowledgePlace[];
  totalHours: number;
  suggestedDays: number;
  prefectures: string[];
  regions: string[];
}

/** Order stops as a nearest-neighbour path so the route reads sensibly. */
function orderRoute(stops: KnowledgePlace[]): KnowledgePlace[] {
  if (stops.length < 3 || stops.some(isNationwide)) return stops;
  const remaining = [...stops];
  const ordered: KnowledgePlace[] = [remaining.shift() as KnowledgePlace];
  while (remaining.length > 0) {
    const last = ordered[ordered.length - 1] as KnowledgePlace;
    let bestIndex = 0;
    let bestKm = Infinity;
    remaining.forEach((candidate, i) => {
      const km = haversineKm(last.lat, last.lng, candidate.lat, candidate.lng);
      if (km < bestKm) { bestKm = km; bestIndex = i; }
    });
    ordered.push(remaining.splice(bestIndex, 1)[0] as KnowledgePlace);
  }
  return ordered;
}

function build(
  slug: string,
  title: string,
  eyebrow: string,
  description: string,
  rawStops: KnowledgePlace[],
): Itinerary {
  const seen = new Set<string>();
  const stops = orderRoute(rawStops.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  }));
  const totalHours = Math.round(
    stops.reduce((n, p) => n + (p.timeHours ?? 2), 0) * 10,
  ) / 10;
  const suggestedDays = Math.max(1, Math.ceil(totalHours / 8));
  return {
    slug,
    title,
    eyebrow,
    description,
    pacing: `${suggestedDays} ${suggestedDays === 1 ? 'day' : 'days'} · ${stops.length} stops`,
    stops,
    totalHours,
    suggestedDays,
    prefectures: [...new Set(stops.map((p) => p.prefecture))],
    regions: [...new Set(stops.map((p) => p.region))],
  };
}

const byPrefectureQuota = (
  quotas: Array<[string, number]>,
  category?: string,
): KnowledgePlace[] => quotas.flatMap(([prefecture, n]) => topPlaces(
  KNOWLEDGE_PLACES.filter((p) => p.prefecture === prefecture
    && (!category || (p.categories as string[]).includes(category))),
  n,
  { maxPerPrefecture: n },
));

const thematic: Itinerary[] = [
  build(
    'golden-route', 'The Golden Route, Deepened', 'First trip · classics',
    'Tokyo to Hiroshima through the places every first trip should hold — '
    + 'chosen from the famous entries in each city, with the stories and '
    + 'hidden tips that turn a checklist into a journey.',
    byPrefectureQuota(
      [['Tokyo', 2], ['Kanagawa', 1], ['Kyoto', 2], ['Osaka', 1], ['Nara', 1], ['Hiroshima', 1]],
      'Famous',
    ),
  ),
  build(
    'hidden-japan', 'Hidden Japan', 'Off the map',
    'The quiet Japan most visitors never name: hidden-category places '
    + 'spread across the archipelago, each with the local tip that makes '
    + 'the detour worth it.',
    hiddenPicks(KNOWLEDGE_PLACES, 8, { maxPerPrefecture: 1 }),
  ),
  build(
    'anime-pilgrimage', 'Anime Pilgrimage', 'Anime & manga',
    'Real streets, shrines and neighbourhoods behind beloved anime and '
    + 'manga — a pilgrimage through the places fans cross the world to stand in.',
    topPlaces(placesInCategory('Anime/Manga'), 8),
  ),
  build(
    'samurai-trail', 'The Samurai Trail', 'Samurai & history',
    'Castles, castle towns and battlefields that carry the samurai centuries '
    + '— follow the warlords from stronghold to stronghold.',
    topPlaces(placesInCategory('Samurai/History'), 8),
  ),
  build(
    'food-trail', 'The Food Trail', 'Eat your way across Japan',
    'Markets, food streets and regional specialities: the food-category '
    + 'places where Japan tastes most like itself.',
    topPlaces(placesInCategory('Food'), 8),
  ),
  build(
    'island-hopping', 'Island Hopping', 'Islands',
    'Japan is an archipelago of thousands of islands. These island places '
    + 'are the ferry rides worth taking — shrines, art islands and slow harbours.',
    topPlaces(placesInCategory('Island'), 8, { maxPerPrefecture: 1 }),
  ),
  build(
    'onsen-trail', 'The Onsen Trail', 'Hot springs',
    'Steam, mineral water and mountain towns: a slow route through '
    + 'Japan\u2019s great bathing culture, one onsen town at a time.',
    topPlaces(placesInCategory('Onsen'), 8, { maxPerPrefecture: 1 }),
  ),
  build(
    'dark-history', 'Dark History, Remembered', 'Memory & respect',
    'Places of difficult memory, visited slowly and respectfully. '
    + 'Read each story before you go, follow local guidance, and leave '
    + 'time to sit with what these places ask of visitors.',
    topPlaces(placesInCategory('Dark History'), 8, { maxPerPrefecture: 1 }),
  ),
  build(
    'festival-trail', 'The Festival Trail', 'Matsuri',
    'Japan\u2019s calendar is written in festivals. These festival places '
    + 'are the celebrations to plan a trip around — check each best-season '
    + 'note for timing.',
    festivalHighlights(KNOWLEDGE_PLACES, 8, { maxPerPrefecture: 1 }),
  ),
  build(
    'heritage-trail', 'The Heritage Trail', 'Heritage',
    'Shrines, temples and old towns that carry centuries intact — '
    + 'the heritage heart of the country, place by place.',
    topPlaces(placesInCategory('Heritage'), 8),
  ),
  build(
    'nature-escape', 'Nature Escape', 'Mountains, coast & forest',
    'Gorges, peaks, peninsulas and ancient forest: the nature places '
    + 'that remind you how wild this archipelago still is.',
    topPlaces(placesInCategory('Nature'), 8, { maxPerPrefecture: 1 }),
  ),
  build(
    'station-hopping', 'Station Hopping', 'Railway Japan',
    'Great stations are destinations in themselves. Ride the network '
    + 'through its grandest hubs, station food and railway towns.',
    topPlaces(placesInCategory('Station'), 8),
  ),
  build(
    'japan-know-how', 'Japan Know-How', 'Nationwide guides',
    'The nationwide guides every traveller should read before landing: '
    + 'trains, etiquette, convenience stores and the small systems that '
    + 'make Japan run.',
    topPlaces(placesInRegion('Nationwide'), 8, { maxPerPrefecture: 8 }),
  ),
];

const REGION_ROUTES: Array<[string, string]> = [
  ['Hokkaido', 'Snow country, wide skies and northern food across '
    + 'Japan\u2019s great northern island.'],
  ['Tohoku', 'Festival country and mountain shrines: the deep north.'],
  ['Kanto', 'Tokyo and everything around it — the capital region beyond the obvious.'],
  ['Chubu', 'Alps, castle towns and the old Nakasendo heartland.'],
  ['Kansai', 'Kyoto, Osaka, Nara and beyond: Japan\u2019s cultural heartland.'],
  ['Chugoku', 'Hiroshima, old castle towns and the Seto Inland Sea shore.'],
  ['Shikoku', 'Pilgrim island: gorges, castles and slow coastal towns.'],
  ['Kyushu & Okinawa', 'Volcanoes, hot springs and subtropical islands in the south.'],
];

const regionRoutes: Itinerary[] = REGION_ROUTES.map(([region, description]) => {
  const places = placesInRegion(region);
  const top = topPlaces(places, 4);
  const hidden = hiddenPicks(places, 2, {
    excludeIds: new Set(top.map((p) => p.id)),
  });
  return build(
    // Slug kept for URL stability; the title no longer promises 3 days,
    // since pacing is computed from the stops' own time estimates.
    `${slugify(region)}-in-3-days`,
    `${region} Route`,
    'Regional route',
    description,
    [...top, ...hidden],
  );
});

const SEASON_ROUTES: Array<[string, string, string]> = [
  ['spring', 'Spring in Bloom', 'Blossom season done properly: the spring '
    + 'places and festivals that make March to May Japan\u2019s most loved weeks.'],
  ['summer', 'Summer Festivals & Green', 'Long days, green mountains and '
    + 'the great summer matsuri — Japan at its most alive.'],
  ['autumn', 'Autumn Colours', 'Maples, harvest food and clear mountain air: '
    + 'the autumn route through Japan\u2019s reddest places.'],
  ['winter', 'Winter Snow Country', 'Snow festivals, steam rising off onsen '
    + 'and quiet white shrines — winter is a season to travel for, not around.'],
];

const seasonRoutes: Itinerary[] = SEASON_ROUTES.map(([season, title, description]) => {
  const places = placesInSeason(season);
  const festivals = festivalHighlights(places, 2);
  const top = topPlaces(places, 4, {
    excludeIds: new Set(festivals.map((p) => p.id)),
  });
  return build(`${season}-route`, title, 'Seasonal route', description,
    [...top, ...festivals]);
});

export const ITINERARIES: Itinerary[] = [
  ...thematic, ...regionRoutes, ...seasonRoutes,
].filter((itinerary) => itinerary.stops.length >= 3);

export const itineraryFromSlug = (slug: string): Itinerary | undefined =>
  ITINERARIES.find((itinerary) => itinerary.slug === slug);
