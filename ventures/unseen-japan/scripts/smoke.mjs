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
 * Checks GET /, /api/health, /api/visited and /api/trips.
 * Exits non-zero if any check fails.
 */

const BASE_URL = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");

const checks = [
  { path: "/", label: "home page", expectJson: false },
  { path: "/api/health", label: "health", expectJson: true },
  { path: "/api/visited", label: "visited", expectJson: true },
  { path: "/api/trips", label: "trips", expectJson: true },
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

if (failures > 0) {
  console.error(`\nSmoke test failed: ${failures}/${checks.length} check(s) failed against ${BASE_URL}`);
  process.exit(1);
}

console.log(`\nSmoke test passed: ${checks.length}/${checks.length} checks OK against ${BASE_URL}`);
