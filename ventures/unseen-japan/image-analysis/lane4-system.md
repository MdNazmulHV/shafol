# Lane 4 — System / Marketing image needs (Unseen Japan Knowledge Hub)

Scope: OG/social cards, Twitter/X card, favicon + PWA icons/splash, map
textures/markers/clusters, passport stamps, quiz imagery, achievement
badges, empty/loading/404 states, logo/social banners. Counted **per
information unit** (every one of the 919 places, 47 prefectures, 9 regions,
13 categories, 5 seasons, 67 station hubs, 25 itineraries gets its own
visualizing share card; every prefecture its own stamp), not per page slot.
Companion file: `lane4.csv` (1,289 rows, one per information item → image →
exact surface where it shows).

## Headline totals — photo vs generated/SVG (do not inflate the photo count)

| | Count |
|---|---|
| CSV rows (image instances needed) | **1,289** |
| **New photos to collect in this lane** | **0** |
| Photo *reuse* instances (backgrounds/crops of heroes other lanes collect) | 1,135 (1,092 OG backgrounds + 40 quiz crops + 3 social banners) |
| Generated/SVG/CSS instances | 1,289 (every row is a generated composite, SVG, CSS state, or canvas export) |
| Distinct design assets/templates actually to make | **≈111** (4 OG visual templates + 25 icon/splash/screenshot files + 19 map assets + 1 stamp template + 9 stamp motifs + 19 badges + 13 quiz icons + 13 empty/loading/404/error illustrations + 3 logo variants + 3 banners + 2 share-map canvas templates) |
| Static image files if OG were done statically | 1,092 — rejected, see below |

The system lane is a **design/code lane, not a photo-collection lane**. Its
only photo dependency is that other lanes deliver each place/hub hero at
≥1600×900 with a crop-safe centre, plus licence/credit metadata, so OG and
quiz crops can reuse them.

Priority tiers (instances): P0 = 9, P1 = 1,114 (919 of these are the
per-place OG instances served by one template), P2 = 142, P3 = 24.
P0 launch-blocking · P1 core hub/share experience · P2 polish ·
P3 optional (iOS splash set, shortcuts, social banners, story format).

## What exists today (verified in code)

- `app/layout.tsx`: metadata is title + description only. **No**
  `openGraph`, `twitter`, `icons`, `manifest`, `metadataBase`, or theme
  colour — so shares currently get no image and the manifest is not linked.
- `public/favicon.svg`: the only icon. Torii-over-Fuji mark, busy at 16px,
  rounded-rect background (would clip as a maskable icon). It also does not
  match the nav logo, which is a CSS gradient (`.logo-mark` in
  `globals.css`) — two different marks for one brand.
- `public/manifest.webmanifest`: name/short_name/theme/background present,
  but icons = only the SVG at `sizes:"any"`. No 192/512 PNG, no maskable,
  no screenshots, no shortcuts. `AppSection.tsx` actively promotes install,
  so this is user-facing, not theoretical.
- Place pages (`app/places/[id]/page.tsx`, newly present) set
  `openGraph` (no images) and `twitter: {card:'summary'}` — small card, no
  picture. No `opengraph-image`/`twitter-image` files anywhere; no
  `app/not-found.tsx` (Next default 404), no `loading.tsx`.
- `app/robots.ts` + `app/sitemap.ts` exist and are fine; they need no
  images, but sitemap itinerary slugs disagree with
  `src/lib/itineraries.ts` (`dark-history-route` vs `dark-history`,
  `…-3-days` vs `…-in-3-days`; festival/heritage/nature/station/know-how/
  season routes missing from sitemap). OG routes must follow the real
  itinerary slugs (25, used in the CSV).
- Maps: `KnowledgeMap.tsx` draws 4 hand-simplified island polygons, plain
  category-coloured circle pins, CSS/SVG cluster bubbles, and Okinawa/
  Pacific insets with no land outline. `TravelMap.tsx`/`TouristMap.tsx`
  `.map-box` is a gradient with **no coastline at all**; TouristMap pins
  are 📌/📍 emoji. Category identity is colour-only (13 `CATEGORY_COLORS`).
- Stamps: `TravelMap.tsx` renders CSS circles (region / name / Japanese
  name) — a good template already; no motif, no locked-state collection.
  Share export is a 1200×1320 canvas of dots, English text baked in.
- Quiz: 5 games, 48 questions (`src/data/quiz.ts`), **no image field** —
  "Guess the Place" therefore falls back to text questions. Result and
  leaderboard are emoji (🏆🌸🍵🏅). No badge system anywhere; Shop "badges"
  are text tags and need no image.
- Empty states are text-only `.empty` boxes in ~14 surfaces (search,
  SearchBox, KnowledgeMap ×2, Guide, Foods, Trains, Quiz ×2, Shop cart,
  SavedPlaces ×3, TravelMap stamps, TouristMap pick-a-pin). Loading is
  text only.

## OG / social share images — dynamic, not static (1,092 instances)

**Recommendation: Next.js `ImageResponse` (`opengraph-image.tsx` per route
segment), 1200×630 PNG, generated from hero + title. No static OG files.**

