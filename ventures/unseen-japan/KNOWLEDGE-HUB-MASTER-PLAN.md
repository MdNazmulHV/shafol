# Unseen Japan — Knowledge Hub Master Plan

**Complete utilization plan + integration guide. Delivered whole.**

- Site code: `~/workspace/unseen-japan-code/` (Next.js 14 App Router, React 18, TypeScript strict, Node >= 18)
- Book archive: `~/workspace/unseen-japan-book/` (423 pages, ~200,600 words, chapters, database, `CHANGELOG-V2.md`)
- Dataset served by the site: `src/data/knowledge.json` — **919 places**, all **47 prefectures + Nationwide**, **8 geographic regions + Nationwide**, **13 categories**
- Languages: English / Bangla toggle (`Lang` in `components/shared.tsx`, `useState<Lang>('en')` in `app/page.tsx`)
- Design: locked. Indigo / sakura / vermilion / washi in `app/globals.css` (`--indigo:#1b2a52`, `--indigo-soft:#2c3f74`, `--sakura:#f2a7bb`, `--vermilion:#d94f2b`, `--washi:#faf6ee`). The user loves this design. **Do not redesign.** Every new hub page reuses these tokens, the serif display type, `.eyebrow`, `.chip`, `.tag`, `.card`, `.btn` patterns, and `CATEGORY_COLORS` from `src/data/knowledge-shared.ts`.
- Status of this document: plan only. It edits no code. It describes the complete hub being delivered whole now, and how to surface it from the main Shafol website on Vercel (`ventures/unseen-japan` in the Shafol repo).
- Honesty rules that govern every line below: no invented revenue, no booking / ticketing / partner / official-tourism-body claims, no live-data claims where the data is an estimate, and no demo label on the site itself (a demo/working-title label belongs only in the Shafol Ventures listing, if used there at all). The README already states the correct position and it stays verbatim in spirit everywhere: *"This is an independent travel-discovery site. It is not an official tourism body, and it does not offer bookings, ticketing, or partner services."* Contact details are to be announced — no placeholder contact is published.

---

## 1. Vision: the ultimate Japan knowledge hub, not a brochure

Unseen Japan already has the hard part: a verified, structured, deduplicated knowledge base of 919 places with a story, a hidden tip, a best season, a nearest station, a time-needed estimate, pairing suggestions, food nearby, and cautions on every entry (`KnowledgePlace` in `src/data/knowledge-shared.ts`). Most travel sites have pages. This one has a database with a book behind it.

The hub turns that database into the whole product:

1. **Every place is a destination page.** 919 static `/places/[id]` pages, each one a complete, linkable, searchable answer: what it is, why it matters, the story, the hidden tip, when to go, how to reach it, how long to give it, what to pair it with, what to eat nearby, and what to watch out for.
2. **Every lens is a hub.** Region, prefecture, category, station, food, festival calendar, anime pilgrimage, samurai/history, dark history, season, and itinerary views are all generated from the same 919 records — no hand-maintained duplicate content, no lens left as a filter chip only.
3. **Every tool is fed by the knowledge.** The home tools 01–08 (prefecture map/guide, planner, trains, Knowledge Map as 05, foods, quizzes, map shop, diary — see `app/page.tsx` composition and the README tool table), the search, and the grounded guide named **Unseen Guide** all read from the same dataset, so a place discovered anywhere can be saved, planned, quizzed on, written about in the diary, and found again.
4. **Every page links to its neighbours.** The internal linking graph (place ↔ prefecture ↔ region ↔ category ↔ station hub ↔ paired places ↔ food nearby) is what makes ~1,000 programmatic routes feel like one encyclopedia instead of 1,000 orphan pages.
5. **Bangla is a first-class advantage, not a translation afterthought.** A Bangla-speaking audience planning Japan travel is underserved by existing English/Japanese guides. The hub keeps the EN/Bangla toggle working across hub pages, with Bangla hub titles, season labels, and navigation, and treats Bangla content depth as the clearest differentiation the site owns.

What the hub is not: not a booking engine, not an official body, not a live timetable, not a photo library it does not own. Those limits are stated plainly on the site (README "Known limits") and in §10 Blockers. Everything that is codeable from the assets in hand is in this delivery.

---

## 2. Assets in hand, and how every one is used

### 2.1 The 919 places (`src/data/knowledge.json`)

Origin, per README and `~/workspace/unseen-japan-book/CHANGELOG-V2.md`: 850-entry book database, 1 exact duplicate merged, + 70 verified new places from user-supplied deep research = 919. Fields per record (`KnowledgePlace`): `id` (slug), `name`, `japanese`, `region` / `regionRaw`, `prefecture` / `prefectureRaw`, `type`, `categories[]`, `seasons[]`, `whyFamous`, `story`, `hiddenTip`, `bestSeason`, `nearestStation`, `stationHub`, `timeNeeded`, `timeHours`, `pairWith`, `foodNearby`, `caution`, `lat`, `lng`, `coordPrecision`, `source`.

Utilization — no field is display-only decoration:

