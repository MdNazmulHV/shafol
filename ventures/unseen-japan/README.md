# Unseen Japan

A Japan travel site by **Shafol Ventures** — discover all 47 prefectures, plan
trips, explore trains, food, maps, quizzes and more.

The structure and toolset are inspired by
[unseenbangladesh.com](https://unseenbangladesh.com/); all Japan content,
copy, data and design in this repository are original to this project. This is
an independent travel-discovery site. It is not an official tourism body, and
it does not offer bookings, ticketing, or partner services.

Contact details are to be announced.

---

## Features

The site is organised as a set of numbered tools, plus supporting pages:

| # | Tool | What it does |
|---|------|--------------|
| 01 | Prefecture map & guide | Interactive map of Japan's 47 prefectures; a guide page for each with capital, region, highlights and facts. Mark prefectures as visited and track your progress. |
| 02 | Trip planner | Build day-by-day itineraries, save trips, and revisit them later. Saved state is stored through the backend API. |
| 03 | Trains | Browse major train routes and lines with typical journey times and fare estimates for planning. |
| 05 | Knowledge Map | The full places knowledge base on one interactive map — stories, hidden tips, stations, food — filterable by region, prefecture, category and season, with station-hub clusters and an itinerary builder. Also at `/knowledge-map`. |
| 06 | Foods | Regional dishes and food culture by prefecture/area. |
| 07 | Quizzes | Short Japan knowledge quizzes with scoring. |
| 08 | Map shop | Browse map-related products and place an order enquiry (see [Known limits](#known-limits)). |
| 09 | Travel diary | Keep a personal diary of trips and places, saved through the backend API. |

Plus:

- **Unseen Guide** — the in-site travel guide (আনসিন গাইড), answering
  from the 919-place Knowledge Hub with links to place pages; an
  optional model upgrade runs when `OPENAI_API_KEY` is set, and the
  guide works without it.
- **Visited tracker** — record which prefectures you have visited.
- **Add to home screen** — installable as a web app via the web app manifest
  (`public/manifest.webmanifest`); there is no app-store app.
- **Backend-saved state** — visited prefectures, trips, diary entries and
  order enquiries persist through the API routes below, not just in the
  browser.

---

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + [React 18](https://react.dev/)
- TypeScript (strict mode)
- Node.js >= 18
- No CSS framework requirement — styling lives with the app code
- Data: curated in-repo datasets (see [Data sources](#data-sources))
- Storage: local JSON store by default; optional Supabase/Postgres
  (see [Database options](#database-options))
- Hosting: [Vercel](https://vercel.com/) (zero-config for Next.js)

This package is **fully self-contained**: it has its own `package.json`,
config and dependencies, and imports nothing from outside its own folder.
That is deliberate — it can live as a subfolder inside another repository
(see [Deploy route B](#route-b-subfolder-inside-mdnazmulhvshafol)) without
touching that site's code, and it can equally be lifted out into its own
repository at any time.

---

## Local run

Prerequisites: Node.js >= 18 and npm.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Production build:

```bash
npm run build
npm start
```

Smoke test (against a running server — dev, production, or a deployment):

```bash
npm test
# or against any URL:
BASE_URL=https://your-deployment.vercel.app npm test
```

The smoke test (`scripts/smoke.mjs`) checks `GET /`, `/knowledge-map`,
`/api/health`, `/api/visited`, `/api/trips`, the Knowledge Map places
API (search, category/region/season filters, detail), the Knowledge Hub
routes (`/hub`, `/search?q=Kyoto`, a region, a prefecture, a category,
`/stations`, `/seasons/spring`, `/itineraries`, `/saved`, a sample place
page), that `/sitemap.xml` lists place pages, that Unseen Guide answers
a Kyoto food question with a `/places/` link, and that the home page
carries the "Unseen Guide" naming. It exits non-zero if any
check fails.
If the site is deployed under a base path (route B below), include it in
`BASE_URL`, e.g. `BASE_URL=https://example.com/ventures/unseen-japan npm test`.

Environment variables are all optional. Copy `.env.example` to `.env.local`
and fill in only what you need:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Optional Supabase/Postgres connection string. Empty = local JSON store. |
| `OPENAI_API_KEY` | Optional. Model upgrade for Unseen Guide; without it the guide answers from site data. |
| `DATA_DIR` | Optional. Directory for the local JSON store (default `.data/`). |
| `NEXT_PUBLIC_SITE_NAME` | Public site name (default `Unseen Japan`). |
| `NEXT_PUBLIC_BASE_PATH` | Optional subpath for subfolder hosting, e.g. `/ventures/unseen-japan`. Empty = domain root. |
| `NEXT_PUBLIC_SITE_URL` | Public origin for sitemap/robots absolute URLs, e.g. `https://unseen-japan.vercel.app` or the main Shafol site origin when integrated. Defaults to `https://unseen-japan.vercel.app`. |

Never commit real secrets. `.env*.local` is gitignored.

---

## Deploy

There are two supported routes. Route A is recommended.

### Route A: Vercel standalone (recommended)

Deploy this folder as its own Vercel project, whether it lives in its own
repository or as a subfolder of another one.

1. Push the code to GitHub.
2. In [Vercel](https://vercel.com/new), choose **Add New → Project** and
   import the GitHub repository.
   - If this code is in its own repo, leave the root directory as `./`.
   - If it lives inside the `MdNazmulHV/shafol` repo, set
     **Root Directory** to `ventures/unseen-japan` (or wherever the folder
     sits in that repo). Vercel then builds only this package and the Shafol
     site is untouched.
3. Framework preset: **Next.js** (auto-detected; `vercel.json` also declares
   it). No custom build or output settings are needed — zero config.
4. Add environment variables if wanted (**Settings → Environment
   Variables**): `DATABASE_URL`, `OPENAI_API_KEY`, `NEXT_PUBLIC_SITE_NAME`.
   Leave `NEXT_PUBLIC_BASE_PATH` unset — the site serves from the domain
   root. (`DATA_DIR` is for local/self-hosted use; serverless filesystems
   are ephemeral, so use a database for durable data on Vercel — see
   [Database options](#database-options).)
5. Deploy. Every push to the production branch redeploys automatically.
6. Optional: attach a custom domain under **Settings → Domains**, and run
   the smoke test against the live URL:
   `BASE_URL=https://your-domain.example npm test`.

### Route B: subfolder inside `MdNazmulHV/shafol`

This package can be pushed into the existing `MdNazmulHV/shafol` repository
(the Shafol website, TypeScript) as a self-contained subfolder — for example
`ventures/unseen-japan/` — so it does not overwrite or interfere with the
Shafol site. It keeps its own `package.json` and imports nothing from the
parent repo.

Two ways to serve it from there:

- **Same repo, separate Vercel project (simplest):** follow Route A and set
  the Vercel project's Root Directory to `ventures/unseen-japan`. The site
  gets its own domain/subdomain and `NEXT_PUBLIC_BASE_PATH` stays unset.
- **Under a subpath of the Shafol site:** set
  `NEXT_PUBLIC_BASE_PATH=/ventures/unseen-japan` (or the chosen subpath) in
  the environment before building. `next.config.mjs` passes this through as
  Next.js `basePath` (and `assetPrefix`), so pages, assets **and API routes**
  all live under that prefix — e.g. the health check becomes
  `/ventures/unseen-japan/api/health`. The host site/reverse proxy must route
  that subpath to this Next.js app; the base path alone does not merge two
  apps into one deployment. Rebuild after changing the value — it is baked in
  at build time.

Whichever route is chosen, nothing outside this folder needs to change in
the Shafol repo beyond adding the subfolder itself.

---

## Database options

Saved state (visited prefectures, trips, diary entries, order enquiries)
goes through a small store layer in the app code, so the backend can be
swapped without touching pages or API routes.

- **Default — local JSON store.** With no `DATABASE_URL`, data is stored as
  JSON files under `.data/` in the project root (override with `DATA_DIR`).
  Zero setup; ideal for local development and single-instance self-hosting.
  `.data/` is gitignored. Note: on serverless hosting (Vercel) the
  filesystem is ephemeral, so data written there will not reliably persist —
  use Postgres for a public deployment.
- **Supabase / Postgres.** Set `DATABASE_URL` to a Postgres connection
  string (for example from a Supabase project). Create the tables first by
  running the included `schema.sql` against the database (Supabase SQL
  editor, `psql`, or any Postgres client), then set the variable locally in
  `.env.local` or in Vercel's environment settings and redeploy. The store
  layer reads `DATABASE_URL` and uses Postgres instead of the JSON files;
  API behaviour is unchanged.

Seed/sample data may be included for development so the tools are explorable
before real user data exists.

---

## Project structure

```text
.
├── app/                  # Next.js App Router: pages, layouts, API routes
│   ├── api/              #   Route handlers (see API routes below)
│   └── ...               #   Tool pages 01-08 and supporting pages
├── components/           # Shared UI components
├── data/                 # Curated Japan datasets (prefectures, trains, food, ...)
├── lib/                  # Store layer, helpers, shared logic
├── public/
│   ├── favicon.svg           # Torii/Fuji mark
│   └── manifest.webmanifest  # Add-to-home-screen web app manifest
│                            # (robots.txt is generated by app/robots.ts)
├── scripts/
│   └── smoke.mjs         # Smoke test (npm test)
├── schema.sql            # Optional Postgres/Supabase schema
├── PHOTO-CREDITS.md      # Photo sources and licences
├── .env.example          # Documented environment variables (no secrets)
├── next.config.mjs       # Next.js config (base path, image hosts)
├── package.json          # Self-contained package manifest
├── tsconfig.json
├── vercel.json           # { "framework": "nextjs" } — zero-config deploy
└── README.md
```

---

## API routes

All routes are under `/api/` (prefixed by `NEXT_PUBLIC_BASE_PATH` when set,
e.g. `/ventures/unseen-japan/api/health`).

| Route | Purpose |
|-------|---------|
| `GET /api/health` | Health/status check; used by the smoke test. |
| `GET/PUT /api/visited` | Read and save visited-prefecture state. |
| `GET/POST /api/trips` | List and save planned trips (Knowledge Map itineraries save here too). |
| `GET /api/places` | Knowledge Map search: `q`, `region`, `prefecture`, `category`, `season`, `limit`, `offset` → `{ total, results, facets }`. Season filters also match year-round places. |
| `GET /api/places/[id]` | Full Knowledge Map record for one place. |
| `/api/diary` | Travel diary entries. |
| `/api/orders` | Map-shop order enquiries (enquiry only — see Known limits). |
| `POST /api/assistant` | Unseen Guide: `{ question }` → `{ answer, places }`, grounded in the Knowledge Hub with `/places/[id]` links. Works without `OPENAI_API_KEY`. |

Exact request/response shapes are defined by the route handlers in
`app/api/`.

---

## Knowledge Map

The Knowledge Map is the site's places knowledge base: every entry carries
its story, hidden tip, best season, nearest station, time needed, pairing
suggestions, food nearby and cautions, shown as pins on a stylized,
offline-safe SVG map of Japan (no external map CDN; Okinawa and the far
Pacific islands sit in labelled insets). It lives as section **05** on the
home page and as a full page at **`/knowledge-map`**, in English and Bangla.

- **Filters** — search text, 8 geographic regions (+ Nationwide guides),
  all 47 prefectures, 13 categories (Famous, Hidden, Station, Food,
  Festival, Anime/Manga, Samurai/History, Island, Onsen, Nature, Dark
  History, City, Heritage; multi-tag), and season.
- **Map** — pins cluster at low zoom; tap a cluster to zoom in, a pin for
  its summary, "Full story" for the complete record. Region counts above
  the map double as filters.
- **Station hubs** — results can be grouped by nearest-station hub
  (e.g. everything anchored to Kyoto Station).
- **Itinerary builder** — add places, reorder, see the total estimated
  time, copy the plan as text, or save it through `POST /api/trips`.

**Current data (v2 combined knowledge, 24 Dec 2026): 919 places**
(850-entry book database, 1 exact duplicate merged, + 70 verified new
places from user-supplied deep research), all 47 prefectures + Nationwide
guides. Coordinates on every pin: 666 place-level, 237 town-level,
16 prefecture-level representative points (labelled by precision in the
UI; suitable for discovery, not navigation).

**Data pipeline.** The dataset the site serves is
`src/data/knowledge.json`, generated and committed in-repo so the Vercel
build is self-contained — nothing outside this repo is read at build time.
Regenerate it locally whenever the combined source data changes:

```bash
npm run build:knowledge   # scripts/build-knowledge.mjs
```

The script reads `../unseen-japan-book/places-database.json` plus any
`../unseen-japan-book/v2-work/lane*-new-entries.json` (override the folder
with `KNOWLEDGE_SOURCE_DIR`), dedupes by normalized name (richer record
wins), derives id slug, categories and season tags, extracts the station
hub and a rough visit-time estimate, and places pins: exact `lat`/`lng`
(+ `coord_precision`) from an entry or a `v2-work/*coord*.json` file when
present, otherwise a deterministic jitter around the prefecture centroid
(all 47 prefectures are in the fallback table, so nothing is pin-less;
approximate pins are labelled as such in the UI). Lane entry files already merged into the database live in
`v2-work/merged-inputs/` so they are not double-counted on regeneration.

---

## Knowledge Hub

The complete hub over the same 919-place knowledge base as the Knowledge
Map: every place, region, prefecture, category, season, station hub and
curated itinerary is a real, linkable, server-rendered page. Master plan:
[KNOWLEDGE-HUB-MASTER-PLAN.md](KNOWLEDGE-HUB-MASTER-PLAN.md).

| Route | What it is | Count |
|-------|------------|-------|
| `/hub` | Hub home: stats, regions, categories, seasons, itineraries, search | 1 |
| `/places/[id]` | Full story page per place (story, hidden tip, station, food, nearby, pair-with) | 919 |
| `/regions/[slug]` | Region pages (8 geographic + Nationwide guides) | 9 |
| `/prefectures/[slug]` | Prefecture pages with their places | 47 |
| `/explore/[category-slug]` | Category pages (Famous, Hidden, Station, Food, Festival, Anime/Manga, Samurai/History, Island, Onsen, Nature, Dark History, City, Heritage) | 13 |
| `/stations` + `/stations/[slug]` | Station-hub index and pages for hubs anchoring at least 3 places | 1 + 67 |
| `/seasons/[season]` | Spring, summer, autumn, winter, year-round | 5 |
| `/itineraries` + `/itineraries/[slug]` | Curated routes generated from the dataset: 13 thematic, 8 region 3-day, 4 seasonal | 1 + 25 |
| `/saved` | Saved places | 1 |
| `/search?q=…` | Server-rendered search (name, Japanese, prefecture, station, food) with region/prefecture/category/season filter chips | 1 |
| `/knowledge-map` | The interactive map over the same data | 1 |

Slug convention everywhere: lowercase, `&` becomes `and`, other
non-alphanumeric runs become one hyphen (`Kyushu & Okinawa` →
`kyushu-and-okinawa`, `Anime/Manga` → `anime-manga`).

- **Search** — `/search` is server-rendered from `queryPlaces`
  (`src/data/knowledge.ts`) so results are crawlable and work without
  JavaScript; the instant-search box on top queries `GET /api/places`
  with a debounce. The dataset never ships in the client bundle.
- **Unseen Guide grounding** — `POST /api/assistant` matches each
  question against the 919 places (name, prefecture/region, category
  intent such as food/onsen/hidden, station, season) and weaves the top
  matches into the answer as `[Name](/places/id)` links with why-famous,
  station and food facts, returning `{ answer, places }`. The same
  matches ground the optional model path when `OPENAI_API_KEY` is set;
  without a key the guide answers from site data alone.
- **Knowledge-fed tools** — the quiz has a Knowledge Quiz mode generated
  from `/api/places` (scores reuse `/api/quiz-scores`), the diary shows
  place-of-the-day / hidden / seasonal picks, and the planner suggests
  Knowledge Hub places for the chosen prefectures that can be added to
  the generated plan.
- **Sitemap & robots** — `app/sitemap.ts` lists every route above
  (1,097 URLs: 919 places, 47 prefectures, 13 categories, 9 regions,
  67 station hubs, 5 seasons, 25 itineraries, plus hub/search/stations/
  itineraries/saved/knowledge-map/home and the thematic hubs `/food`,
  `/festivals`, `/anime`, `/samurai`, `/practical`). Absolute URLs use
  `NEXT_PUBLIC_SITE_URL` (fallback `https://unseen-japan.vercel.app`)
  with `NEXT_PUBLIC_BASE_PATH` appended for subpath hosting.
  `app/robots.ts` generates `robots.txt` (allow all, disallow `/api/`,
  sitemap link); the old static `public/robots.txt` was removed because
  it conflicts with the generated route.

---

## Integration with the main Shafol website

This package is built to live inside the main Shafol site on Vercel as
`ventures/unseen-japan` in the Shafol repository, without touching the
main site's code. Two integration shapes:

1. **Own Vercel project, own domain/subdomain (simplest).** In Vercel,
   add a project from the Shafol repo with **Root Directory**
   `ventures/unseen-japan`. Leave `NEXT_PUBLIC_BASE_PATH` unset and set
   `NEXT_PUBLIC_SITE_URL` to this project's origin. On the main site,
   the Ventures listing links out to that origin (e.g. an "Unseen Japan"
   venture card pointing at the project URL, and its `/hub` for the
   Knowledge Hub).
2. **Subpath of the main site** (`https://<main-site>/ventures/unseen-japan`).
   Set `NEXT_PUBLIC_BASE_PATH=/ventures/unseen-japan` before building
   and `NEXT_PUBLIC_SITE_URL=https://<main-site>`; every internal link,
   API call, sitemap and robots URL is base-path aware. The main site
   (or its Vercel rewrites) must route `/ventures/unseen-japan/*` to
   this Next.js app — the base path alone does not merge two apps into
   one deployment. The Ventures section then links to
   `/ventures/unseen-japan/` (home), `/ventures/unseen-japan/hub`
   (Knowledge Hub) and `/ventures/unseen-japan/search`.

Environment variables for integration: `NEXT_PUBLIC_SITE_URL` (public
origin for sitemap/robots), `NEXT_PUBLIC_BASE_PATH` (subpath shape
only), plus the optional `DATABASE_URL`, `OPENAI_API_KEY`, `DATA_DIR`
and `NEXT_PUBLIC_SITE_NAME` from the table above. Rebuild after changing
any `NEXT_PUBLIC_*` value — they are baked in at build time.

---

## Data sources

- **Facts** (prefectures, capitals, regions, geography, food, sights) are
  curated from public reference material of the Wikipedia / JNTO
  (Japan National Tourism Organization) type. Always confirm practical
  details — opening hours, closures, access — with the venue before
  travelling.
- **Photos** come from [Wikimedia Commons](https://commons.wikimedia.org/)
  under their respective free licences. Every photo's author, source and
  licence is listed in `PHOTO-CREDITS.md`. Image hosts
  `commons.wikimedia.org` and `upload.wikimedia.org` are allow-listed in
  `next.config.mjs`.

## Images (Knowledge Hub)

1,118 real licensed photographs are wired into the site (all 919 place
heroes + 199 hub/food/itinerary/train/diary/home images, WebP quality 88,
max 1600px wide, 407.1 MB served total in `public/images/`). Master
originals stay in the owner's Google Drive archive; the website never
serves from Drive. Every place has a verified hero; surfaces without a
verified image (8 shop map-artwork slots, festival-calendar crop slot)
show the designed gradient fallback, never a wrong photo. Area/
representative images are captioned honestly (e.g. Kabukicho gate, not
the Godzilla Head; DiverCity exterior, not the Unicorn Gundam).

- Manifest: `src/data/images.json` — 1,150 entries (1,118 files + 32
  alias keys: 28 train routes sharing 21 service photos, diary article
  slugs), each with key, src, alt EN/BN, author, licence, attribution,
  source URL, dimensions. The `/credits` page lists every photograph
  once (1,118) with its licence; heroes carry a small credit caption.
- Pipeline: `python3 scripts/build-images.py` reads the staging
  `credits.json`, `wiring/exclusions.json` (7 visually rejected heroes
  whose duplicate sibling entry supplies the verified image) and
  `wiring/aliases.json`, then regenerates `public/images/` +
  `src/data/images.json` idempotently. Third-pass and replacement
  downloads drop in the same way: add rows to staging `credits.json`,
  rerun, rebuild.
- Count reconciliation: tracker Sheet 1,125 downloaded-verified rows =
  1,118 unique credits (Nozomi ×5 routes, Hayabusa ×4 routes and the two
  Bangla diary rows share service/article images in the Sheet), plus 8
  design-asset-needed shop slots and 1 missing festival-calendar slot =
  1,134 accounted.

---

## Known limits

- **Order enquiries, not checkout.** The map shop records an order enquiry
  through the API; there is no payment gateway, no card payment, and no
  automated fulfilment. Any follow-up happens outside the site.
- **Train times and fares are estimates.** Typical journey times and fares
  are planning guides, not a live timetable or fare feed. Check the
  operator for current schedules, disruptions and exact prices.
- **No app-store app.** "Install" means add-to-home-screen via the web app
  manifest.
- **Contact to be announced.** No public contact channel is published yet;
  do not rely on placeholder details if any appear during development.
- **Local JSON store is single-instance.** It suits development and small
  self-hosted deployments; use Postgres (`DATABASE_URL`) for durable,
  multi-instance or serverless hosting.

---

*Unseen Japan — a Shafol Ventures project.*

<!-- deploy trigger 2026-12-25 proper build -->
