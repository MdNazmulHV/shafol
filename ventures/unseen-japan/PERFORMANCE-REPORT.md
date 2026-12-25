# Unseen Japan — Performance Overhaul Report

25 Dec 2026. Five parallel audit lanes (bundle/JS, images, rendering/data/API,
CSS/fonts/homepage, live measurement) + coordinator implementation.
Design/look unchanged, Bangla/EN intact, no demo or "AI Assistant" wording.
Image quality not compromised: variants are generated from the q88 served
masters at q88; masters in Drive and `public/images` are untouched.

## Before (live, https://unseen-japan.vercel.app, curl)

| Page | HTML brotli | HTML raw | Modern JS | Hero image | Critical path |
|---|---|---|---|---|---|
| `/` | 26.6 KB | 161 KB | 167 KB | 314 KB external JPEG, 2 redirects | ~516 KB |
| `/hub` | 25.1 KB | 217 KB | 90 KB | 350 KB | ~474 KB |
| `/knowledge-map` | 6.7 KB | 25 KB | 112 KB | — | ~128 KB |
| `/search` | 24.4 KB | 199 KB | 103 KB | 350 KB, page uncached/dynamic | ~486 KB |
| `/places/atsuta-jingu-nagoya` | 10.4 KB | 74 KB | 93 KB | 599 KB | ~711 KB |

Timings through this VM's proxy are directional only (TLS 0.38–0.50 s);
no Lighthouse scores were measured or invented. First Load JS (local build,
before): home 130 kB, hub 96 kB, knowledge-map 106 kB, search 98.1 kB,
place 97.2 kB, guide 113 kB, diary 108 kB, plan 117 kB.

## Everything that was slowing it down, and the fix

### Images — the big one
1. **Every image was a plain `<img>` serving the full 1600px q88 master**,
   including ~377px cards. Zero srcset anywhere, while the Vercel optimizer
   sat unused. Fix: `components/OptimizedImage.tsx` emits optimizer srcset
   (384/640/828/1080/1600w, q88, AVIF/WebP) with `sizes`, lazy below fold,
   eager + `fetchPriority=high` only for LCP heroes. Deliberately NOT
   `next/image`: measured, its client runtime added ~5–6 kB First Load JS
   to every route; the manual srcset gets identical variants for ~0.4 kB.
   No new binary files — variants are generated on the fly, so the parent
   can push this as text only.
   Measured locally: hub hero 350 KB → **44.9 KB at w=640 AVIF (−87%)**;
   place hero 599 KB → **133 KB at w=828 (−78%)**; card 599 KB → **30 KB
   at w=384 (−95%)**.
2. **Home hero downloaded twice**: legacy external Wikimedia JPEG first
   (314 KB, 2 redirects), then swapped to the wired hero after
   `/api/images` returned. Fix: home page is now a server component
   (`app/page.tsx`) resolving hero + hub tile images at build time and
   passing only those entries to `components/HomeClient.tsx`.
3. **Footer art stacked 4 full heroes** and rotated every 6 s even
   off-screen, downloading a fresh hero each turn. Fix: only the active
   season in the DOM, rotation only while visible, optimizer sizes.
4. **Local images had `max-age=0`** (revalidate every visit). Fix:
   `Cache-Control: public, max-age=86400, stale-while-revalidate=604800`
   for `/images/*` in `next.config.mjs` (not immutable: filenames are not
   content-hashed, a replaced photo must still land), plus
   `images.minimumCacheTTL: 31536000` for optimizer variants,
   `poweredByHeader: false`.

### Bundle / JS
5. **Stats imported five data arrays** (prefectures, places, foods, trains,
   quiz) just to read `.length` — in the home bundle. Fix: counts as
   constants with a sync comment.
6. **Guide AskBox shipped on home** although `showAssistant={false}`.
   Fix: `next/dynamic` in Hero; home never downloads it.
7. **`/api/images` fetched all 231 hub entries** on food/train/shop/diary/
   guide/knowledge-map pages. Fix: scoped prefixes
   (`hub:food-*`, `hub:train-*`, …) via new `prefixes` API param and
   per-scope client cache; home fetches nothing (server-resolved).
8. Nav links verified: real page navigations (`/map`, `/guide`, …), no
   anchor-only nav. `next/link` was tried and reverted: measured +7 kB
   First Load JS on every route; plain anchors + immutable shared chunks
   are faster here. Prefetching 14 nav targets would also waste bandwidth.

### Rendering / data / API
9. **`/credits` rendered all 1,118 credit cards in one HTML document.**
   Fix: static pagination, 96 per page (`/credits`, `/credits/2` … 12),
   sitemap updated. Page 1 is now ~29.8 KB gzip wire locally.
10. **`/search` rendered 60 result cards** and is dynamic/uncached.
    Fix: 24 per page; results already paginated by offset. (Making it
    fully static would lose no-JS search; kept server-rendered.)