| Field | Used for |
|---|---|
| `id` | Canonical URL `/places/[id]`, saved-places key, planner/diary/quiz references, Unseen Guide citations, sitemap entry |
| `name` + `japanese` | Page H1, search matching (Japanese-name search already scored in `queryPlaces`, `src/data/knowledge.ts`), JSON-LD `name` / `alternateName`, quiz prompts |
| `region` / `prefecture` | Breadcrumbs, `/regions/[region]`, `/prefectures/[prefecture]`, facet counts, passport progress |
| `type` | Place-page eyebrow, search haystack, category cross-check |
| `categories[]` | `/explore/[category]` membership, map pin colour (`CATEGORY_COLORS`), related-places rail, quiz generation |
| `seasons[]` + `bestSeason` | Season hubs, festival calendar placement, "best now" rails, search season filter (year-round matches any season, already implemented in `queryPlaces`) |
| `whyFamous` | Place-page lead, hub card summary, meta description source, Unseen Guide answer lead |
| `story` | Place-page body — the depth that makes the page worth indexing; diary prompts |
| `hiddenTip` | Place-page highlighted callout; the "unseen" promise made concrete on every page |
| `nearestStation` + `stationHub` | Station hub pages, "everything from this station" rails, itinerary anchoring, trains tool cross-links |
| `timeNeeded` + `timeHours` | Itinerary builder totals, day-plan feasibility, "half-day / full-day" filters |
| `pairWith` | Related-places links on the place page; itinerary suggestions; internal linking graph edges |
| `foodNearby` | Food rails on place pages, food hub cross-links, search haystack |
| `caution` | Place-page etiquette/safety callout; never softened or dropped |
| `lat` / `lng` / `coordPrecision` | Knowledge Map pins (`components/KnowledgeMap.tsx`), nearby-places computation, JSON-LD `geo`, precision label shown honestly in UI |
| `source` | Provenance for the verification gate (§7); never rendered as a public claim beyond what it supports |

Server/client boundary stays as built: `src/data/knowledge.ts` is server-only (imports `knowledge.json`); client components import only constants/types from `src/data/knowledge-shared.ts` and fetch via `GET /api/places` / `GET /api/places/[id]`. New hub pages are server components reading `KNOWLEDGE_PLACES` / `getKnowledgePlace` / `queryPlaces` / `knowledgeFacets` directly — the dataset never ships in the JS bundle.

### 2.2 Regions — 8 geographic + Nationwide

`KNOWLEDGE_REGIONS` in `knowledge-shared.ts`: Hokkaido, Tohoku, Kanto, Chubu, Kansai, Chugoku, Shikoku, Kyushu & Okinawa, Nationwide. `GEOGRAPHIC_REGIONS` is the first eight; Nationwide entries are guides (luxury trains, nationwide systems), not pins on one prefecture, and are presented as guides everywhere — never forced onto a prefecture page. Each region gets `/regions/[region]` (§3) with its prefectures, category mix, season highlights, station hubs, and full place index. Region counts already computed by `knowledgeFacets()` power the chips above the map and the `/hub` index cards.

### 2.3 Prefectures — all 47

`PREFECTURES_47` in `knowledge-shared.ts`; guide data in `src/data/prefectures.ts` (capital, region, highlights, facts) behind home tool 01 (`components/TravelMap.tsx`, `components/Guide.tsx`). Each prefecture gets `/prefectures/[prefecture]` merging both sources: the curated guide facts **and** every knowledge place in that prefecture, grouped by category, with its station hubs, foods, festivals, and best-season spread. Visited state (`GET/PUT /api/visited`) shows on the prefecture page and feeds the passport (§5). No prefecture is empty — audit confirms 47/47 covered, `missing_prefectures: []` in `~/workspace/unseen-japan-book/audit-stats.json`.

### 2.4 The 13 categories (multi-tag)

Counts across the 919 (a place carries multiple tags, so counts sum above 919): **Nature 388, City 310, Famous 277, Heritage 252, Samurai/History 169, Food 130, Island 115, Station 94, Hidden 74, Onsen 66, Anime/Manga 48, Festival 47, Dark History 24.**

Each category gets `/explore/[category]` (§3). Utilization per category:

- **Famous (277)** — the entry points search engines and first-time visitors land on; each Famous place page links down to Hidden neighbours so fame funnels into discovery.
- **Hidden (74)** — the brand promise. `/explore/hidden` is a flagship hub, featured from `/hub` and home; Hidden places get "pair with a Famous neighbour" rails so they are addable to a real trip, not just admired.
- **Station (94)** — station places plus every record's `stationHub` build the station hub system (§2.5).
- **Food (130)** — food places plus every record's `foodNearby` build the food system (§2.6), joined to `src/data/foods.ts` and home tool 06 (`components/Foods.tsx`).
- **Festival (47)** — festival places plus `bestSeason`/`seasons[]` build the festival calendar (§2.7).
- **Anime/Manga (48)** — pilgrimage hub (§2.8), from book chapter 09.
- **Samurai/History (169)** — castles, keeps, battlefields, old towns; hub in §2.9, from book chapter 10.
- **Island (115)** — island hub with the map's Okinawa/Pacific insets (`pinXY` in `KnowledgeMap.tsx`) as its visual anchor; access cautions (`caution`) are prominent because island logistics are where trips fail.
- **Onsen (66)** — onsen hub with etiquette from `caution` fields; pairs naturally with Nature and winter season rails.
- **Nature (388)** — the largest lens; season sub-rails (sakura, autumn colour, snow, coast) keep it navigable instead of one long list.
- **Dark History (24)** — handled as its own respectful hub (§2.10), never mixed into entertainment rails.
- **City (310)** — city/neighbourhood lens; station-hub grouping is the primary navigation inside it.
- **Heritage (252)** — UNESCO and cultural-heritage lens; JSON-LD and page copy distinguish verified heritage status from general historic interest (verification gate, §7).

Category assignment is heuristic-derived in `scripts/build-knowledge.mjs` (see §10 risk) — hubs therefore present categories as discovery lenses, and a place appearing under several lenses is a feature, stated as such.

### 2.5 Stations and `stationHub`

Every record carries `nearestStation` (prose, how to reach) and extracted `stationHub` (e.g. "Kyoto Station"). The Knowledge Map already groups results by station hub (`mode: 'cards' | 'stations'` in `KnowledgeMap.tsx`). The hub completes this into pages: `/stations/[station]` for each distinct hub with enough anchored places, listing everything reachable from that station sorted by `timeHours`, plus the Station-category places at that hub, plus cross-links to home tool 03 Trains (`components/Trains.tsx`, `src/data/trains.ts` — estimates, labelled as estimates). Station pages are itinerary anchors: "base yourself here, see these in a day" is computed from `timeHours` sums, not hand-written per station. Luxury/scenic trains in Nationwide guides (Seven Stars, Shiki-Shima, Mizukaze, THE ROYAL EXPRESS, WEST EXPRESS Ginga per the v2 changelog) link from station hubs and the trains tool, with no booking claim attached.

