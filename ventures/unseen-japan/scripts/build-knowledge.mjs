#!/usr/bin/env node
/**
 * Build src/data/knowledge.json — the Knowledge Map dataset committed in-repo
 * so the Vercel build is self-contained (nothing outside this repo is read
 * at build/deploy time).
 *
 * Inputs (local only, when regenerating):
 *   ../unseen-japan-book/places-database.json          base entries
 *   ../unseen-japan-book/v2-work/lane*-new-entries.json  extra lane entries
 *   ../unseen-japan-book/v2-work/*coord*.json            optional coordinates
 *        (array of {name|id, lat, lng, coord_precision?} or a name-> {lat,lng} map)
 * Override the source folder with KNOWLEDGE_SOURCE_DIR=/path/to/unseen-japan-book
 *
 * Entry fields accepted (snake_case or camelCase): name, japanese, region,
 * prefecture, type, why_famous, story, hidden_tip, best_season,
 * nearest_station, time_needed, pair_with, food_nearby, caution,
 * lat/latitude, lng/lon/longitude, coord_precision.
 *
 * Usage: node scripts/build-knowledge.mjs   (or: npm run build:knowledge)
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceDir = process.env.KNOWLEDGE_SOURCE_DIR
  ? resolve(process.env.KNOWLEDGE_SOURCE_DIR)
  : resolve(root, '..', 'unseen-japan-book');
const outPath = join(root, 'src', 'data', 'knowledge.json');

/** Prefecture centroids (approx. geographic centres) — pin fallback for all 47. */
export const PREFECTURE_CENTROIDS = {
  Hokkaido: [43.42, 142.44], Aomori: [40.82, 140.74], Iwate: [39.70, 141.15],
  Miyagi: [38.27, 140.87], Akita: [39.72, 140.10], Yamagata: [38.24, 140.36],
  Fukushima: [37.75, 140.47], Ibaraki: [36.34, 140.45], Tochigi: [36.57, 139.88],
  Gunma: [36.39, 139.06], Saitama: [35.86, 139.65], Chiba: [35.61, 140.12],
  Tokyo: [35.68, 139.69], Kanagawa: [35.45, 139.64], Niigata: [37.90, 139.06],
  Toyama: [36.70, 137.21], Ishikawa: [36.59, 136.63], Fukui: [36.07, 136.22],
  Yamanashi: [35.66, 138.57], Nagano: [36.65, 138.18], Gifu: [35.39, 136.72],
  Shizuoka: [34.98, 138.38], Aichi: [35.18, 136.91], Mie: [34.73, 136.51],
  Shiga: [35.00, 135.87], Kyoto: [35.02, 135.76], Osaka: [34.69, 135.50],
  Hyogo: [34.69, 135.18], Nara: [34.69, 135.83], Wakayama: [34.23, 135.17],
  Tottori: [35.50, 134.24], Shimane: [35.47, 133.05], Okayama: [34.66, 133.93],
  Hiroshima: [34.40, 132.46], Yamaguchi: [34.19, 131.47], Tokushima: [34.07, 134.56],
  Kagawa: [34.34, 134.04], Ehime: [33.84, 132.77], Kochi: [33.55, 133.53],
  Fukuoka: [33.61, 130.42], Saga: [33.25, 130.30], Nagasaki: [32.75, 129.87],
  Kumamoto: [32.79, 130.74], Oita: [33.24, 131.61], Miyazaki: [31.91, 131.42],
  Kagoshima: [31.56, 130.56], Okinawa: [26.33, 127.80],
};
const PREFS = Object.keys(PREFECTURE_CENTROIDS);
const TOKYO = PREFECTURE_CENTROIDS.Tokyo;

