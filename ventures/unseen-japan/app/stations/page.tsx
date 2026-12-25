import React from 'react';
import type { Metadata } from 'next';
import {
  breadcrumbJsonLd, hubUrl, jsonLdScript, stationHubs, stationUrl,
  stationsUrl, type Crumb,
} from '@/src/lib/hub';
import { firstImage, ogImages, placeImage, stationHeroImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: 'Station hubs of Japan — sightseeing from the platform | Unseen Japan',
  description:
    'Every station and area hub anchoring three or more places in our '
    + 'Japan dataset: what to see from each platform, food and festivals '
    + 'nearby, and the next hubs along the line.',
  alternates: { canonical: stationsUrl() },
  openGraph: {
    title: 'Station hubs of Japan | Unseen Japan',
    description: 'Sightseeing organised by the station you arrive at.',
    url: stationsUrl(),
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(firstImage(['hub:stations-index-hero', 'hub:category-station-hero', 'hub:home-hero'])),
  },
};

export default function StationsPage() {
  const hubs = stationHubs();
  const covered = hubs.reduce((n, hub) => n + hub.places.length, 0);
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Station hubs' },
  ];
  const jsonLd = {
    '@graph': [
      {
        '@type': 'ItemList',
        name: 'Station hubs of Japan',
        url: stationsUrl(),
        numberOfItems: hubs.length,
        itemListElement: hubs.map((hub, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: hub.name,
          url: stationUrl(hub.name),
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
        eyebrow="Railway Japan"
        title="Station Hubs"
        sub="Japan is travelled by train, so our places are anchored to the station or area hub you arrive at. Every hub with three or more places gets its own page: what to see, eat and celebrate from that platform."
        crumbs={crumbs}
        image={firstImage(['hub:stations-index-hero', 'hub:category-station-hero', 'hub:home-hero'])}
        imageAlt="Station hubs of Japan"
      />
      <section className="section hub-stats-section">
        <div className="wrap">
          <StatBand
            variant="cards"
            items={[
              { value: String(hubs.length), label: 'Station hubs' },
              { value: String(covered), label: 'Places anchored' },
              {
                value: String(new Set(hubs.flatMap((h) => h.prefectures)).size),
                label: 'Prefectures',
              },
              {
                value: hubs[0] ? String(hubs[0].places.length) : '0',
                label: hubs[0] ? `Places at ${hubs[0].name}` : 'Largest hub',
              },
            ]}
          />
        </div>
      </section>
      <HubSection
        no="01"
        eyebrow="All hubs"
        title="Choose your platform"
        sub="Largest hubs first. Open one for its places grouped by category, food and festival highlights, and nearby hubs."
        alt
      >
        <div className="grid grid-4">
          {hubs.map((hub) => (
            <article className="card km-card hub-place-card" key={hub.slug}>
              <a href={stationUrl(hub.name)} aria-label={hub.name} tabIndex={-1}>
                <SiteImage
                  image={stationHeroImage(hub.name)
                    ?? (hub.places[0] ? placeImage(hub.places[0].id) : null)}
                  alt={hub.name}
                  fallbackLabel={hub.name}
                  fallbackMark="🚉"
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag">🚉 {hub.places.length} places</span>
                  <span className="tag tag-indigo">{hub.regions.join(' · ')}</span>
                </div>
                <h3 className="km-card-name">
                  <a href={stationUrl(hub.name)}>{hub.name}</a>
                </h3>
                <p className="small muted">
                  {hub.prefectures.join(' · ')}
                </p>
                <p className="small km-card-why">
                  {hub.places.slice(0, 3).map((p) => p.name).join(' · ')}
                  {hub.places.length > 3 ? ' …' : ''}
                </p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={stationUrl(hub.name)}>
                  Explore this hub →
                </a>
              </div>
            </article>
          ))}
        </div>
      </HubSection>
    </HubShell>
  );
}