### 2.6 Foods and `foodNearby`

Three food layers, joined: (a) 130 Food-category places with full place pages; (b) `foodNearby` prose on all 919 records — rendered on each place page and indexed for search; (c) curated regional dishes in `src/data/foods.ts` behind tool 06, with saved foods via `/api/saved-foods`. The food hub (`/food`, §3) organizes by prefecture/region using the book chapter 11 food table for all 47 prefectures, including its halal/Muslim-friendly guidance — presented as guidance to verify live, never as certification claims (book README known-gaps). Every food entry links to its prefecture hub and to nearby places; every place page links back to what to eat nearby. That two-way link is the food internal-linking loop.

### 2.7 Festivals and the calendar

47 Festival places + season tags + book chapter 08 (seasons/festivals month by month, 65-festival index). `/festivals` is a month-by-month calendar hub: each month lists its festivals with place-page links, prefecture, and typical timing labelled as typical — exact dates change yearly and the page says to confirm with the organizer (no live-date claim). Season hubs (`/seasons/[season]` for spring/summer/autumn/winter, year-round as a filter not a hub) pull every place whose `seasons[]` matches, so "Japan in winter" is a real page: onsen, snow festivals, illuminations, with `bestSeason` prose per place. The home page and `/hub` carry a "this season" rail computed from the current month.

### 2.8 Anime/Manga pilgrimage

48 places, book chapter 09 (anime/manga/games pilgrimage). `/anime` hub groups by work/franchise where the record supports it and by prefecture otherwise, with pilgrimage etiquette from `caution` fields (residential areas, photography rules) kept prominent. No rights-holder affiliation is claimed; titles are named descriptively for identification, which is how the book already handles it.

### 2.9 Samurai / History

169 places, book chapter 10 (samurai, castles, 12 original keeps). `/samurai` hub (also reachable as the Samurai/History category page) organizes castles, battlefields, samurai districts, and old post towns, with a keeps sub-rail. Corrections already in the data (Hiroshima Castle keep interior closed 22 Mar 2026, Hirosaki keep interior closed to 2033, Kumamoto keep reopened June 2021, Himeji dual pricing residency-based — v2 changelog) show the standard: status claims are dated and verified, or labelled check-live.

### 2.10 Dark History

24 places. `/explore/dark-history` plus respectful framing on each place page: factual, sourced from the book's treatment (Hiroshima and Nagasaki proper history in chapters 05/06, contested histories in v2 chapter 17), museum-source pointers, no sensational copy, no quiz/trivia gamification of these entries, no "hidden gem" language. `caution` fields carry visitor-conduct guidance. This hub is excluded from entertainment rails (quiz generation, "fun" collections) by category check in code, not by editorial memory.

### 2.11 Itineraries and `pairWith`

`pairWith` on every record + `timeHours` + `stationHub` + book chapter 12 (master itineraries 3–30 days) + v2 chapter 17 station-anchored itineraries. Utilization: (a) related-places rail on every place page; (b) itinerary hub `/itineraries` presenting the book's master routes as structured day plans whose stops link to place pages; (c) the builder (§5) where any saved set of places becomes a day plan with total time; (d) station-anchored day trips computed per §2.5. Planner persistence already exists: `GET/POST /api/trips`, and Knowledge Map itineraries save through it.

### 2.12 Seasons and practical knowledge

`seasons[]` (spring/summer/autumn/winter/year-round, `KNOWLEDGE_SEASONS`) drives season hubs, map filter, and "best now" rails. Practical knowledge — book chapter 12 practical Japan, v2 chapter 15 (Japan tourism in 2026, crowd reality, 2026–2028 practical playbook), chapter 11 halal guidance, Nationwide guide entries — becomes `/practical` guide pages linked from place pages where relevant (etiquette, passes as estimates-to-verify, crowd-avoidance via Hidden alternatives). Practical claims carry the same verify-live labelling as the book; unverified precise figures from the v2 verification pass stay excluded or labelled, per `CHANGELOG-V2.md`.

### 2.13 The book as content source (423 pages)

`~/workspace/unseen-japan-book/`: `UNSEEN-JAPAN-TOURISM-BOOK.md` / `.pdf`, `chapters/01–12*.md` (01 Hokkaido–Tohoku, 02 Kanto, 03 Chubu, 04 Kansai, 05 Chugoku–Shikoku, 06 Kyushu–Okinawa, 07 Islands/Remote, 08 Seasons/Festivals, 09 Anime/Pop culture, 10 Samurai/History, 11 Stations/Trains/Food, 12 Itineraries/Practical) plus v2 chapters 15–17 and Appendix B, `places-database.json` / `.csv`, `data/01–12.json`, `audit-stats.json`, `CHANGELOG-V2.md`, rebuild scripts `assemble.py` / `render_pdf.py`.

The book is the editorial source of truth; the site is its interactive edition. Chapter-to-hub mapping is one-to-one where it matters: chapters 01–06 → region hubs' editorial intros; 07 → Island hub; 08 → festival calendar + season hubs; 09 → `/anime`; 10 → `/samurai`; 11 → station hubs + `/food` + trains tool; 12 → `/itineraries` + `/practical`; 15–17 → practical/contested-history/station-anchored content. Book text is adapted into hub intro copy (original writing, no copied third-party text — the book's own standard), while place-level content flows through the data pipeline (§7), never by hand-editing `knowledge.json`.

### 2.14 Existing site tools — all kept, all fed

