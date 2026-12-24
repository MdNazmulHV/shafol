# Lane 5 — Image Collection Plan, Unseen Japan Knowledge Hub

Plan only. Nothing was downloaded for this lane. Collection happens later, in batches,
against this spec and `lane5.csv` (22 slot-type rows; each row states how many
information units it covers and exactly where the image will show).

**Principle (user clarification):** images *visualize the information*. Every
information unit — place, station, food, festival, anime spot, castle/samurai site,
island, onsen, dark-history site, itinerary stop, season scene — gets an image that
shows *that thing*, where that information appears. Counting is therefore per
information unit first, per page slot second. A generic pretty Japan photo on the
wrong place is a failure, not a filler.

## 1. Baseline and totals

Verified from the repo/book archive (24 Dec 2026):

- **919 places** (`~/workspace/unseen-japan-book/places-database.csv`, 919 rows),
  **47 prefectures**, 9 regions. Keyword buckets inside the 919 (overlapping, already
  counted in the 919 — they change *what the hero must show*, not the total):
  ~88 island, ~78 castle/samurai, ~55 onsen, ~52 food/market, ~51 dark-history,
  ~50 station, ~25 festival, ~12 anime places.
- Hub-only information units outside the 919: **58 foods** (`src/data/foods.ts`),
  **28 trains** (`src/data/trains.ts`), plus diary articles and quiz items.
- **Current photos: 48 credited Wikimedia files** (`PHOTO-CREDITS.md`, `src/data/photos.ts`),
  but they are **24 locations × 2 images**, all Kanto/Nagano/Yamanashi (Ginza, Kawagoe,
  Kamakura, Yokohama, Chureito/Fuji, Jigokudani, Nikko…). They are hotlinked remote
  (`Special:FilePath…?width=1200`), recycled by array index into prefecture/food slots
  they do not depict, and cover **~24/919 places (2.6%)**. They count toward hero+gallery
  for those 24 places after re-verification and localisation; everything else is missing.
- `public/` today holds only favicon + manifest (8 KB). No local image pipeline exists yet.

### Totals by tier (unique files to collect; derivatives excluded)

| Tier | Contents | Unique images | New to collect |
|---|---|---|---|
| **P0 must-have** | 919 place heroes + 58 foods + 28 trains | **1,005** | **~981** (24 places already have a hero) |
| P0 slots filled by reuse (no new file) | 47 prefecture + 9 region + ~12 category + itinerary stops/covers + cards/search/saved/map thumbs + OG | ~1,000+ display slots | 0 (crop/derivative of a P0 hero) |
| **P1 ideal add** | Gallery-2 for 919 places + 47 distinct prefecture heroes + 16 season scenes + 20 itinerary covers | **+1,002** | ~978 (24 gallery-2 exist) |
| **P2 ideal add** | Gallery-3 for 919 places + article/quiz visuals not reusable (~48) | **+967** | 967 |
| **Ideal total** | 3 images/place + all hub/food/train units distinct | **≈2,974 unique** | ≈2,926 |

Rule: never let P1/P2 gallery work for famous places jump ahead of P0 heroes for
unphotographed places. A hub with 919/919 heroes and no galleries beats 200 places
with galleries and 719 blanks.

## 2. Source priority order and licence terms

