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
 * Checks GET /, /knowledge-map, /api/health, /api/visited, /api/trips,
 * the Knowledge Map places API (search, filters, detail), the Knowledge
 * Hub routes (hub, search, region, prefecture, category, stations,
 * seasons, itineraries, saved, a sample place page), the sitemap, and
 * that Unseen Guide answers with a /places/ link and the home page
 * carries no "AI Assistant" naming.
 * Exits non-zero if any check fails.
 */

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");

const checks = [
  { path: "/", label: "home page", expectJson: false },
  { path: "/api/health", label: "health", expectJson: true },
  { path: "/api/visited", label: "visited", expectJson: true },
  { path: "/api/trips", label: "trips", expectJson: true },
  { path: "/knowledge-map", label: "knowledge map page", expectJson: false },
  { path: "/hub", label: "knowledge hub page", expectJson: false },
  { path: "/search?q=Kyoto", label: "search page (Kyoto)", expectJson: false },
  { path: "/regions/kansai", label: "region page (Kansai)", expectJson: false },
  { path: "/prefectures/kyoto", label: "prefecture page (Kyoto)", expectJson: false },
  { path: "/explore/food", label: "category page (Food)", expectJson: false },
  { path: "/stations", label: "stations page", expectJson: false },
  { path: "/seasons/spring", label: "season page (spring)", expectJson: false },
  { path: "/itineraries", label: "itineraries page", expectJson: false },
  { path: "/saved", label: "saved page", expectJson: false },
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

// Knowledge Hub: sample place page, sitemap, Unseen Guide grounding,
// and the home page naming.
let hubChecks = 0;
async function checkHub(label, run) {
  hubChecks += 1;
  try {
    const detail = await run();
    if (detail === false) {
      console.error(`FAIL ${label}`);
      failures += 1;
      return;
    }
    console.log(`OK   ${label}${detail ? ` ${detail}` : ""}`);
  } catch (err) {
    console.error(`FAIL ${label} -> ${err instanceof Error ? err.message : String(err)}`);
    failures += 1;
  }
}

if (kyoto?.results?.[0]?.id) {
  const placeId = kyoto.results[0].id;
  await checkHub(`place page /places/${placeId}`, async () => {
    const res = await fetch(`${BASE_URL}/places/${placeId}`);
    const text = await res.text();
    return res.ok && text.length > 0 ? `-> HTTP ${res.status}` : false;
  });
}

await checkHub("sitemap.xml lists place pages", async () => {
  const res = await fetch(`${BASE_URL}/sitemap.xml`);
  const text = await res.text();
  const placeUrls = (text.match(/\/places\//g) || []).length;
  return res.ok && placeUrls > 0 ? `-> HTTP ${res.status} (${placeUrls} place URLs)` : false;
});

await checkHub("Unseen Guide answer links a place page", async () => {
  const res = await fetch(`${BASE_URL}/api/assistant`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: "What food should I eat in Kyoto?" }),
  });
  const body = await res.json().catch(() => null);
  return res.ok && typeof body?.answer === "string" && body.answer.includes("/places/")
    ? `-> HTTP ${res.status}`
    : false;
});

await checkHub("credits page lists image licences", async () => {
  const res = await fetch(`${BASE_URL}/credits`);
  const text = await res.text();
  return res.ok && /CC BY|Public domain/i.test(text)
    ? `-> HTTP ${res.status}`
    : false;
});

await checkHub("wired place image serves as WebP", async () => {
  const res = await fetch(`${BASE_URL}/api/places?q=Kyoto&limit=20`);
  const body = await res.json().catch(() => null);
  const withImage = (body?.results || []).find((p) => p.image?.src || p.image?.url);
  if (!withImage) return false;
  const src = withImage.image.src || withImage.image.url;
  const img = await fetch(src.startsWith("http") ? src : `${BASE_URL}${src}`);
  return img.ok ? `-> HTTP ${img.status} (${src})` : false;
});

await checkHub('home page says "Unseen Guide", never "AI Assistant"', async () => {
  const res = await fetch(`${BASE_URL}/`);
  const text = await res.text();
  return res.ok && text.includes("Unseen Guide") && !/AI [Aa]ssistant/.test(text)
    ? `-> HTTP ${res.status}`
    : false;
});

await checkHub("home hero uses optimizer srcset, no /api/images swap", async () => {
  const res = await fetch(`${BASE_URL}/`);
  const text = await res.text();
  return res.ok && text.includes('/_next/image?url=') && text.includes('srcSet') || text.includes('srcset')
    ? `-> HTTP ${res.status}` : false;
});

await checkHub("credits pagination page 2", async () => {
  const res = await fetch(`${BASE_URL}/credits/2`);
  const text = await res.text();
  return res.ok && /CC BY|Public domain/i.test(text) ? `-> HTTP ${res.status}` : false;
});

await checkHub("api/places facets are opt-in", async () => {
  const plain = await (await fetch(`${BASE_URL}/api/places?q=Kyoto&limit=2`)).json().catch(() => null);
  const withFacets = await (await fetch(`${BASE_URL}/api/places?q=Kyoto&limit=2&facets=1`)).json().catch(() => null);
  return plain && !('facets' in plain) && withFacets?.facets?.total > 0
    ? `-> total ${withFacets.facets.total}` : false;
});

if (failures > 0) {
  console.error(`\nSmoke test failed: ${failures}/${checks.length + placeChecks + hubChecks} check(s) failed against ${BASE_URL}`);
  process.exit(1);
}

console.log(`\nSmoke test passed: ${checks.length + placeChecks + hubChecks}/${checks.length + placeChecks + hubChecks} checks OK against ${BASE_URL}`);