Home (`app/page.tsx`) composes: `Nav`, `Hero`, `Stats`, `TravelMap` (01), `Guide` (prefecture guide), `Planner` (02), `Trains` (03), `Initiative`, `KnowledgeMap` (05, also full page at `app/knowledge-map/page.tsx`), `Foods` (06), `Quiz` (07), `Shop` (08), `AppSection`, `Diary` (09), `Sources`, `Footer`, floating Unseen Guide (`components/Assistant.tsx` — component file name is internal; the public name is **Unseen Guide** everywhere a visitor reads it). Supporting data: `src/data/prefectures.ts`, `places.ts`, `foods.ts`, `trains.ts`, `quiz.ts`, `diary.ts`, `photos.ts` (Wikimedia Commons photos, credits in `PHOTO-CREDITS.md`, hosts allow-listed in `next.config.mjs`). APIs: `/api/health`, `/api/visited`, `/api/trips`, `/api/places`, `/api/places/[id]`, `/api/diary`, `/api/orders`, `/api/assistant` (route path is internal; public naming is Unseen Guide), `/api/profile`, `/api/quiz-scores`, `/api/saved-foods`, `/api/messages`. Store layer `src/lib/store.ts`: local JSON by default, Postgres via `DATABASE_URL` (schema in `schema.sql`). None of this is thrown away; the hub wires it together (§5).

---

## 3. Information architecture

### 3.1 Route map (complete)

Existing routes stay. Hub routes are added as static-generated App Router segments alongside `app/knowledge-map/`:

| Route | Count | Source |
|---|---|---|
| `/` | 1 | `app/page.tsx` — tools 01–08 + diary, unchanged design |
| `/hub` | 1 | Hub index: every lens, counts from `knowledgeFacets()`, search entry, this-season rail, Hidden spotlight |
| `/knowledge-map` | 1 | Existing full-page map (`app/knowledge-map/page.tsx` + `components/KnowledgeMap.tsx`) |
| `/places/[id]` | **919** | `KNOWLEDGE_PLACES`, `generateStaticParams` from `id` |
| `/regions/[region]` | **9** | 8 geographic + Nationwide guides |
| `/prefectures/[prefecture]` | **47** | `PREFECTURES_47` + `src/data/prefectures.ts` |
| `/explore/[category]` | **13** | `KNOWLEDGE_CATEGORIES`, slugified (e.g. `samurai-history`, `anime-manga`, `dark-history`) |
| `/stations/[station]` | per distinct `stationHub` with anchored places | Computed from dataset; hubs below a minimum anchored count fold into their prefecture page instead of a thin page |
| `/food` + `/food/[prefecture]` | 1 + 47 | `foods.ts` + Food places + `foodNearby` index |
| `/festivals` | 1 | Month calendar from Festival places + chapter 08 |
| `/anime` | 1 | Anime/Manga 48 + chapter 09 |
| `/samurai` | 1 | Samurai/History 169 + chapter 10 (canonical lens page; `/explore/samurai-history` resolves to the same content set — one canonical URL, the other redirects or canonical-tags to it, never two competing copies) |
| `/seasons/[season]` | 4 | spring / summer / autumn / winter |
| `/itineraries` + `/itineraries/[slug]` | 1 + book master routes | Chapter 12 + station-anchored routes |
| `/practical` + guide pages | 1 + guides | Chapter 12 practical, v2 ch. 15, Nationwide entries |
| `/search` | 1 | Full search UI over `/api/places` (also embedded on `/hub`) |
| `/saved`, `/passport`, `/planner`, `/quiz`, `/diary` | tool pages | §5; home sections remain as entry points |

Total indexable programmatic routes: **919 + 9 + 47 + 13 = 988** core hub routes, plus station, food-prefecture, season, itinerary, and guide pages taking the site past **~1,000 routes** from one dataset. Slug rules are deterministic (lowercase, hyphenated, diacritics stripped — same `norm` approach as `knowledge.ts` search), generated in one shared helper so links, sitemap, and static params can never disagree.

### 3.2 Place page anatomy (`/places/[id]`)

Breadcrumb (Hub → Region → Prefecture → Place) · category tags in `CATEGORY_COLORS` · H1 name + Japanese name · `whyFamous` lead · map pin context (mini-map or link into `/knowledge-map` focused on the place, with `coordPrecision` label) · story · hidden-tip callout · best season + season tags · nearest station + link to station hub · time needed · pair-with rail (linked place cards) · food nearby + link to `/food/[prefecture]` · caution callout · same-prefecture rail · same-category rail · save / add-to-plan / mark-visited actions (§5) · Unseen Guide prompt scoped to this place · JSON-LD (§4) · Bangla UI chrome with English content where Bangla content does not yet exist, labelled honestly rather than machine-faked (§4.4).

### 3.3 Hub page anatomy (region / prefecture / category / station / food / season)

Editorial intro (adapted from the matching book chapter) · live counts from `knowledgeFacets()` · sub-lens navigation (region → its prefectures; prefecture → its categories/stations; category → its regions) · place cards grouped sensibly (by prefecture, category, or station hub) with search/filter within the hub reusing `/api/places` parameters · season highlights · station hubs in scope · itinerary suggestions in scope · links up/down/sideways in the graph (§4.2). No hub is a bare list: intro + grouping + cross-links are what separate a hub from a filter result.

### 3.4 Search

One search, three surfaces: `/hub` search box, `/search` page, and the Knowledge Map filter — all backed by `GET /api/places?q=&region=&prefecture=&category=&season=&limit=&offset=` returning `{ total, results, facets }`, with the existing relevance scoring in `queryPlaces` (exact name 100, prefix 80, substring 60, Japanese name 55, prefecture/region 40, station hub 35, haystack 20). Search results link to `/places/[id]` — never only to a modal. The map's "Full story" action likewise resolves to the place page as canonical, with the modal as preview. Facet counts in results keep filters honest (counts computed over the full dataset). Empty-state search suggests nearest hubs (prefecture/category) instead of a dead end.

### 3.5 Unseen Guide (grounded guide)

