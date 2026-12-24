# Lane 3 — Hub-page image needs (Unseen Japan Knowledge Hub)

Scope: hub index, 8 region hubs (+Nationwide guides), 47 prefecture hubs, 13 category hubs
(famous, hidden, station, food, festival, anime/manga, samurai/history, island, onsen, nature,
dark history, city, heritage), 67 station hubs, food hub, festival calendar, anime pilgrimage,
samurai/castle, 4 season hubs, 25 itinerary hubs, search and guide surfaces.

**Counting rule (per user clarification):** count per *information unit*, not only per page slot.
Every region, prefecture, category, season, station hub, dish, festival month and itinerary is an
information unit that needs its own visualizing image; every place shown inside a hub (top/hidden/
food/festival cards, itinerary stops, calendar entries, search results, guide-answer links) needs
its visualizing image too — but that one is the place's hero image, downloaded once in the place
lane and *reused* here as a card crop. So this lane reports two numbers everywhere: **slots**
(where an image shows) and **unique downloads** (new images this lane must source).

Companion file: `lane3.csv` (263 rows) — one row per hub hero / station hub / itinerary /
festival month / dish, grouped rows for reused place-card and tile slots. Columns map
information item → image needed → exact route/component where it shows.

## Verified from code/data (24 Dec 2026)

- `src/data/knowledge.json`: 919 places, 8 geographic regions + Nationwide (13 guides),
  47 prefectures, 13 categories, seasons spring/summer/autumn/winter/year-round.
  Category membership: Nature 388, City 310, Famous 277, Heritage 252, Samurai/History 169,
  Food 130, Island 115, Station 94, Hidden 74, Onsen 66, Anime/Manga 48, Festival 47,
  Dark History 24. Season membership: autumn 443, spring 422, year-round 363, winter 261, summer 255.
- Station hubs (`src/lib/hub.ts`): a hub = `stationHub` value with ≥3 places → **67 hubs**
  covering 406 places (largest: Tokyo area 47, Okinawa area 28, Kanazawa Station 12).
  Note many are "… area" groupings, not single stations — their image must visualize the
  area/gateway, not a platform.
- Itineraries (`src/lib/itineraries.ts`): **25** = 13 thematic (golden-route, hidden-japan,
  anime-pilgrimage, samurai-trail, food-trail, island-hopping, onsen-trail, dark-history,
  festival-trail, heritage-trail, nature-escape, station-hopping, japan-know-how; ~8 stops each)
  + 8 region routes ("<Region> in 3 Days", ~6 stops) + 4 season routes (~6 stops)
  → ~176 itinerary-stop slots.
- Foods (`src/data/foods.ts`): **58 dishes**, each currently showing a cycling generic photo
  (`PHOTOS[i % 49]`, width=1200 Wikimedia) unrelated to the dish. Same cycling misuse on home
  prefecture cards (`src/data/prefectures.ts`). These are wrong images, not missing ones.
- Current hub UI has **no image slots at all**: `components/hub/HubHero.tsx` is a text-only dark
  head, `components/hub/PlaceCard.tsx` and search result cards are text-only, home
  `components/HubSection.tsx` cards are text-only. Layout: `.wrap` max 1220px, 22px padding
  (1176px content), 3-col grid min 300px columns (card ≈378px wide).
- Guide surface already complies with the user's note: UI label is "Unseen Guide"
  (`components/shared.tsx`, `components/Assistant.tsx`) — never "AI Assistant". Keep it that way
  in any new guide imagery/alt text.
- Existing photo stock: 49 Wikimedia Commons photos in `src/data/photos.ts` with credits in
  `PHOTO-CREDITS.md` — the licence/credit pattern to follow.

## The reuse decision: dedicated vs top-place hero

