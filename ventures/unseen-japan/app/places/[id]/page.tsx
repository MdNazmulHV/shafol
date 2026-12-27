import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATEGORY_COLORS } from '@/src/data/knowledge-shared';
import { KNOWLEDGE_PLACES, getKnowledgePlace } from '@/src/data/knowledge';
import {
  breadcrumbJsonLd, categoryUrl, formatKm, hubUrl, isNationwide, jsonLdScript,
  knowledgeMapUrl, nearbyPlaces, placeUrl, prefectureUrl, regionUrl,
  resolvePairWith, sameStationCluster, seasonLabel, seasonUrl, stationHubForPlace,
  stationUrl, stationsUrl, summaryOf, truncate, type Crumb,
} from '@/src/lib/hub';
import { ogImages, placeImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import PlaceGrid from '@/components/hub/PlaceGrid';
import PlaceCard from '@/components/hub/PlaceCard';
import {
  AddToItineraryButton, SaveVisitedButton,
} from '@/components/hub/PlaceActions';

export function generateStaticParams(): Array<{ id: string }> {
  return KNOWLEDGE_PLACES.map((place) => ({ id: place.id }));
}

export function generateMetadata(
  { params }: { params: { id: string } },
): Metadata {
  const place = getKnowledgePlace(params.id);
  if (!place) return { title: 'Place not found — Unseen Japan' };
  const where = isNationwide(place)
    ? 'Nationwide guide'
    : `${place.prefecture}, ${place.region}`;
  const title = `${place.name} (${place.japanese}) — ${where} | Unseen Japan`;
  const description = truncate(
    `${place.whyFamous} Best season: ${place.bestSeason}. `
    + `Nearest station: ${place.nearestStation}. Time needed: ${place.timeNeeded}.`,
  );
  return {
    title,
    description,
    alternates: { canonical: placeUrl(place) },
    openGraph: {
      title,
      description,
      url: placeUrl(place),
      type: 'article',
      siteName: 'Unseen Japan',
      images: ogImages(placeImage(place.id)),
    },
    twitter: {
      card: placeImage(place.id) ? 'summary_large_image' : 'summary',
      title, description, images: ogImages(placeImage(place.id))?.map((i) => i.url),
    },
  };
}

export default function PlacePage({ params }: { params: { id: string } }) {
  const place = getKnowledgePlace(params.id);
  if (!place) notFound();

  const nationwide = isNationwide(place);
  const nearby = nearbyPlaces(place, 6);
  const cluster = sameStationCluster(place, 6);
  const pairs = resolvePairWith(place, 4);
  const stationHub = stationHubForPlace(place);

  const crumbs: Crumb[] = [
    { label: 'Home', href: hubUrl().replace(/\/hub$/, '/') },
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: place.region, href: regionUrl(place.region) },
    ...(nationwide
      ? []
      : [{ label: place.prefecture, href: prefectureUrl(place.prefecture) }]),
    { label: place.name },
  ];

  const jsonLd = {
    '@graph': [
      {
        '@type': nationwide ? 'Article' : 'TouristAttraction',
        name: place.name,
        alternateName: place.japanese,
        description: place.whyFamous,
        url: placeUrl(place),
        ...(placeImage(place.id) ? { image: placeImage(place.id)?.url } : {}),
        ...(nationwide
          ? {}
          : {
            geo: {
              '@type': 'GeoCoordinates',
              latitude: place.lat,
              longitude: place.lng,
            },
            address: {
              '@type': 'PostalAddress',
              addressRegion: place.prefecture,
              addressCountry: 'JP',
            },
            containedInPlace: {
              '@type': 'AdministrativeArea',
              name: `${place.prefecture}, ${place.region}, Japan`,
            },
          }),
        touristType: place.categories,
      },
      breadcrumbJsonLd(crumbs),
    ],
  };

  return (
    <HubShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }}
      />
      <HubHero
        eyebrow={nationwide
          ? 'Nationwide guide'
          : `${place.region} · ${place.prefecture} · ${place.type}`}
        title={place.name}
        sub={`${place.japanese} — ${place.whyFamous}`}
        crumbs={crumbs}
        image={placeImage(place.id)}
        imageAlt={place.name}
      >
        <div className="chip-row hub-hero-chips">
          {place.categories.map((category) => (
            <a key={category} className="chip hub-chip-dark" href={categoryUrl(category)}>
              <span
                className="km-dot"
                style={{ background: CATEGORY_COLORS[category] }}
                aria-hidden="true"
              />
              {category}
            </a>
          ))}
          {place.seasons.map((season) => (
            <a key={season} className="chip hub-chip-dark" href={seasonUrl(season)}>
              {seasonLabel(season)}
            </a>
          ))}
        </div>
        <div className="hub-hero-actions">
          <AddToItineraryButton summary={summaryOf(place)} />
          <SaveVisitedButton
            placeId={place.id}
            placeName={place.name}
            japanese={place.japanese}
            prefecture={place.prefecture}
          />
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={knowledgeMapUrl()}>
            See it on the Knowledge Map
          </a>
        </div>
      </HubHero>

      <section className="section">
        <div className="wrap hub-layout">
          <article className="hub-article">
            <p className="eyebrow">The story</p>
            <h2>Why {place.name} matters</h2>
            <p>{place.story}</p>
            <h3>Why it is famous</h3>
            <p>{place.whyFamous}</p>

            <div className="notice hub-tip">
              <b>Hidden tip.</b> {place.hiddenTip}
            </div>

            <h3>Food nearby</h3>
            <p>{place.foodNearby}</p>

            <h3>Good to know</h3>
            <p>{place.caution}</p>

            <h3>Pair it with</h3>
            <p>
              Local advice: <b>{place.pairWith}</b>
              {pairs.some((pair) => pair.matched)
                ? ' — linked below where those places have their own pages.'
                : ' — the closest places below make the natural pairing.'}
            </p>
          </article>

          <aside className="panel hub-facts" aria-label="Visit facts">
            <h3>Visit facts</h3>
            <div className="detail-grid hub-fact-grid">
              <div className="detail-cell">
                <b>Best season</b>
                {place.bestSeason}
              </div>
              <div className="detail-cell">
                <b>Time needed</b>
                {place.timeNeeded}
              </div>
              <div className="detail-cell">
                <b>Nearest station</b>
                {place.nearestStation}
              </div>
              <div className="detail-cell">
                <b>Station hub</b>
                {stationHub ? (
                  <a className="hub-inline-link" href={stationUrl(place.stationHub)}>
                    {place.stationHub}
                  </a>
                ) : place.stationHub === 'Nationwide' ? (
                  'All of Japan'
                ) : (
                  <>
                    {place.stationHub} ·{' '}
                    <a className="hub-inline-link" href={stationsUrl()}>all hubs</a>
                  </>
                )}
              </div>
              <div className="detail-cell">
                <b>Where</b>
                {nationwide ? (
                  <a className="hub-inline-link" href={regionUrl(place.region)}>
                    Nationwide
                  </a>
                ) : (
                  <>
                    <a className="hub-inline-link" href={prefectureUrl(place.prefecture)}>
                      {place.prefecture}
                    </a>
                    {', '}
                    <a className="hub-inline-link" href={regionUrl(place.region)}>
                      {place.region}
                    </a>
                  </>
                )}
              </div>
              <div className="detail-cell">
                <b>Type</b>
                {place.type}
              </div>
              {!nationwide ? (
                <div className="detail-cell">
                  <b>Coordinates</b>
                  {place.lat.toFixed(3)}, {place.lng.toFixed(3)}
                </div>
              ) : null}
              <div className="detail-cell">
                <b>Seasons</b>
                {place.seasons.map((season, i) => (
                  <span key={season}>
                    {i > 0 ? ' · ' : ''}
                    <a className="hub-inline-link" href={seasonUrl(season)}>
                      {seasonLabel(season)}
                    </a>
                  </span>
                ))}
              </div>
            </div>

            {cluster.length > 0 ? (
              <div className="hub-cluster">
                <h4>More from {place.stationHub}</h4>
                <ul>
                  {cluster.map(({ place: other, km }) => (
                    <li key={other.id}>
                      <a className="hub-inline-link" href={placeUrl(other)}>
                        {other.name}
                      </a>
                      <span className="muted small"> · {formatKm(km)}</span>
                    </li>
                  ))}
                </ul>
                {stationHub ? (
                  <a className="hub-inline-link small" href={stationUrl(place.stationHub)}>
                    All places at {place.stationHub} →
                  </a>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {pairs.length > 0 ? (
        <HubSection
          no="01"
          eyebrow="Combine the day"
          title="Pair it with"
          sub="Places that belong in the same day out, from the pairing notes in our dataset."
          alt
        >
          <div className="grid grid-4">
            {pairs.map(({ place: other, km, matched }) => (
              <PlaceCard
                key={other.id}
                place={other}
                km={nationwide ? undefined : km}
                badge={matched ? 'Paired in our notes' : 'Nearby pairing'}
              />
            ))}
          </div>
        </HubSection>
      ) : null}

      {nearby.length > 0 ? (
        <HubSection
          no="02"
          eyebrow="Around here"
          title="Nearby places"
          sub="Closest places by distance, so a single base can hold a whole day."
        >
          <PlaceGrid places={nearby} />
        </HubSection>
      ) : null}

      <section className="section section-alt">
        <div className="wrap">
          <div className="panel hub-cta">
            <h3>Keep exploring</h3>
            <p className="muted">
              {nationwide
                ? 'More nationwide know-how, and every region it unlocks.'
                : `More of ${place.prefecture}, the wider ${place.region} region, and the categories this place belongs to.`}
            </p>
            <div className="chip-row" style={{ marginTop: 14 }}>
              {!nationwide ? (
                <a className="chip" href={prefectureUrl(place.prefecture)}>
                  All of {place.prefecture}
                </a>
              ) : null}
              <a className="chip" href={regionUrl(place.region)}>
                {place.region} region
              </a>
              {place.categories.map((category) => (
                <a key={category} className="chip" href={categoryUrl(category)}>
                  {category} places
                </a>
              ))}
              <a className="chip" href={knowledgeMapUrl()}>Knowledge Map</a>
              <a className="chip" href={hubUrl()}>Knowledge Hub</a>
            </div>
          </div>
        </div>
      </section>
    </HubShell>
  );
}
