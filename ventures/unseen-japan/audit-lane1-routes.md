# Unseen Japan — Audit Lane 1: Routes, Navigation, Links

- **Scope:** read-only. Code `~/workspace/unseen-japan-code/` (Next.js 14.2.18, App Router), live https://unseen-japan.vercel.app
- **Date:** 25 Dec 2026 (Asia/Dhaka). Live checks via `curl`/HTTP GET, 61 URLs in total (53-route sweep + 8 follow-ups), plus title/canonical/H1/text-hash extraction on 25 routes.
- **Question asked:** does every nav/header/footer link open its own real page with distinct content, not homepage anchors or duplicated landing sections?

## Verdict in one paragraph

Mostly yes on desktop, no on mobile. There are **32 page route patterns** (23 static + 9 dynamic) expanding to **1,123 real URLs**, plus 13 API routes; every main route checked live returns **200** with its own title/H1/content, and no `href="#"`, TODO, or handler-less button was found anywhere. The serious failures are around the edges: **(1)** at ≤960px all nav links are hidden with no hamburger, so mobile users have effectively no navigation; **(2)** three nav systems disagree (14-link bilingual `Nav`, 16-link English-only `HubShell`, 3-link custom navs on `/search` and `/knowledge-map`), and the footer exposes only 5 distinct destinations with `/credits` listed twice; **(3)** four routes (`/anime`, `/festivals`, `/samurai`, `/practical`) are orphans — reachable only via sitemap/direct URL, linked from nowhere in the UI; **(4)** the three thematic aliases are byte-for-byte duplicate content of their `/explore/*` canonicals (correct canonical tag, but still in the sitemap and still orphaned); **(5)** prefecture cards on `/guide` and `/map` and article cards on `/diary` open modals instead of linking to the real `/prefectures/*` and `/blog/*` pages that exist; **(6)** the Hub "Unseen Guide" door sends users to the homepage, where the guide box is explicitly disabled; **(7)** there is no custom 404 (stock Next.js page, no nav, canonical pointing at the homepage) and five plausible index routes (`/explore`, `/places`, `/prefectures`, `/regions`, `/seasons`) 404.

## Counts

