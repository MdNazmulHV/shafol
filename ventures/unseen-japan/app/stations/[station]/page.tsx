import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  breadcrumbJsonLd, categoryCountsFor, formatKm, hubUrl, itemListJsonLd,
  jsonLdScript, nearbyStationHubs, prefectureUrl, regionUrl, stationHubFromSlug,
  stationHubs, stationUrl, stationsUrl, truncate, type Crumb,
} from '@/src/lib/hub';
import { ogImages, stationHeroImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import CollectionBody from '@/components/hub/CollectionBody';
import type { PlaceGroup } from '@/components/hub/PlaceLinkIndex';

export function generateStaticParams(): Array<{ station: string }> {
  return stationHubs().map((hub) => ({ station: hub.slug }));
}

export function generateMetadata(
  { params }: { params: { station: string } },
): Metadata {
  const hub = stationHubFromSlug(params.station);
  if (!hub) return { title: 'Station hub not found — Unseen Japan' };
  const title = `${hub.name} — ${hub.places.length} places from this hub | Unseen Japan`;
  const description = truncate(
    `What to see from ${hub.name} (${hub.prefectures.join(', ')}): `
    + `${hub.places.slice(0, 4).map((p) => p.name).join(', ')} and more, `
    + 'with stories, hidden tips and food nearby.',
  );
  return {
    title,
    description,
    alternates: { canonical: stationUrl(hub.name) },
    openGraph: {
      title, description, url: stationUrl(hub.name),
      type: 'website', siteName: 'Unseen Japan',
      images: ogImages(stationHeroImage(hub.name)),
    },
  };
}

export default function StationPage(
  { params }: { params: { station: string } },
) {
  const hub = stationHubFromSlug(params.station);
  if (!hub) notFound();
  const nearbyHubs = nearbyStationHubs(hub, 6);

  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Station hubs', href: stationsUrl() },
    { label: hub.name },
  ];

  const allGroups: PlaceGroup[] = categoryCountsFor(hub.places)
    .map(({ key }) => ({
      title: key,
      places: hub.places.filter((p) => p.categories[0] === key),
    }));

  const jsonLd = {
    '@graph': [
      {
        '@type': 'TrainStation',
        name: hub.name,
        url: stationUrl(hub.name),
        geo: {
          '@type': 'GeoCoordinates',
          latitude: hub.lat,
          longitude: hub.lng,
        },
        address: {
          '@type': 'PostalAddress',
          addressRegion: hub.prefectures.join(', '),
          addressCountry: 'JP',
        },
      },
      itemListJsonLd(
        `Places at ${hub.name}`, hub.places, stationUrl(hub.name),
      ),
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
        eyebrow={`Station hub · ${hub.places.length} places`}
        title={hub.name}
        sub={`Sightseeing anchored to ${hub.name} in ${hub.prefectures.join(' and ')}, ${hub.regions.join(' · ')}. Arrive here, then walk, ride local lines, and eat well between stops.`}
        crumbs={crumbs}
        image={stationHeroImage(hub.name)}
        imageAlt={hub.name}
      >
        <div className="chip-row hub-hero-chips">
          {hub.prefectures.map((prefecture) => (
            <a
              key={prefecture}
              className="chip hub-chip-dark"
              href={prefectureUrl(prefecture)}
            >
              {prefecture}
            </a>
          ))}
          {hub.regions.map((region) => (
            <a key={region} className="chip hub-chip-dark" href={regionUrl(region)}>
              {region}
            </a>
          ))}
        </div>
      </HubHero>
      <CollectionBody
        places={hub.places}
        scopeLabel={`from ${hub.name}`}
        allGroups={allGroups}
      >
        <HubSection
          no="§"
          eyebrow="Along the line"
          title="Nearby station hubs"
          sub="The next bases worth riding to, nearest first by hub-to-hub distance."
        >
          <div className="chip-row">
            {nearbyHubs.map(({ hub: other, km }) => (
              <a key={other.slug} className="chip" href={stationUrl(other.name)}>
                🚉 {other.name} · {other.places.length} places · {formatKm(km)}
              </a>
            ))}
            <a className="chip" href={stationsUrl()}>All station hubs →</a>
          </div>
        </HubSection>
      </CollectionBody>
    </HubShell>
  );
}
