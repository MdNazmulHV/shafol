import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PREFECTURES } from '@/src/data/prefectures';
import {
  ALL_PREFECTURES, breadcrumbJsonLd, categoryCountsFor, hubUrl,
  itemListJsonLd, jsonLdScript, placesInPrefecture, prefectureFromSlug,
  prefectureSlug, prefectureUrl, regionOfPrefecture, regionUrl, topPlaces,
  truncate, type Crumb,
} from '@/src/lib/hub';
import { ogImages, prefectureHeroImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import CollectionBody from '@/components/hub/CollectionBody';
import type { PlaceGroup } from '@/components/hub/PlaceLinkIndex';

export function generateStaticParams(): Array<{ prefecture: string }> {
  return ALL_PREFECTURES.map((prefecture) => ({
    prefecture: prefectureSlug(prefecture),
  }));
}

const infoFor = (prefecture: string) =>
  PREFECTURES.find((p) => p.name === prefecture);

export function generateMetadata(
  { params }: { params: { prefecture: string } },
): Metadata {
  const prefecture = prefectureFromSlug(params.prefecture);
  if (!prefecture) return { title: 'Prefecture not found — Unseen Japan' };
  const places = placesInPrefecture(prefecture);
  const info = infoFor(prefecture);
  const title = `${prefecture} (${info?.nameJa ?? ''}) — ${places.length} places to explore | Unseen Japan`;
  const description = truncate(
    `${info?.blurb ?? ''} ${places.length} places in ${prefecture} with `
    + 'stories, hidden tips, nearest stations and food nearby.',
  );
  return {
    title,
    description,
    alternates: { canonical: prefectureUrl(prefecture) },
    openGraph: {
      title, description, url: prefectureUrl(prefecture),
      type: 'website', siteName: 'Unseen Japan',
      images: ogImages(prefectureHeroImage(prefecture)),
    },
  };
}

export default function PrefecturePage(
  { params }: { params: { prefecture: string } },
) {
  const prefecture = prefectureFromSlug(params.prefecture);
  if (!prefecture) notFound();
  const places = placesInPrefecture(prefecture);
  const info = infoFor(prefecture);
  const region = regionOfPrefecture(prefecture);

  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    ...(region ? [{ label: region, href: regionUrl(region) }] : []),
    { label: prefecture },
  ];

  // Group the full index by each place's primary category.
  const primaryCategories = categoryCountsFor(places).map(({ key }) => key);
  const allGroups: PlaceGroup[] = primaryCategories.map((category) => ({
    title: category,
    places: places.filter((p) => p.categories[0] === category),
  }));

  const jsonLd = {
    '@graph': [
      itemListJsonLd(
        `Places in ${prefecture}`, topPlaces(places, 20), prefectureUrl(prefecture),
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
        eyebrow={`${region ?? 'Japan'} · ${places.length} places`}
        title={`${prefecture}${info ? ` ${info.nameJa}` : ''}`}
        sub={info?.blurb}
        crumbs={crumbs}
        image={prefectureHeroImage(prefecture)}
        imageAlt={prefecture}
      />
      <CollectionBody
        places={places}
        scopeLabel={`in ${prefecture}`}
        allGroups={allGroups}
      >
        {info ? (
          <HubSection
            no="§"
            eyebrow="Prefecture notes"
            title={`Travelling in ${prefecture}`}
            sub="The practical layer: capital, access, food and the season to aim for."
          >
            <div className="detail-grid">
              <div className="detail-cell"><b>Capital</b>{info.capital}</div>
              <div className="detail-cell"><b>Best season</b>{info.bestSeason}</div>
              <div className="detail-cell"><b>Getting there</b>{info.access}</div>
              <div className="detail-cell"><b>Where to stay</b>{info.stay}</div>
              <div className="detail-cell"><b>Eat</b>{info.food}</div>
              <div className="detail-cell"><b>Hidden gem</b>{info.hiddenGem}</div>
              <div className="detail-cell">
                <b>Population</b>{info.population}
              </div>
              <div className="detail-cell">
                <b>Area</b>{info.areaKm2.toLocaleString('en-US')} km²
              </div>
            </div>
            <p className="muted small" style={{ marginTop: 14 }}>
              Population and area are rounded reference figures; check
              current details before you travel.
            </p>
          </HubSection>
        ) : null}
      </CollectionBody>
    </HubShell>
  );
}
