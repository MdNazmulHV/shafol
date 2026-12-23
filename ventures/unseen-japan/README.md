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
| 04 | Tourist map | Points of interest across Japan — sights, nature, food and culture — browsable by area and category. |
| 05 | Foods | Regional dishes and food culture by prefecture/area. |
| 06 | Quizzes | Short Japan knowledge quizzes with scoring. |
| 07 | Map shop | Browse map-related products and place an order enquiry (see [Known limits](#known-limits)). |
| 08 | Travel diary | Keep a personal diary of trips and places, saved through the backend API. |

Plus:

- **AI assistant** — an in-site assistant for Japan travel questions
  (enabled when `OPENAI_API_KEY` is set; the site runs without it).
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

The smoke test (`scripts/smoke.mjs`) checks `GET /`, `/api/health`,
`/api/visited` and `/api/trips`, and exits non-zero if any check fails.
If the site is deployed under a base path (route B below), include it in
`BASE_URL`, e.g. `BASE_URL=https://example.com/ventures/unseen-japan npm test`.

Environment variables are all optional. Copy `.env.example` to `.env.local`
and fill in only what you need:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | Optional Supabase/Postgres connection string. Empty = local JSON store. |
| `OPENAI_API_KEY` | Optional. Enables the AI assistant route. |
| `DATA_DIR` | Optional. Directory for the local JSON store (default `.data/`). |
| `NEXT_PUBLIC_SITE_NAME` | Public site name (default `Unseen Japan`). |
| `NEXT_PUBLIC_BASE_PATH` | Optional subpath for subfolder hosting, e.g. `/ventures/unseen-japan`. Empty = domain root. |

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
│   ├── manifest.webmanifest  # Add-to-home-screen web app manifest
│   └── robots.txt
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
| `GET/POST /api/trips` | List and save planned trips. |
| `/api/diary` | Travel diary entries. |
| `/api/orders` | Map-shop order enquiries (enquiry only — see Known limits). |
| `/api/assistant` | AI assistant (requires `OPENAI_API_KEY`). |

Exact request/response shapes are defined by the route handlers in
`app/api/`.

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
