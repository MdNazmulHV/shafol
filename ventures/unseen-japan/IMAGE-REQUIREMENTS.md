# Unseen Japan — Image Requirements (visualizing every information unit)

> **Status 24 Dec 2026 (wiring done):** 943 must-have images downloaded-verified;
> 70 visually rejected as wrong/weak subject (see staging
> `REPLACE-REQUESTS.md`), 7 of those replaced from verified sibling-entry
> images. **880 wired** (725 places + 155 hubs) as WebP q88 max-1600px,
> ~322 MB in `public/images/`, manifest `src/data/images.json`, credits at
> `/credits`. 194 places show gradient fallback until the third pass
> (131 missing + 63 excluded-unreplaced) drops new images into staging
> credits and `scripts/build-images.py` is rerun.

Analysis by 5 lanes (code audit, place pages, hub pages, system/marketing, collection plan), 24 Dec 2026.
Lane reports: `image-analysis/lane1-code-audit.md` … `lane5-collection-plan.md`.
Full slot list: `image-requirements.csv` — **2,680 rows**, one row per information item → image needed → exact surface/route where it shows (919 place heroes are individual rows; gallery tiers are grouped rows by region representing the counts below; system/OG rows are generated instances, not photos to collect).

**Principle (user's instruction):** every piece of information placed on the website gets an image that visualizes it — every place, station, food, festival, anime spot, castle/samurai site, island, onsen, dark-history site, itinerary stop and season scene. One master photo per information unit is then cropped/reused across its hero, card, map pin, search result, itinerary stop and social-share image, so visualized slots far outnumber downloads.

## Totals up front

### Unique real photos to collect

| Tier | Unique photos | Already have (correctly matched) | New to collect |
|---|---|---|---|
| **Must-have** | **1,134** | 19 place heroes | **≈1,115** |
| Should | 2,814 | 19 surplus gallery photos | 2,795 |
| Nice | 1,838 | 0 | 1,838 |
| **Ideal complete total** | **5,786** | 38 of current 48 | **≈5,748** |
| Optional editorial extras (quiz-question illustrations 48, train-line diagrams 19, tool banners 8) | 75 | 0 | 75 |

Must-have breakdown (1,134): 919 place heroes + 171 hub images (hub index 1, regions 8, prefectures 47, categories 13, seasons 4, major station hubs 26, thematic itinerary covers 13, dishes 58, festival-calendar hero 1) + 28 trains + 6 diary + 9 shop artworks + 1 home hero.
Should breakdown (2,814): place gallery ×3 per place (story/detail, food nearby, access/station) = 2,757 + 57 smaller hub images (41 smaller station hubs, 12 festival-month scenes, Nationwide/year-round/index heroes).
Nice breakdown (1,838): seasonal variant + pair-with/nearby image per place (×2 × 919).

### Not photos (do not collect)
≈111 distinct generated/SVG design assets producing 1,289 instances: 1,092 OG/social images generated dynamically (Next.js ImageResponse, hero + title), 47 passport stamps (1 template + 9 region motifs + live text), 19 badges, 13 map-marker glyphs, favicon/PWA icon set from 1 logo master, empty-state/404 illustrations, quiz icons. See lane 4.

### Visualized slots served by reuse (0 extra downloads)
Place card/pin/OG crops 2,757 · hub place-cards ≈1,845 · itinerary stops ≈176 · search results 919 · hub-index tiles 164 · festival entries 47 · guide/saved/map thumbnails — all crops of the masters above. Total image instances on the site at ideal completeness: **>10,000**, from 5,786 unique photos.

### Current state (audit finding)
The site has 48 credited Wikimedia photos (24 locations × 2, Kanto/Chubu only) cycling by index into 185 assignments, nearly all showing the wrong subject (Hokkaido card = Mt. Fuji, Sapporo miso ramen = snow monkeys). Only **19 heroes + 19 gallery** are correctly matched to the 919; 10 are orphans (Mother Farm, Ashio, Matsushiro, Cup Noodles, Mitake) for hub/editorial reuse. The Knowledge Hub currently has zero image slots (`knowledge.json` has no image field; hub heroes are CSS gradients) — slots must be added as images are collected. No `next/image`, no OG images, favicon/manifest unlinked.

## Sizes — what to collect, by slot type

| Slot | Aspect | Display | Source minimum (collect at) | Format served |
|---|---|---|---|---|
| Place hero (919) | 16:9 | 1280×720 | **2560×1440** preferred, 1920×1080 floor | WebP (AVIF optional), sRGB |
| Hub hero: region/prefecture/category/season/station (98+) | 21:9 | 1440×617 | **2880×1234** | AVIF/WebP q80 + JPG fallback |
| Itinerary cover (13 must + 12 reuse) | 16:9 | 1200×675 | 2400×1350 | WebP |
| Place gallery ×3 (2,757) | 3:2 | 800×533 | 1600×1067 | WebP |
| Dish/food (58) | 4:3 | 600×450 | 1600×1200 | WebP |
| Train (28) | 3:2 | 600×400 | 1200×800 | WebP |
| Shop artwork (9) | 4:3 | card | 1600×1200 | WebP/PNG |
| Home hero (1) | 16:9 + portrait crop | full-bleed | 2560×1440 + 1080×1920 | WebP |
| Card thumbnail | 3:2 crop of hero | 377×180 / 278×155 | — (focal-point crop) | WebP srcset 400/800/1200/1600 |
| Map pin thumb | 1:1 crop of hero | 64–96px | — | WebP |
| OG/social (1,092) | 1.91:1 | 1200×630 | generated from hero (hero must be crop-safe ≥1600×900) | PNG via ImageResponse |
| Favicon/PWA/apple-touch | 1:1 | 16–512px | 512×512 master (SVG logo) | SVG/PNG, maskable padded |
| Passport stamps (47) / badges (19) / markers (13) | 1:1 | 96–160px | SVG templates | SVG |

Store a focal point per master so 21:9/16:9/3:2/1:1/OG crops never cut the subject. Served derivatives ≈0.30 MB per unique photo: must-have ≈340 MB, ideal ≈1.7 GB with gallery tiers — move to R2/Blob/CDN past ~400 MB / ~1,500 images; archive originals outside the repo.

## Where exactly (surface map)
- **Place page** `/places/[id]`: hero (must), gallery story/food/access (should), seasonal + pair-with (nice); card/pin/OG are hero crops. CSV: `PLACE-*` rows, one hero row per each of the 919, grouped gallery rows per region.
- **Hubs** `/hub`, `/regions/[region]`, `/prefectures/[prefecture]`, `/explore/[category]`, `/stations`, `/seasons`, `/itineraries`, festival calendar, food hub: dedicated hero per hub unit (top-place reuse rejected — that place's card repeats on the same page and the hub unit itself would stay unvisualized). CSV: `HUB-*` rows (263).
- **Existing site** home hero, tools 01–08, diary, shop, trains, guide ("Unseen Guide", never "AI Assistant"): CSV `SITE-*` rows.
- **System** OG, icons, stamps, badges, markers, quiz, empty states: CSV `SYS-*` rows (1,289 instances, generated — not collected).

Special handling (flagged per row in CSV): dark-history 24 = respectful memorial exterior, no graphic archival; festivals 47 = actual festival shot labelled by year; anime/manga 48 = real locations only, no copyrighted stills; onsen 62 = town/exterior/empty bath with permission, never bathers; indoor museums = exterior preferred; Nationwide guides 13 = labelled representative image; 253 area entries = wide establishing view, honest caption.

## Collection plan (later step — nothing downloaded yet)
1. **Sources in priority order:** Wikimedia Commons (CC BY / BY-SA / CC0 / public domain, licence checked per file) → JNTO / prefecture DMO photo libraries (per-library terms) → Pexels/Unsplash/Pixabay gap-only (<5% expected) → user Drive Jiyu photos only with documented rights/consent (watermarked winter pack excluded). Never AI images as real, never watermarked/stock-preview/screenshots.
2. **Naming/folders:** `public/images/places/<place-id>/hero.webp`, `gallery-01-story.webp`, `gallery-02-food.webp`, `gallery-03-access.webp`, `gallery-04-season-<season>.webp`, `gallery-05-pairwith.webp`; hubs `public/images/hubs/<type>/<slug>.webp`; generated `card/pin/og.webp` derivatives.
3. **Credit tracking:** `credits.json` per image — place id, filename, source URL, author, licence + licence URL, attribution text, download date, verified-by, alt text EN + Bangla, GPS-verification note. CC BY/SA credit line also in OG footer and photo-credits page.
4. **Verification per image:** confirm it really is that place (geotag vs database lat/lng, signage, cross-check, season accuracy); lookalike shrines/castles are the main risk.
5. **Effort:** 8–11 h per 100 heroes with Wikimedia/Wikidata API candidate prefill + human verify (25–30 h fully manual); must-have ≈90–120 h in prefecture batches after a 20-place pilot. Batch acceptance checklist in lane 5.

## Top priorities
1. 900 new place heroes (Kanto 197, Kansai 161, Chubu 142, Kyushu & Okinawa 142, Tohoku 85, Chugoku 60, Shikoku 56, Hokkaido 44, Nationwide 13) — unlocks place pages, cards, map, search, OG at once.
2. 58 dish + 47 prefecture + 28 train images — currently the most visibly wrong cycling photos.
3. 66 region/category/season/station/itinerary hub heroes.
4. Generated system set (OG template, icons, stamps) — code/design, no collection.
5. Gallery tiers (should/nice) after must-have is live.