const REGION_BY_PREF = {};
for (const p of ['Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima']) REGION_BY_PREF[p] = 'Tohoku';
for (const p of ['Ibaraki', 'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa']) REGION_BY_PREF[p] = 'Kanto';
for (const p of ['Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu', 'Shizuoka', 'Aichi']) REGION_BY_PREF[p] = 'Chubu';
for (const p of ['Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama']) REGION_BY_PREF[p] = 'Kansai';
for (const p of ['Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi']) REGION_BY_PREF[p] = 'Chugoku';
for (const p of ['Tokushima', 'Kagawa', 'Ehime', 'Kochi']) REGION_BY_PREF[p] = 'Shikoku';
for (const p of ['Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima', 'Okinawa']) REGION_BY_PREF[p] = 'Kyushu & Okinawa';
REGION_BY_PREF.Hokkaido = 'Hokkaido';

const normName = (s) => String(s || '').toLowerCase().normalize('NFKD')
  .replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const slugify = (s) => normName(s).replace(/\s+/g, '-').slice(0, 90) || 'place';
const str = (v) => (typeof v === 'string' ? v.trim() : v == null ? '' : String(v));
const pick = (e, ...keys) => { for (const k of keys) if (e[k] != null && e[k] !== '') return e[k]; return ''; };

function primaryPrefecture(raw) {
  const text = String(raw || '');
  // First of the 47 mentioned wins (handles "Aomori/Akita", "Hokkaido (claimed)…").
  let best = null; let bestAt = Infinity;
  for (const p of PREFS) {
    const at = text.search(new RegExp(`\\b${p}\\b`));
    if (at >= 0 && at < bestAt) { best = p; bestAt = at; }
  }
  return best || 'Nationwide';
}

function normalizeRegion(raw, prefecture) {
  const r = String(raw || '').trim();
  const head = r.split(/[/,]/)[0].trim().toLowerCase();
  if (head.startsWith('hokkaido')) return 'Hokkaido';
  if (head.startsWith('tohoku')) return 'Tohoku';
  if (head.startsWith('kanto')) return 'Kanto';
  if (head.startsWith('chubu') || head.startsWith('hokuriku')) return 'Chubu';
  if (head.startsWith('kansai') || head.startsWith('kinki')) return 'Kansai';
  if (head.startsWith('chugoku')) return 'Chugoku';
  if (head.startsWith('shikoku')) return 'Shikoku';
  if (head.startsWith('kyushu') || head.startsWith('okinawa')) return 'Kyushu & Okinawa';
  if (prefecture !== 'Nationwide') return REGION_BY_PREF[prefecture] || 'Nationwide';
  return 'Nationwide';
}

const CATEGORY_RULES = [
  ['Dark History', /\b(atomic|a-bomb|bomb dome|peace memorial|war memorial|kamikaze|prison|lepros|massacre|nuclear|disaster memorial|tsunami memorial|minamata|suicide|dark tourism|former battlefield|internment|forced labou?r)\b/i],
  ['Anime/Manga', /\b(anime|manga|otaku|seichi|ghibli|pok[eé]mon|animation|character caf|cosplay|figure shop)\b/i],
  ['Onsen', /\b(onsen|hot[-\s]spring|footbath|ashiyu|rotenburo)\b/i],
  ['Festival', /\b(festival|matsuri|carnival|fireworks|hanabi|parade dance|bon odori)\b/i],
  ['Station', /\b(station|railway|rail line|shinkansen|ekiben|eki-naka|ekistamp|scenic line|local line|sleeper train|steam train|ropeway station)\b/i],
  ['Food', /\b(food|ramen|soba|udon|sushi|sake|wagyu|beef|market|caf[eé]|restaurant|bento|noodle|cuisine|dish|street food|tea region|izakaya|depachika|kissaten|okonomiyaki|takoyaki|seafood|brewery|distillery|confection)\b/i],
  ['Samurai/History', /\b(samurai|castle|daimyo|shogun|edo|meiji|clan|post town|warrior|battlefield|castle town|merchant town|historic town|ninja|bakumatsu|sengoku)\b/i],
  ['Island', /\b(island|islands|archipelago)\b|-jima\b|-shima\b/i],
  ['Heritage', /\b(heritage|temple|shrine|pilgrimage|unesco|national treasure|sacred|zen|buddhist|shinto|pagoda|gassho|world heritage)\b/i],
  ['Nature', /\b(mountain|lake|river|gorge|waterfall|forest|garden|beach|coast|volcano|cave|valley|peninsula|cape|highland|plateau|national park|nature|wetland|dune|cliff|bay|strait|falls)\b/i],
  ['Hidden', /\b(hidden|secret|quiet|remote|offbeat|lesser-known|unknown|underrated|secluded|unseen|abandoned|ruins|backstreet|local secret)\b/i],
  ['City', /\b(city|town|district|neighbou?rhood|shopping street|downtown|quarter|ward)\b/i],
  ['Famous', /\b(iconic|famous|landmark|grand|great|world-famous|must-see|symbol)\b/i],
];