Public name: **Unseen Guide**. It answers from the 919 records, not from general model memory: retrieval over `knowledge.json` via the same `queryPlaces` scoring (server-side in `src/lib/assistant.ts`, route `app/api/assistant/route.ts`, UI `components/Assistant.tsx`), answers cite and link the place pages they used, and when the dataset has no answer it says so and points to the nearest hub instead of inventing. Enabled when `OPENAI_API_KEY` is set; the site runs fully without it (README). Grounding rules: only facts present in retrieved records; prices/hours/dates always carry verify-live labelling; Dark History answers keep the respectful register; no booking/partner/official claims ever; Bangla questions get Bangla answers with place links. Suggested prompts on place/hub pages are scoped ("Plan a day around Kyoto Station", "Hidden places in Tohoku in winter") and resolve through the same retrieval.

---

## 4. SEO and content engine

### 4.1 Programmatic pages

~1,000 static routes (§3.1) generated at build from `knowledge.json` — `generateStaticParams` per segment, `generateMetadata` per page from record fields (title: place + prefecture; description: `whyFamous` trimmed; canonical URL; Open Graph with category colour/design tokens). Static generation keeps Vercel hosting zero-config (`vercel.json` framework nextjs) and pages fast; the dataset is committed in-repo so builds are self-contained and reproducible. Thin-content guard: every generated page carries unique record content (story, tip, caution) or grouped unique listings (hubs) — no page exists that is only a title and a list of links; station hubs below the anchored-places threshold do not get pages (§3.1).

### 4.2 Internal linking graph

Edges generated from data, identical logic everywhere:

- Place → prefecture, region, each of its categories, its station hub, its season hubs
- Place → `pairWith` places (resolved to ids at build; unresolved names render as text, never broken links), same-prefecture neighbours, same-category neighbours, nearest-by-coordinates neighbours
- Prefecture → region, its places by category, its station hubs, its food page, adjacent prefectures
- Region → its prefectures, category lenses within region, season highlights
- Category → regions/prefectures where it is strong, flagship places
- Station hub → anchored places, trains tool, prefecture
- Food page → Food places, places whose `foodNearby` matches, prefecture
- Festival calendar → festival place pages, season hubs
- Itinerary → every stop's place page; place page → itineraries containing it
- Home tools and `/hub` → every lens; footer → hub index, regions, categories

Result: no orphan place pages; every place reachable within three clicks from `/hub`; link anchor text is the place/hub name (descriptive, no keyword stuffing).

### 4.3 Structured data (JSON-LD) per page type

- `/places/[id]`: `TouristAttraction` (or `LandmarksOrHistoricalBuildings` / `Museum` / `Restaurant` where `type` supports it) with `name`, `alternateName` (Japanese), `description` (`whyFamous`), `geo` (`lat`/`lng` — only where precision supports it; prefecture-centroid pins do not publish precise-looking geo), `address` (prefecture/region), `isAccessibleForFree` only if verified, plus `BreadcrumbList`.
- `/regions`, `/prefectures`: `TouristDestination` + `ItemList` of places + `BreadcrumbList`.
- `/explore/[category]`, `/anime`, `/samurai`, `/seasons/[season]`: `CollectionPage` + `ItemList`.
- `/stations/[station]`: `TrainStation` + `ItemList` of anchored places.
- `/food`, `/food/[prefecture]`: `CollectionPage` + `ItemList`; individual Food places use their place-page schema.
- `/festivals`: `ItemList` of `Event` entries with typical timing expressed without fabricated exact dates — where a date is not verified for a specific year, no `startDate` is asserted.
- `/itineraries/[slug]`: `TouristTrip` with `itinerary` ItemList of place pages.
- `/hub`, `/`: `WebSite` + `SearchAction` (pointing at `/search`), `Organization` as Shafol Ventures project with no official-body implication.
- Quiz/diary/planner/saved/passport: noindex where personal; quiz landing indexable as `WebPage` only.

Schema asserts only what the record verifies. No ratings, prices, opening hours, or review counts are emitted, because the dataset does not hold verified values for them.

### 4.4 Bangla / EN content opportunity

The toggle exists (`Lang`, Bangla season labels and UI strings already in `KnowledgeMap.tsx` and `app/page.tsx` Initiative section). The hub extends it: Bangla hub titles, navigation, category/season labels, and search UI across all hub routes; Bangla editorial intros for `/hub`, regions, and flagship categories adapted from book content; place-page chrome in Bangla with content language labelled honestly until Bangla place content exists. `hreflang`-style signalling is applied only where a genuine Bangla version of the page exists — a toggle that swaps chrome is not claimed to search engines as a full translation. The opportunity is concrete: Bangla Japan-travel search demand with almost no structured Bangla competition; 919 structured places is a moat no blog post matches. Bangla diary/quiz surfaces (§4.6) deepen return visits.

### 4.5 Sitemap and robots

`app/sitemap.ts` generated from the same slug helper as the routes: all 919 places, 9 regions, 47 prefectures, 13 categories, station/food/season/itinerary/guide hubs, `/hub`, `/knowledge-map`, `/search` — split sitemap index if the URL count or file size warrants, `lastModified` from `KNOWLEDGE_META.generatedAt` (dataset generation date, honest, not faked per-URL). `app/robots.ts` (replacing/augmenting `public/robots.txt`) allows hub routes, disallows `/api/` and personal tool states. Canonical host comes from deployment env (§8) so sitemap URLs are absolute and correct under either integration option.

### 4.6 Content generated from knowledge: diary prompts and quiz

