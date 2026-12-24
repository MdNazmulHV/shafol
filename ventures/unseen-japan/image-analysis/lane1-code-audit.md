# Lane 1 — Code audit of image slots (Unseen Japan)

Snapshot: code as it stood **24 Dec 2026 ~09:56 UTC**, while the Knowledge Hub was landing in
parallel (routes appeared during the audit; `/hub` itself landed last). No images downloaded,
no website code edited. Companion file: `lane1.csv` — **1,360 rows**, one row per information
unit / slot, columns exactly as briefed.

**Counting rule (user clarification applied):** an image is needed to *visualize each piece of
information placed on the site*, so the CSV maps information item → image needed → exact surface
where it shows. One **master image per information unit** is counted once and reused across every
surface that unit appears on (hero, card, map panel, modal, search, itinerary stop, OG crop).
Sub-fields of a unit (a place's `foodNearby` / `pairWith` / `stationHub`; a prefecture's
`hiddenGem` / `food` / `stay` / `access` / its 188 `places[]` chips) visualize by reusing the
linked unit's master — they do not need separate photos.

## Headline verdict

The site currently has **11 `<img>` render sites, 48 credited Wikimedia photos, and almost every
one of them is showing the wrong subject**. The 48 photos (all Kanto-area: Fuji/Chureito, Ginza,
Kamakura, Kawagoe, Nikko, Yokohama, Harajuku, Jigokudani, Chiba) are cycled by index arithmetic
(`PHOTOS[i % 48]`) into prefecture, food, diary, shop and legacy-place slots, so e.g. Hokkaido's
card shows Mt Fuji, Sapporo miso ramen shows snow monkeys, and the "Complete 47 Prefecture Map"
product shows Mother Farm cows. Meanwhile the entire Knowledge Hub — 919 place pages plus
region/prefecture/category/season/station/itinerary hubs, all of which now exist as routes — has
**zero image slots**: `knowledge.json` has no image field, `PlaceCard` and `HubHero` render no
`<img>`, and every hub hero is a CSS gradient. There is no OG image anywhere, the favicon/manifest
are not linked from `app/layout.tsx`, and `next/image` is configured (`next.config.mjs` remote
patterns for Wikimedia) but never used — every image is a plain `<img>` at `?width=1200` with no
`srcset`, `sizes`, or width/height.

## Totals by tier

| Tier | What | Unique masters needed | Notes |
|---|---|---:|---|
| **A — must source** | 919 knowledge places | 919 | 277 Famous = P0; festival 47, anime 48, samurai/history 169, island 115, onsen 66, dark history 24, station 94, food 130 are subsets of the 919, not additions |
| A | 47 prefectures | 47 | slots exist, photos wrong |
| A | 58 foods | 58 | slots exist, photos wrong |
| A | 28 trains | 28 | no slot yet (text table) |
| A | 9 regions + 13 categories + 5 seasons | 27 | hub heroes/cards, gradient only |
| A | 6 diary covers | 6 | slots exist, verify/replace |
| A | 8 shop product artworks (+3 missing region maps) | 8 (+3) | own map artwork, not photos |
| A | Home hero | 1 (+ portrait crop) | subject stays, resolution upgrade |
| A | Brand set: logo SVG, favicon, PWA 192/512/maskable, apple-touch, OG default, Unseen Guide avatar | 8 assets | mostly exports of one logo master |
| **A total** | | **1,110 masters/assets** | |
| **B — derived/reuse slots** (no new photo) | 67 station hubs, 25 itinerary covers, 4 planner presets, 6 quiz games, 6 home hub-door cards, app phone screen, card/modal/search/OG crops of every unit, 48 credit thumbnails | 0 new | reuse Tier A masters; station/itinerary covers may be dedicated crops |
| **C — optional** | 65 legacy places (dedupe vs 919), 48 quiz-question illustrations, 19 train-line diagrams, 8 tool-section banners, stats/footer/initiative bands, 47 stamp glyphs | up to 187 | most should reuse Tier A; legacy 65 should mostly collapse into place masters |
| CSV rows | A + B + C as itemized rows | **1,360 rows** | P0 426 · P1 735 · P2 54 · P2-dedupe 65 · P3-optional 79 · n/a 1 |

