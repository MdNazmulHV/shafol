import React from 'react';
import type { Metadata } from 'next';
import { knowledgeFacets } from '@/src/data/knowledge';
import {
  ALL_PREFECTURES, ALL_REGIONS, BASE, TOTAL_PLACES, hubUrl, prefectureUrl,
  prefecturesInRegion, regionUrl, type Crumb,
} from '@/src/lib/hub';
import { hubIndexImage, ogImages, prefectureHeroImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: `All 47 prefectures of Japan — guides & ${TOTAL_PLACES} places | Unseen Japan`,
  description:
    'Every prefecture of Japan with its own guide: top places, hidden '
    + 'picks, food, festivals and the complete place index — from '
    + 'Hokkaido snow to Okinawa coral seas.',
  alternates: { canonical: `${BASE}/prefectures` },
  openGraph: {
    title: 'All 47 prefectures of Japan | Unseen Japan',
    description: `${TOTAL_PLACES} places across all 47 prefectures, grouped by region.`,
    url: `${BASE}/prefectures`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(hubIndexImage()),
  },
};

export default function PrefecturesIndexPage() {
  const facets = knowledgeFacets();
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Prefectures' },
  ];
  const biggest = [...ALL_PREFECTURES]
    .sort((a, b) => (facets.prefectureCounts[b] ?? 0) - (facets.prefectureCounts[a] ?? 0))
    .slice(0, 6);

  return (
    <HubShell>
      <HubHero
        eyebrow="47 stories"
        title="Every Prefecture"
        sub={`All ${ALL_PREFECTURES.length} prefectures, each with its own guide, top places, hidden picks and complete index of our ${TOTAL_PLACES} places.`}
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="The 47 prefectures of Japan"
      />
      <StatBand
        items={[
          { value: String(ALL_PREFECTURES.length), label: 'Prefectures' },
          { value: String(TOTAL_PLACES), label: 'Places' },
          { value: '8', label: 'Regions' },
          { value: '13', label: 'Categories' },
        ]}
      />
      <HubSection
        no="01"
        eyebrow="Start here"
        title="Prefectures with the most places"
        sub="Where our knowledge base runs deepest — Tokyo and Kyoto first, then the prefectures most visitors rush through."
      >
        <div className="grid grid-3">
          {biggest.map((prefecture) => (
            <article className="card km-card hub-place-card" key={prefecture}>
              <a href={prefectureUrl(prefecture)} aria-label={prefecture} tabIndex={-1}>
                <SiteImage
                  image={prefectureHeroImage(prefecture)}
                  alt={prefecture}
                  fallbackLabel={prefecture}
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag">
                    {facets.prefectureCounts[prefecture] ?? 0} places
                  </span>
                </div>
                <h3 className="km-card-name">
                  <a href={prefectureUrl(prefecture)}>{prefecture}</a>
                </h3>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={prefectureUrl(prefecture)}>
                  Open {prefecture} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </HubSection>
      <HubSection
        no="02"
        eyebrow="Geography"
        title="All 47, grouped by region"
        sub="In official prefecture order within each region, with the number of places waiting in each."
        alt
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
          Looking for the story version instead? The{' '}
          <a className="hub-inline-link" href={`${BASE}/guide`}>Prefecture Guide</a>{' '}
          introduces each prefecture with its hidden gem, access, daily cost
          and best season — and the Unseen Guide answers questions there.
        </p>
      </HubSection>
    </HubShell>
  );
}