| Hub type | Decision | Why |
|---|---|---|
| Region (8) + Nationwide | **Dedicated** | Identity of a whole region; reusing the top place repeats that place's card in the Top-places grid on the same page and shrinks the region to one sight. |
| Prefecture (47) | **Dedicated** | Identity; one source also fixes the home prefecture card + modal (currently wrong cycling photos) and hub-index/region prefecture tiles. |
| Category (13) | **Dedicated** | The unit is a concept (e.g. Onsen, Dark History), not a place; concept scene distinct from cards below. Food/Festival/Anime/Samurai heroes double as food-hub / anime-pilgrimage / samurai-castle hub heroes — no second download. |
| Season (4 + year-round) | **Dedicated** | The unit is the season itself; also reused as index tile + season-itinerary cover. |
| Station hub (67) | **Dedicated** | The unit is the station/area; top-place reuse leaves the station itself unvisualized and duplicates a grid card. Exterior/concourse/signage (or area gateway for "… area" hubs). |
| Itinerary cover (25) | **13 thematic dedicated; 12 shared** | Thematic routes are their own concept. Region routes reuse the region hero, season routes reuse the season hero (different crop) — identity already paid for. Never reuse stop #1 (its card is on the same page). |
| Festival month (12) | **Dedicated** | Month scene; reusing the month's top festival duplicates its calendar card directly below. January has 0 festival places mentioning it in `bestSeason` — needs a winter scene regardless. |
| Dish (58) | **Dedicated** | A place hero cannot visualize a dish; current images are wrong. |
| Place cards / stops / results / tiles | **Shared reuse** | Place hero (place lane) as 3:2 card crop; hub hero as 4:3 tile crop. Zero new downloads in this lane. |

## Specs (all sizes 2x for retina)

| Slot | Aspect | Display | Source minimum | Format |
|---|---|---|---|---|
| Hub hero/banner | 21:9 (mobile 4:3 crop, store focal point) | 1440×617 full-bleed | 2880×1234, prefer ≥3000px wide | AVIF/WebP q80 + JPG fallback |
| Itinerary cover | 16:9 | 588×331 index card, banner crop on detail | 2400×1350 | AVIF/WebP q80 |
| Festival month banner | 21:9 | 1176×504 | 2352×1008 | AVIF/WebP q80 |
| Hub tile (index grids) | 4:3 | ~378×284 (588×441 feature) | 1200×900 crop of hero source | AVIF/WebP q80 |
| Place card (reused) | 3:2 | ~378×252 | 900×600 crop of place hero | AVIF/WebP q80 |
| Dish card | 4:3 | ~378×284 | 1200×900 | AVIF/WebP q80 |
| OG/share derivative | 1.91:1 | 1200×630 | crop of hero source | JPG/WebP |
| Guide mark | 1:1 | 40×40 avatar | SVG vector | SVG (original artwork) |

Serve responsive `srcset` (480/800/1200/1920/2880w), lazy-load below the fold, hero eager with
`fetchpriority=high`. Every image needs alt text naming the information unit it visualizes.

## Totals

### Unique downloads this lane must source: **228** (171 must / 57 should)

| Hub type | Slots | Unique downloads | Priority split |
|---|---:|---:|---|
| Hub index hero | 1 | 1 | 1 must |
| Region heroes (8 + Nationwide) | 9 | 9 | 8 must, 1 should |
| Prefecture heroes | 47 | 47 | 47 must |
| Category heroes (incl. food/anime/samurai sub-hubs) | 13 | 13 | 13 must |
| Season heroes (4 + year-round) | 5 | 5 | 4 must, 1 should |
| Station hub heroes (≥3 places) | 67 | 67 | 26 must (≥5 places), 41 should (3–4 places) |
| Station-index + itineraries-index heroes | 2 | 2 | 2 should |
| Itinerary covers | 25 | 13 (12 reuse region/season hero) | 13 must, 12 should-reuse |
| Festival calendar hero + 12 month scenes | 13 | 13 | 13 should |
| Dishes (food hub) | 58 | 58 | 58 must |
| **Total** | **240 hero/cover/dish slots** | **228** | **171 must / 57 should** |

