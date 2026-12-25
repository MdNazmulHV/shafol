# Audit Lane 2 — Homepage: proper landing page, or everything dumped in one page?

**Scope:** `app/page.tsx` + everything it renders (`components/HomeClient.tsx` → `Nav`, `Hero`,
`Stats`, `Tools` (inline), `HubSection`, `Initiative` (inline), `Footer`), checked against the
dedicated pages `/map /guide /plan /train /quiz /famous /map-bundles /blog` (+ `/knowledge-map
/hub /food /diary /search /explore/[category] /about /credits`). Read-only; no code edited.
Rendered weight measured from the existing build `.next/server/app/index.html` (built 25 Dec
03:38 UTC, newer than the homepage sources, so it matches current code).

## Verdict

**It is already a proper home/landing page — NOT a dump.** No full tool is rendered or even
imported on the homepage. `HomeClient.tsx:12-16` states the intent ("Lean multipage home: hero,
highlights and teaser cards only") and the code honours it:

- `app/page.tsx` (25 lines, server component) only resolves the hero + 5 hub-tile images from the
  manifest and passes them to `HomeClient`. No `/api/images` fetch after hydration.
- `HomeClient` imports only `Nav, Hero, Stats, HubSection, Footer` + `shared`. None of
  `TravelMap, Guide, Planner, Trains, KnowledgeMap, Foods, Quiz, Shop, Diary, SearchBox` is
  imported. Those full tools (135,067 B of component source combined; `KnowledgeMap.tsx` alone
  35,892 B, `Planner.tsx` 18,596 B, `Quiz.tsx` 15,888 B) live only on their own pages, verified:
  `/map`→`TravelMap`+`Guide`, `/guide`→`Guide`+`AskBox`, `/plan`→`Planner`, `/train`→`Trains`,
  `/quiz`→`Quiz`, `/map-bundles`→`Shop`, `/food`→`Foods`, `/diary`→`Diary`,
  `/knowledge-map`→`KnowledgeMap`, `/famous`→`PlaceGrid` of famous places, `/blog`→article cards.
- The Unseen Guide ask box is explicitly OFF on home (`<Hero showAssistant={false}>`,
  `HomeClient.tsx:107`); `Hero.tsx` lazy-loads `Assistant` via `next/dynamic` and the rendered
  home HTML contains no assistant box and no `/api/assistant` reference. Hero shows 3 link CTAs
  instead. Correct preview + link pattern.
- `Stats.tsx` deliberately hard-codes counts instead of importing data arrays (comment at
  `Stats.tsx:29-31`), so no prefecture/place/food/train/quiz data ships in the home bundle.

The real problems are smaller and different: **teaser-on-teaser duplication** (the same destination
carded twice in two adjacent sections), **stale stats that contradict the rest of the page**,
**two missing tile images**, **two destinations with no card at all** (`/blog`, `/about` — and
`/blog` is unreachable from home on mobile), and a **hidden mobile nav with no hamburger**.

## Size / DOM weight (rendered)

| Measure | Value |
|---|---|
| Prerendered HTML | 29,663 B |
| Body markup (scripts stripped) | 19,918 B, **276 elements**, ~647 visible words |
| Anchors | 46 (15 nav incl. logo, 4 hero incl. photo credit, 9 Tools, 6 HubSection, 3 Initiative, 9 footer) |
| Images in DOM | 6 (1 hero eager/preloaded, 4 hub tiles lazy, 1 footer art lazy) |
| Headings | 1×h1, 4×h2, 15×h3 (9 Tools + 6 HubSection cards) |
| Forms | 1 visible (footer contact) + profile modal (not in DOM until opened) |
| Page JS chunk | `app/page-*.js` 25,966 B (8,259 B gzip); shared chunk 31,112 B (8,905 B gzip); CSS 33,543 B (8,012 B gzip). Framework chunks excluded. |
| Source of rendered components | HomeClient 8,122 B · Nav 4,100 B · Hero 3,427 B · Stats 1,821 B · HubSection 8,709 B · Footer 11,604 B · shared 9,318 B |

This is a light page. Nothing here needs a structural rebuild; the trims below are card-level.

## Section by section

Bytes/elements are the section's slice of the rendered body markup.

### 1. Nav — `components/Nav.tsx` (926 B, 26 elements, 15 anchors)
Logo → `/`, 14 links: `/map /guide /plan /train /knowledge-map /hub /food /quiz /map-bundles
/diary /blog /famous /search /about` — **every one is a real `app/**/page.tsx` route** (verified
against the route tree). Plus EN/বাংলা toggle and a Profile button opening a modal form
(GET/POST `/api/profile`, fetched only when opened — good). Not a duplication of any page; it is
site chrome. Two notes:
- **≤960 px the links are `display:none` (`app/globals.css:235`) and there is no hamburger/menu
  button in `Nav.tsx`.** On mobile/tablet the homepage routes only via hero CTAs, cards and footer
  links. `/blog` and `/about` have no card and no footer link → **unreachable from home on mobile**
  (`/famous` survives via Initiative; `/credits` via footer).
- The profile modal is a full mini-tool in the nav, but it has no dedicated page to duplicate and
  costs nothing until opened. Keep.

### 2. Hero — `components/Hero.tsx` with `showAssistant={false}` (1,715 B, 14 elements, 1 img, 3 CTAs + credit link)
Full-bleed wired hero image (`hub:home-hero`, preloaded, `fetchPriority=high`, optimizer srcset),
kicker, h1, sub, CTAs → `/map`, `/hub`, `/guide`, photo credit → Wikimedia source. No duplication:
the assistant that `Hero` can embed is off here and lives on `/guide`. Keep as is. (Minor: "Ask
Unseen Guide" lands on `/guide` generally, not anchored to the ask box — acceptable, or add an
anchor id on `/guide` later.)

### 3. Stats band — `components/Stats.tsx` (718 B, 26 elements, 0 anchors)
6 count-up numbers: 47 Prefectures · 9 Regions · **65+ Places mapped** · 58+ Famous foods ·
28 Train routes · 48+ Quiz questions. **Stale/legacy counts that contradict the same page:**
hero, Tools and HubSection all say **917 places** (correct: `src/data/knowledge.json` total = 917),
yet Stats says 65+ places mapped, directly above the 917 claims. It also duplicates HubSection's
`km-stats` row (917 / 47 / 13 / 9) — 47 and 9 appear twice within one screen-scroll. This is the
one section that currently *misinforms*. Fix numbers or merge (see Trim 2).

### 4. Tools "Where will you start?" — inline in `HomeClient.tsx:54-82` (4,745 B, 72 elements, 9 cards)
9 icon teaser cards, each preview + "Open page →": `/map /guide /plan /train /knowledge-map /food
/quiz /map-bundles /diary`. **None duplicates its dedicated page** — title, one-line body, link;
no map, planner form, quiz question, train table or shop item is rendered. This is exactly the
right pattern. Gaps: no card for `/blog`, `/famous`, `/hub`, `/search`, `/about` (hub/search are
carded in the next section; blog/famous/about are not carded anywhere).

### 5. Knowledge Hub — `components/HubSection.tsx` (7,528 B, 76 elements, 6 cards, 4 imgs) — heaviest section
Section head + `km-stats` row (917/47/13/9) + 6 image cards: `/hub`, `/knowledge-map`,
`/explore/hidden`, `/explore/food`, `/search`, `/guide` (Ask Unseen Guide). Again preview + link
only — no pins, filters or search box duplicated. But **2 of 6 cards duplicate the Tools section
directly above it**:
- **Knowledge Map** — Tools card #5 and HubSection card #2, near-identical copy ("All 917 places
  as pins. Filter, save and build an itinerary." vs "Every place as a pin on one map. Filter by
  region, prefecture, category and season, then build your itinerary.").
- **Guide / Ask Unseen Guide** — Tools card #2 (`/guide`) and HubSection card #6 (`/guide`), plus
  hero CTA #3 also → `/guide`. `/guide` is linked **6 times** on the homepage; `/map` 5 times.
- Food appears twice but as genuinely different destinations (`/food` Famous Food vs
  `/explore/food` Food Trail) — keep both, the distinction is real.
Image defects in this section (verified in `src/data/images.json`, 1,158 entries):
- `hub:knowledge-map-hero` **does not exist** in the manifest → falls back to `hub:hub-index-hero`,
  so the Knowledge Hub and Knowledge Map tiles show the **same photo side by side** (rendered HTML
  confirms the identical `hub-hub-index-hero` img twice).
- `hub:search-hero` **does not exist** → Search card renders the gradient `✿` fallback with a
  label, the only imageless tile in the grid. (`app/page.tsx` requests both keys; `imageByKey`
  returns null and they are silently dropped.)
- `/explore/hidden` and `/explore/food` are real routes: `Hidden` and `Food` are in
  `ALL_CATEGORIES` and both are prerendered (`.next/server/app/explore/hidden.html`, `food.html`).

### 6. Initiative — inline in `HomeClient.tsx:84-103` (854 B, 10 elements, 3 CTAs)
"Map Japan: every prefecture, on the map." + CTAs → `/map`, `/guide`, `/famous`. A closing
statement band, not a duplication. It is the only card-level route to `/famous`. Its first two
CTAs repeat hero/Tools destinations (normal for a closing band; `/guide` could become `/plan` to
spread coverage — optional).

### 7. Footer — `components/Footer.tsx` (3,426 B, 51 elements, 9 anchors, 1 img, 1 form)
Rotating seasonal art (only the active image in DOM, rotation pauses off-screen and under
`prefers-reduced-motion` — well done), blurb, 7 links, full contact form (POST `/api/messages`),
copyright line. Notes:
- The contact form is a full tool, but there is **no dedicated contact page** and `/about` links
  to `/#contact`, so the footer form *is* the canonical contact route. Keep; do not trim.
- Two footer links go to the same place with different labels: "Sources & credits" and "Photo
  credits & licences" both → `/credits` (plus a third `/credits` in the art caption). Merge to one.
- `Footer.tsx` also exports `Sources` (full photo-credit list) which the homepage does **not**
  render — correct, that content lives on `/credits`. `PHOTOS` (16,010 B source) is imported at
  module top for `Sources`; the home page chunk contains no Wikimedia photo list, so it is
  tree-shaken out. No action needed.
- No `/blog` or `/about` footer link (see mobile-nav finding).

## CTA / nav integrity

Every homepage href resolves to a real page. Full inventory (rendered counts): `/guide`×6,
`/map`×5, `/plan`×3, `/knowledge-map`×3, `/hub`×3, `/quiz`×3, `/diary`×3, `/credits`×3, `/`×2,
`/train`×2, `/food`×2, `/map-bundles`×2, `/famous`×2, `/search`×2, `/blog`×1, `/about`×1,
`/explore/hidden`×1, `/explore/food`×1, + 1 external photo-credit link. No `#` dead anchors, no
in-page scroll CTAs pretending to be pages, all hrefs `BASE`-aware for subpath hosting. The only
integrity issues are *distribution* (guide/map over-linked; blog/about single-link and
mobile-unreachable), not broken targets.

## Exact trim recommendation (preview + link, design look unchanged)

Keep the page structure, section order, classes and grids exactly as they are. Five surgical
changes, in priority order:

1. **De-duplicate HubSection, fill the gaps (same 6-card grid, same look).** In
   `components/HubSection.tsx` CARDS, remove the **Knowledge Map** card and the **Ask Unseen
   Guide** card (both already carded in Tools / hero), and add in their slots:
   - **Famous Places** → `/famous`, image key `hub:category-famous-hero` (already in
     `public/images/hubs/`), tag "Icons".
   - **Blog & Stories** → `/blog`, image from an existing diary hero key (e.g. the
     `diary-*` hub images already used on `/blog`), tag "Stories".
   Result: Tools = the 9 tools, HubSection = 6 discovery routes (`/hub`, Hidden, Food Trail,
   Search, Famous, Blog), zero repeated cards, `/blog`+`/famous` gain cards, mobile home can
   reach everything except `/about`. DOM weight unchanged (~76 elements); `/guide` links drop
   6→4, `/knowledge-map` 3→2. Also remove `'hub:knowledge-map-hero'` from `HUB_TILE_KEYS` in
   `app/page.tsx` (or wire a real image if the card is kept — but trimming is better).
2. **Fix the stats contradiction; keep one stats row.** Either (a) update `Stats.tsx` to the real
   numbers — 917 places, 47 prefectures, 13 categories, 9 regions, 58+ foods, 48+ quiz questions
   — and delete the `km-stats` row from `HubSection.tsx` (−~9 elements, one less repeated band),
   or (b) delete the Stats band and keep `km-stats`. Recommended: (a) — the band under the hero
   is part of the landing look; the duplicated row inside HubSection is not. Never ship "65+
   Places mapped" next to "917 places".
3. **Wire the Search tile image.** Add `hub:search-hero` to the image manifest (real licensed
   photo, same pipeline as the other hub heroes) so the Search card stops being the lone gradient
   tile. If no image is available yet, point the card at an existing unused hub image rather than
   the fallback. (If Trim 1 is not taken, also wire `hub:knowledge-map-hero` to end the
   identical-adjacent-tiles problem.)
4. **Footer link tidy.** Merge the two `/credits` links into one ("Sources, credits & licences"),
   and add `/blog` + `/about` to the footer links. Same footer design; closes the mobile
   reachability hole for `/about` even without a nav change.
5. **Mobile nav (the one structural gap).** Add a hamburger/menu button to `Nav.tsx` that reveals
   the existing 14 links at ≤960 px instead of `display:none` with no replacement. Until then,
   Trims 1+4 make the homepage itself fully routable on mobile via cards/footer, but every other
   page using `Nav` has the same hole. Optional extra: change Initiative's middle CTA from
   `/guide` to `/plan` ("Plan a trip") to spread CTA coverage.

**Explicitly do NOT trim:** hero (correct landing hero, assistant correctly off), Tools grid
(textbook preview + link), Initiative band, footer contact form (canonical contact route),
profile modal (no page duplicates it, zero cost until opened), footer art rotation (already
1-image DOM). Do not merge Tools and HubSection into one mega-grid — two labelled groups
("tools" vs "knowledge base") read better and the duplication is only 2 cards.

## Bottom line

Homepage is a proper landing page routing into dedicated pages; no full tool (`/map /guide /plan
/train /quiz /famous /map-bundles /blog` content) is duplicated on it. It is light (276 elements,
29.7 KB HTML, 26 KB page JS). The fix list is: swap 2 duplicated HubSection cards for Famous +
Blog, fix/remove the stale duplicated stats, wire the missing Search tile image, merge duplicate
footer credit links + add Blog/About, and give mobile a nav menu.