- **Quiz from knowledge:** `src/data/quiz.ts` + `components/Quiz.tsx` + `/api/quiz-scores` already exist; the hub generates question banks from records — prefecture of a place, best season, station hub, category, Japanese name matching — each question linking its place page as the learn-more. Dark History excluded (§2.10). Difficulty scales by category fame (Famous = easy, Hidden = hard).
- **Diary from knowledge:** `components/Diary.tsx` + `/api/diary` + `src/data/diary.ts`; entries attach to place ids, prompts generated from `story`/`hiddenTip` ("Did you find the hidden tip at …?"), visited places auto-suggest diary entries, diary map fills from visited passport state.
- **Seasonal content:** "this season" rails and festival calendar regenerate from data each build — content freshness without hand-writing monthly posts. Any dated claim (festival dates, closures) follows the verification gate before it is asserted (§7).

---

## 5. Product features (all fed by the 919)

- **Saved places:** save from any card/page/map pin; stored via store layer (`src/lib/store.ts`, Postgres when `DATABASE_URL` set, local JSON otherwise) alongside existing saved foods (`/api/saved-foods` pattern); `/saved` page groups by prefecture/station hub and feeds planner and passport. Anonymous-first: local persistence with account/profile (`/api/profile`) sync where available; never a login wall in front of reading.
- **Visited passport:** extends tool 01 visited prefectures (`/api/visited`, `TravelMap.tsx` stamps/progress) down to place level: mark places visited, prefecture stamp completes from its places, region/category badges (all 12 keeps, 47 prefectures, island set), progress shown on `/passport` and prefecture pages. Shareable progress summary as text/image card generated client-side; no public profile claim beyond what the user chooses to share.
- **Planner fed by knowledge:** `components/Planner.tsx` + `/api/trips`; any saved/place set becomes day plans using `timeHours` totals and `stationHub` anchoring, reorder, copy-as-text, save — the Knowledge Map itinerary builder behaviour (plan state, total time, copy, `POST /api/trips`) generalized site-wide so place pages, hubs, and search all have "add to plan".
- **Itinerary builder:** builder surface over the same plan state: add from anywhere, group by station hub/day, feasibility warnings from `timeHours` sums (a day over ~8 visiting hours flags itself), `pairWith` suggestions to fill gaps, season check against `seasons[]` for chosen dates. Output is a plan with place links — explicitly not a booking.
- **Quiz from knowledge:** §4.6; scores via `/api/quiz-scores`, category/prefecture quiz modes, result page links missed places.
- **Map layers:** `KnowledgeMap.tsx` offline SVG map (no external map CDN; Okinawa/Pacific insets) gains layer toggles from existing data: category layers in `CATEGORY_COLORS`, season layer, visited/saved layer, station-hub cluster layer, itinerary route layer (plan stops connected in order). Pin precision labels (`coordPrecision`) stay visible. Map selection syncs with cards and links to place pages.
- **Search + Unseen Guide:** §3.4–3.5, present on `/hub` and reachable site-wide (floating guide already in `app/page.tsx`).
- **Diary:** §4.6, attached to places and passport.
- **Map shop:** tool 08 (`components/Shop.tsx`, `/api/orders`) stays enquiry-only — order enquiry recorded, no payment gateway, no fulfilment claim (README known limits). Hub integration: prefecture/region pages link relevant map products; enquiry form prefilled with the prefecture the visitor came from.
- **Trains:** tool 03 stays estimates-labelled; station hubs link in, Nationwide luxury-train guides link out to place pages at their stops.
- **Installable:** `public/manifest.webmanifest` add-to-home-screen stays; hub routes work offline-tolerant as static pages where the platform allows; no app-store claim.

---

## 6. Design lock

Indigo/sakura/vermilion/washi, serif display, category colours, chip/tag/card language — as in `app/globals.css` and `CATEGORY_COLORS`. New hub templates are compositions of existing patterns (`SectionHead`, `Reveal`, `.eyebrow`, `.chip`, `.tag` from `components/shared.tsx` and globals), not new visual systems. Photos only from `src/data/photos.ts` / Wikimedia Commons with `PHOTO-CREDITS.md` attribution; places without a licensed photo use designed typographic/category-colour cards — never a wrong-place stock photo, never an unlicensed scrape (§10).

---

## 7. Data pipeline and verification gate

### 7.1 Pipeline (as built, kept)

```
~/workspace/unseen-japan-book/
  chapters/01–12*.md + v2 chapters      (editorial source)
  places-database.json / .csv          (850 base entries)
  data/01–12.json                      (per-lane structured entries)
  v2-work/lane*-new-entries.json       (new verified entries)
  v2-work/*coord*.json                 (coordinates + precision)
  v2-work/merged-inputs/               (already-merged lanes, not double-counted)
        │
        ▼  npm run build:knowledge   (scripts/build-knowledge.mjs,
        │                             KNOWLEDGE_SOURCE_DIR override supported)
~/workspace/unseen-japan-code/src/data/knowledge.json   (919, committed in-repo)
        │
        ▼  src/data/knowledge.ts (server) / knowledge-shared.ts (client-safe)
   /api/places, /api/places/[id], static hub routes, sitemap, Unseen Guide retrieval
```

`build-knowledge.mjs` behaviour to preserve: dedupe by normalized name (richer record wins), derive id slug, categories, season tags, extract `stationHub`, parse `timeHours`, place pins from exact `lat`/`lng` + `coord_precision` when present else deterministic jitter around prefecture centroid (all 47 in fallback table, nothing pin-less, approximate pins labelled). Regenerate + commit `knowledge.json` whenever source data changes; Vercel build reads nothing outside the repo. Book rebuild stays `assemble.py` → book Markdown/database/audit, `render_pdf.py` → PDF, in the book archive.

### 7.2 Verification gate for new claims

The v2 standard is the gate, permanently: 219 claims checked → 134 verified, 39 corrected, 42 unverified, 4 rejected (`CHANGELOG-V2.md`, lane verification tables in `v2-work/`). Rules for any new place, correction, or claim entering the pipeline:

