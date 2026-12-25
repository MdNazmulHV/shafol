import React from 'react';
import type { Metadata } from 'next';
import { knowledgeFacets } from '@/src/data/knowledge';
import {
  ALL_REGIONS, BASE, TOTAL_PLACES, hubUrl, placesInRegion,
  prefecturesInRegion, regionUrl, topPlaces, type Crumb,
} from '@/src/lib/hub';
import { REGION_COPY } from '@/components/hub/copy';
import { hubIndexImage, ogImages, regionHeroImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: `Regions of Japan — 8 regions, 47 prefectures, ${TOTAL_PLACES} places | Unseen Japan`,
  description:
    'Japan region by region: Hokkaido, Tohoku, Kanto, Chubu, Kansai, '
    + 'Chugoku, Shikoku, Kyushu & Okinawa — plus the nationwide practical '
    + 'guides that belong everywhere.',
  alternates: { canonical: `${BASE}/regions` },
  openGraph: {
    title: 'Regions of Japan | Unseen Japan',
    description: `Eight geographic regions plus nationwide guides, ${TOTAL_PLACES} places in all.`,
    url: `${BASE}/regions`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(hubIndexImage()),
  },
};

export default function RegionsIndexPage() {
  const facets = knowledgeFacets();
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Regions' },
  ];

  return (
    <HubShell>
      <HubHero
        eyebrow="Geography"
        title="Regions of Japan"
        sub="Eight geographic regions plus the nationwide guides that belong everywhere. Start with a region, then narrow to its prefectures and places."
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="Regions of Japan"
      />
      <StatBand
        items={[
          { value: String(ALL_REGIONS.length), label: 'Regions' },
          { value: '47', label: 'Prefectures' },
          { value: String(TOTAL_PLACES), label: 'Places' },
          { value: '13', label: 'Categories' },
        ]}
      />
      <HubSection
        no="01"
        eyebrow="North to south"
        title="All regions"
        sub="From Hokkaido drift ice to Okinawa reefs — each region page gathers its top places, hidden picks, food and festivals."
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
        <p className="muted small" style={{ marginTop: 14 }}>
          Prefer prefecture by prefecture? See{' '}
          <a className="hub-inline-link" href={`${BASE}/prefectures`}>all 47 prefectures</a>,
          or the countrywide know-how in the{' '}
          <a className="hub-inline-link" href={`${BASE}/practical`}>Practical Guides</a>.
        </p>
      </HubSection>
    </HubShell>
  );
}