## Every image slot that exists in code today (11 render sites)

Display sizes derived from `app/globals.css`: `.wrap` max 1220px, padding 22px → content 1176px;
`.grid-3` minmax(300px,1fr) gap 22 → card ≈ **377px** desktop; `.grid-4` minmax(250px,1fr) →
card ≈ **278px**; mobile (390px viewport) single column ≈ **346px**. `.card-img` height 180px
(`globals.css:50`), `.modal-hero` 300px (`:228`), modal-wide 920px − 48px body padding = 872px.

| # | Component / line | Slot | Display (desktop / mobile) | Aspect | Source needed @2x | Current image | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | `components/Hero.tsx:19` `.hero-img` (`globals.css:83-84`, 100svh, object-fit cover) | Home hero | 1920×1080 / 390×844 | 16:9, mobile 9:16 crop | 2560×1440 + 1080×1920 portrait crop | PHOTOS[0] Fuji+Chureito `?width=1200` | **Stay subject, upgrade**: 1200px across a full viewport is soft; add srcset + portrait crop. Credit line shown (good) |
| 2 | `components/Guide.tsx:49` `.card-img` (`.pref-card .card-img` 165px, `:145`) | 47 prefecture cards (tool 02) | 377×165 / 346×165 | 2.29:1 | 1200×525 card; 1920×1080 master for modal/hub reuse | `PHOTOS[0..46]` in prefecture order | **Replace all 47**: only by luck is any in-prefecture (Tokyo card = Harajuku snow, PHOTOS[12]) |
| 3 | `components/Guide.tsx:71` `.modal-hero` | Prefecture modal | 872×300 / 306×300 | 2.91:1, mobile ~1:1 | same 1920×1080 master | same wrong photo | Replace with prefecture master; mobile crop is near-square — keep subject centred |
| 4 | `components/Foods.tsx:68` `.card-img` height 155 (tool 06) | 58 food cards, grid-4 | 278×155 / 346×155 | 1.79:1 | 1600×1200 (4:3) dish master | `img(1,4,7,…)` step-3 cycle | **Replace all 58**: no dish is pictured (ramen = monkeys, etc.) |
| 5 | `components/Shop.tsx:86` `.card-img` height 160 (tool 08) | 8 product cards, grid-4 | 278×160 / 346×160 | 1.74:1 | 1600×1200 artwork | PHOTOS[6,0,1,2,3,4,5,7] | **Replace all 8** with actual map-product artwork/mockups |
| 6 | `components/Diary.tsx:25` `.card-img` 180px | 6 article cards, grid-3 | 377×180 / 346×180 | 2.09:1 | 1920×1080 cover master | img(3,10,17,24,31,38) | **Replace/verify**: e.g. "Shinkansen, Explained" = Kegon Falls; "Japan in Winter: Snow Monkeys" = Hasedera (the monkey photo exists at PHOTOS[1]/[29] but isn't used there) |
| 7 | `components/Diary.tsx:44` `.modal-hero` | Article modal | 872×300 / 306×300 | 2.91:1 | same cover master | same as card | Replace with article master |
| 8 | `components/AppSection.tsx:68` `.phone-screen img` (`globals.css:186-189`, phone 320px, img 52% of screen) | Phone mockup | 296×331 / 296×331 | 0.89:1 portrait | 888×993 portrait crop | hero PHOTOS[0] landscape | **Upgrade**: dedicated portrait crop / screenshot composite; alt="" decorative is fine |
| 9 | `components/TravelMap.tsx:177` `.photo-preview img` (`globals.css:139-141`, max-height 340) | User photo map (tool 01) | ~577×340 / 346×340 | varies | user file | runtime upload (data URL) | **Stay** — not a sourcing slot |
| 10 | `components/TouristMap.tsx:56` height 230 | Legacy place selected panel | ~440×230 / 346×230 | 1.91:1 | 1600×900 | `img(2,7,12,…)` step-5 cycle | **Orphan**: TouristMap is not imported by `app/page.tsx` (KnowledgeMap replaced it as tool 05). Dedupe 65 legacy places into 919 masters, then delete or revive |
| 11 | `components/TouristMap.tsx:85` height 140 | 65 legacy place cards, grid-4 | 278×140 / 346×140 | 1.99:1 | same master | same cycle | as above |

Live assignments today: 47 prefecture + 58 food + 6 diary + 8 shop + hero = **120 information
units** carry a photo (121 render instances counting the phone reuse, plus modal reuses), drawn
from only **47 of the 48 photos** — PHOTOS[47] (Mt Hinode→Mitake trail) appears only in the
orphaned TouristMap. Including the orphan, 185 assignments cycle the 48.

## Surfaces with information but no image slot (the real gap)

| Surface | Route / component | Information units | Current visual | Needed slot (CSV) |
|---|---|---|---|---|
| Place pages | `/places/[id]` (336 lines), `HubHero` gradient head, article + facts aside | 919 | gradient + text; OG/Twitter meta with **no image** (`page.tsx:42-49`) | hero band 1176×504 (21:9) or article-top 760×428; OG 1200×630 crop — `PLACE-*` |
| Place cards | `components/hub/PlaceCard.tsx` (used by PlaceGrid everywhere: collections, nearby, pair-with, hub top/hidden/food/festival) | 919 (reused) | text card, category colour dot | card header 377×180 / 346×180 — reuse place master |
| Region hubs | `/regions/[region]` ×9, `CollectionBody` | 9 (+212 Kanto … 13 Nationwide places) | gradient hero, text cards | hero + card — `REGION-*` |
| Prefecture hubs | `/prefectures/[prefecture]` ×47 | 47 | gradient hero; practical-notes cells text-only | hero reusing prefecture master — `PREF-*` |
| Category hubs | `/explore/[category]` ×13 | 13 (Nature 388 … Dark History 24) | gradient hero | hero + grid-4 card — `CAT-*` |
| Season hubs | `/seasons/[season]` ×5 | 5 (autumn 443, spring 422, year-round 363, winter 261, summer 255 place-tags) | gradient hero | season scene — `SEASON-*` |
| Station hubs | `/stations` + `/stations/[station]` ×67 (hubs with ≥3 places, `src/lib/hub.ts` STATION_HUBS; 490 distinct stationHub values, 144 with ≥2) | 67 pages | gradient hero, text cards grid-4 | hero + card — `STATION-*` (top: "Tokyo area" 47 places, "Okinawa area" 28 — area hubs, not stations; reuse top-place master there) |
| Itineraries | `/itineraries` + `/itineraries/[slug]` ×25 (13 thematic + 8 regional + 4 seasonal; ~176 stop instances) | 25 covers; stops are place units | gradient hero, numbered text stops | cover + stop thumbs reusing place masters — `ITIN-*` |
| Knowledge hub home | `/hub` (doors, regions, prefectures, categories, seasons, biggest stations, itineraries, top/hidden/food/festival PlaceGrids) | all of the above | text cards | reuse unit masters in every card |
| Knowledge Map | tool 05 `components/KnowledgeMap.tsx` (home section + `/knowledge-map`): SVG map 800×880, selected panel, detail modal, result cards, station-hub panels | 919 + hubs | inline SVG islands (keep), **no photo anywhere** | selected/modal/card photos reusing place masters — `KM-02/03` |
| Search | `/search` result cards + `SearchBox` | 919 | text cards | result thumb reusing place master |
| Saved | `/saved` + `SavedPlaces` | user-saved subset | text list | thumb reusing place master |
| Tool 01 Travel Map | `TravelMap.tsx` map-box 685×720 / 346×381 | 47 prefectures | gradient + 日本 watermark + dots, **no landmass** | Japan outline SVG — `MAP-01`; share-PNG canvas 1200×1320 should draw it too |
| Tool 03 Planner | `Planner.tsx` 4 presets + day cards + knowledge suggestions | 4 presets; suggested places | text buttons/cards (dark section) | preset headers (reuse region masters), suggestion thumbs (place masters) — `PRESET-*` |
| Tool 04 Trains | `Trains.tsx` table, 28 routes / 19 lines | 28 (+19 lines) | text table | row thumbnail 160×107 — `TRAIN-*` |
| Tool 07 Quiz | `Quiz.tsx` 5 games + generated Knowledge Quiz; 48 fixed questions; "Guess the Place" game | 6 games, 48 questions | text only — a photo game with no photos | game cards; Guess-the-Place **must** draw on 919 place masters — `QUIZ-*`, `QUIZQ-*` |
| Home hub doors | `HubSection.tsx` 5 cards + Unseen Guide card, grid-3 | 6 doors | text cards (guide card gradient) | card headers — `HOME-04` |
| Guide | `Assistant.tsx` FAB + panel, hero ask-box. UI name is correctly **"Unseen Guide"** (`shared.tsx:56` en / `:67` bn; also HubSection, HubShell footer) — "AI Assistant" appears nowhere in UI; `Assistant.tsx`, `/api/assistant`, `.assistant-*` classes are internal only | 1 identity | pulsing dot + ✿ emoji | avatar mark 512×512 — `GUIDE-01` |
| Nav / footer logo | `.logo-mark` CSS art (`globals.css:68-69`), 40×40, used Nav + HubShell ×2 + Footer | 1 | CSS gradient + clip-path Fuji | export real SVG matching favicon — `BRAND-01` |
| Stats / Initiative / footer bands | `Stats.tsx`, `app/page.tsx` Initiative, `Footer.tsx` | 6 counters / CTA | gradients + kanji watermarks (地図) | optional photo bands — `HOME-02/03`, `FOOT-02` |
| Sources & credits | `Footer.tsx` Sources: 48 credit text panels | 48 | text only | thumbnails reusing masters — `FOOT-01` |

## OG / social, favicon, PWA

- `app/layout.tsx` metadata is title + description only: **no `openGraph`, no `twitter`, no
  `icons`, no `manifest`, no `themeColor`** — so `public/favicon.svg` and
  `public/manifest.webmanifest` are never linked (Next only auto-serves `app/favicon.ico`-style
  conventions, not `public/favicon.svg`).
- Hub pages (`/hub`, places, regions, prefectures, explore, stations, seasons, itineraries)
  set `openGraph` title/description/url/type but **no `images`**; only place pages set `twitter`
  (`summary`, no image — should be `summary_large_image` once images exist). `/search`, `/saved`,
  `/knowledge-map` have no OG at all.
- Manifest: single icon `{"src":"/favicon.svg","sizes":"any","type":"image/svg+xml"}` — no
  192/512 PNG, no maskable, no apple-touch-icon; installability prompts generally need PNG
  192+512. Colours drift from site tokens: manifest `theme_color #1e2a5a` / `background #f7f2e7`
  vs `--indigo #1b2a52` / `--washi #faf6ee` (`globals.css:2-4`); favicon uses `#1e2a5a/#c73e2e`
  vs `--vermilion #d94f2b`. One brand palette pass needed.
- Needed: OG default 1200×630, per-unit OG crops from masters (template, no new photos),
  favicon link + PNG fallbacks, PWA 192/512/maskable, apple 180 — `BRAND-02…08`.

## Implementation facts that shape sourcing

- **Plain `<img>` everywhere, `next/image` nowhere**, despite `next.config.mjs:10-21` already
  allow-listing `commons.wikimedia.org` + `upload.wikimedia.org`. No `srcset`/`sizes`, no
  width/height attributes (CLS risk; card heights are CSS-fixed so cards are safe, hero/modal
  less so), `loading="lazy"` only on card images (Guide/Foods/Shop/Diary/TouristMap), hero has
  no `fetchpriority`.
- **No `background-image: url(...)` anywhere** in CSS/TSX. All decorative surfaces are gradients:
  `.section-dark`, `.stats-band`, `.initiative`, `.km-page-head` (every hub hero), `.map-box`,
  `.logo-mark`, HubSection guide card. Kanji watermarks: 日本 (map), 地図 (initiative).
- **All 48 photos are hotlinked** via `commons.wikimedia.org/wiki/Special:FilePath/…?width=1200`
  (`src/data/photos.ts:13-60`) — a redirecting thumbnail endpoint, one fixed width for hero and
  278px cards alike. Masters should be self-hosted (or at least width-parameterised per slot)
  when the 1,110 Tier A images land; 919 hotlinked Commons thumbnails at card+hero sizes will be
  slow and fragile.
- **Credits/licence**: `PHOTO-CREDITS.md` + Sources section list all 48 (Public domain/CC0/CC BY/
  CC BY-SA mix), but the only *visible per-image* credit is the hero caption. Cards/modals show
  CC BY / CC BY-SA photos with no attribution at the image — a licence-compliance gap that the
  new per-unit masters must not repeat (credit line or credits-page thumbnail per image).
- **Alt text** is the unit name (`alt={p.name}`) while the photo shows something else — actively
  misleading for screen readers until photos are replaced.
- **Data model**: `Prefecture/Food/Place/Article` carry `image: string` (`shared.tsx:5-11`) but
  `KnowledgePlace` (`knowledge-shared.ts:42-73`) has no image/credit fields — the 919 need
  `image`, `imageCredit`, `imageLicence`, `imageSource` added (or a sidecar manifest keyed by
  place id) before any slot can render.
- **Shop bug affecting images**: `Shop.tsx:15` `REGION_LIST.slice(0,6)` of 9 regions and
  `.slice(0,8)` cap means Shikoku/Kyushu/Okinawa map products don't exist — 3 missing artworks
  (`SHOP-missing-regions`).
- **Sitemap drift** (noted, not image work): `app/sitemap.ts` itinerary slugs
  (`dark-history-route`, `{region}-3-days`, only 8 thematic) don't match `src/lib/itineraries.ts`
  (`dark-history`, `{region}-in-3-days`, 13 thematic + 4 seasonal = 25).

## Recommended master specs (used throughout the CSV)

| Master | Size | Ratio | Serves |
|---|---|---|---|
| Place / prefecture / region / category / season / itinerary | 1920×1080 (Famous places 2400×1350) | 16:9 | hero band 21:9 crop, card 2.09:1 crop, modal 2.91:1 crop, OG 1.91:1 crop |
| Food / shop product | 1600×1200 | 4:3 | card 1.79:1 / 1.74:1 crops |
| Train | 1200×800 | 3:2 | row thumb, card |
| Station hub | 1600×900 | 16:9 | hero + card |
| Home hero | 2560×1440 + 1080×1920 | 16:9 + 9:16 | desktop + mobile full-viewport |
| OG | 1200×630 | 1.91:1 | derived crop, never a separate shoot |
| Icons/avatar/logo | SVG + 512×512 PNG | 1:1 | favicon/PWA/apple/guide |

Format: WebP served (JPEG fallback), self-hosted under `public/images/{places,prefectures,…}/`
matching the CSV `suggested_filename`, with responsive widths (≈480/800/1200/1920) via
`next/image` once slots exist. Licence credit needed for every sourced photo (CSV column);
own artwork (logo, maps, shop products, diagrams) needs none. Anime/Manga places: photograph the
real location, never series artwork. Dark History: documentary/memorial sources, respectful
framing.

## Where each of the 48 current photos cycles

Index = position in `PHOTOS` (`src/data/photos.ts:13-60`); credits in `PHOTO-CREDITS.md`.
"Live" = rendered today; "orphan" = only in unimported `TouristMap.tsx` (65 legacy places).

| # | Photo (location) | Uses | Cycles into |
|---:|---|---:|---|
| 0 | Mount Fuji with Chureito Pagoda from Arakurayama Sengen Park, Fujiyoshida | 4 | Guide02:Hokkaido; TouristMap(orphan):Arashiyama; Shop08:HokkaidoMap; Hero/App:hero+phone-mockup |
| 1 | Jigokudani Monkey Park, Nagano | 7 | Guide02:Aomori; Foods06:Sapporo miso ramen; Foods06:Toyama black ramen; Foods06:Izumo soba; Foods06:Goya champuru; TouristMap(orphan):Hakone and Lake Ashi; Shop08:TohokuMap |
| 2 | Ginza, Tokyo | 4 | Guide02:Iwate; TouristMap(orphan):Shiretoko Peninsula; TouristMap(orphan):Kurashiki Bikan District; Shop08:KantoMap |
| 3 | Hasedera Temple, Kamakura | 4 | Guide02:Miyagi; TouristMap(orphan):Kamikochi; Diary:Your First Week in Japan: A Ca; Shop08:ChubuMap |
| 4 | Senso-ji, Asakusa, Tokyo | 8 | Guide02:Akita; Foods06:Soup curry; Foods06:Kaisendon; Foods06:Barazushi; Foods06:Matcha soft serve; TouristMap(orphan):Nikko Toshogu; TouristMap(orphan):Mount Aso; Shop08:KansaiMap |
| 5 | Cosmo Clock 21, Yokohama | 3 | Guide02:Yamagata; TouristMap(orphan):Kinkaku-ji; Shop08:ChugokuMap |
| 6 | Mother Farm (マザー牧場), Chiba | 3 | Guide02:Fukushima; TouristMap(orphan):Yokohama Minatomirai; Shop08:CompleteMap |
| 7 | Ashio Copper Mine smelter, Nikko | 8 | Guide02:Ibaraki; Foods06:Aomori apple pie; Foods06:Sauce katsudon; Foods06:Hiroshima okonomiyaki; Foods06:Mentaiko; TouristMap(orphan):Otaru Canal; TouristMap(orphan):Miyajima (Itsukushima Shrine); Shop08:Bundle |
| 8 | Kashiya Yokocho, Kawagoe | 2 | Guide02:Tochigi; TouristMap(orphan):Shirakawa-go |
| 9 | Kawagoe Kurazukuri old warehouse street, Kawagoe | 3 | Guide02:Gunma; TouristMap(orphan):Kegon Falls; TouristMap(orphan):Beppu Onsen |
| 10 | Chureito Pagoda (Arakura Fuji Sengen Shrine), Fujiyoshida with Mt Fuji | 7 | Guide02:Saitama; Foods06:Wanko soba; Foods06:Hoto; Foods06:Kawara soba; Foods06:Mikan oranges; TouristMap(orphan):Dotonbori; Diary:Onsen Without Anxiety: A First |
| 11 | Matsushiro Castle (Kaizu Castle) ruins, Nagano | 2 | Guide02:Chiba; TouristMap(orphan):Sado Island |
| 12 | Takeshita Street, Harajuku, Tokyo in snow | 3 | Guide02:Tokyo; TouristMap(orphan):Oirase Gorge; TouristMap(orphan):Peace Memorial Park |
| 13 | Hokoku-ji Temple, Kamakura | 6 | Guide02:Kanagawa; Foods06:Gyutan; Foods06:Shinshu soba; Foods06:Tokushima ramen; Foods06:Shirasu don; TouristMap(orphan):Takayama Old Town |
| 14 | Ginza, Tokyo at night | 3 | Guide02:Niigata; TouristMap(orphan):Kusatsu Onsen; TouristMap(orphan):Takachiho Gorge |
| 15 | Cup Noodles Museum Yokohama | 2 | Guide02:Toyama; TouristMap(orphan):Osaka Castle |
| 16 | Mount Nokogiri (Nokogiriyama), Chiba | 6 | Guide02:Ishikawa; Foods06:Kiritanpo nabe; Foods06:Hida beef; Foods06:Sanuki udon; Foods06:Wasabi; TouristMap(orphan):Tateyama Kurobe Alpine Route |
| 17 | Kegon Falls, Nikko | 4 | Guide02:Fukui; TouristMap(orphan):Hirosaki Castle; TouristMap(orphan):Kintaikyo Bridge; Diary:Shinkansen, Explained Simply |
| 18 | Kita-in Temple (Kitain), Kawagoe - Sanmon gate | 2 | Guide02:Yamanashi; TouristMap(orphan):Miho no Matsubara |
| 19 | Musashi Mitake Shrine, Mount Mitake, Tokyo | 7 | Guide02:Nagano; Foods06:Yamagata cherries; Foods06:Shizuoka oden; Foods06:Taimeshi; Foods06:Akafuku mochi; TouristMap(orphan):Kawagoe Kurazukuri Street; TouristMap(orphan):Sakurajima |
| 20 | Chureito Pagoda and Mount Fuji, Fujiyoshida | 2 | Guide02:Gifu; TouristMap(orphan):Himeji Castle |
| 21 | Obuse, Nagano (Matsubaya Honten sake brewery street, snow) | 2 | Guide02:Shizuoka; TouristMap(orphan):Kenrokuen Garden |
| 22 | Rainbow Bridge, Tokyo Bay (from Odaiba, yakatabune) | 7 | Guide02:Aichi; Foods06:Kitakata ramen; Foods06:Hitsumabushi; Foods06:Katsuo tataki; Foods06:Castella; TouristMap(orphan):Matsushima Bay; TouristMap(orphan):Iya Valley |
| 23 | Great Buddha, Kotoku-in, Kamakura (February) | 2 | Guide02:Mie; TouristMap(orphan):Shuzenji Onsen |
| 24 | Takeshita Street, Harajuku, Tokyo at night | 4 | Guide02:Shiga; TouristMap(orphan):Naritasan Shinshoji; TouristMap(orphan):Yakushima; Diary:কম বাজেটে জাপান ভ্রমণ: বাস্তবস |
| 25 | Minatomirai, Yokohama (night view from Zou-no-hana Park) | 6 | Guide02:Kyoto; Foods06:Mito natto; Foods06:Matsusaka beef; Foods06:Hakata tonkotsu ramen; Foods06:Yuba; TouristMap(orphan):Nara Park and Todai-ji |
| 26 | Naritasan Shinshoji Temple, Narita, Chiba | 2 | Guide02:Osaka; TouristMap(orphan):Tojinbo Cliffs |
| 27 | Lake Chuzenji / Chuzenji, Nikko (winter panorama) | 3 | Guide02:Hyogo; TouristMap(orphan):Ginzan Onsen; TouristMap(orphan):Ritsurin Garden |
| 28 | Old Merchant District / Kurazukuri warehouse street, Koedo-Kawagoe | 6 | Guide02:Nara; Foods06:Utsunomiya gyoza; Foods06:Omi beef; Foods06:Yobuko squid; Foods06:Zunda mochi; TouristMap(orphan):Nagoya Castle |
| 29 | Jigokudani Monkey Park, Nagano | 3 | Guide02:Wakayama; TouristMap(orphan):Mount Nokogiri; TouristMap(orphan):Shuri Castle Grounds |
| 30 | Ginza, Tokyo | 2 | Guide02:Tottori; TouristMap(orphan):Koyasan |
| 31 | Hasedera Temple, Kamakura | 6 | Guide02:Shimane; Foods06:Mizusawa udon; Foods06:Yudofu; Foods06:Champon; TouristMap(orphan):Chureito Pagoda; Diary:Japan in Winter: Snow Monkeys, |
| 32 | Senso-ji, Asakusa, Tokyo | 3 | Guide02:Okayama; TouristMap(orphan):Kakunodate; TouristMap(orphan):Naoshima |
| 33 | Cosmo Clock 21 and Landmark Tower, Yokohama | 2 | Guide02:Hiroshima; TouristMap(orphan):Ise Grand Shrine (Naiku) |
| 34 | Mother Farm (マザー牧場), Chiba | 6 | Guide02:Yamaguchi; Foods06:Kawagoe imo sweets; Foods06:Takoyaki; Foods06:Karashi renkon; TouristMap(orphan):Senso-ji, Asakusa; TouristMap(orphan):Kerama Islands |
| 35 | Ashio Copper Mine, Nikko | 2 | Guide02:Tokushima; TouristMap(orphan):Nachi Falls |
| 36 | Kashiya Yokocho, Kawagoe | 2 | Guide02:Kagawa; TouristMap(orphan):Lake Kawaguchi |
| 37 | Kawagoe Koedo old town, Kawagoe | 6 | Guide02:Ehime; Foods06:Chiba peanuts; Foods06:Kobe beef; Foods06:Toriten; TouristMap(orphan):Hiraizumi (Chuson-ji); TouristMap(orphan):Dogo Onsen |
| 38 | Chureito Pagoda and Mount Fuji, Fujiyoshida | 3 | Guide02:Kochi; TouristMap(orphan):Lake Biwa; Diary:কিয়োটোর পাড়া ধরে হাঁটা: ভিড় |
| 39 | Matsushiro Castle (Kaizu Castle) ruins, Nagano | 2 | Guide02:Fukuoka; TouristMap(orphan):Shibuya Crossing |
| 40 | Harajuku, Tokyo street scene | 5 | Guide02:Saga; Foods06:Monjayaki; Foods06:Kakinoha sushi; Foods06:Chicken nanban; TouristMap(orphan):Tottori Sand Dunes |
| 41 | Hokoku-ji Temple, Kamakura | 2 | Guide02:Nagasaki; TouristMap(orphan):Jigokudani Monkey Park |
| 42 | Ginza, Tokyo at night | 3 | Guide02:Kumamoto; TouristMap(orphan):Ouchi-juku; TouristMap(orphan):Shimanto River |
| 43 | Cup Noodles Museum Yokohama | 5 | Guide02:Oita; Foods06:Yokohama Chinatown nikuman; Foods06:Wakayama ramen; Foods06:Kurobuta tonkatsu; TouristMap(orphan):Fushimi Inari Taisha |
| 44 | Mount Nokogiri (Nokogiriyama), Chiba | 2 | Guide02:Miyazaki; TouristMap(orphan):Kamakura Great Buddha |
| 45 | Kegon Falls, Nikko | 2 | Guide02:Kagoshima; TouristMap(orphan):Izumo Taisha |
| 46 | Kita-in Temple (Kitain), Kawagoe - Tahoto pagoda | 5 | Guide02:Okinawa; Foods06:Hegi soba; Foods06:Matsuba crab; Foods06:Okinawa soba; TouristMap(orphan):Matsumoto Castle |
| 47 | Trail from Mount Hinode to Mount Mitake, Tokyo (melting snow) | 2 | TouristMap(orphan):Hitachi Seaside Park; TouristMap(orphan):Dazaifu Tenmangu |

Total assignments 185 (120 live + 65 orphan). Every photo is used at least twice; PHOTOS[4] (Senso-ji) and PHOTOS[7] (Ashio smelter) most, 8 each. No assignment except a few prefecture/food coincidences actually depicts its subject — the cycle is pure index arithmetic (`img(i) = PHOTOS[i % 48]`, step 1 prefectures, step 3 foods, step 5 legacy places, step 7 diary). All 48 subjects sit in Kanto/Chubu (Tokyo, Kamakura, Kawagoe, Nikko, Yokohama, Chiba, Fujiyoshida, Nagano) — nothing from Hokkaido, Kansai, Kyushu or Okinawa exists in the set, so no reshuffle can fix the mismatch; Tier A sourcing is the fix.