function categoriesFor(e) {
  const hay = `${e.type} ${e.name} ${e.why_famous || e.whyFamous || ''}`;
  const found = [];
  for (const [cat, re] of CATEGORY_RULES) if (re.test(hay)) found.push(cat);
  if (!found.length) found.push('Famous');
  return found;
}

const MONTH_SEASON = { january: 'winter', february: 'winter', march: 'spring', april: 'spring', may: 'spring', june: 'summer', july: 'summer', august: 'summer', september: 'autumn', october: 'autumn', november: 'autumn', december: 'winter' };
const SEASON_ORDER = ['spring', 'summer', 'autumn', 'winter'];

function seasonsFor(text) {
  const t = ` ${String(text || '').toLowerCase()} `;
  const found = new Set();
  if (/year[-\s]?round|all year|any season/.test(t)) found.add('year-round');
  for (const s of SEASON_ORDER) if (new RegExp(`\\b${s}\\b`).test(t)) found.add(s);
  if (/\bfall\b|autumn colou?r|koyo|red leaves/.test(t)) found.add('autumn');
  if (/blossom|sakura|cherry/.test(t)) found.add('spring');
  if (/\bsnow\b|ski|drift ice/.test(t)) found.add('winter');
  for (const [m, s] of Object.entries(MONTH_SEASON)) if (new RegExp(`\\b${m}\\b`).test(t)) found.add(s);
  // Ranges like "spring to autumn" / "april to october" imply the seasons between.
  const range = t.match(/\b(spring|summer|autumn|fall|winter)\b[^.;]{0,12}?\b(?:to|through|until|-)\b[^.;]{0,12}?\b(spring|summer|autumn|fall|winter)\b/);
  if (range) {
    const a = SEASON_ORDER.indexOf(range[1] === 'fall' ? 'autumn' : range[1]);
    const b = SEASON_ORDER.indexOf(range[2] === 'fall' ? 'autumn' : range[2]);
    if (a >= 0 && b > a) for (let i = a; i <= b; i++) found.add(SEASON_ORDER[i]);
  }
  if (!found.size) found.add('year-round');
  return [...SEASON_ORDER.filter((s) => found.has(s)), ...(found.has('year-round') ? ['year-round'] : [])];
}

function stationHubFor(nearest, prefecture) {
  const text = String(nearest || '');
  const matches = [...text.matchAll(/([A-Z][A-Za-zÀ-ÿ'’.-]+(?:\s+(?:[A-Z][A-Za-zÀ-ÿ'’.-]+|no|de)){0,2}\s+Station)\b/g)]
    .map((m) => m[1].replace(/^(?:From|Bus from|Via|At|To)\s+/i, '').trim())
    .filter((s) => !/^(JR|The|A)\s/.test(s));
  if (matches.length) return matches[0];
  return prefecture !== 'Nationwide' ? `${prefecture} area` : 'Nationwide';
}