Why: 919 places + 166 hub units + indexes would be 1,092 static files to
create, store, and regenerate on every title/hero change; a template
renders each on demand and caches it. One visual system, 4 templates
(default/index, collection hub, place, itinerary) across ~14 segment
handlers (`app/opengraph-image.tsx`, `app/places/[id]/…`,
`app/regions/[slug]/…`, `app/prefectures/[slug]/…`, `app/explore/[slug]/…`,
`app/seasons/[slug]/…`, `app/stations/[slug]/…`, `app/itineraries/[slug]/…`
+ index routes).

| OG set | Instances | Priority |
|---|---|---|
| Site default / home (+ fallback) | 1 | P0 |
| Index pages: /hub, /knowledge-map, /search, /stations, /itineraries, /saved | 6 | P1 (saved P2) |
| Regions (8 geographic + Nationwide) | 9 | P1 |
| Prefectures | 47 | P1 |
| Categories (Famous…Heritage; Dark History card sombre, no sensational image) | 13 | P1 |
| Seasons (incl. year-round) | 5 | P1 |
| Station hubs (≥3 anchored places; 491 raw `stationHub` values collapse to these 67) | 67 | P2 |
| Itineraries (13 thematic + 8 region + 4 season) | 25 | P2 |
| **Places** | **919** | P1 (one template) |
| **Total** | **1,092** | |

Card anatomy: hero photo full-bleed (reused, other lanes), indigo gradient
scrim, logo mark small in a corner, title + Japanese name (places) or
name + live count ("Kyoto · 54 places"), prefecture/region line, tiny
photo-credit line when the hero licence is CC BY/BY-SA. Fallback chain:
place hero → prefecture hero → default Fuji hero → gradient + map outline,
so no card is ever blank. Hero source minimum 1600×900, subject centred
(safe for 1.91:1 crop and for square-ish WhatsApp/Telegram crops).

**Twitter/X:** reuse the same 1200×630 image, `card: summary_large_image`
(change place pages from `summary`). Zero extra files. Same image serves
Facebook, WhatsApp, LinkedIn, Telegram.

**Bangla/EN:** do **not** bake two language sets. Language is client state
today (`lang` in `app/page.tsx`, `<html lang="en">`), so a shared URL has
no locale; OG text is English + Japanese name. If Bangla URLs arrive
later, the same template renders the Bangla title dynamically (needs a
Bengali font subset loaded into `ImageResponse`) — still zero extra image
files. Everywhere else in this lane (empty states, badges, stamps,
markers) illustrations are **text-free** and copy stays HTML, so one asset
serves EN + Bangla. The only baked-text exports are the user share-map
PNGs, rendered at export time in the user's current language.

## Favicon / PWA icon set / splash (25 files, all generated from 1 master)

First fix the brand mark: one master logo-mark SVG (colour/dark/mono,
3 variants, P1) used by nav, footer, favicon, PWA and avatar — replacing
both the CSS-gradient nav mark and the mismatched favicon drawing.
Wordmark stays HTML text, never an image.

| Asset | Size | Priority | Status |
|---|---|---|---|
| favicon.svg (simplified for 16px) | scalable | P0 | exists, unreferenced in metadata |
| favicon.ico | 16+32+48 | P0 | missing |
| icon-192 / icon-512 (`purpose:any`) | 192, 512 | P0 | missing |
| maskable-192 / maskable-512 (full-bleed indigo, mark in 80% safe zone) | 192, 512 | P0 | missing |
| apple-touch-icon | 180×180 | P0 | missing |
| Manifest screenshots wide / narrow (real UI) | 1920×1080, 1080×2340 | P2 | missing |
| Shortcut icons ×4 (Map, Hub, Quiz, Saved) | 192 | P3 | missing |
| iOS splash (`apple-touch-startup-image`) ×12 | 750×1334 … 2048×2732 (listed in CSV) | P3 | missing |

Android splash needs no file (manifest icon + `background_color`).
The 12-size iOS splash set is generated from one template; only worth it
because AppSection promotes home-screen install. Wire everything through
`metadata.icons` / `metadata.manifest` / `appleWebApp` in `layout.tsx`
(code change, not counted as images). No Windows tile/browserconfig —
not justified.

## Map textures, markers, clusters (22 rows; 19 files + CSS states)

- **1 accurate 47-prefecture outline SVG** (P1) with per-prefecture paths,
  region-fill classes, Okinawa + far-Pacific inset land — replacing the
  4 simplified polygons and the coastline-less TravelMap/TouristMap box.
  Generate from open boundary data; **verify that dataset's licence**
  before use (the one licence check in this lane besides photo credits).
- **3 texture tiles** (P2, SVG patterns, text-free): washi grain,
  seigaiha waves (sea), topographic contours (land/dark sections).
- **13 category marker glyphs** (P1), one per category inside the
  existing category-coloured pin, so a pin visualizes *what* the place is
  (food bowl, onsen steam, castle, island…) instead of colour alone;
  replaces TouristMap emoji pins. Selected/visited/saved = CSS ring,
  not new files. Plus station-hub glyph (P2), approximate-pin dashed
  ring (CSS, P2), compass (P3). Display 24px, glyph legible at 16px.
