import React from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import type { Metadata } from 'next';
import SearchBox from '@/components/SearchBox';
import Footer from '@/components/Footer';
import { CATEGORY_COLORS, knowledgeFacets, queryPlaces } from '@/src/data/knowledge';
import { firstImage, ogImages, placeImage } from '@/src/lib/images';
import SiteImage, { imageAltText, imageCreditText } from '@/components/SiteImage';

/**
 * /search — server-rendered search over the 917-place knowledge base.
 *
 * Reads ?q= (name / Japanese / prefecture / station / food) plus optional
 * region, prefecture, category and season filters via queryPlaces, so
 * results are crawlable and work without JavaScript. The instant-search
 * SearchBox at the top queries /api/places from the client instead; the
 * dataset itself never ships in the client bundle.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const PAGE_SIZE = 24;

/** Same link set as the hub shell nav, so search is not a dead end. */
const NAV_LINKS: Array<[string, string]> = [
  ['/', 'Home'], ['/map', 'Travel Map'], ['/guide', 'Prefectures'],
  ['/plan', 'Trip Planner'], ['/train', 'Trains'],
  ['/knowledge-map', 'Knowledge Map'], ['/hub', 'Knowledge Hub'],
  ['/food', 'Food'], ['/quiz', 'Quiz'], ['/map-bundles', 'Map Shop'],
  ['/diary', 'Diary'], ['/blog', 'Blog'], ['/famous', 'Famous'],
  ['/search', 'Search'], ['/saved', 'Saved'], ['/about', 'About'],
];

const POPULAR = [
  'Kyoto', 'onsen', 'ramen', 'Mt. Fuji', 'hidden island', 'anime',
  'Hokkaido snow', 'castle', 'Nishiki Market', 'Okinawa',
];

type SearchParams = Record<string, string | string[] | undefined>;

const one = (params: SearchParams, key: string): string => {
  const value = params[key];
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? '';
};

export function generateMetadata({ searchParams }: { searchParams: SearchParams }): Metadata {
  const q = one(searchParams, 'q');
  return {
    title: q
      ? `“${q}” — Search the Knowledge Hub | Unseen Japan`
      : 'Search the Knowledge Hub | Unseen Japan',
    description:
      'Search 917 places across all 47 prefectures of Japan by name, Japanese name, prefecture, station or food — stories, hidden tips, nearest stations and what to eat nearby.',
    // Query/filter variants consolidate to the bare search page, and
    // search-results pages stay out of the index.
    alternates: { canonical: `${BASE}/search` },
    robots: { index: false, follow: true },
    openGraph: {
      title: 'Search the Knowledge Hub | Unseen Japan',
      description: 'Search 917 places across all 47 prefectures of Japan by name, prefecture, station or food.',
      url: `${BASE}/search`,
      type: 'website',
      siteName: 'Unseen Japan',
      images: ogImages(firstImage(['hub:search-hero', 'hub:hub-index-hero', 'hub:home-hero'])),
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Search the Knowledge Hub | Unseen Japan',
      description: 'Search 917 places across all 47 prefectures of Japan by name, prefecture, station or food.',
      images: ogImages(firstImage(['hub:search-hero', 'hub:hub-index-hero', 'hub:home-hero']))
        ?.map((image) => image.url),
    },
  };
}

/** Build a /search href preserving the current query + filters. */
function searchHref(current: Record<string, string>, patch: Record<string, string>): string {
  const merged = { ...current, ...patch };
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(merged)) {
    if (value) params.set(key, value);
  }
  const qs = params.toString();
  return `${BASE}/search${qs ? `?${qs}` : ''}`;
}