function timeHoursFor(text) {
  const t = String(text || '').toLowerCase();
  if (!t) return null;
  let m = t.match(/(\d+(?:\.\d+)?)\s*[-–—]\s*(\d+(?:\.\d+)?)\s*(hours?|hrs?|days?)/);
  if (m) { const mid = (parseFloat(m[1]) + parseFloat(m[2])) / 2; return m[3].startsWith('day') ? mid * 8 : mid; }
  m = t.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|days?|minutes?|mins?)/);
  if (m) { const n = parseFloat(m[1]); return m[2].startsWith('day') ? n * 8 : m[2].startsWith('min') ? n / 60 : n; }
  if (/half (a )?day/.test(t) && /full day|overnight/.test(t)) return 6;
  if (/half (a )?day/.test(t)) return 4;
  if (/full day|one day|a day/.test(t)) return 8;
  if (/overnight|weekend/.test(t)) return 16;
  if (/week/.test(t)) return 40;
  if (/morning|afternoon|evening/.test(t)) return 3;
  return null;
}

/** Deterministic jitter so centroid-fallback pins don't stack on one point. */
function jitter(name) {
  let h = 2166136261;
  for (const ch of name) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  const a = ((h >>> 0) % 628) / 100; // angle
  const r = 0.06 + (((h >>> 8) % 100) / 100) * 0.30; // 0.06–0.36 degrees
  return [Math.sin(a) * r, Math.cos(a) * r * 1.25];
}

function loadJson(path) {
  const data = JSON.parse(readFileSync(path, 'utf8'));
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.places)) return data.places;
  if (data && Array.isArray(data.entries)) return data.entries;
  return [];
}

