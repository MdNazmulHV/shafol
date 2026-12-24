#!/usr/bin/env node
/**
 * Smoke test for Unseen Japan.
 *
 * Usage:
 *   npm run build && npm start   # in one terminal
 *   npm test                     # in another
 *
 * Or against any running deployment:
 *   BASE_URL=https://your-deployment.vercel.app npm test
 *
 * Checks GET /, /knowledge-map, /api/health, /api/visited, /api/trips and
 * the Knowledge Map places API (search, filters, detail).
 * Exits non-zero if any check fails.
 */

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");

const checks = [
  { path: "/", label: "home page", expectJson: false },
  { path: "/api/health", label: "health", expectJson: true },
  { path: "/api/visited", label: "visited", expectJson: true },
  { path: "/api/trips", label: "trips", expectJson: true },
  { path: "/knowledge-map", label: "knowledge map page", expectJson: false },
];

let failures = 0;

for (const check of checks) {
  const url = `${BASE_URL}${check.path}`;
  try {
    const res = await fetch(url, { redirect: "follow" });
    if (!res.ok) {
      console.error(`FAIL ${check.label} ${url} -> HTTP ${res.status}`);
      failures += 1;
      continue;
    }
    if (check.expectJson) {
      const body = await res.json().catch(() => null);
      if (body === null) {
        console.error(`FAIL ${check.label} ${url} -> expected JSON, got non-JSON`);
        failures += 1;
        continue;
      }
    } else {
      const text = await res.text();
      if (!text || text.trim().length === 0) {
        console.error(`FAIL ${check.label} ${url} -> empty response body`);
        failures += 1;
        continue;
      }
    }
    console.log(`OK   ${check.label} ${url} -> HTTP ${res.status}`);
  } catch (err) {
    console.error(`FAIL ${check.label} ${url} -> ${err instanceof Error ? err.message : String(err)}`);
    failures += 1;
  }
}

// Knowledge Map API: search, category filter and detail round-trip.
let placeChecks = 0;
async function checkPlaces(label, path, validate) {
  placeChecks += 1;
  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url);
    const body = await res.json().catch(() => null);
    if (!res.ok || !body || !validate(body)) {
      console.error(`FAIL ${label} ${url} -> HTTP ${res.status} ${JSON.stringify(body).slice(0, 200)}`);
      failures += 1;
      return null;
    }
    console.log(`OK   ${label} ${url} -> HTTP ${res.status} (total=${body.total ?? body.place?.id ?? "?"})`);
    return body;
  } catch (err) {
    console.error(`FAIL ${label} ${url} -> ${err instanceof Error ? err.message : String(err)}`);
    failures += 1;
    return null;
  }
}

const kyoto = await checkPlaces("places search Kyoto", "/api/places?q=Kyoto&limit=5",
  (b) => b.total > 0 && Array.isArray(b.results) && b.results.length > 0 && b.results[0].lat != null);
await checkPlaces("places category Onsen", "/api/places?category=Onsen&limit=3",
  (b) => b.total > 0 && b.results.every((p) => p.categories.includes("Onsen")));
await checkPlaces("places region+season", "/api/places?region=Kansai&season=spring&limit=3",
  (b) => b.total > 0 && b.results.every((p) => p.region === "Kansai"));
if (kyoto?.results?.[0]?.id) {
  await checkPlaces("place detail", `/api/places/${kyoto.results[0].id}`,
    (b) => b.ok === true && b.place.id === kyoto.results[0].id && typeof b.place.story === "string");
}

if (failures > 0) {
  console.error(`\nSmoke test failed: ${failures}/${checks.length + placeChecks} check(s) failed against ${BASE_URL}`);
  process.exit(1);
}

console.log(`\nSmoke test passed: ${checks.length + placeChecks}/${checks.length + placeChecks} checks OK against ${BASE_URL}`);