- **Clusters**: keep SVG/CSS bubbles, formalise 3 size tiers
  (≤9 / 10–49 / 50+); count is live text, never baked.
- **Share-map exports** (user-generated): portrait 1080×1350 (P1,
  upgrading today's 1200×1320 dots canvas to outline + visited fills +
  stamps + count) and story 1080×1920 (P3), text rendered at export in
  EN or Bangla. Photo-map upload overlay needs no asset (user's photo).

## Passport stamps — yes, 47 (but 1 template + 9 motifs, not 47 artworks)

One stamp per prefecture (CSV rows SYS-STAMP-*), shown in TravelMap's
passport panel, SavedPlaces visited list, and the share PNG. Design:
existing CSS circle upgraded with a **region motif** — 9 motifs
(Hokkaido snowflake, Tohoku lantern, Kanto torii, Chubu peak, Kansai
pagoda, Chugoku sea-torii, Shikoku pilgrim, Kyushu volcano/onsen,
Okinawa shisa/wave; regions as in `prefectures.ts`, Kyushu and Okinawa
separate) + EN name + Japanese name as live text. Locked state = same
stamp greyed with dashed ring (CSS), which also gives the empty
collection something to show. 84×84 display, vector; rasterise at
336×336 inside share exports. The 27 world countries in TravelMap stay
chips — country stamps are not recommended (dilutes the 47 goal).

## Achievement badges (19 SVG, P2)

No system exists; emoji stand in. One medallion family (shared ring/
ribbon, swapped motif), locked = greyscale CSS, label = HTML EN/Bangla:
7 prefecture milestones (1/5/10/20/30/40/47 visited) + 9 region-complete
+ 3 quiz (first game, perfect round, leaderboard top-10). 72×72 display.
Shown beside stamps in TravelMap/SavedPlaces and on quiz results.

## Quiz imagery (53 rows; 40 are photo reuse, 13 are SVG icons)

- 5 game cover icons (Daily, Geography, Food, History, Guess the Place)
  P1, replacing the generic 🎮 tag; + Culture/Nature category icons P2
  (other categories reuse game icons); 3 result emblems (gold/sakura/tea,
  replacing 🏆🌸🍵) P2; 3 leaderboard medals P3.
- **Guess the Place needs real photos**: curate **40 places** from the 919
  (iconic, recognisable, no readable signage that gives the answer),
  4:3 card at 800×600 from a ≥1200×900 crop of that place's hero.
  **0 new photos** — crops of heroes the place lane already collects;
  code needs an `imagePlaceId` on photo questions. 40 gives 5 rounds of 8
  without repeats. The other 48 text questions need no image (a picture
  would often give the answer away).

## Empty states, loading, 404, error (13 illustrations, all text-free SVG)

10 empty-state illustrations (4:3, ≤240×180) mapped to the ~14 text-only
surfaces in the CSV: search-no-match, filter-no-results (shared by
KnowledgeMap/Guide/Trains), food, saved-places, itinerary-empty,
no-stamps, cart, leaderboard, quiz-start, pick-a-pin. One family
(indigo/vermilion/sakura on washi), copy stays HTML so EN/Bangla share
each file. Plus: sakura-petal loading spinner + CSS skeletons (P1,
replacing "Loading…" text), **404 illustration (P0)** for a new
`app/not-found.tsx`, and one error/offline illustration (P2) shared by
KnowledgeMap failure and a PWA offline fallback.

## Marketing extras (P3, generated composites, hero reuse)

X header 1500×500, Facebook cover 1640×924, YouTube banner 2560×1440
(safe area 1235×338) — hero + logo mark + one short EN line; Bangla
variant only if a Bangla channel opens, same template. Social avatar =
512 icon export, no separate asset. No email-header asset: no email
template exists in code.

## Licence / credit rules for this lane

- OG/quiz/banner composites are derivatives of other lanes' heroes:
  CC BY / BY-SA heroes need a credit line in the OG footer and in
  `PHOTO-CREDITS.md`; prefer PD/CC0 heroes for the default card (current
  Fuji hero is Public domain) and for quiz crops.
- Map outline: verify boundary-data licence/attribution before shipping.
- Everything else (icons, markers, stamps, badges, illustrations) is
  own-brand SVG — no licence, no credit, no photo collection.

## Build order

1. **P0**: master logo mark → favicon set + PWA icons + manifest/metadata
   wiring; default OG template + `summary_large_image`; 404.
2. **P1**: place + hub OG templates (all 1,092 instances switch on);
   47-prefecture outline; 13 category markers; stamp motifs; quiz game
   icons + 40 photo crops; core empty states; loading spinner;
   share-map portrait export.
3. **P2**: station/itinerary OG polish, textures, badges, result emblems,
   screenshots, remaining empty/error states.
4. **P3**: iOS splash set, shortcuts, medals, compass, story export,
   social banners.
