# Lane 2 — Place-page image needs for all 919 places

Scope: `/places/[id]` pages (being built in parallel) plus every surface that
reuses a place's imagery (cards, map pins, OG cards). Per the user's
clarification, images are counted **per information unit**, not only per page
slot: each piece of information placed on a place page gets a visualizing
image, and `lane2.csv` maps information item → image needed → exact where it
shows. No images were downloaded for this analysis.

Data inspected: `src/data/knowledge.json` (`{generatedAt, total: 919, sources,
duplicatesMerged, exactCoords, places[919]}`; each place has `id, name,
japanese, region, prefecture, type, categories[], seasons[], whyFamous, story,
hiddenTip, bestSeason, nearestStation, stationHub, timeNeeded, pairWith,
foodNearby, caution, lat, lng, coordPrecision` — **no photo/image field**),
`src/data/photos.ts` + `PHOTO-CREDITS.md` (48 credited Wikimedia images),
`components/hub/PlaceCard.tsx` (currently text-only, no thumbnail slot yet).

## Headline totals

| Tier | Slots | Distinct images (downloads) | Already have (usable) | New collection |
|---|---|---|---|---|
| Must-have: 1 hero per place | 919 | 919 | 19 (18 strong + 1 partial) | **900** (+1 optional upgrade) |
| Must-have derivatives: card thumb + map-pin thumb + OG card | 2,757 (3 × 919) | 0 — crops of hero | 0 | 0 |
| Should: gallery of 3 per place (story/detail, food, access) | 2,757 (3 × 919) | 2,757 | 19 surplus photos | **2,738** |
| Nice: seasonal variant + pair-with/nearby | 1,838 (2 × 919) | up to 1,838 | 0 | **up to 1,838** |
| **Total** | **8,271 slots** | **5,514 distinct images** | **38 of the current 48** | **5,476 new** (5,477 with the 1 upgrade) |