export default function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const facets = knowledgeFacets();
  const headerImage = firstImage(['hub:search-hero', 'hub:hub-index-hero', 'hub:home-hero']);
  const headerCredit = headerImage ? imageCreditText(headerImage) : '';

  const q = one(searchParams, 'q').slice(0, 120);
  // Only accept filter values that exist in the dataset.
  const region = facets.regionList.includes(one(searchParams, 'region') as never)
    ? one(searchParams, 'region') : '';
  const prefecture = facets.prefectures.includes(one(searchParams, 'prefecture') as never)
    ? one(searchParams, 'prefecture') : '';
  const category = facets.categories.includes(one(searchParams, 'category') as never)
    ? one(searchParams, 'category') : '';
  const season = facets.seasons.includes(one(searchParams, 'season').toLowerCase() as never)
    ? one(searchParams, 'season').toLowerCase() : '';
  const offset = Math.max(0, Math.floor(Number(one(searchParams, 'offset'))) || 0);

  const { total, results } = queryPlaces({
    q: q || undefined,
    region: region || undefined,
    prefecture: prefecture || undefined,
    category: category || undefined,
    season: season || undefined,
    limit: PAGE_SIZE,
    offset,
  });

  const current: Record<string, string> = { q, region, prefecture, category, season };
  const activeFilters = [region, prefecture, category, season].filter(Boolean);
  const hasQuery = Boolean(q || activeFilters.length);

  const chipRow = (
    label: string,
    key: 'region' | 'category' | 'season',
    values: readonly string[],
    counts: Record<string, number>,
  ) => (
    <div style={{ marginTop: 14 }}>
      <p className="lbl" style={{ marginBottom: 8 }}>{label}</p>
      <div className="chip-row" role="group" aria-label={label}>
        <a className={`chip ${!current[key] ? 'on' : ''}`} href={searchHref(current, { [key]: '', offset: '' })}>
          All
        </a>
        {values.map((value) => (
          <a
            key={value}
            className={`chip ${current[key] === value ? 'on' : ''}`}
            href={searchHref(current, { [key]: current[key] === value ? '' : value, offset: '' })}
            aria-pressed={current[key] === value}
          >
            {key === 'category' && (
              <span
                className="km-dot"
                style={{ background: CATEGORY_COLORS[value as keyof typeof CATEGORY_COLORS] }}
                aria-hidden="true"
              />
            )}
            {value} <span className="muted">({(counts[value] ?? 0).toLocaleString('en-US')})</span>
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <main>
      <nav className="nav" aria-label="Search">
        <a className="logo" href={`${BASE}/`} aria-label="Unseen Japan home">
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <span className="logo-name">Unseen Japan</span><br />
            <span className="logo-sub">by Shafol Ventures</span>
          </span>
        </a>
        <div className="nav-links" style={{ marginLeft: 'auto' }}>
          {NAV_LINKS.map(([path, label]) => (
            <a key={path} href={`${BASE}${path}`}>{label}</a>
          ))}
        </div>
        {/* Mobile menu (≤960px, where .nav-links is hidden). */}
        <details className="nav-menu">
          <summary aria-label="Open menu">
            <span aria-hidden="true">☰</span> Menu
          </summary>
          <div className="nav-menu-panel">
            {NAV_LINKS.map(([path, label]) => (
              <a key={path} href={`${BASE}${path}`}>{label}</a>
            ))}
          </div>
        </details>
      </nav>

      <header className={`km-page-head${headerImage ? ' has-img' : ''}`}>
        {headerImage ? (
          <OptimizedImage
            className="hub-hero-img"
            src={headerImage.src.startsWith('/') ? headerImage.src : headerImage.url}
            alt={imageAltText(headerImage, 'en', 'Search Japan')}
            sizes="100vw"
            eager
            width={headerImage.width}
            height={headerImage.height}
          />
        ) : null}
        <div className="wrap">
          <p className="eyebrow" style={{ color: '#ffd9a0' }}>
            Knowledge Hub · {facets.total.toLocaleString('en-US')} places
          </p>
          <h1>Search Japan, pin by pin</h1>
          <p style={{ marginBottom: 24 }}>
            Search by place name, Japanese name, prefecture, station or the food
            nearby — every result opens its full story in the Knowledge Hub.
          </p>
          <SearchBox initialQuery={q} autoFocus={!q} />
        </div>
        {headerImage && headerCredit ? (
          <p className="img-credit">
            Photo:{' '}
            {headerImage.sourceUrl ? (
              <a href={headerImage.sourceUrl} target="_blank" rel="noreferrer">{headerCredit}</a>
            ) : headerCredit}
          </p>
        ) : null}
      </header>

      <section className="section section-alt" style={{ paddingTop: 44 }}>
        <div className="wrap">
          {/* Plain GET form: filters + query survive without JavaScript. */}
          <form className="panel km-filters" action={`${BASE}/search`} method="get" role="search">
            <div className="km-filter-grid">
              <div className="grow">
                <label className="lbl" htmlFor="search-q">Search places, stations, food…</label>
                <input
                  id="search-q"
                  className="field"
                  type="search"
                  name="q"
                  defaultValue={q}
                  placeholder="e.g. Kyoto, 京都, ramen, onsen…"
                />
              </div>
              <div>
                <label className="lbl" htmlFor="search-prefecture">Prefecture (47)</label>
                <select id="search-prefecture" className="field" name="prefecture" defaultValue={prefecture}>
                  <option value="">All prefectures</option>
                  {facets.prefectures.map((p) => (
                    <option key={p} value={p}>
                      {p} ({(facets.prefectureCounts[p] ?? 0).toLocaleString('en-US')})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="lbl" htmlFor="search-region">Region</label>
                <select id="search-region" className="field" name="region" defaultValue={region}>
                  <option value="">All regions</option>
                  {facets.regionList.map((r) => (
                    <option key={r} value={r}>
                      {r} ({(facets.regionCounts[r] ?? 0).toLocaleString('en-US')})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {category && <input type="hidden" name="category" value={category} />}
            {season && <input type="hidden" name="season" value={season} />}
            <div className="km-filter-foot">
              <p className="small muted" aria-live="polite">
                {hasQuery
                  ? <><b>{total.toLocaleString('en-US')}</b> place{total === 1 ? '' : 's'} match
                      {q ? <> “<b>{q}</b>”</> : ''}
                      {activeFilters.length ? <> · {activeFilters.join(' · ')}</> : ''}</>
                  : <>Browsing all <b>{facets.total.toLocaleString('en-US')}</b> places — search or filter to narrow down.</>}
              </p>
              <span style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {hasQuery && (
                  <a className="btn btn-sm btn-ghost" href={`${BASE}/search`}>Clear all</a>
                )}
                <button className="btn btn-sm" type="submit">Search</button>
              </span>
            </div>
            {chipRow('Category', 'category', facets.categories, facets.categoryCounts)}
            {chipRow('Season', 'season', facets.seasons, facets.seasonCounts)}
          </form>

          {results.length > 0 ? (
            <>
              <div className="grid grid-4">
                {results.map((p) => (
                  <a key={p.id} className="card km-card" href={`${BASE}/places/${p.id}`}>
                    <SiteImage
                      image={placeImage(p.id)}
                      alt={p.name}
                      fallbackLabel={p.japanese || p.name}
                    />
                    <span className="km-card-main" style={{ cursor: 'pointer' }}>
                      <span className="km-card-top">
                        <span
                          className="km-dot"
                          style={{ background: CATEGORY_COLORS[p.categories[0] ?? 'Famous'] }}
                          aria-hidden="true"
                        />
                        {p.categories[0] && <span className="tag">{p.categories[0]}</span>}
                        <span className="tag tag-indigo">{p.prefecture}</span>
                      </span>
                      <b className="km-card-name">{p.name}</b>
                      {p.japanese && <span className="muted small">{p.japanese} · {p.type}</span>}
                      <span className="small muted km-card-why">{p.whyFamous}</span>
                      <span className="small muted">
                        🚉 {p.stationHub} · 🕐 {p.timeNeeded}
                      </span>
                      <span className="small" style={{ fontWeight: 700, color: 'var(--vermilion-dark)' }}>
                        Full story →
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 34, flexWrap: 'wrap' }}>
                {offset > 0 && (
                  <a
                    className="btn btn-ghost"
                    href={searchHref(current, { offset: String(Math.max(0, offset - PAGE_SIZE)) })}
                  >
                    ← Previous {PAGE_SIZE}
                  </a>
                )}
                {offset + results.length < total && (
                  <a
                    className="btn btn-ghost"
                    href={searchHref(current, { offset: String(offset + PAGE_SIZE) })}
                  >
                    Show more ({(total - offset - results.length).toLocaleString('en-US')} left) →
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="empty">
              <h3 style={{ marginBottom: 8 }}>
                No places match{q ? <> “{q}”</> : ' those filters'}
              </h3>
              <p className="small" style={{ marginBottom: 18 }}>
                Try a prefecture (Kyoto, Hokkaido), a station, a food (ramen, matcha),
                or one of these popular searches:
              </p>
              <div className="chip-row" style={{ justifyContent: 'center' }}>
                {POPULAR.map((term) => (
                  <a key={term} className="chip" href={searchHref({ q: '', region: '', prefecture: '', category: '', season: '' }, { q: term })}>
                    {term}
                  </a>
                ))}
              </div>
              <p className="small" style={{ marginTop: 20 }}>
                Or browse the <a href={`${BASE}/hub`} style={{ fontWeight: 700, color: 'var(--vermilion-dark)' }}>Knowledge Hub</a>{' '}
                and the <a href={`${BASE}/knowledge-map`} style={{ fontWeight: 700, color: 'var(--vermilion-dark)' }}>Knowledge Map</a>.
              </p>
            </div>
          )}

          {!hasQuery && (
            <div style={{ marginTop: 30 }}>
              <p className="lbl" style={{ marginBottom: 8 }}>Popular searches</p>
              <div className="chip-row">
                {POPULAR.map((term) => (
                  <a key={term} className="chip" href={searchHref(current, { q: term, offset: '' })}>
                    {term}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer lang="en" />
    </main>
  );
}