| Measure | Count |
|---|---|
| Page route patterns in `app/**/page.tsx` | 32 (23 static, 9 dynamic) |
| Expanded page URLs | 1,123 (= 23 static + 917 places + 47 prefectures + 67 station hubs + 25 itineraries + 13 categories + 11 credits pages 2–12 + 9 regions + 6 blog posts + 5 seasons) |
| API route files `app/api/**/route.ts` | 13 |
| Sitemap URLs (live `/sitemap.xml`) | 1,121 (= 1,123 − `/saved` − `/search`, both `noindex`, correct) |
| Live URLs checked | 61; all intended pages 200; intended-invalid URLs 404 |
| `href="#"` / `javascript:` / TODO / FIXME in `app`+`components`+`src` | 0 |
| `<button>` without `onClick` or `type="submit"` | 0 |
| Hard-coded internal href targets that don't match a route pattern | 0 |
| Orphan routes (no inbound UI link) | 4 (`/anime`, `/festivals`, `/samurai`, `/practical`) |
| Exact-duplicate route pairs | 3 (`/anime`=`/explore/anime-manga`, `/festivals`=`/explore/festival`, `/samurai`=`/explore/samurai-history`) |
| Missing index routes returning 404 | 5 (`/explore`, `/places`, `/prefectures`, `/regions`, `/seasons`) |
| Dead/unused components | 4 (`AppSection`, `TouristMap`, `FloatingAssistant`, `Footer`'s `Sources` export) |
| Nav variants | 3 (14-link, 16-link, 3-link) + footer (7 links, 5 distinct) |

## Navigation inventory

### Header nav A — `components/Nav.tsx:31-39` (14 links, bilingual + language toggle + Profile modal)
Used by: `/` (via `HomeClient`), `/diary`, `/food`, `/guide`.
Links: `/map` Travel Map · `/guide` Prefectures · `/plan` Trip Planner · `/train` Trains · `/knowledge-map` Knowledge Map · `/hub` Knowledge Hub · `/food` Food · `/quiz` Quiz · `/map-bundles` Map Shop · `/diary` Diary · `/blog` Blog · `/famous` Famous · `/search` Search · `/about` About. Logo → `/`. **All 14 are real distinct pages, no anchors. ✔**

### Header nav B — `components/hub/HubShell.tsx:11-28` (16 links, English only, no language toggle, no Profile)
Used by: 24 of 32 page patterns (all hub/collection/static pages except the four Nav pages, `/search`, `/knowledge-map`, and the 3 aliases which inherit it via `/explore/[category]`).
Links: nav A's 14 **plus** `/` Home and `/saved` Saved. Labels differ slightly from nav A (e.g. "Map Shop" both, "Prefectures" both). **All 16 real distinct pages. ✔** But a Bangla user who toggles বাংলা on `/food` loses the toggle (and the language) the moment they open any HubShell page — language state is per-page `useState('en')`, never persisted or carried in the URL.

### Header nav C — custom 3-link navs
- `app/knowledge-map/page.tsx:27-31`: Home, Trip Planner, Prefectures (+ language toggle, no Profile).
- `app/search/page.tsx:135-139`: Home, Knowledge Hub, Knowledge Map (no toggle, English only).
These two pages are navigation dead-ends relative to the rest of the site: from `/search` you cannot reach Map/Guide/Plan/Food/Quiz/Diary/Blog/About without going Home or Hub first.

### Footer — `components/Footer.tsx:134-142` (on every page via Nav pages' `Footer` and HubShell)
7 links, **5 distinct destinations**: `/map`, `/guide`, `/plan`, `/quiz`, `/diary`, `/credits`, `/credits` (again, labelled "Sources & credits" and "Photo credits & licences" — `Footer.tsx:140-141`). Missing from footer: Hub, Knowledge Map, Trains, Food, Map Shop, Blog, Famous, Search, Saved, About, Itineraries, Stations, Practical, Anime/Festivals/Samurai. Contact line is a placeholder: "Contact: **to be announced**" (`Footer.tsx:132`). The footer also contains the only contact form (`#contact`, `Footer.tsx:114`), which is why `/about`'s "Contact us" button links to `/#contact` (`app/about/page.tsx:57`) — an anchor into the homepage footer instead of a contact page/section of its own.

### Mobile (critical)
`app/globals.css:233-235`: `@media(max-width:960px){ .nav-links{display:none} }`. There is **no hamburger/menu button anywhere** in `app/` or `components/` (grep for hamburger/menu-toggle/☰: nothing). Below 960px the header is logo (+ language toggle + Profile on Nav pages; logo only on HubShell pages). The only remaining navigation is in-page cards and the 5-destination footer at the very bottom. This affects every page on phones/tablets — presumably the majority of traffic.

### Other nav facts
- No active-page state anywhere: no `usePathname`, no `aria-current` in Nav/HubShell/custom navs. With 14–16 links, users get no "you are here" cue.
- No `<Link>` prefetching: every internal link is a plain `<a href>` (full page load). Works, but slow-feeling; also means the 14–16-link nav re-renders from scratch each navigation.
- Breadcrumb anchors into the Hub index: "Explore" → `/hub#explore` (`app/explore/[category]/page.tsx:55`), "Regions" → `/hub#regions` (`app/regions/[region]/page.tsx:51`, `app/map/page.tsx:32`), "Seasons" → `/hub#seasons` (`app/seasons/[season]/page.tsx:48`). The anchor targets exist (`app/hub/page.tsx:174,222,252,296,337,357`), so they work, but they are landing-section anchors standing in for index pages that don't exist (see missing indexes below).
- Homepage itself is a genuine lean landing (hero, stats, 9 tool cards `components/HomeClient.tsx:28-38`, 6 hub cards `components/HubSection.tsx:27-63`, initiative band, footer) — tool sections are **not** duplicated on the homepage. ✔ This part of the brief is satisfied.

## Route table

Live status = curl on 25 Dec 2026. "Distinct?" = own title/H1/body vs. other routes (verified by title/canonical/text-hash on sampled routes, code inspection for the rest). Expanded counts from the dataset (`src/data/knowledge.json`: 917 places).

### Static routes (23)

| Route | Live | Distinct content? | Issues |
|---|---|---|---|
| `/` | 200 (29.7 KB) | Yes — hero, tool cards, hub cards | Canonical renders as bare origin (no trailing slash); Hub "Unseen Guide" door lands here but guide box disabled (`HomeClient.tsx:107` `showAssistant={false}`) |
| `/about` | 200 | Yes, thin (~2.4k chars visible text) | "Contact us" → `/#contact` homepage anchor (`app/about/page.tsx:57`); no contact email anywhere (footer "to be announced") |
| `/anime` | 200 (193.5 KB) | **No — exact duplicate** of `/explore/anime-manga` (identical visible-text hash) | Orphan (no inbound UI link); in sitemap (`app/sitemap.ts:57`) despite canonical pointing to `/explore/anime-manga`; 8-line alias `app/anime/page.tsx:1-8` |
| `/blog` | 200 | Yes — 6 article cards | Thin catalogue: only 6 posts total (`src/data/diary.ts`); same 6 articles also rendered as modal cards on `/diary` |
| `/credits` | 200 (368.6 KB) | Yes — photo credits p.1 of 12 | Footer links here twice under two labels; heaviest static page |
| `/diary` | 200 | Partly — daily picks + own-diary form are distinct; article grid duplicates `/blog` | Article cards are `<button>`s opening a modal with the full article body (`components/Diary.tsx:220`), not links to `/blog/[slug]`; SSR text thin (~2.5k chars, picks load client-side) |
| `/famous` | 200 | Yes — curated subset (12 icons + 6 quieter) of the 277 Famous places | Overlaps `/explore/famous` (full 277) by design; cross-linked (`app/famous/page.tsx:38`) ✔; naming near-identical ("Famous Places in Japan" vs "Famous Japan") |
| `/festivals` | 200 | **No — exact duplicate** of `/explore/festival` (identical text hash) | Orphan; in sitemap (`app/sitemap.ts:56`); alias `app/festivals/page.tsx:1-8` |
| `/food` | 200 | Yes — 58 saved-food dishes by prefecture | Button claims "Food places (130)" but dataset has **129** Food places (`app/food/page.tsx:26`); overlaps `/explore/food` (129 place pages) — cross-linked ✔ |
| `/guide` | 200 | Yes — Unseen Guide ask box + 47-prefecture guide | Prefecture cards open a **modal**, never link to `/prefectures/[prefecture]` (`components/Guide.tsx:52`); "places to see" chips in modal are non-link `<span>`s (`Guide.tsx:103`) |
| `/hub` | 200 (298.6 KB) | Yes — index of regions/prefectures/categories/seasons/stations/itineraries | "✿ Unseen Guide" door → `/` with text "Ask the Unseen Guide on the home page" (`app/hub/page.tsx:93`) — wrong destination, guide lives on `/guide`; six anchored index sections substitute for missing index routes |
| `/itineraries` | 200 | Yes — 25 ready routes | Not in either header nav; reachable via Hub, `/plan`, `/saved` only |
| `/knowledge-map` | 200 | Yes — 917 pins, filters, itinerary builder | Custom 3-link nav (dead-end); name collides with `/map` (visited-stamp map) — two "maps" with different jobs, labels don't disambiguate ("Travel Map" vs "Knowledge Map" helps only slightly) |
| `/map` | 200 | Yes — visited-prefecture stamps | Embeds the full 47-prefecture `Guide` component again at the bottom (`app/map/page.tsx:34`), duplicating `/guide`'s main section; those cards also modal-only |
| `/map-bundles` | 200 | Yes — shop/enquiry | Only 6 of 9 regions have map products (`components/Shop.tsx:19` `REGION_LIST.slice(0,6)` — Shikoku, Kyushu, Okinawa missing) yet bundle copy says "plus every regional sheet" (`Shop.tsx:37`); enquiry-only, no payment (stated honestly ✔) |
| `/plan` | 200 | Yes — planner + 6 itinerary teasers | `?add=<Prefecture>` from Guide modal is honoured (`components/Planner.tsx:55`) ✔ |
| `/practical` | 200 | Mostly — same 13 Nationwide guides as `/regions/nationwide`, different hero/copy/framing (text hashes differ, place set identical) | **Orphan** (no inbound UI link; sitemap only, `app/sitemap.ts:59`); near-duplicate of `/regions/nationwide` with both self-canonical |
| `/quiz` | 200 | Yes — quiz modes + leaderboard | Thin SSR (~1.7k chars; game is client-side, expected) |
| `/samurai` | 200 (278.1 KB) | **No — exact duplicate** of `/explore/samurai-history` (identical text hash) | Orphan; in sitemap (`app/sitemap.ts:58`); alias `app/samurai/page.tsx:1-8` |
| `/saved` | 200 | Yes — saved/plan/visited (device-local) | Thinnest SSR page (~1.1k chars, empty until client reads localStorage — by design, `noindex` ✔); only in HubShell nav, absent from Nav A and footer |
| `/search` | 200 | Yes — server-rendered search + filters, works without JS ✔ | Custom 3-link nav; `noindex` ✔; `/search?q=ramen` 200 ✔ |
| `/stations` | 200 (237.8 KB) | Yes — 67 station hubs (≥3 places) | Not in either header nav; reachable via Hub, `/train`, place pages |
| `/train` | 200 | Yes — 28 train routes + habits | Links `/blog/shinkansen-guide` ✔ (exists) |

### Dynamic routes (9 patterns, all with `generateStaticParams` + `notFound()`)

| Route pattern | Expanded | Live sample | Distinct? | Issues |
|---|---|---|---|---|
| `/places/[id]` | 917 | `/places/atsuta-jingu-nagoya` 200 (89.6 KB); `/places/does-not-exist` 404 | Yes — per-place story/tips/station/food | Station-hub link correctly guarded: only linked when hub has ≥3 places (`app/places/[id]/page.tsx:66,203-212,270-273`); 500 of 917 places sit in sub-threshold hubs and get plain text + "all hubs" ✔. No `/places` index (404) |
| `/prefectures/[prefecture]` | 47 | `/prefectures/kyoto` 200; `/prefectures/nationwide` 404 (correct); `/prefectures/tottori` 200 (smallest, 7 places) | Yes | No `/prefectures` index (404); unreachable from `/guide`/`/map` cards (modal instead) — only via Hub list, place pages, region pages, search |
| `/regions/[region]` | 9 (8 geographic + Nationwide) | `/regions/kansai` 200; `/regions/kyushu-and-okinawa` 200; `/regions/nationwide` 200 | Yes (Nationwide ≈ `/practical`, see above) | No `/regions` index (404); breadcrumb "Regions" → `/hub#regions` anchor |
| `/explore/[category]` | 13 | `/explore/food` 200 (129), `/explore/hidden` 200 (74), `/explore/famous` 200 (277), `/explore/dark-history` 200 (24, smallest); `/explore/nope` 404 | Yes per category | No `/explore` index (404); breadcrumb "Explore" → `/hub#explore` anchor; 3 categories duplicated by alias routes |
| `/seasons/[season]` | 5 | `/seasons/spring` 200; `/seasons/year-round` 200; `/seasons/winter` 200 | Yes | No `/seasons` index (404); breadcrumb "Seasons" → `/hub#seasons` anchor |
| `/stations/[station]` | 67 (hubs with ≥3 places, of 490 distinct stationHub values) | `/stations/kyoto-station` 200; `/stations/tokyo-area` 200; `/stations/atsuta-station` 404 (1 place — correct per threshold, and nothing links to it) | Yes | Slug collision in source data: "Universal-City Station" and "Universal City Station" both slugify to `universal-city-station` (each 1 place, below threshold, so no live collision today — will bite if either reaches 3) |
| `/itineraries/[slug]` | 25 (13 thematic + 8 regional + 4 seasonal) | `/itineraries/golden-route` 200; `/itineraries/kyushu-and-okinawa-in-3-days` 200 | Yes | Regional slugs keep "-in-3-days" suffix while titles dropped the promise (comment acknowledges, `src/lib/itineraries.ts` regionRoutes) — URL/title mismatch, cosmetic |
| `/blog/[slug]` | 6 | `/blog/shinkansen-guide` 200; `/blog/does-not-exist` 404 | Yes | Only 6 posts; full text duplicated in `/diary` modal |
| `/credits/[page]` | 11 (pages 2–12) | `/credits/2` 200; `/credits/12` 200; `/credits/13` 404; `/credits/999` 404 | Yes (paginated credits) | Pagination links correct (`components/hub/CreditsView.tsx:183`) ✔ |

### Missing index routes (all live 404, stock Next.js 404 page)

`/explore`, `/places`, `/prefectures`, `/regions`, `/seasons` — no `page.tsx` at those levels. Nothing in the UI links to them (breadcrumbs use `/hub#…` anchors instead), so this is a guessable-URL/SEO-structure gap rather than a broken-link bug — but for a "proper build" these five indexes (or redirects to the Hub anchors) should exist, especially `/prefectures` and `/explore`.

### API routes (13, spot-checked live)

`/api/health` 200, `/api/places?limit=1` 200. Others by code inspection: `assistant` POST; `diary`, `messages`, `orders`, `profile`, `quiz-scores`, `saved-foods`, `trips`, `visited` GET+POST; `images`, `places`, `places/[id]` GET. All client callers reference existing routes (grep of `api(`/`postJson(`/`fetch(` targets vs `app/api/**`: no mismatches found).

### 404 handling

No `app/not-found.tsx`, `app/error.tsx`, or `app/loading.tsx`. Live 404 is the stock Next.js page: "404: This page could not be found.", **no nav, no footer, no link home**, and it inherits the root layout metadata — including `<link rel="canonical" href="https://unseen-japan.vercel.app">`, i.e. every 404 claims the homepage as canonical. Any mistyped/shared URL is a dead end.

## Broken / dead / placeholder controls

**None of the classic kind:** zero `href="#"`, zero TODO/FIXME, zero handler-less buttons, zero hard-coded internal hrefs pointing at non-existent routes. Dynamic link generators are properly guarded (station hubs, Nationwide prefecture, credits pagination, quiz `placeId` from dataset, assistant `[text](/places/id)` links restricted by regex + prompt to real ids, `components/Assistant.tsx:29-41`).

What exists instead is **wrong-destination and modal-instead-of-page** controls:

1. **Hub "Unseen Guide" door → homepage where the guide is disabled.** `app/hub/page.tsx:93` links `homeUrl()` with copy "Ask the Unseen Guide on the home page"; `components/HomeClient.tsx:107` renders `<Hero showAssistant={false}>`, and `FloatingAssistant` (`components/Assistant.tsx:73`) is imported nowhere. The working guide is on `/guide`. This is the single clearest broken promise in the nav surface.
2. **Prefecture cards don't open prefecture pages.** `components/Guide.tsx:52` — 47 cards are `<button onClick={setSelected}>` opening a modal; the real `/prefectures/[prefecture]` pages are never linked from `/guide` or from `/map` (which re-embeds `Guide`, `app/map/page.tsx:34`). Modal "Places to see" chips are inert `<span>`s (`Guide.tsx:103`) even though matching `/places/*` pages exist for many. Only exit is "Add to trip planner" (`Guide.tsx:106`).
3. **Diary article cards don't open blog pages.** `components/Diary.tsx:220` — same pattern: modal with full article body instead of linking `/blog/[slug]`. Duplicates content, kills shareability/SEO of the article from the diary surface.
4. **Footer contact placeholder.** "Contact: to be announced" (`components/Footer.tsx:132`) on every page, next to a working contact form. Either publish an address or drop the line.
5. **Shop bundle overclaim.** 6 regional sheets exist, bundle copy promises "every regional sheet" (`components/Shop.tsx:19,37`); Shikoku/Kyushu/Okinawa maps don't exist as products.
6. **Food count off by one.** "Food places (130)" vs 129 in dataset (`app/food/page.tsx:26`). Hard-coded count; should be derived.
7. **Dead code that looks like features:** `components/AppSection.tsx:13`, `components/TouristMap.tsx:10`, `components/Assistant.tsx:73` (`FloatingAssistant`), `components/Footer.tsx:9` (`Sources` export) — none imported anywhere. `TouristMap`/`AppSection` are leftovers of the old one-page landing; delete or wire in.
8. **Duplicate footer links** to `/credits` under two labels (`Footer.tsx:140-141`) — one slot wasted while 10+ destinations are missing from the footer.
9. **Search/Knowledge-Map nav dead-ends** (3 links each, see above).
10. **Language toggle vanishes** on 28 of 32 route patterns (HubShell + search have none); Bangla UI exists only on `/`, `/diary`, `/food`, `/guide`, `/knowledge-map`, and state resets to English on every navigation.

## Thin / empty / duplicated pages

- **Exact duplicates (3 pairs):** `/anime`, `/festivals`, `/samurai` render the identical component as their `/explore/*` counterparts — live visible-text hashes identical, canonical correctly points to `/explore/*`. But they are also **orphans** (no UI link) and **in the sitemap** (`app/sitemap.ts:56-58`), which contradicts the canonical. Decide: either promote them (link from nav/hub/footer, keep in sitemap, self-canonical with distinct intro copy) or demote them (301 to `/explore/*`, remove from sitemap).
- **Near-duplicate:** `/practical` vs `/regions/nationwide` — same 13 Nationwide guide places through the same `CollectionBody`, different hero/copy, both self-canonical, `/practical` orphaned. Same decision needed.
- **Template duplication (acceptable but monotonous):** region/prefecture/category/season/station/practical pages all share `components/hub/CollectionBody.tsx` (stats → top 6 → hidden 6 → food 6 → festival 6 → full index). Content differs by dataset, structure never does; within a page, food/festival highlights are **not** excluded from the top-6 (`CollectionBody.tsx:36-40` — only hidden picks exclude top), so the same place card can repeat 2–3 times on one page.
- **Section duplication across pages:** `/map` re-embeds `/guide`'s full prefecture guide; `/diary` re-renders `/blog`'s 6 articles; `/plan` teases 6 of `/itineraries`' 25 (fine as a teaser, cross-linked); homepage hub cards + tool cards overlap Hub doors (fine as landing teasers).
- **Thin:** `/blog` (6 posts total — the whole blog), `/about` (~2.4k chars), `/saved` (empty-state by design until the user saves something; SSR ~1.1k chars), `/quiz`/`/diary` SSR shells (client-loaded content). No page is empty/broken; `/blog` and `/about` are the ones that read thin as destinations.
- **Overlap naming:** `/map` vs `/knowledge-map`, `/food` vs `/explore/food`, `/famous` vs `/explore/famous`, `/diary` vs `/blog`, `/guide` (prefectures + ask box) vs `/prefectures/*`. Each pair is cross-linked, but a first-time user cannot predict which one they want from the label alone.

## Prioritized fix list

### P0 — navigation is broken for a class of users
1. **Add a mobile menu.** `app/globals.css:235` hides `.nav-links` ≤960px with no alternative. Add a hamburger that opens the same link list in `components/Nav.tsx`, `components/hub/HubShell.tsx`, `app/search/page.tsx:135-139`, `app/knowledge-map/page.tsx:27-31`. Until then, phones have no header navigation at all.
2. **Fix the Hub Unseen Guide door.** `app/hub/page.tsx:93`: point to `/guide` (and fix copy), or re-enable the guide box on the homepage. Currently sends users to a page where the promised feature is switched off.

### P1 — real pages exist but aren't linked / orphans / dead ends
3. **Link prefecture cards to prefecture pages.** `components/Guide.tsx:52`: make the card (or a clear "Open prefecture guide →" action in the modal) link to `/prefectures/<slug>`; link modal place chips (`Guide.tsx:103`) to `/places/*` where resolvable. Fixes `/guide` and `/map` at once.
4. **Link diary article cards to blog pages.** `components/Diary.tsx:220`: anchor to `/blog/<slug>` instead of (or in addition to) the modal.
5. **Resolve the 4 orphans.** `/anime`, `/festivals`, `/samurai`, `/practical`: either link them from Hub doors/footer/nav and give the aliases distinct intro copy + self-canonical, or 301 them to `/explore/anime-manga`, `/explore/festival`, `/explore/samurai-history`, `/regions/nationwide` and remove from `app/sitemap.ts:56-59`. Don't leave them sitemap-only duplicates.
6. **Add the 5 missing index routes** (or redirects): `app/explore/page.tsx`, `app/prefectures/page.tsx`, `app/regions/page.tsx`, `app/seasons/page.tsx`, `app/places/page.tsx` (the last can redirect to `/search` or `/hub`). Then point breadcrumbs at them instead of `/hub#explore` etc. (`app/explore/[category]/page.tsx:55`, `app/regions/[region]/page.tsx:51`, `app/seasons/[season]/page.tsx:48`, `app/map/page.tsx:32`).
7. **Add a custom `app/not-found.tsx`** with nav/footer and links to Hub/Search/Home; stop 404s inheriting the homepage canonical from `app/layout.tsx`. Consider `app/error.tsx`/`app/loading.tsx` at the same time.
8. **Unify the header nav.** One component, one link set, used by all 32 patterns — retire the 3-link custom navs (`app/search/page.tsx:128-140`, `app/knowledge-map/page.tsx:20-36`) and reconcile Nav A's 14 vs HubShell's 16 (add Saved + Home handling consistently). Add `aria-current`/active styling (needs `usePathname`, so a client nav or a passed `current` prop).
9. **Fix the footer link set.** `components/Footer.tsx:134-142`: drop the duplicate `/credits` (`:140-141`), add Hub, Knowledge Map, Food, Blog, Famous, Search, Itineraries, Stations, About. Replace "Contact: to be announced" (`:132`) with a real address or remove the line; give `/about`'s contact button (`app/about/page.tsx:57`) a real target instead of `/#contact`.

### P2 — correctness / polish
10. **Language persistence:** carry `lang` across pages (localStorage/cookie/URL) and expose the toggle in the unified nav; today Bangla resets to English on 28 of 32 patterns.
11. **Shop honesty:** `components/Shop.tsx:19,37` — add Shikoku/Kyushu/Okinawa sheets or change bundle copy to "every regional sheet we make (6)".
12. **Derive hard-coded counts:** "Food places (130)" → 129 (`app/food/page.tsx:26`); audit other hard-coded 917s (currently correct: dataset is 917) and derive from `TOTAL_PLACES` where server-side.
13. **De-duplicate CollectionBody repeats:** exclude top-6 ids from food/festival highlights (`components/hub/CollectionBody.tsx:36-40`), as already done for hidden picks.
14. **Delete dead components:** `components/AppSection.tsx`, `components/TouristMap.tsx`, `FloatingAssistant` (`components/Assistant.tsx:73-97`), `Sources` (`components/Footer.tsx:9-45`) — or wire them in deliberately.
15. **Station slug collision guard:** "Universal-City Station" vs "Universal City Station" (`src/data/knowledge.json` stationHub values) slugify identically; normalize in data or dedupe in `src/lib/hub.ts` `STATION_HUBS` before either reaches the ≥3 threshold.
16. **Use `next/link`** for internal navigation (prefetch + no full reload) once the nav is unified; today every click is a full page load.
17. **Blog depth:** 6 posts is the thinnest destination on the site; either grow it or fold `/blog` into `/diary` as one surface (they already share the same 6 articles).

## What is already good (don't regress)

- Every nav/footer/header link that exists points at a real, distinct, live 200 page — no homepage-anchor nav, no `#` placeholders, no dead buttons.
- Homepage is a true landing (teasers only); tools live on their own pages as intended.
- Dynamic routes all `generateStaticParams` + `notFound()`; invalid slugs 404 correctly (`/blog/does-not-exist`, `/explore/nope`, `/places/does-not-exist`, `/credits/13`, `/prefectures/nationwide`).
- Guarded dynamic links: station-hub links only when the hub page exists; Nationwide prefecture never linked; credits pagination exact (12 pages).
- Canonicals present and correct on sampled routes, including alias → `/explore/*`; `/search` and `/saved` correctly `noindex` and absent from the sitemap; sitemap count reconciles exactly (1,121).
- `/search` is server-rendered and works without JavaScript; assistant place links are constrained to real place ids.