1. Source named (JNTO, UNESCO, Agency for Cultural Affairs, official venue/operator, reputable news, Wikipedia as cross-check — book chapter 13 list).
2. Verdict recorded: VERIFIED / CORRECTED / UNVERIFIED / REJECTED, in the lane verification table style.
3. REJECTED claims do not enter book or site as fact (precedents: 2019 spend figure, heritage-budget narrative, Expo attendance figure, visa-fee date).
4. UNVERIFIED precise figures are excluded or labelled "check live" — never asserted in page copy, schema, or Unseen Guide answers.
5. Dated status claims (closures, reopenings, pricing rules) carry their date in the record.
6. Duplicate check by normalized name **and** by place identity before counting anything as new stock — a duplicate file/entry is merged, never entered as a separate place.
7. Coordinates carry precision; enrichment (§7.3) upgrades precision only with a sourced coordinate.
8. Photos enter only with licence + credit line for `PHOTO-CREDITS.md`.
9. Audit after merge: total, per-prefecture coverage (47/47, none missing), empty-field check, category counts — `audit-stats.json` regenerated, counts in README/plan updated from the audit, never from memory.

### 7.3 Enrichment (coordinates and photos)

Coordinate precision today: **666 place-level, 237 town-level, 16 prefecture-level** (of 919). Enrichment work is sourcing exact coordinates for the 253 non-place-level records through the gate (§7.2 rule 7), precision label updating per record; UI keeps labelling until upgraded. Photo enrichment is licensed-photo sourcing per place (Wikimedia Commons first, matching `photos.ts` + allow-listed hosts in `next.config.mjs`), credit recorded per photo; until a place has one, §6 typographic cards carry it. Neither enrichment blocks the hub: pages, links, search, and guide work at current precision with honest labels.

---

## 8. Integration: surfacing from the main Shafol website on Vercel

The package is self-contained by design (own `package.json`, imports nothing outside its folder) and already lives as `ventures/unseen-japan` in the Shafol repo (`MdNazmulHV/shafol`). Two supported routes; pick one, both are complete:

### Option A — Separate Vercel project, root directory `ventures/unseen-japan` (recommended)

