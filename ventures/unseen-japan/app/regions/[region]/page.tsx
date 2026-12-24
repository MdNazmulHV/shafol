import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALL_REGIONS, breadcrumbJsonLd, hubUrl, itemListJsonLd, jsonLdScript,
  placesInRegion, prefectureUrl, prefecturesInRegion, regionFromSlug,
  regionSlug, regionUrl, topPlaces, truncate, type Crumb,
} from '@/src/lib/hub';
import { REGION_COPY } from '@/components/hub/copy';
import { ogImages, regionHeroImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import CollectionBody from '@/components/hub/CollectionBody';
import type { PlaceGroup } from '@/components/hub/PlaceLinkIndex';

export function generateStaticParams(): Array<{ region: string }> {
  return ALL_REGIONS.map((region) => ({ region: regionSlug(region) }));
}

export function generateMetadata(
  { params }: { params: { region: string } },
): Metadata {
  const region = regionFromSlug(params.region);
  if (!region) return { title: 'Region not found — Unseen Japan' };
  const places = placesInRegion(region);
  const title = `${region} — ${places.length} places, stories & hidden tips | Unseen Japan`;
  const description = truncate(
    `${REGION_COPY[region] ?? ''} Explore ${places.length} places with `
    + 'stories, hidden tips, stations and food nearby.',
  );
  return {
    title,
    description,
    alternates: { canonical: regionUrl(region) },
    openGraph: {
      title, description, url: regionUrl(region),
      type: 'website', siteName: 'Unseen Japan',
      images: ogImages(regionHeroImage(region)),
    },
  };
}

export default function RegionPage({ params }: { params: { region: string } }) {
  const region = regionFromSlug(params.region);
  if (!region) notFound();
  const places = placesInRegion(region);
  const prefectures = prefecturesInRegion(region);

  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Regions', href: hubUrl('#regions') },
    { label: region },
  ];

  const allGroups: PlaceGroup[] = prefectures.length > 0
    ? prefectures.map(({ prefecture }) => ({
      title: prefecture,
      href: prefectureUrl(prefecture),
      places: places.filter((p) => p.prefecture === prefecture),
    }))
    : [{
      title: 'Nationwide guides',
      places,
    }];
  // Places whose prefecture's canonical region differs still belong here.
  const grouped = new Set(allGroups.flatMap((g) => g.places.map((p) => p.id)));
  const rest = places.filter((p) => !grouped.has(p.id));
  if (rest.length > 0) {
    allGroups.push({ title: 'Also in this region', places: rest });
  }

  const jsonLd = {
    '@graph': [
      itemListJsonLd(
        `Top places in ${region}`, topPlaces(places, 20), regionUrl(region),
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
        eyebrow={`Region · ${places.length} places`}
        title={region}
        sub={REGION_COPY[region]}
        crumbs={crumbs}
        image={regionHeroImage(region)}
        imageAlt={region}
      >
        {prefectures.length > 0 ? (
          <div className="chip-row hub-hero-chips">
            {prefectures.map(({ prefecture, count }) => (
              <a
                key={prefecture}
                className="chip hub-chip-dark"
                href={prefectureUrl(prefecture)}
              >
                {prefecture} · {count}
              </a>
            ))}
          </div>
        ) : null}
      </HubHero>
      <CollectionBody
        places={places}
        scopeLabel={`in ${region}`}
        allGroups={allGroups}
      />
    </HubShell>
  );
}