Nice-to-have, zero new downloads: search banner (reuse hub hero), search empty-state (reuse
Hidden place crop), guide SVG mark (original), CTA-band backgrounds on 139 collection pages
(reuse page hero, treated), OG derivatives for ~165 hub routes (crop of hero).

### Reused slots (image shows, no new download in this lane)

| Surface | Slots | Image reused |
|---|---:|---|
| CollectionBody place cards — region hubs | ~176 | place hero 3:2 crop |
| CollectionBody place cards — prefecture hubs | ~700 | place hero |
| CollectionBody place cards — category hubs | ~277 | place hero |
| CollectionBody place cards — season hubs | ~96 | place hero |
| CollectionBody place cards — station hubs | ~596 | place hero |
| Itinerary stop cards (25 itineraries) | ~176 | place hero |
| Festival calendar entries | 47 | festival place hero |
| Food-category place cards (in category/food hub index) | 130 places | place hero (dish photos are separate, above) |
| Search result cards | 919 reachable | place hero thumbnail |
| Guide-answer place links, saved/visited, knowledge-map cards | per place | place hero thumbnail |
| Hub-index tiles (8 region + 13 category + 4 season + 47 prefecture + 25 itinerary + 67 station) | 164 | respective hub hero/cover 4:3 crop |
| Home Knowledge Hub cards | ~6 | hub heroes |

Card-slot estimates replicate `CollectionBody` sections (Top 6 + Hidden 6 + Food 6 + Festival 6,
capped by membership) per collection; exact counts shift slightly with the top/hidden exclusion
in `src/lib/hub.ts` selectors. Full place indexes (`PlaceLinkIndex`) are text links — adding
thumbnails there is nice-to-have reuse, not counted.

## Per-information-unit check (nothing left unvisualized)

- 919 places → place hero (place lane), shown in every hub card/stop/result above.
- 67 station hubs → dedicated station/area image each. The other 423 distinct `stationHub`
  values (<3 places) get no hub page in code; they appear as text on place cards — no image owed
  unless hub threshold changes.
- 58 dishes → dedicated dish photo each; 130 food places → place hero.
- 47 festival places → place hero in calendar + category cards; 12 months → month scene each.
- 48 anime spots, 169 samurai/history, 115 island, 66 onsen, 24 dark-history places → place
  hero each; their category/sub-hub hero is one dedicated concept image (anime: real locations
  only, no copyrighted stills/key art; dark history: sombre memorial imagery, nothing sensational).
- 25 itineraries → cover each; ~176 stops → stop place hero each.
- 4 seasons → season scene each (+year-round); season places → place hero.

## Licence & credit

Follow the existing `PHOTO-CREDITS.md` pattern: prefer CC0/Public Domain, then CC BY / CC BY-SA
with photographer credit + licence link stored per image and shown in a credits page (small
credit line on hero, as home hero already does). `licence_credit_needed` in the CSV flags every
row. No image without a verified licence; no anime stills, no agency/editorial photos.

## Suggested file layout

`public/images/hub/region-<slug>-hero.webp`, `prefecture-<slug>-hero.webp`,
`category-<slug>-hero.webp`, `season-<season>-hero.webp`, `station-<slug>-hero.webp`,
`itinerary-<slug>-cover.webp`, `festival-month-<month>.webp`, `knowledge-hub-hero.webp`;
dishes `public/images/food/<food-id>.webp`. Keep a manifest (slug → file, credit, licence,
source URL, focal point) beside the credits file. Exact filename per row is in the CSV.

## Priority order to source

1. **Must (171):** hub index, 8 regions, 47 prefectures, 13 categories, 4 seasons,
   26 largest station hubs, 13 thematic itinerary covers, 58 dishes.
2. **Should (57):** Nationwide + year-round heroes, 41 smaller station hubs, stations/itineraries
   index heroes, festival calendar hero + 12 months. (12 region/season itinerary covers are
   reuse — free once region/season heroes land.)
3. **Nice (0 downloads):** search banner/empty state, guide mark, CTA bands, OG derivatives,
   index thumbnails.

No images were downloaded and no code was edited for this analysis.