11. **`/api/places` returned facets (~3 KB) on every call**; only the map
    filters need them. Fix: opt-in `?facets=1`, map asks once. Limit cap
    2000 → 1000. Cache headers raised to
    `max-age=3600, s-maxage=86400, stale-while-revalidate=604800`
    (same for `/api/images`).
12. **Repeated computation**: `knowledgeFacets()` recomputed counts over
    917 places per call; `allImages()` re-sorted 1,150 manifest entries
    per call. Both memoized at module level (dataset is static).
13. **Duplicate Okinawa entries**: `ishigaki-island-yaeyama` and
    `shuri-castle-naha` duplicated `ishigaki-island` / `shuri-castle`
    (same coordinates). Removed from `knowledge.json`; total 919 → **917**,
    all hardcoded counts updated (EN + Bangla), sitemap now 917 place URLs.
    Other same-coordinate entries are intentional thematic variants
    (anime pilgrimage, food, festival angles) and were kept.

### CSS / fonts / layout
14. Fonts were already system stacks (no webfont download) — kept.
    CSS is one 33 KB file, 8.8 KB brotli — not a problem; no purge risk taken.
15. Added `content-visibility: auto` for cards (off-screen rendering
    skipped) and `prefers-reduced-motion` handling for hero zoom/reveal.
16. Homepage premise check: it no longer contains 47 prefectures, train
    table or 58 food cards inline — multipage split already landed.
    Remaining home weight was JS + hero, fixed above.

## After (local production build + server, same curl method)

First Load JS: **home 130 → 104 kB (−20%)**, hub 96 → 96.4, knowledge-map
106 → 107, search 98.1 → 98.6, place 97.2 → 97.6, guide 113 → 114,
diary 108 → 109, food/quiz/plan unchanged. The +0.4–1 kB on hub routes is
the OptimizedImage helper; it buys 78–95% smaller images.

Local wire sizes (gzip): `/` 6.7 KB HTML, `/hub` 36.3 KB, `/knowledge-map`
6.4 KB, `/search` 20.8 KB, place 12.6 KB, `/credits` 29.8 KB.
Note hub/place HTML wire grew slightly vs live brotli because srcset URLs
are long; the image savings dwarf this (hundreds of KB per page).
Local TTFB 5–34 ms (prerendered; not comparable to live proxy timings).

Mobile critical path estimate after: home ≈ 6.7 KB HTML + ~104 kB JS
(gzip, shared chunks cacheable) + 640w hero variant instead of 314 KB
external JPEG + second hero download eliminated. Place page hero
599 KB → 133 KB at phone width.

## Verification

- `npx tsc --noEmit` clean; `npm run build` passes (917 place pages,
  credits pagination prerendered).
- Smoke tests **27/27** against local production server, including new
  checks: home optimizer srcset, `/credits/2`, facets opt-in, total 917.
- Optimizer verified locally: AVIF variants return 200 at q88.

## Remaining limits / honest caveats

- **407 MB of images in the repo** stays: variants are generated from
  those masters, so repo size and clone/deploy upload do not shrink.
  Vercel image optimization has plan transformation limits; with 1,118
  source images × several widths, watch usage — if it bites, the
  fallback is pre-generated variants in Drive/CDN, not quality cuts.
- `/hub` and `/search` HTML still carry large inline RSC payloads
  (hub ~322 KB raw locally). Brotli/gzip hides most of it on the wire;
  shrinking it further means fewer cards/sections, a design decision.
- `/search` remains dynamic (query-driven, no-JS capable) and uncached
  at the page level; API responses behind it are now long-cached.
- Shared First Load JS floor is 87.2 kB (React/Next runtime) — only a
  framework change moves that.
- Live AFTER numbers need a deploy + re-measure with the same curl
  method; local numbers above are the honest proxy until then.
- No binary files were added or changed. Changed/added text files:
  `next.config.mjs`, `app/page.tsx`, `components/HomeClient.tsx` (new),
  `components/OptimizedImage.tsx` (new), `components/SiteImage.tsx`,
  `components/Hero.tsx`, `components/HubSection.tsx`, `components/Stats.tsx`,
  `components/Footer.tsx`, `components/TouristMap.tsx`,
  `components/AppSection.tsx`, `components/TravelMap.tsx`,
  `components/images-client.ts`, `components/KnowledgeMap.tsx`,
  `components/Guide.tsx`, `components/Foods.tsx`, `components/Trains.tsx`,
  `components/Shop.tsx`, `components/Diary.tsx`,
  `components/hub/HubHero.tsx`, `components/hub/CreditsView.tsx` (new),
  `app/credits/page.tsx`, `app/credits/[page]/page.tsx` (new),
  `app/search/page.tsx`, `app/knowledge-map/page.tsx`, `app/sitemap.ts`,
  `app/api/places/route.ts`, `app/api/images/route.ts`,
  `src/data/knowledge.ts`, `src/data/knowledge.json` (2 dupes removed),
  `src/lib/images.ts`, `app/globals.css`, `scripts/smoke.mjs`,
  plus 919→917 count strings across app/components/src.
