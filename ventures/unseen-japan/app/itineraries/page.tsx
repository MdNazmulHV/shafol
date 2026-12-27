import React from 'react';
import type { Metadata } from 'next';
import {
  breadcrumbJsonLd, hubUrl, itineraryUrl, itinerariesUrl, jsonLdScript,
  knowledgeMapUrl, plannerUrl, type Crumb,
} from '@/src/lib/hub';
import { ITINERARIES, type Itinerary } from '@/src/lib/itineraries';
import { firstImage, itineraryCoverImage, ogImages, placeImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: 'Ready itineraries for Japan — Golden Route, hidden, anime, onsen | Unseen Japan',
  description:
    'Ready-made Japan itineraries built from our place dataset: the Golden '
    + 'Route, Hidden Japan, anime pilgrimage, samurai and food trails, '
    + 'island hopping, a route for every region and a route for each season.',
  alternates: { canonical: itinerariesUrl() },
  openGraph: {
    title: 'Ready itineraries for Japan | Unseen Japan',
    description: 'Ordered stops, honest time estimates, one tap to your plan.',
    url: itinerariesUrl(),
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(firstImage(['hub:itineraries-index-hero', 'hub:itinerary-index-hero', 'hub:itinerary-golden-route-cover', 'hub:home-hero'])),
  },
};

function ItineraryCard({ itinerary }: { itinerary: Itinerary }) {
  return (
    <article className="card km-card hub-place-card">
      <a href={itineraryUrl(itinerary.slug)} aria-label={itinerary.title} tabIndex={-1}>
        <SiteImage
          image={itineraryCoverImage(itinerary.slug)
            ?? (itinerary.stops[0] ? placeImage(itinerary.stops[0].id) : null)}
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
        <p className="meta-row">
          <span>🕐 ~{itinerary.totalHours} hours of sightseeing</span>
          <span>📍 {itinerary.prefectures.slice(0, 4).join(' · ')}
            {itinerary.prefectures.length > 4 ? ' …' : ''}</span>
        </p>
      </div>
      <div className="km-card-actions">
        <a className="btn btn-sm btn-ghost" href={itineraryUrl(itinerary.slug)}>
          See the stops →
        </a>
      </div>
    </article>
  );
}

export default function ItinerariesPage() {
  const thematic = ITINERARIES.filter(
    (i) => !i.slug.endsWith('-in-3-days') && !i.slug.endsWith('-route'),
  );
  const regional = ITINERARIES.filter((i) => i.slug.endsWith('-in-3-days'));
  const seasonal = ITINERARIES.filter((i) => i.slug.endsWith('-route'));
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Itineraries' },
  ];
  const jsonLd = {
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Ready itineraries for Japan',
        url: itinerariesUrl(),
        numberOfItems: ITINERARIES.length,
        itemListElement: ITINERARIES.map((itinerary, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: itinerary.title,
          url: itineraryUrl(itinerary.slug),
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
        eyebrow="Ready routes"
        title="Itineraries"
        sub="Complete routes built from real places in our dataset — ordered stops, honest time estimates from each place\u2019s own notes, and one tap to add a whole route to your plan. No invented prices, ever."
        crumbs={crumbs}
        image={firstImage(['hub:itineraries-index-hero', 'hub:itinerary-index-hero', 'hub:itinerary-golden-route-cover', 'hub:home-hero'])}
        imageAlt="Ready itineraries for Japan"
      >
        <div className="hub-hero-actions">
          <a className="btn btn-sm" href={knowledgeMapUrl()}>
            Build your own on the Knowledge Map
          </a>
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={plannerUrl()}>
            Trip Planner
          </a>
        </div>
      </HubHero>

      <section className="section hub-stats-section">
        <div className="wrap">
          <StatBand
            variant="cards"
            items={[
              { value: String(ITINERARIES.length), label: 'Ready itineraries' },
              { value: String(thematic.length), label: 'Themed trails' },
              { value: String(regional.length), label: 'Regional routes' },
              { value: String(seasonal.length), label: 'Seasonal routes' },
              {
                value: String(ITINERARIES.reduce((n, i) => n + i.stops.length, 0)),
                label: 'Stops in total',
              },
            ]}
          />
        </div>
      </section>

      <HubSection
        no="01"
        eyebrow="Themed trails"
        title="Travel by obsession"
        sub="Anime, samurai, food, islands, onsen, festivals — pick the Japan you came for."
        alt
      >
        <div className="grid grid-3">
          {thematic.map((itinerary) => (
            <ItineraryCard key={itinerary.slug} itinerary={itinerary} />
          ))}
        </div>
      </HubSection>

      <HubSection
        no="02"
        eyebrow="Regional routes"
        title="Every region route"
        sub="Four essential stops and two hidden picks per region, with honest time estimates for each stop."
      >
        <div className="grid grid-3">
          {regional.map((itinerary) => (
            <ItineraryCard key={itinerary.slug} itinerary={itinerary} />
          ))}
        </div>
      </HubSection>

      <HubSection
        no="03"
        eyebrow="Seasonal routes"
        title="Travel by season"
        sub="Blossom, matsuri, maples and snow — routes timed to the Japan you will actually meet."
        alt
      >
        <div className="grid grid-3">
          {seasonal.map((itinerary) => (
            <ItineraryCard key={itinerary.slug} itinerary={itinerary} />
          ))}
        </div>
      </HubSection>
    </HubShell>
  );
}
