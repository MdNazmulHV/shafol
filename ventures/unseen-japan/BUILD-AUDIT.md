# Unseen Japan — Proper-Build Audit

25 Dec 2026. Four parallel audit lanes (routes/nav, homepage, page completeness,
build quality) + three fix lanes. Lane reports: `audit-lane1-routes.md`,
`audit-lane2-homepage.md`, `audit-lane3-pages.md`, `audit-lane4-quality.md`.

## Verdict before fixes

The site was already multipage: every nav button opened its own real page,
homepage was a teaser landing (no full tool rendered on it), all 21 main
routes live 200 with distinct content, 917 places, no placeholder/dead
controls. But it was not properly finished: mobile had no navigation at all,
the hub guide door led to a page where the guide is off, shop SVG images
were broken by the image optimizer, saves could claim success on ephemeral
storage, and several real pages were orphaned or unreachable.

## Route table (live before fixes, all distinct content)

| Route | Live | Content |
|---|---|---|
| `/` | 200 | Landing: hero, stats, tool cards, hub cards, initiative |
| `/map` | 200 | Travel map, 47 prefecture stamps |
| `/guide` | 200 | Prefecture guide + Unseen Guide ask box |
| `/plan` | 200 | Trip planner |
| `/train` | 200 | 28 train routes |
| `/quiz` | 200 | Quiz games + leaderboard |
| `/famous` | 200 | Famous places collection |
| `/map-bundles` | 200 | Map shop (images were broken, now fixed) |
| `/blog` + 6 posts | 200 | Articles |
| `/about` | 200 | About (thinnest page) |
| `/hub` | 200 | Knowledge Hub index |
| `/knowledge-map` | 200 | 917-place pin map |
| `/search` | 200 | Server search, works without JS |
| `/food` `/festivals` `/anime` `/samurai` | 200 | Thematic collections |
| `/stations` + 67 hubs | 200 | Station hubs |
| `/itineraries` + 25 | 200 | Ready itineraries |
| `/saved` | 200 | Saved places/itinerary/visited |
| `/credits` + 11 pages | 200 | 1,118 photo credits |
| `/places/[id]` ×917, `/prefectures/[p]` ×47, `/regions/[r]` ×9, `/explore/[c]` ×13, `/seasons/[s]` ×5 | 200 | Detail/collection pages |
| `/explore` `/prefectures` `/regions` `/seasons` `/places` | 404 → **now real index pages** | Category/prefecture/region/season/place indexes |
| unknown slug | stock 404 → **now branded not-found** | Nav + door cards, noindex |

Total after fixes: 37 page route patterns, 1,135 generated static pages,
13 API routes, sitemap includes the 5 new indexes.

## Fixes applied

Navigation/structure
- Mobile menu (details/summary) in Nav, HubShell, Search and Knowledge Map
  navs; search/knowledge-map navs expanded from 3 links to the full set.
- Hub "Unseen Guide" door now opens `/guide`, not the homepage.
- Prefecture cards link to `/prefectures/<slug>`; diary cards to `/blog/<slug>`
  (modals removed).
- New index pages `/explore /prefectures /regions /seasons /places`;
  branded `not-found.tsx`.
- Orphans `/anime /festivals /samurai /practical` linked from hub, explore
  and footer. Footer credits deduped, Blog/About/Hub/Search added.
- Language choice persists (localStorage), html lang follows toggle.
- Homepage: stale "65+ places" → 917; duplicated Knowledge Map/Ask cards
  swapped for Famous + Blog; duplicated stats row removed.

Images/metadata/accessibility
- SVG shop artworks bypass the Next optimizer (were live 400s).
- OG image + Twitter card on the 14 routes that lacked/inherited them;
  favicon + manifest linked.
- Station cards (41 gradient) and itinerary covers (12 gradient) fall back
  to top-place/first-stop photos; saved/search/stations/itineraries heroes
  fall back to existing wired heroes.
- Global focus-visible ring, skip link, eyebrow/button contrast darkened.
- Dead files removed (AppSection, TouristMap, src/data/index.ts).
- Footer season/year no longer read Date in render (hydration).

Truthfulness
- Quiz submit, TravelMap and Foods saves check API result; failures roll
  back with an honest notice instead of fake success.
- Write APIs report `durable`; planner/shop/quiz copy says storage is not
  configured yet when persistence is ephemeral (live KV still to configure).
- Food count derived (129), shop bundle copy "6 of 9 regions", saved page
  no longer claims sync, collection grids deduped.

## Verification

- `npx tsc --noEmit`: clean (strict, 0 any).
- `npm run build`: passes, 1,135 static pages, no warnings shown.
- Smoke: 27/27 against local production server.
- Local route checks: `/ /explore /prefectures /regions /seasons /places
  /hub /map-bundles` 200; unknown route branded 404; mobile menu markup,
  skip link and 917 stat present in home HTML.
- No "AI Assistant"/demo wording; guide is Unseen Guide throughout.

## Remaining (owner/infra decisions)

- Configure KV/Upstash in Vercel so saves/orders/messages are durable;
  until then UI copy is honest about it. Order/contact notification email
  also needs a provider.
- Shop catalogue/prices are code-generated (6/9 regions); owner to confirm
  products, prices and fulfilment before treating enquiries as orders.
- Bangla toggle still only on pages with bilingual components; hub detail
  pages are English-first. Full BN hub is a content project.
- Blog has 6 posts (thinnest destination); grow or fold into diary.
- 407 MB repo images remain; responsive variants serve from them.
- Live re-verify after parent pushes and Vercel deploys.
