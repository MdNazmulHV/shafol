import React from 'react';
import type { Metadata } from 'next';
import { CATEGORY_COLORS } from '@/src/data/knowledge-shared';
import { KNOWLEDGE_PLACES, knowledgeFacets } from '@/src/data/knowledge';
import {
  ALL_CATEGORIES, ALL_PREFECTURES, ALL_REGIONS, ALL_SEASONS, BASE, TOTAL_PLACES,
  categoryUrl, festivalHighlights, foodHighlights, hiddenPicks,
  hubUrl, itinerariesUrl, itineraryUrl, jsonLdScript, knowledgeMapUrl,
  placesInCategory, placesInRegion, placesInSeason, plannerUrl, prefectureUrl,
  prefecturesInRegion, regionUrl, savedUrl, searchUrl, seasonHighlights,
  seasonLabel, seasonUrl, stationHubs, stationUrl, stationsUrl, topPlaces,
  type Crumb,
} from '@/src/lib/hub';
import { ITINERARIES } from '@/src/lib/itineraries';
import { CATEGORY_COPY, REGION_COPY, SEASON_COPY } from '@/components/hub/copy';
import {
  categoryHeroImage, firstImage, hubIndexImage, itineraryCoverImage,
  ogImages, regionHeroImage, seasonHeroImage, type SiteImage as SiteImageData,
} from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import PlaceGrid from '@/components/hub/PlaceGrid';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: `Knowledge Hub — ${TOTAL_PLACES} places across 47 prefectures | Unseen Japan`,
  description:
    'The complete Unseen Japan Knowledge Hub: every place, region, '
    + 'prefecture, category, station hub, season and ready itinerary — '
    + 'with stories, hidden tips, nearest stations and food nearby.',
  alternates: { canonical: hubUrl() },
  openGraph: {
    title: 'Knowledge Hub | Unseen Japan',
    description: `${TOTAL_PLACES} places, 47 prefectures, 13 ways to explore Japan.`,
    url: hubUrl(),
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(hubIndexImage()),
  },
};