function main() {
  const sources = [];
  const raw = [];
  const base = join(sourceDir, 'places-database.json');
  if (!existsSync(base)) {
    console.error(`Base data not found: ${base}\nSet KNOWLEDGE_SOURCE_DIR or check the sibling unseen-japan-book folder.`);
    process.exit(1);
  }
  for (const e of loadJson(base)) raw.push({ e, source: 'places-database' });
  sources.push(`places-database.json (${raw.length})`);

  const v2 = join(sourceDir, 'v2-work');
  const coordOverrides = new Map();
  if (existsSync(v2)) {
    for (const file of readdirSync(v2).sort()) {
      if (/^lane.*-new-entries\.json$/i.test(file)) {
        const entries = loadJson(join(v2, file));
        for (const e of entries) raw.push({ e, source: file.replace(/-new-entries\.json$/i, '') });
        sources.push(`${file} (${entries.length})`);
      } else if (/coord.*\.json$/i.test(file)) {
        const data = JSON.parse(readFileSync(join(v2, file), 'utf8'));
        const rows = Array.isArray(data) ? data
          : Object.entries(data).map(([name, v]) => ({ name, ...(v || {}) }));
        for (const row of rows) {
          const lat = Number(pick(row, 'lat', 'latitude'));
          const lng = Number(pick(row, 'lng', 'lon', 'longitude'));
          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            coordOverrides.set(normName(row.name || row.id), { lat, lng, precision: str(pick(row, 'coord_precision', 'coordPrecision')) || 'exact' });
          }
        }
        sources.push(`${file} (${coordOverrides.size} coords)`);
      }
    }
  }

  // Dedupe by normalized name; the richer (longer) record wins, gaps filled.
  const byName = new Map();
  let duplicates = 0;
  for (const item of raw) {
    const name = str(item.e.name);
    if (!name) continue;
    const key = normName(name);
    const prev = byName.get(key);
    if (!prev) { byName.set(key, item); continue; }
    duplicates += 1;
    const score = (x) => Object.values(x.e).reduce((n, v) => n + String(v ?? '').length, 0);
    const [win, lose] = score(item) > score(prev) ? [item, prev] : [prev, item];
    for (const [k, v] of Object.entries(lose.e)) if (win.e[k] == null || win.e[k] === '') win.e[k] = v;
    byName.set(key, win);
  }

  const usedIds = new Set();
  const places = [];
  let exactCoords = 0;
  for (const { e, source } of byName.values()) {
    const name = str(e.name);
    let id = slugify(name);
    if (usedIds.has(id)) { let n = 2; while (usedIds.has(`${id}-${n}`)) n += 1; id = `${id}-${n}`; }
    usedIds.add(id);

    const prefectureRaw = str(e.prefecture);
    const prefecture = primaryPrefecture(prefectureRaw);
    const regionRaw = str(e.region);
    const region = normalizeRegion(regionRaw, prefecture);

    const override = coordOverrides.get(normName(name)) || coordOverrides.get(normName(id));
    let lat = Number(pick(e, 'lat', 'latitude'));
    let lng = Number(pick(e, 'lng', 'lon', 'longitude'));
    let coordPrecision = str(pick(e, 'coord_precision', 'coordPrecision'));
    if (override) { lat = override.lat; lng = override.lng; coordPrecision = coordPrecision || override.precision; }
    const valid = Number.isFinite(lat) && Number.isFinite(lng)
      && lat > 20 && lat < 50 && lng > 120 && lng < 155;
    if (valid) {
      exactCoords += 1;
      if (!['exact','approximate','place','town','prefecture'].includes(coordPrecision)) coordPrecision = 'approximate';
    } else if (prefecture !== 'Nationwide') {
      const [clat, clng] = PREFECTURE_CENTROIDS[prefecture];
      const [dlat, dlng] = jitter(name);
      lat = clat + dlat; lng = clng + dlng;
      coordPrecision = 'prefecture-centroid';
    } else {
      const [dlat, dlng] = jitter(name);
      lat = TOKYO[0] + dlat; lng = TOKYO[1] + dlng;
      coordPrecision = 'nationwide-anchor';
    }

    const nearestStation = str(pick(e, 'nearest_station', 'nearestStation'));
    const timeNeeded = str(pick(e, 'time_needed', 'timeNeeded'));
    places.push({
      id, name,
      japanese: str(e.japanese),
      region, regionRaw,
      prefecture, prefectureRaw,
      type: str(e.type),
      categories: categoriesFor(e),
      seasons: seasonsFor(pick(e, 'best_season', 'bestSeason')),
      whyFamous: str(pick(e, 'why_famous', 'whyFamous')),
      story: str(e.story),
      hiddenTip: str(pick(e, 'hidden_tip', 'hiddenTip')),
      bestSeason: str(pick(e, 'best_season', 'bestSeason')),
      nearestStation,
      stationHub: stationHubFor(nearestStation, prefecture),
      timeNeeded,
      timeHours: timeHoursFor(timeNeeded),
      pairWith: str(pick(e, 'pair_with', 'pairWith')),
      foodNearby: str(pick(e, 'food_nearby', 'foodNearby')),
      caution: str(e.caution),
      lat: Math.round(lat * 10000) / 10000,
      lng: Math.round(lng * 10000) / 10000,
      coordPrecision,
      source,
    });
  }

  places.sort((a, b) => a.region.localeCompare(b.region)
    || a.prefecture.localeCompare(b.prefecture) || a.name.localeCompare(b.name));

  const payload = {
    generatedAt: new Date().toISOString(),
    total: places.length,
    sources,
    duplicatesMerged: duplicates,
    exactCoords,
    places,
  };
  writeFileSync(outPath, `${JSON.stringify(payload)}\n`);
  const counts = (key) => places.reduce((acc, p) => { acc[p[key]] = (acc[p[key]] || 0) + 1; return acc; }, {});
  console.log(`knowledge.json: ${places.length} places (${duplicates} duplicates merged, ${exactCoords} exact coords)`);
  console.log('sources:', sources.join(' + '));
  console.log('regions:', counts('region'));
  console.log('categories:', places.reduce((acc, p) => { for (const c of p.categories) acc[c] = (acc[c] || 0) + 1; return acc; }, {}));
  console.log('seasons:', places.reduce((acc, p) => { for (const s of p.seasons) acc[s] = (acc[s] || 0) + 1; return acc; }, {}));
  console.log('prefectures covered:', new Set(places.map((p) => p.prefecture)).size);
}

main();