Slots ≠ downloads: card, pin and OG are **derivative crops of the hero**, so
they add 2,757 display slots and zero downloads. The nice-tier pair-with slot
also drops to 0 new downloads wherever `pairWith` resolves to another of the
919 entries (reuse that place's hero crop); 1,838 is the ceiling.

## Information unit → image → where it shows

Every place carries the same information units (all 919 have non-empty
`whyFamous, story, hiddenTip, foodNearby, pairWith, nearestStation,
stationHub, bestSeason, caution`), so the per-place set is uniform:

| Information unit (field) | Image | Tier | Exact surface |
|---|---|---|---|
| Identity + `whyFamous` | Hero, establishing view of the exact place | Must | `/places/[id]` hero under title; source for card/pin/OG crops |
| `story` + `hiddenTip` | Gallery 1: detail/close view the hero doesn't show (craft, viewpoint named in the tip) | Should | `/places/[id]` gallery beside story text |
| `foodNearby` | Gallery 2: the named dish/shop/street | Should | `/places/[id]` gallery beside food text |
| `nearestStation` / `stationHub` (+ `bestSeason` where access is trivial) | Gallery 3: station/approach/entrance a visitor actually uses | Should | `/places/[id]` gallery beside access text |
| `seasons` / `bestSeason` | Seasonal variant, ideally same viewpoint as hero in a contrasting season | Nice | `/places/[id]` season strip; reused on `/seasons/[season]` cards |
| `pairWith` | The named nearby pairing (reuse paired place's hero crop when it is one of the 919) | Nice | `/places/[id]` pair-with section |
| `caution`, `timeNeeded`, Japanese name | No photo — icon/text treatment; a photo here would mislead (e.g. illustrating a hazard) | — | Text/badge on `/places/[id]` |

Category information units are the same places seen through another lens, not
extra images: Festival 47, Anime/Manga 48, Samurai/History 169, Island 115,
Onsen 66, Dark History 24, Station 94, Food 130, Nature 388, City 310,
Heritage 252, Famous 277, Hidden 74 (multi-label; sums exceed 919). Their
hero/gallery images are counted once above; category pages reuse the card
thumbnail. Itinerary stops and season scenes in hub content likewise reuse
these place images — they need no separate place downloads, only the crops.

## Sizes and aspects

| Slot | Aspect | Display size | Source minimum (2×) | Floor | Format |
|---|---|---|---|---|---|
| Hero | 16:9 | 1280×720 CSS px | 2560×1440 px (target 3200 wide) | 1920×1080, flagged low-res | WebP (AVIF optional), sRGB |
| Gallery (each) | 3:2 | 800×533 CSS px | 1600×1067 px | 1200×800 | WebP |
| Card thumbnail | 3:2 | 600×400 CSS px | 1200×800 derivative crop of hero | — | WebP |
| Map-pin / list thumbnail | 1:1 | 96×96 CSS px | 192×192 derivative crop of hero | — | WebP |
| OG / social card | 1.91:1 | 1200×630 px | 1200×630 derivative crop of hero | — | WebP/JPEG |

16:9 hero (not 21:9): place subjects are often vertical (pagodas, castles,
falls, streets) and 21:9 crops them brutally; 16:9 also crops cleanly to the
3:2 card and 1:1 pin from one source. Store a per-place **focal point** at
ingest so derivative crops don't decapitate the subject. Current
`photos.ts` URLs request `?width=1200` from Wikimedia — below hero source
minimum; re-export existing heroes at full available width when ingesting.

## Naming convention

```
public/images/places/<id>/hero.webp
public/images/places/<id>/gallery-01-story.webp
public/images/places/<id>/gallery-02-food.webp
public/images/places/<id>/gallery-03-access.webp
public/images/places/<id>/gallery-04-season-<spring|summer|autumn|winter>.webp
public/images/places/<id>/gallery-05-pairwith.webp   (or reuse ../<paired-id>/hero.webp)
public/images/places/<id>/card.webp   pin.webp   og.webp   (generated derivatives)
```

`<id>` is the knowledge.json place id verbatim, so the route, the data row and
the folder always agree. Keep a per-place credit record (photographer,
licence, source URL, caption, alt text, focal point) beside the images or in
the data layer — the credit must travel with the image, not live only in
`PHOTO-CREDITS.md`.

## Audit of the current 48 photos

The 48 are ~24 subjects photographed twice (Ginza ×4, Chureito/Fuji ×4,
Kawagoe old town ×3, Harajuku ×3, most others ×2). They are **not assigned to
places anywhere in the data**: legacy `src/data/places.ts`, `prefectures.ts`,
`foods.ts` and `diary.ts` cycle them with `PHOTOS[i % PHOTOS.length]`, so
almost every legacy card shows a mismatched place. **Flag: replace that
cycling entirely** — no cycled assignment is usable as a place image; only the
subject-matched assignments below are.

**19 places already have a usable, correctly-matched hero** (photo # =
`PHOTO-CREDITS.md` row): Fujiyoshida & Chureito Pagoda ×2 entries (#1, #11),
Jigokudani Monkey Park (#2), Ginza (#3), Hasedera Temple (#4), Asakusa &
Senso-ji ×2 entries (#5, #33), Yokohama Minato Mirai (#26), Kawagoe (#10),
Harajuku & Takeshita Street ×2 entries (#13, #25), Odaiba (#23 Rainbow
Bridge), Kamakura Great Buddha & Hasedera (#24), Naritasan Shinshoji (#27),
Obuse (#22), Lake Chuzenji & Kegon Falls (#18), Nikko Irohazaka and Lake
Chuzenji (#28), Nokogiriyama & Nihon-ji (#17), and Kamakura (#14 Hokoku-ji —
**partial**: honestly captionable as Hokoku-ji, Kamakura, but not an iconic
establishing shot; queue 1 upgrade).

**19 surplus photos** of those same subjects (extra Ginza ×3, Chureito ×2,
Kawagoe Kashiya Yokocho/Kitain/Kurazukuri ×6, Cosmo Clock ×2, and one extra
each for Jigokudani, Hasedera, Harajuku, Hokoku-ji, Nokogiriyama, Kegon
Falls) count toward the should-tier gallery of their places — unevenly
(Kawagoe alone holds 6), so per-place gallery completion varies.

**10 orphan photos have no matching place among the 919** and cannot serve as
any place hero: Mother Farm ×2, Ashio Copper Mine ×2, Matsushiro Castle ×2,
Cup Noodles Museum Yokohama ×2, Mount Mitake ×2. Reassign them to
region/hub/editorial lanes or retire them; do not force-fit them onto nearby
places (that is exactly the cycling mismatch). Near-miss reuses also rejected
as heroes: Senso-ji for Sumida River/Asakusa-and-Ueno-Base, Rainbow Bridge
for the Gundam entry, Naritasan for Narita Airport — all need their own
collection, as do the other two Narita entries.

## New hero collection: 900, by region and category

By region (places − covered = new): Kanto 212−15=**197**, Kansai **161**,
Chubu 146−4=**142**, Kyushu & Okinawa **142**, Tohoku **85**, Chugoku **60**,
Shikoku **56**, Hokkaido **44**, Nationwide **13**. Total 900. All existing
coverage is Kanto/Chubu; every other region starts from zero.

By category (multi-label, new heroes): Nature 383, City 300, Famous 270,
Heritage 244, Samurai/History 166, Food 128, Island 114, Station 94, Hidden
74, Onsen 65, Anime/Manga 47, Festival 47, Dark History 24.

Suggested collection order inside must-have: Famous 270 first (they carry
hub/region/category grids), then Station 94 + City (access/base pages users
land on), then the rest by region batch so one Commons category sweep covers
a prefecture at a time (Tokyo 126 places is the single biggest batch).

## Special cases (handling class assigned per hero row in the CSV)

Precedence Nationwide > Dark History > Festival > Anime > Indoor > Onsen >
Standard; counts below are the 900 missing heroes by that class (category
totals above overlap).

- **Nationwide guides — 13** (konbini culture, ekiben, shinkansen types,
  halal/vegan guidance, food etiquette…). No real single photo exists. Use a
  clearly-labelled *representative* licensed photo of the subject, or a
  commissioned illustration/diagram for etiquette/guidance entries; caption
  must never imply a specific place.
- **Dark-history sites — 24** (Hiroshima/Nagasaki/Okinawa memorials, Unit 731
  entry, Fukushima, Minamata…). Respectful memorial/museum exterior or
  grounds only; no graphic archival imagery, no smiling-tourist framing, no
  drone over memorials; verify museum photography rules before any interior;
  factual, restrained captions. The Unit 731/Nanjing/forced-labour entry has
  no single site — museum exterior or a deliberately minimal, text-led hero.
- **Festivals — 47, date-specific.** Hero must show the actual festival
  (floats, procession, venue in festival dress), labelled with edition/year
  if known. An off-season venue shot as hero is misleading; it belongs in
  gallery-03-access. Mind identifiable faces, especially children.
- **Anime/Manga — 48.** Photograph the real-world location only; no
  copyrighted stills, character art or merchandise close-ups. Japan's freedom
  of panorama is limited for artwork/buildings — prefer streetscape/context
  framing over filling the frame with a copyrighted work.
- **Indoor museum/aquarium — 40 by class (58 places have museum/aquarium in
  type).** Exterior/entrance hero preferred; interiors only where facility
  policy + licence allow, no flash exhibits, no identifiable children; check
  official press-kit terms. Same caution for schools/factories/breweries and
  other private premises: entrance/signage only without permission.
- **Onsen — 62 by class (66 in category).** Town streetscape, ryokan exterior
  or empty rotenburo with facility permission; never bathers or changing
  areas.
- **Area entries — 253** (`coordPrecision` town 237 + prefecture 16, e.g.
  peninsulas, districts, bases): hero must be a wide establishing view, not
  one building implying the whole area; caption names what is actually shown.
- **Food entries:** the dish/shop pictured must be the one named, or honestly
  captioned as the local speciality — never generic stock passed off as a
  specific shop. **Sacred sites:** follow shrine/temple photography rules
  (some interiors and sacred objects are no-photo). **Seasonal access**
  (islands, mountain passes): caption the season shown so a summer hero
  doesn't promise winter access.

## Licence and credit workflow

Collect in this order: (1) Wikimedia Commons category for the exact
place/prefecture (verify licence per file — CC BY/BY-SA need on-page credit,
CC0/PD recorded anyway); (2) official tourism/municipal press assets with
written terms kept on file; (3) commissioned or own photography. Never
scrape Google Images, Instagram or tourism sites without a licence. At
ingest, record per image: photographer, licence, source URL, subject
verification (does it actually show this place?), season/year, caption, alt
text, focal point. Reject on any mismatch — a wrong-place hero is worse than
a missing one, and is the current cycling bug. Acceptance check per place:
hero subject = place, gallery adds new information (not three near-identical
angles), credits present, derivatives crop on the focal point.

## CSV

`lane2.csv`: 991 rows + header — 919 hero rows (one per place, with
current_status, exact filename, source plan and credit requirement) plus 72
grouped rows (8 per region × 9 regions: 3 should-gallery, 2 nice, 3
derivative slots), each stating slots vs new downloads.
