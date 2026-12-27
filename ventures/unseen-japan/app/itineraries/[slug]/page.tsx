import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  breadcrumbJsonLd, hubUrl, itineraryUrl, itinerariesUrl, jsonLdScript,
  knowledgeMapUrl, placeUrl, prefectureUrl, regionUrl, stationHubForPlace,
  stationUrl, summaryOf, truncate, type Crumb,
} from '@/src/lib/hub';
import { ITINERARIES, itineraryFromSlug } from '@/src/lib/itineraries';
import { itineraryCoverImage, ogImages, placeImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';
import { AddAllToItineraryButton } from '@/components/hub/PlaceActions';

export function generateStaticParams(): Array<{ slug: string }> {
  return ITINERARIES.map((itinerary) => ({ slug: itinerary.slug }));
}

export function generateMetadata(
  { params }: { params: { slug: string } },
): Metadata {
  const itinerary = itineraryFromSlug(params.slug);
  if (!itinerary) return { title: 'Itinerary not found — Unseen Japan' };
  const title = `${itinerary.title} — ${itinerary.pacing} | Unseen Japan`;
  const description = truncate(itinerary.description);
  return {
    title,
    description,
    alternates: { canonical: itineraryUrl(itinerary.slug) },
    openGraph: {
      title, description, url: itineraryUrl(itinerary.slug),
      type: 'article', siteName: 'Unseen Japan',
      images: ogImages(itineraryCoverImage(itinerary.slug)),
    },
  };
}

export default function ItineraryPage({ params }: { params: { slug: string } }) {
  const itinerary = itineraryFromSlug(params.slug);
  if (!itinerary) notFound();
  const others = ITINERARIES.filter((i) => i.slug !== itinerary.slug).slice(0, 8);

  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Itineraries', href: itinerariesUrl() },
    { label: itinerary.title },
  ];

  const jsonLd = {
    '@graph': [
      {
        '@type': 'ItemList',
        name: itinerary.title,
        description: itinerary.description,
        url: itineraryUrl(itinerary.slug),
        numberOfItems: itinerary.stops.length,
        itemListElement: itinerary.stops.map((place, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: place.name,
          url: placeUrl(place),
        })),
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
        eyebrow={`${itinerary.eyebrow} · ${itinerary.pacing}`}
        title={itinerary.title}
        sub={itinerary.description}
        crumbs={crumbs}
        image={itineraryCoverImage(itinerary.slug)}
        imageAlt={itinerary.title}
      >
        <div className="hub-hero-actions">
          <AddAllToItineraryButton
            summaries={itinerary.stops.map(summaryOf)}
          />
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={knowledgeMapUrl()}>
            Open the Knowledge Map
          </a>
        </div>
      </HubHero>

      <section className="section hub-stats-section">
        <div className="wrap">
          <StatBand
            variant="cards"
            items={[
              { value: String(itinerary.stops.length), label: 'Stops' },
              { value: `~${itinerary.totalHours}h`, label: 'Sightseeing time' },
              { value: String(itinerary.suggestedDays), label: 'Suggested days' },
              { value: String(itinerary.prefectures.length), label: 'Prefectures' },
              { value: String(itinerary.regions.length), label: 'Regions' },
            ]}
          />
          <p className="muted small" style={{ marginTop: 14 }}>
            Time is the sum of each stop\u2019s own time-needed estimate and
            excludes travel between stops — check train times before you go.
            Covers{' '}
            {itinerary.prefectures.map((prefecture, i) => (
              <span key={prefecture}>
                {i > 0 ? ' · ' : ''}
                {prefecture === 'Nationwide' ? (
                  <a className="hub-inline-link" href={regionUrl('Nationwide')}>
                    Nationwide
                  </a>
                ) : (
                  <a className="hub-inline-link" href={prefectureUrl(prefecture)}>
                    {prefecture}
                  </a>
                )}
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <HubSection
        no="01"
        eyebrow="The route"
        title="Stops in order"
        sub="Ordered as a sensible path. Open any stop for its story, hidden tip and food nearby."
        alt
      >
        <ol className="hub-route">
          {itinerary.stops.map((place, i) => {
            const hub = stationHubForPlace(place);
            return (
              <li className="panel hub-route-stop" key={place.id}>
                <span className="hub-route-num" aria-hidden="true">{i + 1}</span>
                <a href={placeUrl(place)} aria-label={place.name} tabIndex={-1}>
                  <SiteImage
                    image={placeImage(place.id)}
                    alt={place.name}
                    ratio="4-3"
                    className="hub-route-thumb"
                    fallbackLabel={place.japanese || place.name}
                  />
                </a>
                <div>
                  <h3>
                    <a className="hub-inline-link" href={placeUrl(place)}>
                      {place.name}
                    </a>{' '}
                    <span className="muted small">{place.japanese}</span>
                  </h3>
                  <p className="small">{place.whyFamous}</p>
                  <p className="meta-row">
                    <span>
                      📍{' '}
                      {place.prefecture === 'Nationwide' ? 'Nationwide' : (
                        <a className="hub-inline-link" href={prefectureUrl(place.prefecture)}>
                          {place.prefecture}
                        </a>
                      )}
                      {' · '}
                      <a className="hub-inline-link" href={regionUrl(place.region)}>
                        {place.region}
                      </a>
                    </span>
                    <span>
                      🚉 {hub ? (
                        <a className="hub-inline-link" href={stationUrl(place.stationHub)}>
                          {place.stationHub}
                        </a>
                      ) : (
                        place.stationHub
                      )}
                      {' '}({place.nearestStation})
                    </span>
                    <span>🕐 {place.timeNeeded}</span>
                    <span>🌸 {place.bestSeason}</span>
                  </p>
                  <p className="small muted hub-route-food">
                    🍜 {place.foodNearby}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="panel hub-cta">
          <h3>Make it yours</h3>
          <p className="muted">
            Add every stop to your itinerary in one tap, then reorder,
            copy or save it as a trip on the Knowledge Map.
          </p>
          <div className="hub-cta-actions">
            <AddAllToItineraryButton summaries={itinerary.stops.map(summaryOf)} />
          </div>
        </div>
      </HubSection>

      <HubSection
        no="02"
        eyebrow="Keep going"
        title="More ready itineraries"
      >
        <div className="chip-row">
          {others.map((other) => (
            <a key={other.slug} className="chip" href={itineraryUrl(other.slug)}>
              {other.title} · {other.pacing}
            </a>
          ))}
          <a className="chip" href={itinerariesUrl()}>All itineraries →</a>
        </div>
      </HubSection>
    </HubShell>
  );
}