export default function HubPage() {
  const facets = knowledgeFacets();
  const hubs = stationHubs();
  const crumbs: Crumb[] = [{ label: 'Knowledge Hub' }];

  const jsonLd = {
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Unseen Japan Knowledge Hub',
        url: hubUrl(),
        description:
          `${TOTAL_PLACES} places across 47 prefectures, 9 regions, `
          + '13 categories, station hubs, seasons and ready itineraries.',
        hasPart: [
          { '@type': 'WebPage', name: 'Knowledge Map', url: knowledgeMapUrl() },
          { '@type': 'WebPage', name: 'Station hubs', url: stationsUrl() },
          { '@type': 'WebPage', name: 'Itineraries', url: itinerariesUrl() },
          { '@type': 'WebPage', name: 'Search', url: searchUrl() },
          ...ALL_REGIONS.map((region) => ({
            '@type': 'WebPage', name: region, url: regionUrl(region),
          })),
          ...ALL_CATEGORIES.map((category) => ({
            '@type': 'WebPage',
            name: `${category} places`,
            url: categoryUrl(category),
          })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [{
          '@type': 'ListItem', position: 1, name: 'Knowledge Hub', item: hubUrl(),
        }],
      },
    ],
  };

  const doors: Array<[string, string, string, SiteImageData | null]> = [
    ['🗺️ Knowledge Map', 'Every pin on one map — filter, tap, build your itinerary.', knowledgeMapUrl(),
      firstImage(['hub:knowledge-map-hero', 'hub:hub-index-hero'])],
    ['🚉 Station Hubs', `${hubs.length} hubs with 3+ places: sightseeing from the platform.`, stationsUrl(),
      firstImage(['hub:stations-index-hero', 'hub:category-station-hero'])],
    ['🧭 Itineraries', `${ITINERARIES.length} ready routes, one tap to your plan.`, itinerariesUrl(),
      firstImage(['hub:itineraries-index-hero', 'hub:itinerary-golden-route-cover'])],
    ['🔎 Search', 'Find any place, prefecture, station or dish by name.', searchUrl(),
      firstImage(['hub:search-hero', 'hub:hub-index-hero', 'hub:home-hero'])],
    ['★ Saved & Visited', 'Your starred places, itinerary and prefecture stamps.', savedUrl(),
      firstImage(['hub:saved-hero', 'hub:hub-index-hero', 'hub:home-hero'])],
    ['✿ Unseen Guide', 'Ask the Unseen Guide on the prefecture guide page to shape a route around you.', `${BASE}/guide`,
      firstImage(['hub:home-hero', 'hub:hub-index-hero'])],
  ];

  return (
    <HubShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <HubHero
        eyebrow="Pin by pin · story by story"
        title="Knowledge Hub"
        sub={`All of Unseen Japan in one place: ${TOTAL_PLACES} places with stories, hidden tips, nearest stations and food nearby — organised by region, prefecture, category, station and season, with ready itineraries to tie them together.`}
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="Knowledge Hub — places across Japan"
      >
        <div className="hub-hero-actions">
          <a className="btn btn-sm" href={searchUrl()}>🔎 Search places</a>
          <a className="btn btn-sm btn-light" href={knowledgeMapUrl()}>
            Open the Knowledge Map
          </a>
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={itinerariesUrl()}>
            Ready itineraries
          </a>
        </div>
      </HubHero>

      <StatBand
        items={[
          { value: String(TOTAL_PLACES), label: 'Places' },
          { value: '47', label: 'Prefectures' },
          { value: String(ALL_REGIONS.length), label: 'Regions' },
          { value: String(ALL_CATEGORIES.length), label: 'Categories' },
          { value: String(hubs.length), label: 'Station hubs' },
          { value: String(ITINERARIES.length), label: 'Itineraries' },
        ]}
      />

      <HubSection
        no="01"
        eyebrow="Ways in"
        title="Start anywhere"
        sub="Map, stations, routes, search, your saved places — and the Unseen Guide when you want a route shaped around you."
      >
        <div className="grid grid-3">
          {doors.map(([title, text, href, image]) => (
            <article className="card km-card hub-place-card" key={title}>
              {image ? (
                <a href={href} aria-label={title} tabIndex={-1}>
                  <SiteImage image={image} alt={title} />
                </a>
              ) : null}
              <div className="km-card-main hub-card-main">
                <h3 className="km-card-name"><a href={href}>{title}</a></h3>
                <p className="small">{text}</p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={href}>Open →</a>
              </div>
            </article>
          ))}
        </div>
        <div className="chip-row" style={{ marginTop: 22 }} aria-label="Thematic doors">
          <a className="chip" href={`${BASE}/anime`}>
            🎌 Anime &amp; Manga · {placesInCategory('Anime/Manga').length} places
          </a>
          <a className="chip" href={`${BASE}/festivals`}>
            🏮 Festivals · {placesInCategory('Festival').length} places
          </a>
          <a className="chip" href={`${BASE}/samurai`}>
            ⚔️ Samurai &amp; History · {placesInCategory('Samurai/History').length} places
          </a>
          <a className="chip" href={`${BASE}/practical`}>
            🧭 Practical Guides · {placesInRegion('Nationwide').length} guides
          </a>
          <a className="chip" href={`${BASE}/explore`}>Explore all categories →</a>
          <a className="chip" href={`${BASE}/places`}>All {TOTAL_PLACES} places →</a>
        </div>
        <div className="panel hub-search-card">
          <div>
            <h3>Looking for somewhere specific?</h3>
            <p className="muted">
              Search {TOTAL_PLACES} places by name, Japanese name, prefecture,
              station hub or dish.
            </p>
          </div>
          <a className="btn" href={searchUrl()}>Search the Knowledge Hub</a>
        </div>
      </HubSection>

      <HubSection
        no="02"
        eyebrow="Geography"
        title="Regions of Japan"
        sub="Eight geographic regions plus the nationwide guides that belong everywhere."
        id="regions"
        alt
      >
        <div className="grid grid-3">
          {ALL_REGIONS.map((region) => (
            <article className="card km-card hub-place-card" key={region}>
              <a href={regionUrl(region)} aria-label={region} tabIndex={-1}>
                <SiteImage
                  image={regionHeroImage(region)}
                  alt={region}
                  fallbackLabel={region}
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag">
                    {facets.regionCounts[region] ?? 0} places
                  </span>
                  {prefecturesInRegion(region).length > 0 ? (
                    <span className="tag tag-indigo">
                      {prefecturesInRegion(region).length} prefectures
                    </span>
                  ) : null}
                </div>
                <h3 className="km-card-name">
                  <a href={regionUrl(region)}>{region}</a>
                </h3>
                <p className="small km-card-why">{REGION_COPY[region]}</p>
                <p className="small muted">
                  Top: {topPlaces(placesInRegion(region), 3)
                    .map((p) => p.name).join(' · ')}
                </p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={regionUrl(region)}>
                  Explore {region} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </HubSection>

      <HubSection
        no="03"
        eyebrow="47 prefectures"
        title="Every prefecture"
        sub="Grouped by region, with the number of places waiting in each."
        id="prefectures"
      >
        <div className="hub-link-index">
          {ALL_REGIONS.filter((r) => r !== 'Nationwide').map((region) => (
            <div className="panel hub-link-group" key={region}>
              <h3>
                <a className="hub-inline-link" href={regionUrl(region)}>{region}</a>
              </h3>
              <ul>
                {prefecturesInRegion(region).map(({ prefecture, count }) => (
                  <li key={prefecture}>
                    <a href={prefectureUrl(prefecture)}>{prefecture}</a>
                    <span className="muted small"> · {count} places</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="muted small" style={{ marginTop: 14 }}>
          {ALL_PREFECTURES.length} prefectures, each with its own guide,
          top places, hidden picks and complete place index.
        </p>
      </HubSection>

      <HubSection
        no="04"
        eyebrow="Explore"
        title="Thirteen ways to see Japan"
        sub="Food, festivals, anime, samurai, islands, onsen and the hidden Japan this site is named for."
        id="explore"
        alt
      >
        <div className="grid grid-4">
          {ALL_CATEGORIES.map((category) => (
            <article className="card km-card hub-place-card" key={category}>
              <a href={categoryUrl(category)} aria-label={category} tabIndex={-1}>
                <SiteImage
                  image={categoryHeroImage(category)}
                  alt={`${category} Japan`}
                  fallbackLabel={category}
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag">
                    <span
                      className="km-dot"
                      style={{ background: CATEGORY_COLORS[category] }}
                      aria-hidden="true"
                    />{' '}
                    {facets.categoryCounts[category] ?? 0} places
                  </span>
                </div>
                <h3 className="km-card-name">
                  <a href={categoryUrl(category)}>{category}</a>
                </h3>
                <p className="small km-card-why">{CATEGORY_COPY[category]}</p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={categoryUrl(category)}>
                  Explore →
                </a>
              </div>
            </article>
          ))}
        </div>
      </HubSection>

      <HubSection
        no="05"
        eyebrow="Seasons"
        title="Japan by season"
        sub="Blossom, matsuri, maples, snow — and the year-round places that anchor any trip."
        id="seasons"
      >
        <div className="grid grid-3">
          {ALL_SEASONS.map((season) => (
            <article className="card km-card hub-place-card" key={season}>
              <a href={seasonUrl(season)} aria-label={`Japan in ${seasonLabel(season)}`} tabIndex={-1}>
                <SiteImage
                  image={seasonHeroImage(season)}
                  alt={`Japan in ${seasonLabel(season)}`}
                  fallbackLabel={seasonLabel(season)}
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag tag-indigo">
                    {placesInSeason(season).length} places
                  </span>
                </div>
                <h3 className="km-card-name">
                  <a href={seasonUrl(season)}>Japan in {seasonLabel(season)}</a>
                </h3>
                <p className="small km-card-why">{SEASON_COPY[season]}</p>
                <p className="small muted">
                  {seasonHighlights(season, 3).map((p) => p.name).join(' · ')}
                </p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={seasonUrl(season)}>
                  {seasonLabel(season)} places →
                </a>
              </div>
            </article>
          ))}
        </div>
      </HubSection>

      <HubSection
        no="06"
        eyebrow="Railway Japan"
        title="Biggest station hubs"
        sub="Sightseeing organised by the platform you arrive at."
        id="stations"
        alt
      >
        <div className="chip-row">
          {hubs.slice(0, 24).map((hub) => (
            <a key={hub.slug} className="chip" href={stationUrl(hub.name)}>
              🚉 {hub.name} · {hub.places.length}
            </a>
          ))}
          <a className="chip" href={stationsUrl()}>
            All {hubs.length} station hubs →
          </a>
        </div>
      </HubSection>

      <HubSection
        no="07"
        eyebrow="Ready routes"
        title="Itineraries"
        sub="Complete routes from real places — add a whole itinerary to your plan in one tap, or shape your own with the Unseen Guide and the Trip Planner."
        id="itineraries"
      >
        <div className="grid grid-3">
          {ITINERARIES.slice(0, 6).map((itinerary) => (
            <article className="card km-card hub-place-card" key={itinerary.slug}>
              <a href={itineraryUrl(itinerary.slug)} aria-label={itinerary.title} tabIndex={-1}>
                <SiteImage
                  image={itineraryCoverImage(itinerary.slug)}
                  alt={itinerary.title}
                  fallbackLabel={itinerary.title}
                  fallbackMark="🧭"
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag">{itinerary.eyebrow}</span>
                  <span className="tag tag-indigo">{itinerary.pacing}</span>
                </div>
                <h3 className="km-card-name">
                  <a href={itineraryUrl(itinerary.slug)}>{itinerary.title}</a>
                </h3>
                <p className="small km-card-why">{itinerary.description}</p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={itineraryUrl(itinerary.slug)}>
                  See the stops →
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="hub-cta-actions" style={{ marginTop: 22 }}>
          <a className="btn btn-sm" href={itinerariesUrl()}>
            All {ITINERARIES.length} itineraries
          </a>
          <a className="btn btn-sm btn-ghost" href={plannerUrl()}>Trip Planner</a>
          <a className="btn btn-sm btn-ghost" href={knowledgeMapUrl()}>
            Build your own on the map
          </a>
        </div>
      </HubSection>

      <HubSection
        no="08"
        eyebrow="Highlights"
        title="Top places in Japan"
        sub="The essential icons, from the famous entries across all 47 prefectures."
        alt
      >
        <PlaceGrid places={topPlaces(KNOWLEDGE_PLACES, 6)} />
      </HubSection>

      <HubSection
        no="09"
        eyebrow="Unseen Japan"
        title="Hidden picks"
        sub="The quieter Japan most visitors never name."
      >
        <PlaceGrid places={hiddenPicks(KNOWLEDGE_PLACES, 6)} />
      </HubSection>

      <HubSection
        no="10"
        eyebrow="Eat & celebrate"
        title="Food and festival highlights"
        sub="Where to eat, and when the drums start."
        alt
      >
        <h3 style={{ fontSize: '1.35rem', marginBottom: 16 }}>
          <a className="hub-inline-link" href={categoryUrl('Food')}>Food highlights</a>
        </h3>
        <PlaceGrid places={foodHighlights(placesInCategory('Food'), 3)} />
        <h3 style={{ fontSize: '1.35rem', margin: '34px 0 16px' }}>
          <a className="hub-inline-link" href={categoryUrl('Festival')}>
            Festival highlights
          </a>
        </h3>
        <PlaceGrid places={festivalHighlights(placesInCategory('Festival'), 3)} />
      </HubSection>
    </HubShell>
  );
}
