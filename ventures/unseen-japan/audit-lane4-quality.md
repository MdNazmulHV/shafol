# Unseen Japan — Audit Lane 4: Build Quality

Read-only audit, 25 Dec 2026. Code: `~/workspace/unseen-japan-code/`
(Next 14.2.18, React 18.3.1, TypeScript 5, strict). No code edited, no full
build run (coordinator's job). Rendered-HTML evidence is from the existing
`.next` build of 25 Dec 03:38 UTC, which post-dates the page sources checked.

Scope counted: 103 `.ts`/`.tsx` files under `app/`, `components/`, `src/`;
32 `page.tsx` routes, 5 `layout.tsx`, 13 API routes, 1 stylesheet
(`app/globals.css`, 437 lines).

## Verdict

Code quality is high: type-clean under strict + unused checks, metadata on
every route, accessibility basics mostly engineered in (typed `alt`, labelled
controls, one `h1` per page, reduced-motion). No blockers found in this lane.
The real defects are metadata inheritance gaps (OG image missing on 11 routes,
home-page Twitter/OG inherited on most routes), an unlinked favicon/manifest,
no custom 404/error page, and a short list of accessibility refinements
(focus styles, modal focus, `lang` not following the Bangla toggle, two
contrast failures). Nothing here should fail the coordinator's build.

## 1. TypeScript / build quality

- `npx tsc --noEmit` — **pass, 0 errors** (~5 s).
- `npx tsc --noEmit --noUnusedLocals --noUnusedParameters` — **also 0 errors**,
  even though `tsconfig.json` does not enable those flags. No unused imports,
  locals or parameters anywhere.
- `strict: true`, `forceConsistentCasingInFileNames`, `isolatedModules`.
  No `any` (0 hits for `: any` / `as any`), no `@ts-ignore`/`@ts-expect-error`.
  Only 2 `eslint-disable` comments, both the deliberate raw-`<img>` optimizer
  bypass (`components/OptimizedImage.tsx:52`, `components/TravelMap.tsx:185`).
- **No ESLint at all**: no config file, no `eslint` dependency, no lint script
  in `package.json`. `next build` therefore does no lint pass; the
  `eslint-disable` comments are inert. Recommend adding `eslint` +
  `eslint-config-next` (incl. `jsx-a11y`) as a dev gate — several findings
  below are exactly what it catches.
- Broken imports: none (tsc + import-graph scan). External imports are only
  `react`, `next/*`, `node:*` — zero runtime dependencies beyond Next/React.
- Dead code (unreferenced by any import, not entrypoints): 3 files, 191 lines —
  `components/AppSection.tsx` (87), `components/TouristMap.tsx` (97),
  `src/data/index.ts` (7, barrel). Not shipped in bundles, but they drift:
  `AppSection` is the PWA-install UI for a manifest that is never linked (§3),
  and `TouristMap` duplicates the Knowledge Map's job. Delete or wire up.
- All 9 dynamic page routes (`places/[id]`, `regions`, `prefectures`,
  `explore/[category]`, `stations/[station]`, `seasons`, `itineraries/[slug]`,
  `blog/[slug]`, `credits/[page]`) have `generateStaticParams` + `notFound()`
  on unknown params. Invalid-place metadata returns a "Place not found" title.
- Client/server boundary is clean: client components import only `type`s from
  `src/lib/images.ts`; the 1.2 MB `knowledge.json` / 584 KB `images.json` never
  enter a client bundle (SearchBox/KnowledgeMap go through `/api/places`).

### next.config.mjs

Good: `reactStrictMode`, `poweredByHeader: false`, `compress`, optional
`basePath`/`assetPrefix` from `NEXT_PUBLIC_BASE_PATH`, image optimizer tuned
(AVIF/WebP, deviceSizes 360–1600, `minimumCacheTTL` 1 year), `remotePatterns`
locked to the two Wikimedia hosts, long-but-revalidating cache header for
`/images/*`. No `ignoreBuildErrors`/`ignoreDuringBuilds` escape hatches.

Gaps / verify:
- No security headers (no `X-Content-Type-Options`, `Referrer-Policy`,
  frame protection, HSTS, CSP). Only the image `Cache-Control` is set.
  Low risk for a content site, cheap to add in the same `headers()` block.
- Verify in subpath deployment (`/ventures/unseen-japan`) that the
  `/images/:path*` header rule still matches under `basePath` — header
  `source` patterns are a known basePath footgun; robots/sitemap/canonicals
  handle the base manually and correctly, this one is untested by code reading.
- `.env.example` is stale: it documents `DATABASE_URL` and
  `NEXT_PUBLIC_SITE_NAME`, which no code reads, and omits the KV/Upstash
  variables the store actually uses. Misleads whoever deploys next.

## 2. Metadata per route (title / description / canonical / OG)

**32/32 routes** resolve a title, description and canonical — via their own
`metadata`/`generateMetadata` (23), a section `layout.tsx` (diary, food,
guide, knowledge-map), the root layout (home), or aliasing the category page
(anime → `/explore/anime-manga`, festivals → `/explore/festival`, samurai →
`/explore/samurai-history`, canonical correctly pointing at the explore URL,
verified in rendered HTML). `metadataBase` is set from
`NEXT_PUBLIC_SITE_URL`; canonicals render absolute. `/search` and `/saved`
are `robots: noindex, follow` with canonicals consolidated — correct.
`app/robots.ts` + `app/sitemap.ts` exist and are base-path aware.

Defects are all in social-card inheritance (confirmed in rendered `.next` HTML):

1. **OG image absent on 11 routes** that define `openGraph` without `images`:
   about, blog, credits, diary, food, guide, map, map-bundles, plan, quiz,
   train. Next does not backfill `og:image` from the root layout once a route
   defines its own `openGraph` (e.g. `map.html` has og:title/description/url
   but no og:image). Shares of these pages get no preview image. Fix: add
   `images: ogImages(...)` like the 18 routes that already do it correctly,
   or drop the per-route `openGraph` block so the root one (with image)
   inherits whole.
2. **3 routes inherit the home OG wholesale** (no own `openGraph`): saved,
   search, credits/[page]. Rendered `saved.html` carries the home og:title,
   og:description and `og:url` = site root. Saved/search are noindex so impact
   is small; credits/[page] is indexable and shares as the home page.
3. **Twitter card is the home page's on 29/32 routes.** Only home,
   `places/[id]` and knowledge-map define `twitter`; everything else inherits
   root `twitter:title/description/image` (verified on hub and map HTML), so
   X/Twitter shares show the generic home card even where og: is page-specific.
   Fix once in a shared metadata helper rather than per page.
4. No `viewport`/`themeColor` export — Next emits the default viewport meta
   (present in HTML), but there is no `theme-color` despite the manifest
   declaring one. Minor.

Place count is consistent: data holds 917 places and all copy/metadata say
917 (25 references, 0 stale 919s).

## 3. Missing site furniture

- `public/favicon.svg` and `public/manifest.webmanifest` exist but **nothing
  links them**: no `icons`/`manifest` in root metadata, no `<link>` in the
  rendered head. Browsers will request `/favicon.ico` (absent) and the PWA
  manifest is undiscoverable — install prompt (`AppSection`, itself dead
  code) can never fire. One-line fix in root metadata:
  `icons: { icon: '/favicon.svg' }`, `manifest: '/manifest.webmanifest'`
  (base-path aware).
- No `app/not-found.tsx`, `error.tsx` or `loading.tsx`: unknown URLs get
  Next's default unbranded 404 (verified in `_not-found.html`: "404: This
  page could not be found." with no nav, no way back into the hub). For a
  917-page site that will collect stale links, a branded not-found with
  search/hub links is worth it. `error.tsx` absence means a render crash
  shows the default error screen.

## 4. Accessibility (code-level)

Strong basics, counted:
- Images: 37 image components (26 `SiteImage`, 9 `OptimizedImage`, 2 raw
  `<img>`), **0 missing `alt`** — `alt` is a required prop in both wrappers'
  types, so this cannot regress silently. Decorative images use `alt=""` +
  `aria-hidden`. Fallback tiles expose `role="img"` + `aria-label`.
- Controls: 92 `<button>`s, all with text or `aria-label` (icon buttons
  included: close, zoom, footer dots). 21 inputs / 5 selects / 2 textareas:
  every visible field has a `<label htmlFor>` or `aria-label` (exceptions are
  2 hidden inputs and the hidden file input driven by a labelled button).
  `aria-label` ×61, `aria-pressed` ×9, `aria-live` ×4, `aria-expanded`,
  `aria-current`, breadcrumb `nav`, labelled `nav` landmarks, `<main>` on
  every route shell, `role="dialog"`/`alert`/`status`/`listbox`+`option`
  where appropriate. `target="_blank"` links (7) all carry `rel="noreferrer"`.
- Headings: exactly **1 `h1` per page** in all sampled rendered pages
  (index, hub, map, about, quiz, saved, credits, blog, a place page);
  sequence runs 1→2→3 with no skips. Hub pages get the `h1` from `HubHero`.
- `prefers-reduced-motion` honoured in 3 CSS blocks (kills animation,
  transitions, smooth scroll, hero/footer motion; footer rotation also checks
  it in JS). Knowledge Map SVG pins/clusters are `role="button"`,
  `tabIndex={0}`, `aria-label`led, Enter-operable.
- Contrast (computed): body ink 14.4:1, muted 5.4–5.8:1, tag text 4.9:1,
  dark-section text 8.8:1, gold/sakura on indigo 7.1/9.0:1 — all pass AA.

Issues, in priority order:
1. **No visible focus style for links/buttons/chips.** `globals.css` defines
   `:focus` only for `.field` inputs and `:focus-visible` only for footer-art
   dots. Everything else relies on the browser default outline, which the
   pill buttons/chips largely swallow visually. Add one global
   `:focus-visible` rule (e.g. 3px sakura/vermilion outline + offset).
   This is the single biggest keyboard-usability gap.
2. **`<html lang="en">` never follows the Bangla toggle.** Pages with the
   EN/বাংলা switch (home, guide, food, diary, knowledge-map) re-render in
   Bangla but `document.documentElement.lang` is never set, so screen readers
   pronounce Bangla with English rules. Also no `lang="ja"` on Japanese names.
   Fix: effect in the toggle pages setting `document.documentElement.lang`.
3. **Modal has no focus management** (`components/shared.tsx` `Modal`, used
   for profile + diary/place dialogs; Shop cart drawer similar): no initial
   focus, no trap, no focus return on close. Escape-to-close and
   `aria-modal` are present. Keyboard users tab into the page behind it.
4. **Two contrast failures for small text:** eyebrow vermilion `#d94f2b` on
   washi = 3.82:1 (0.72rem bold uppercase — needs 4.5:1; `--vermilion-dark`
   would pass), and white on vermilion `.btn` = 4.11:1 (0.95rem bold — not
   "large text", needs 4.5:1). Darkening the button background to
   `--vermilion-dark` (#b83a1c, 5.74:1 with white) fixes the main CTA.
5. Minor: no skip-to-content link (nav has 14 links on home-family pages);
   language toggle buttons lack `aria-pressed`; map pins respond to Enter but
   not Space; card image links use `tabIndex={-1}` yet stay in the
   accessibility tree duplicating the heading link's name (PlaceCard and 8
   similar card patterns) — add `aria-hidden` there or drop the `aria-label`;
   `/search` auto-focuses its input on load (`autoFocus={!q}`), which moves
   screen-reader/keyboard users past the page head without warning.

## 5. Console-error / hydration risks

Low overall. Patterns are disciplined:
- `window`/`document`/`localStorage`/`navigator` (29 references) are all
  inside effects or event handlers — none in render. localStorage state
  (saved places, plan, visited) initialises empty/false and hydrates in
  `useEffect`, so SSR and first client render agree.
- No `suppressHydrationWarning` anywhere; `dangerouslySetInnerHTML` ×13 is
  JSON-LD only, through a `jsonLdScript` escaper.
- List keys: 176 `.map()` calls, 113 `key=` — no missing-key suspects; the
  5 index-as-key uses are static paragraph/polygon/leaderboard lists.
- No invalid DOM nesting or React-attribute typos found (`class=`, `for=`,
  etc.: 0). Only 2 `console.*` calls in the whole app, both deliberate
  `console.error` surfacing API failures in `components/shared.tsx`.
- `Math.random` (quiz shuffle) runs in handlers, not render. Locale
  formatting pins `'en-US'` everywhere, so no server/client number mismatch.

Residual risks (edge-of-boundary only):
- `components/Footer.tsx:54,174` reads `new Date()` in render (seasonal art
  index + copyright year) in a client component that is also SSR'd. Server
  and browser disagreeing across a quarter/year boundary (or timezone) would
  produce a hydration mismatch warning and a flash of the other season's art.
  Move the start index into state set in an effect, like the rest of the app.
- Diary season/day picks are effect-only — safe. SearchBox dropdown is a
  `listbox` whose `option`s are links; functional, but arrow-key behaviour
  plus focus staying in the input is a pattern screen readers handle
  unevenly. Watch, don't block.

## 6. Placeholder / forbidden wording

- TODO/FIXME/HACK/XXX/lorem/coming-soon/under-construction/dummy/example.com
  in `app/`, `components/`, `src/`, `scripts/`: **0 hits**.
- **"AI Assistant": 0. "demo": 0** (word-boundary, all app/components/src).
  The guide is "Unseen Guide" everywhere visible (16 references incl. Bangla
  আনসিন গাইড); the only `ai` identifiers are internal variable names in
  `src/lib/assistant.ts`. No booking/official/partner claims; the two
  "booking" hits are "verify live details before booking" disclaimers.
- One latent copy leak: `components/hub/CreditsView.tsx:98` fallback text
  names the internal path `src/data/images.json` to visitors if the manifest
  is ever empty. It is not empty now; reword before it can ever show.
- Form `placeholder=` attributes (13) are all real input hints, fine.

## Fix list (priority order, for the coordinator)

1. Global `:focus-visible` style; modal focus trap/return; `lang` follows
   Bangla toggle. (A11y, small diffs)
2. OG images on the 11 routes missing them; own OG on credits/[page];
   per-page Twitter cards via a shared helper. (Share previews)
3. Link favicon + manifest in root metadata; branded `not-found.tsx`.
4. Eyebrow/button contrast darkening; skip link; `aria-pressed` on language
   toggle; Space key on map pins.
5. Footer `new Date()` out of render. Security headers in `next.config.mjs`.
6. Delete or wire the 3 dead files; refresh `.env.example`; add ESLint +
   jsx-a11y as a gate so this lane stays clean.