### Priority 1 — Wikimedia Commons (CC BY / CC BY-SA / CC0 / public domain)
First choice for almost everything: deepest Japan long-tail coverage (rural shrines,
stations, islands, castle ruins), per-file licence, geotags, categories per place.
- **Accepted:** CC0, public domain, CC BY (any version), CC BY-SA (any version).
- **Rejected:** CC BY-NC, CC BY-ND, NC/ND variants, "fair use"/non-free, GFDL-only
  (requires reproducing full licence text — not worth it), files with no licence tag,
  files whose licence tag contradicts the description (flag, don't use).
- **Terms in practice:** attribution required for BY/BY-SA (author as named on the file
  page, licence name + link, source link, indicate changes such as crop/colour).
  BY-SA: adaptations (crop, retouch, composite) must be shared under same licence —
  our cropped WebP derivatives therefore carry the same licence; state that in credits.
  Mere format conversion/resizing still gets full credit here as house rule.
- **How to check per file (mandatory, recorded):** open the Commons file page → confirm
  licence template in the Licensing section (not just a category) → confirm author field
  → check "original source" (Flickr/Panoramio imports: confirm the stated licence was
  the source licence) → check for deletion/quality warnings, trademark/personality
  notices → record licence + licence URL + date checked. Via API: `imageinfo` with
  `iiprop=extmetadata` gives `LicenseShortName`, `LicenseUrl`, `Artist`, `Credit`,
  `ImageDescription`, GPS where present — use it to prefill the tracking record, then a
  human confirms the file page for every accepted image.
- Japan-specific caution: freedom of panorama in Japan is narrower than in many
  countries and some modern buildings/artworks carry restrictions; Commons files are
  generally vetted, but obey any restriction note on the file page, and avoid close-ups
  of copyrighted characters/mascots/merchandise as heroes (anime spots especially).

### Priority 2 — Official tourism boards / JNTO / prefecture & city DMO photo libraries
Best for: festivals in action, onsen interiors (empty), museum/memorial interiors,
remote islands, seasonal scenes Commons lacks.
- Terms vary per library and are **not** open licences: typically registration,
  Japan-tourism promotion/editorial use only, credit line prescribed, no resale/
  merchandise, sometimes time-limited or campaign-limited, sometimes no cropping.
  JNTO's photo library and prefectural libraries must each be read before first use;
  record the exact terms URL + date + permitted use in the tracking sheet.
- Use only where the terms clearly cover a public tourism website; if terms say
  "media/travel trade only" and our use doesn't qualify, ask in writing or skip.
  Never assume a tourism-board website photo is free because it is downloadable.

### Priority 3 — Pexels / Unsplash / Pixabay
Gap-filler for famous subjects and food close-ups only.
- Terms (all three, broadly): free to use incl. commercial, attribution not legally
  required (we credit anyway), no selling/redistributing the photo itself as stock,
  no implying endorsement by people/brands pictured, trademark/privacy rights not
  cleared by the licence. Unsplash+ / paid tiers excluded; Pixabay under its Content
  Licence. Download only from the official site/API, keep the photo page URL + author.
- **Japan coverage limit (decisive):** strong on Tokyo/Kyoto/Fuji/sakura icons, weak to
  absent for the 919 long tail, and titles/tags are often wrong ("Kyoto" photos of
  other cities, generic ramen labelled as a regional dish). Every Pexels/Unsplash/
  Pixabay candidate needs the same place-verification as Commons, and generic
  lookalikes are rejected. Expect this tier to supply <5% of P0.

### Priority 4 — User's Google Drive Jiyu Journey photos (rights-clear only)
Only where **all** are documented: shot by the team (not a client/customer), written
permission covering Unseen Japan website use, identifiable customers/guides have
consent, no client branding conflict. **Watermarked winter pack is excluded entirely**
(no watermark removal, no cropping watermarks out). If rights/consent is unclear, the
photo is not used — no exceptions for "we probably own it."

### Never
- AI-generated images presented as real places (also no AI "enhancement" that changes
  what a place looks like; labelled illustration only if ever commissioned separately).
- Watermarked images, stock-preview/comp images, screenshots (anime stills, Google
  Street View/Maps, social media), photos scraped from blogs/tourism sites without a
  licence, competitor (incl. Jiyu Journey public posts) photos reused without rights.

## 3. Licence / credit tracking schema

One record per unique image, in `public/images/credits.json` (machine-readable, drives
the credits page + captions) mirrored to a spreadsheet for human review. No image
ships without a complete record; CI/build check fails on missing fields.

Fields: `image_id` (= filename stem), `place_id` (or `hub_id`/`food_id`/`train_id`),
`slot` (hero/gallery-02/…), `filename`, `source` (wikimedia/jnto/prefecture-dmo/
pexels/unsplash/pixabay/drive-own), `source_url` (file/photo page, not CDN link),
`original_file_url`, `author`, `author_url`, `licence` (e.g. `CC BY-SA 4.0`),
`licence_url`, `attribution_text` (exact string to display), `changes_made`
(crop/resize/colour/none), `date_downloaded`, `licence_checked_date`, `verified_by`,
`verification_notes` (geotag/description/signage evidence), `season_shown`,
`people_present` (none/background/identifiable+consent), `sensitivity_flag`,
`alt_en`, `alt_bn`, `width`, `height`, `sha256_original`.

Example attribution: `Photo: {author} / Wikimedia Commons / CC BY-SA 4.0 (cropped)`,
linked to source + licence. Display: caption or credit line on place page, plus a
single `/credits` page generated from the JSON. CC0/PD still credited (house rule).

## 4. Download and processing specs

| Slot | Aspect | Display | Min source | Target served size |
|---|---|---|---|---|
| Place hero | 16:9 | 1600×900 max | 2400×1350 pref.; 1920×1080 floor | ≤300 KB @1600w WebP |
| Gallery 2/3 | 4:3–3:2 | 1200×900 | 2000×1500 pref.; 1600×1200 floor | ≤220 KB @1200w |
| Card/search/saved/map thumb | 4:3 | 600×450 | derivative of hero | ≤60 KB @600w, ≤30 KB @400w |
| Prefecture/region/itinerary/home hero | 21:9 (+4:5 mobile crop for home) | 1920×820 | 3000×1280 pref.; home 4000w pref. | ≤380 KB @1920w |
| Food | 4:3 | 800×600 | 1600×1200 floor | ≤140 KB @800w |
| Train/station, article | 16:9 | 1200×675 | 1920×1080 floor | ≤220 KB |
| OG share | 1.91:1 | 1200×630 | derivative ≥1200w | ≤200 KB JPG/WebP |

- Orientation: landscape for all heroes/galleries (portrait only if the subject demands
  it, e.g. pagoda/waterfall — then gallery slot, never hero, or hero with safe crop).
- Pipeline: keep original untouched in archive (outside repo, §7) → convert with
  sharp/ImageMagick: auto-rotate, strip EXIF/GPS from served files, convert to
  **sRGB**, resize, **WebP quality 78–82** (hero 80), optional **AVIF quality ~55**
  for heroes only if build time allows; JPG fallback via `next/image`.
- Responsive `srcset` widths: heroes `400/800/1200/1600` (+1920 for hub heroes),
  gallery `400/800/1200`, thumbs `400/600`. Use `next/image` with `sizes` per slot;
  generate derivatives at build/collection time, don't rely on runtime optimisation
  for thousands of images (cost/limits, §7).
- No upscaling beyond source, no heavy filters, no text/logo baked into photos,
  crop must not remove the identifying feature or misrepresent scale/season.

## 5. Repo structure and naming

```
public/images/
  places/{prefecture-slug}/{place-id}__hero-01.webp
  places/{prefecture-slug}/{place-id}__gallery-02.webp
  places/{prefecture-slug}/{place-id}__gallery-03.webp
  places/{prefecture-slug}/{place-id}__thumb-600.webp   (generated)
  hubs/prefectures/{prefecture-slug}__hero-01.webp
  hubs/regions/{region-slug}__hero-01.webp
  hubs/seasons/{season}__scene-01.webp
  hubs/categories/{category-slug}__hero-01.webp
  hubs/itineraries/{itinerary-slug}__cover-01.webp
  hubs/home__hero-01.webp
  foods/{food-id}__hero-01.webp
  trains/{train-id}__hero-01.webp
  og/{place-id}__og-1200x630.jpg                        (generated)
  credits.json
```
`place-id` must be the stable knowledge-hub id (slug), identical everywhere — filename,
credits record, alt text key. If a place id changes, rename file + record together.
Lowercase ASCII, hyphens, no spaces/macrons in filenames (macrons live in alt/caption).

## 6. Alt text rules (EN + Bangla)

- EN: 8–16 words, what + where + distinguishing detail/season:
  "Five-storey pagoda of Seiganto-ji before Nachi Falls, Wakayama, in morning mist."
  No "image of", no keyword stuffing, no repeating the caption verbatim.
- Bangla: same information, natural Bangla, place name transliterated + prefecture:
  "ওয়াকায়ামায় নাচি জলপ্রপাতের সামনে সেইগানতো-জি মন্দিরের পাঁচতলা প্যাগোডা, সকালের কুয়াশায়।"
  Written by a Bangla speaker/reviewer, not machine-translated unchecked.
- Decorative reuse (same image repeated as background) gets `alt=""`; every
  information-bearing instance gets real alt. Alt is stored in the credits record
  (`alt_en`, `alt_bn`) so it travels with the image.

## 7. Verification per image, risks, storage

**Verification (every accepted image, notes recorded):**
1. Identity: Commons description/category + geotag (compare to place lat/lng in the
   database; flag >2 km mismatch) + visible signage/landmark shape where possible.
2. Cross-check: second source (official site/map photo, another Commons file of same
   place) for lookalike-prone subjects; reverse-image check when description is thin.
3. Season/date: foliage/snow/festival date must match the caption/season claimed;
   a snow photo must not illustrate a "best in summer" claim without saying so.
4. Licence re-read on file page; people/privacy scan; sensitivity scan.

**Risks:** wrong-place photos (highest risk — similar shrines, castle keeps, onsen
streets, generic beaches/ramen); mislabelled stock-site Japan photos; identifiable
people/children/ licence plates; onsen/bathing privacy; sacred-site disrespect
(interior worship, cemeteries); dark-history sensationalism (Hiroshima/Nagasaki,
mine disasters, tsunami ruins — memorial exterior, dignified, no graphic imagery,
sensitivity sign-off); anime/trademark close-ups; licence change/revocation on source
(our dated record + archived original is the defence; CC licences are irrevocable for
copies obtained under them); source file deletion (we self-host, never hotlink).

**Storage estimate:**
- Served derivatives per unique image (hero set 1600/800/400w WebP ≈ 250+110+35 KB;
  gallery/food smaller): **~0.30 MB average**.
  - P0 must-have 1,005 → **~300 MB** in repo/`public`.
  - Ideal 2,974 → **~0.9 GB** — too much for a git repo and wasteful on Vercel.
- Originals archive (never in repo): ~4 MB avg → P0 ~4 GB, ideal ~12 GB in Drive/
  object storage with the credits JSON backed up alongside.
- **Move trigger:** keep P0 heroes in repo only if repo size/build time stay sane;
  move to CDN/object storage (Cloudflare R2 / Vercel Blob / S3+CloudFront) when any of:
  served images >~400 MB, unique images >~1,500, git clone/build slows noticeably, or
  Vercel image-optimisation/bandwidth cost becomes material. Recommended from the
  start for gallery tiers: repo holds credits.json + thumbs, CDN holds heroes/galleries
  under the same path scheme. Decision needed before P1 collection begins.

## 8. Batching, automation, effort

Batch by prefecture/region (shared Commons categories, local knowledge compounds):
Batch 0 pilot 20 places (2 prefectures, incl. 5 hard cases: festival, onsen, island,
dark-history, anime) → approve quality/credits/alt → then batches of 100 heroes.

Automation (candidate generation only; human accepts every image):
- Wikidata SPARQL: place → `P18` image, Commons category `P373`; Commons API
  `categorymembers` + `imageinfo/extmetadata` for licence/author/GPS prefill;
  `Special:FilePath?width=` thumbnails for contact sheets. Respect Wikimedia API
  etiquette: descriptive User-Agent, maxlag, ≤~1 req/s sustained, cache responses,
  download originals only for accepted files. Pexels/Unsplash APIs likewise rate-limited
  and only for shortlisted gaps.
- Script outputs a review sheet (thumbnail, licence, GPS distance, resolution) →
  human accept/reject → script downloads accepted originals, converts, writes credits
  record skeleton → human completes alt EN/BN + verification notes.

Effort per **100 heroes**: manual-everything ≈ 25–30 h (search 10 h, verify 7 h,
licence/record 3 h, alt EN/BN 5 h, convert/QA 3 h). With API candidate prefill +
contact-sheet review ≈ **8–11 h** (pick/verify 4–5 min each dominates).
- P0 (~981 new heroes/foods/trains): **~80–110 h assisted** (10 batches).
- P1 gallery-2 (same category pages already open): ~5–7 h/100 → ~50–65 h.
- P2 gallery-3: similar, lower priority, can lag indefinitely.
Hard tail warning: the last ~15% (remote islands, small shrines, dark-history,
festivals) will take 2–3× per image and may need tourism-board requests; schedule
them as their own batch, don't let them block the first 85%.

## 9. Acceptance checklist (per batch, all must pass)

- [ ] Every information unit in batch has its image; no generic filler, no recycled
      index-based photos; reuse only where `lane5.csv` allows it.
- [ ] Identity verified (description + geotag/signage + cross-check for lookalikes);
      season shown matches caption/claim.
- [ ] Licence accepted-list only, checked on file page, record complete in
      credits.json (author, licence, licence URL, source URL, dates, verified-by).
- [ ] Attribution text correct; BY-SA derivatives marked same licence; changes noted.
- [ ] Resolution/aspect/size per §4; sRGB WebP, EXIF/GPS stripped, srcset generated.
- [ ] Filename = place-id scheme; file in correct `public/images/…` folder.
- [ ] Alt EN + Bangla written and reviewed; decorative instances `alt=""`.
- [ ] People/privacy/sacred/dark-history sensitivity scan passed and flagged in record.
- [ ] No AI-as-real, no watermark, no stock preview, no screenshot, no Drive photo
      without documented rights/consent.
- [ ] Page checked live: image shows, credit visible, no layout shift (width/height set),
      thumb/OG derivatives correct.
