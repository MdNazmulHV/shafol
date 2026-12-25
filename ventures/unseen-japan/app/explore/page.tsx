import React from 'react';
import type { Metadata } from 'next';
import { CATEGORY_COLORS } from '@/src/data/knowledge-shared';
import { knowledgeFacets } from '@/src/data/knowledge';
import {
  ALL_CATEGORIES, BASE, TOTAL_PLACES, categoryUrl, hubUrl,
  type Crumb,
} from '@/src/lib/hub';
import { CATEGORY_COPY } from '@/components/hub/copy';
import { categoryHeroImage, hubIndexImage, ogImages } from '@/src/lib/images';
import SiteImage from '@/components/SiteImage';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: `Explore Japan by category — ${ALL_CATEGORIES.length} ways in | Unseen Japan`,
  description:
    `Browse all ${TOTAL_PLACES} Unseen Japan places by category: famous icons, `
    + 'hidden corners, food, festivals, anime, samurai history, onsen, '
    + 'islands and more — each with stories, stations and food nearby.',
  alternates: { canonical: `${BASE}/explore` },
  openGraph: {
    title: 'Explore Japan by category | Unseen Japan',
    description: `${ALL_CATEGORIES.length} ways to see Japan, ${TOTAL_PLACES} places with stories.`,
    url: `${BASE}/explore`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(hubIndexImage()),
  },
};

export default function ExploreIndexPage() {
  const facets = knowledgeFacets();
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Explore' },
  ];

  return (
    <HubShell>
      <HubHero
        eyebrow="Thirteen ways in"
        title="Explore Japan by Category"
        sub={`Every one of our ${TOTAL_PLACES} places belongs to at least one of these ${ALL_CATEGORIES.length} categories. Pick a lens — famous, hidden, food, festival — and Japan rearranges itself around it.`}
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="Explore Japan by category"
      />
      <StatBand
        items={[
          { value: String(TOTAL_PLACES), label: 'Places' },
          { value: String(ALL_CATEGORIES.length), label: 'Categories' },
          { value: '47', label: 'Prefectures' },
          { value: '9', label: 'Regions' },
        ]}
      />
      <HubSection
        no="01"
        eyebrow="Explore"
        title="All categories"
        sub="Counts overlap on purpose: a castle town can be Famous, Heritage and Samurai/History at once."
      >
        <div className="grid grid-4">
          {ALL_CATEGORIES.map((category) => (
            <article className="card km-card hub-place-card" key={category}>
              <a href={categoryUrl(category)} aria-label={category} tabIndex={-1}>
                <SiteImage
                  image={categoryHeroImage(category)}
                  alt={`${category} Japan`}
                  fallbackLabel={category}
                />
              </a>
              <div className="km-card-main hub-card-main">
                <div className="km-card-top">
                  <span className="tag">
                    <span
                      className="km-dot"
                      style={{ background: CATEGORY_COLORS[category] }}
                      aria-hidden="true"
                    />{' '}
                    {facets.categoryCounts[category] ?? 0} places
                  </span>
                </div>
                <h3 className="km-card-name">
                  <a href={categoryUrl(category)}>{category}</a>
                </h3>
                <p className="small km-card-why">{CATEGORY_COPY[category]}</p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={categoryUrl(category)}>
                  Explore →
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="chip-row" style={{ marginTop: 24 }} aria-label="Thematic doors">
          <a className="chip" href={`${BASE}/anime`}>🎌 Anime &amp; Manga</a>
          <a className="chip" href={`${BASE}/festivals`}>🏮 Festivals</a>
          <a className="chip" href={`${BASE}/samurai`}>⚔️ Samurai &amp; History</a>
          <a className="chip" href={`${BASE}/practical`}>🧭 Practical Guides</a>
          <a className="chip" href={`${BASE}/places`}>All {TOTAL_PLACES} places →</a>
        </div>
      </HubSection>
    </HubShell>
  );
}