1. In Vercel: **Add New → Project**, import the Shafol repository.
2. **Root Directory:** `ventures/unseen-japan`. Framework preset Next.js (auto-detected; `vercel.json` declares it). No custom build/output settings.
3. Environment variables (Settings → Environment Variables): `DATABASE_URL` (Postgres/Supabase connection string for durable saved state — run `schema.sql` first; without it the local JSON store is ephemeral on serverless), `OPENAI_API_KEY` (enables Unseen Guide; site runs without it), `NEXT_PUBLIC_SITE_NAME=Unseen Japan`. Leave `NEXT_PUBLIC_BASE_PATH` **unset** — site serves from its domain root.
4. Deploy; attach domain/subdomain under Settings → Domains (e.g. a ventures subdomain — exact name is the owner's call, not asserted here).
5. Smoke test: `BASE_URL=https://<deployment> npm test` (`scripts/smoke.mjs` checks `/`, `/knowledge-map`, `/api/health`, `/api/visited`, `/api/trips`, places API search/filters/detail).
6. Every push to the production branch redeploys; Shafol main site code is untouched because Vercel builds only the root-directory package.

### Option B — Subpath of the main site via `NEXT_PUBLIC_BASE_PATH`

1. Set `NEXT_PUBLIC_BASE_PATH=/ventures/unseen-japan` before building; `next.config.mjs` passes it as Next.js `basePath` + `assetPrefix`, so pages, assets, and API routes all live under the prefix (health check: `/ventures/unseen-japan/api/health`).
2. The host/reverse proxy must route that subpath to this Next.js app — base path alone does not merge two apps into one deployment. This routing is the extra moving part Option A avoids.
3. Rebuild after any base-path change; it is baked in at build time. Smoke test with the prefix in `BASE_URL`.

### Link points from the main Shafol site

- **Ventures listing:** Unseen Japan entry links to the hub entry — `/hub` (or site root `/` if the owner prefers tools-first). Any demo/working-title wording lives **only** in this Ventures listing, never on the Unseen Japan site itself.
- **Ventures detail / nav:** one clear link, labelled Unseen Japan, to the same entry URL. No booking/partner/official wording in the listing copy; describe it as what it is: a Japan discovery knowledge hub, 919 places, 47 prefectures, EN/Bangla.
- **Footer / cross-links:** optional single link back from Unseen Japan footer to Shafol Ventures, matching existing `Footer.tsx` / `Sources` pattern.
- **Canonical/sitemap host:** set from the chosen deployment URL so sitemap, canonical tags, and JSON-LD URLs are absolute and correct under Option A or B. Under Option B every generated URL includes the base path — generated from the same config, never hand-prefixed.
- **Env summary:** `DATABASE_URL` optional-but-needed-for-durable-state, `OPENAI_API_KEY` optional (Unseen Guide), `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_BASE_PATH` only for Option B, `DATA_DIR` local/self-hosted only. No secrets committed; `.env*.local` gitignored, `.env.example` documents names only.

Acceptance for integration: main site Ventures link lands on the live hub; `/hub`, a sample `/places/[id]`, `/regions/[region]`, `/prefectures/[prefecture]`, `/explore/[category]`, `/knowledge-map`, and `/api/health` return 200 at the public URL; smoke test passes against that URL; saved state persists across redeploys (proves `DATABASE_URL` wiring) or its absence is a conscious owner decision recorded as such.

---

## 9. Monetization and Ventures fit (options only)

No revenue is invented, forecast, or implied anywhere in this plan or on the site. Options that fit the asset, each requiring the owner's explicit approval before anything public or paid:

- **Map shop enquiries (exists):** tool 08 enquiry flow; fulfilment, pricing, and payment are outside the site until the owner builds them (§10). Hub pages surface relevant maps by prefecture/region.
- **Book edition:** the 423-page book (`UNSEEN-JAPAN-TOURISM-BOOK.pdf/.md`) as a downloadable/paid edition or lead magnet — rights are the project's own original writing; any sale needs a payment route the site does not currently have.
- **Printables:** prefecture passport/stamp sheets, itinerary cards, festival calendar poster — generated from the same data; enquiry or download model, owner's call.
- **Content licensing / B2B knowledge:** the structured 919-place dataset and Bangla content as a licensable asset for travel businesses — only with owner-approved terms; no partner is claimed until one exists.
- **Sponsored placement:** clearly-labelled sponsored hub/place placement if the owner ever chooses it — never disguised as editorial ranking, never implying official status.
- **Ventures portfolio value:** as a Shafol Ventures property, the hub demonstrates the business-maker offer with a real, ownable, data-driven product — 1,000+ routes, bilingual, grounded guide — which is portfolio proof independent of direct revenue.

Explicitly not options under current truth: booking commissions presented as live partnerships, ticket sales, official-tourism affiliation, or any revenue figure. If a real partnership or payment route is created later, copy changes then, with the agreement in hand — not before.

---

## 10. Blockers (genuinely impossible now — everything else is in this delivery)

These are external dependencies, not deferred scope. Everything codeable from the 919 records, the book, and the existing tools is delivered whole; the items below cannot be coded into existence:

1. **Live train feed** — no operator timetable/fare API is connected; tool 03 and station pages show typical times/fares as labelled estimates. Unblocks with: a licensed/official feed or API agreement.
2. **Payment gateway** — map shop is enquiry-only (`/api/orders`); no card payment, checkout, or automated fulfilment exists. Unblocks with: owner-chosen payment provider, business/compliance setup, fulfilment process.
3. **Per-place licensed photos for all 919** — current photos are the Wikimedia Commons set in `photos.ts` with credits; a licensed photo per place requires sourcing/licensing work per image. Typographic/category cards carry unphotographed places meanwhile (§6). Unblocks with: licensed photo sourcing through the §7.2 gate.
4. **Live availability / hours / exact festival dates** — dataset holds typical/verified-at-a-date information, not live venue state. Pages label verify-live; no schema asserts hours/dates unverified. Unblocks with: official live data sources per venue/festival — realistically never complete, so labelling is permanent.
5. **Public contact channel** — contact details are to be announced (README); no placeholder is published. Unblocks with: owner publishing a real channel.
6. **Durable saved state on Vercel without a database** — serverless filesystem is ephemeral; persistence requires `DATABASE_URL` Postgres (§8). This is a configuration step in integration, listed here so it is never mistaken for a code gap.

Risks carried openly (not blockers): coordinate precision 666/237/16 (§7.3) — discovery-grade, not navigation-grade, labelled in UI; heuristic category derivation in `build-knowledge.mjs` — categories are discovery lenses, spot-audit against book chapters when records change; heuristic `stationHub` extraction and `timeHours` parsing — builder totals are estimates and labelled so; Bangla content depth — chrome and flagship intros first, full 919-place Bangla is translation work through the verification gate, not machine filler; dataset ageing — closures/prices/dates drift, mitigated by dated claims, verify-live labels, and the gate on every update.

---

## 11. Acceptance criteria for the complete delivery

- Routes: `/hub`, 919 `/places/[id]`, 9 `/regions/[region]`, 47 `/prefectures/[prefecture]`, 13 `/explore/[category]`, station/food/festival/anime/samurai/season/itinerary/practical hubs, `/search`, `/knowledge-map` — all static-generated, build passes (`npm run build`), no broken internal links (link check over generated routes), no orphan place pages.
- Every place page shows story, hidden tip, best season, station + hub link, time needed, pair-with links, food nearby, caution, save/plan/visited actions, breadcrumb, JSON-LD matching §4.3, precision label where relevant.
- Search returns place-page links with facet counts; Unseen Guide answers only from retrieved records, links its places, declines honestly outside the dataset, and is named **Unseen Guide** in every visitor-facing string.
- Saved places, passport (prefecture + place level), planner/builder with time totals, quiz generated from records (Dark History excluded), diary attached to places, map layers — all working against the store layer.
- Sitemap lists every hub route with honest `lastModified`; robots correct; metadata/canonical/OG per page; EN/Bangla toggle works across hub chrome.
- Design tokens unchanged; no new visual system; photo credits intact.
- Smoke test passes locally and against the deployed URL; integration acceptance in §8 met.
- No booking/partner/official/revenue claim anywhere; no demo label on the site; estimates labelled; Dark History register respected.

## 12. Metrics to track

- **Coverage/indexing:** routes generated vs indexed (Search Console), sitemap fetch status, orphan count (target zero), broken-link count (target zero).
- **Discovery:** organic entrances by route type (place / prefecture / category / station / food / festival / anime / samurai / season), top place pages, Bangla vs EN sessions, search queries with zero results (dataset-gap signal), Knowledge Map filter usage by region/category/season.
- **Engagement:** place-page depth (pair-with and neighbour click-through), hub → place click rate, Unseen Guide questions asked, answer link click-through, honest-decline rate.
- **Product:** saves per session, plans created/saved (`/api/trips`), passport stamps (prefectures and places), quiz completions/scores by mode, diary entries attached to places, map-shop enquiries by prefecture.
- **Data health:** coordinate precision mix (666/237/16 baseline, improving), places without licensed photo, verification-gate verdict counts per data update, audit totals vs README counts (must match), dataset `generatedAt` age.
- **Performance:** static page load/Core Web Vitals on place and hub templates, `/api/places` latency, build time as routes grow.

Review cadence is the owner's; the numbers above are computable from Search Console, server logs/analytics the owner chooses to add, API/store counts, and `audit-stats.json` — no metric here requires inventing data the site does not collect.

---

*Unseen Japan — a Shafol Ventures project. Independent travel-discovery knowledge hub: 919 places, 47 prefectures, 8 regions + Nationwide, 13 categories, English and Bangla. Not an official tourism body; no bookings, ticketing, or partner services. Practical details are estimates or typical values — verify live before travelling.*
