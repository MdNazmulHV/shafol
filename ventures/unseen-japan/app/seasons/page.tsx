import React from 'react';
import type { Metadata } from 'next';
import {
  ALL_SEASONS, BASE, TOTAL_PLACES, hubUrl, placesInSeason,
  seasonHighlights, seasonLabel, seasonUrl, type Crumb,
} from '@/src/lib/hub';
import { SEASON_COPY } from '@/components/hub/copy';
import { hubIndexImage, ogImages, seasonHeroImage } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: `Japan by season — blossom, matsuri, maples, snow | Unseen Japan`,
  description:
    `When to go, place by place: our ${TOTAL_PLACES} places sorted into `
    + 'spring, summer, autumn, winter and year-round, with the highlights '
    + 'of each season.',
  alternates: { canonical: `${BASE}/seasons` },
  openGraph: {
    title: 'Japan by season | Unseen Japan',
    description: `${TOTAL_PLACES} places across spring, summer, autumn, winter and year-round.`,
    url: `${BASE}/seasons`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(hubIndexImage()),
  },
};

export default function SeasonsIndexPage() {
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Seasons' },
  ];

  return (
    <HubShell>
      <HubHero
        eyebrow="When to go"
        title="Japan by Season"
        sub="Blossom, matsuri, maples, snow — and the year-round places that anchor any trip. Every place in the hub carries its best season; these five pages gather them."
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="Japan through the seasons"
      />
      <StatBand
        items={[
          { value: String(ALL_SEASONS.length), label: 'Seasons' },
          { value: String(TOTAL_PLACES), label: 'Places' },
          { value: '47', label: 'Prefectures' },
          { value: '9', label: 'Regions' },
        ]}
      />
      <HubSection
        no="01"
        eyebrow="Seasons"
        title="Pick your season"
        sub="Counts overlap: a great shrine can shine in blossom and snow alike, and year-round places ask nothing of the calendar."
      >
        <div className="grid grid-3">
          {ALL_SEASONS.map((season) => (
            <article className="card km-card hub-place-card" key={season}>
              <a
                href={seasonUrl(season)}
                aria-label={`Japan in ${seasonLabel(season)}`}
                tabIndex={-1}
              >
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
        <p className="muted small" style={{ marginTop: 14 }}>
          Festivals follow the calendar most of all — see the{' '}
          <a className="hub-inline-link" href={`${BASE}/festivals`}>Festivals</a>{' '}
          door, or plan around your dates with the{' '}
          <a className="hub-inline-link" href={`${BASE}/plan`}>Trip Planner</a>.
        </p>
      </HubSection>
    </HubShell>
  );
}
