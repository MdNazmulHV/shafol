# Shilpo BD dedupe lane B report

Scope: products (158), craft villages (95), heritage (21), lost arts (28) = 302 items.
Not deployed.

## Before / after (listing cards, same counting method)

| Section | Items | Unique before | Duplicate extras before | Unique after | Duplicates after |
|---|---|---|---|---|---|
| Products | 158 | 36 | 122 | 158 | 0 |
| Craft villages | 95 | 29 | 66 | 95 | 0 |
| Heritage | 21 | 17 | 4 | 21 | 0 |
| Lost arts | 28 | 11 | 17 | 28 | 0 |

Cross-section shared images after: 0. Detail-page heroes: products 158/158 unique,
craft villages 95/95 unique. Mapping: 302 unique files, 302 unique SHA-256,
302 unique Wikimedia source pages. Perceptual near-duplicate check (dHash <= 4):
0 pairs inside lane B after fixes, 0 against existing GI real images.

Worst before: food-sweets.webp on 34 product cards, food-vegetables.webp on 26,
cane-basket.webp on 11 village cards, food-sweets.webp on 16 lost-arts cards.

## What was collected

- All 302 images are real licensed Wikimedia Commons photos. No generated
  illustrative variant was needed (0 gaps).
- Licences: CC BY-SA 4.0 x189, CC BY-SA 3.0 x30, CC0 x20, Public domain x20,
  CC BY 3.0 x11, CC BY 2.0 x11, CC BY 4.0 x9, CC BY-SA 2.0 x8, others x4.
- Converted to WebP, max 800px, quality 68: 19.1 MB total, avg 63 KB, max 222 KB.
  Each has a 32px tiny variant and a .b64 twin (push manifest), same as GI images.
- Files: assets/lane-b/<section>-<slug>.webp, assets/tiny/lane-b/...
- Mapping with author, licence, source URL, title, kind, score, SHA-256:
  lane-b-images.json. Harvester/assigner/downloader: lane_b_harvest.py
  (concept pools from Commons categories first, Cirrus search as supplement;
  cache in /tmp/lane-b/pools.json).

## Specific vs representative

- Specific (title/description names the product, craft or place): 109
  (products 61, villages 32, heritage 5, lost arts 11).
- Representative (real photo of the same kind of work/product, not the named
  place): 193. Every representative image is labelled on its page
  "একই ধরনের কাজের প্রতিনিধিত্বমূলক ছবি" with author, licence and Commons link.
  Specific images carry "ছবি: author · licence · Wikimedia Commons".
- Credits page now lists all 302 with author, licence, source link and
  "(representative)" where applicable.

## Gaps and weak spots (honest list)

- Commons has only 1 usable shataranji photo and 3 usable Tangail saree photos
  for 3 and 5 items respectively. The remaining 8 items (shataranji product,
  Nisbetganj village, heritage shataranji; Pathrail, Bajitpur/Krishnapur, Balla
  villages, heritage Tangail; Chachkiya lungi village) use labelled
  representative handloom/weaving photos from the tant-handloom pool.
- Sweets (31 items) and other food concepts: many representative photos are the
  same sweet family (sandesh/rasmalai/chomchom series) but each file is unique
  and named-variety mismatches were penalised in assignment.
- Some representative photos are non-Bangladesh (e.g. Madagascar silk, Assam bell
  metal, Philippines weaver). They are labelled representative, never claimed
  as the named village/product.
- Assignment was audited by title list and a 24-image contact sheet; fixes
  applied for category pollution (cow market, floating guava market), official/
  minister/certificate photos, political-person photos, train photos, and
  concept misrules (Kansat mango village, cane villages, conch lane, etc.).
  Full visual audit of all 302 was not done; titles/descriptions were the audit
  surface plus the contact sheet sample.

## Build integration

- build.py: loads lane-b-images.json into LANE_B; lane_b_img() and
  lane_b_credit() helpers; products listing/detail/hero, district-page product
  cards (same product, same image), craft-village cards/detail/hero, credits
  page full list.
- heritage_pages.py: him(name, section, no) returns the lane B file; hcard()
  takes a credit line.
- Fallback to the old category placeholder remains in code if a mapping entry
  is ever missing, so a future new item will not break the build, but it would
  reintroduce a repeat until lane_b_harvest.py is rerun.
- Rebuilt locally: 406 pages. verify.py OK (all internal links/images resolve,
  b64 twins match). Not deployed.

## Outside lane B scope, still repeated elsewhere

Home, stories, custom-order, artisans and other generic pages still reuse the
old generated placeholders (e.g. manipuri-saree.webp 6 references, nakshi-kantha
4, packaging-paper-bag 4). GI and district images are the other lane's scope.
