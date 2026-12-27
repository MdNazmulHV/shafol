import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALL_REGIONS, ALL_SEASONS, breadcrumbJsonLd, hubUrl, itemListJsonLd,
  jsonLdScript, placesInSeason, regionUrl, seasonFromSlug, seasonLabel,
  seasonUrl, slugify, topPlaces, truncate, type Crumb,
} from '@/src/lib/hub';
import { SEASON_COPY } from '@/components/hub/copy';
import { ogImages, seasonHeroImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import CollectionBody from '@/components/hub/CollectionBody';
import type { PlaceGroup } from '@/components/hub/PlaceLinkIndex';

export function generateStaticParams(): Array<{ season: string }> {
  return ALL_SEASONS.map((season) => ({ season: slugify(season) }));
}

export function generateMetadata(
  { params }: { params: { season: string } },
): Metadata {
  const season = seasonFromSlug(params.season);
  if (!season) return { title: 'Season not found — Unseen Japan' };
  const places = placesInSeason(season);
  const title = `Japan in ${seasonLabel(season).toLowerCase()} — ${places.length} places | Unseen Japan`;
  const description = truncate(SEASON_COPY[season] ?? '');
  return {
    title,
    description,
    alternates: { canonical: seasonUrl(season) },
    openGraph: {
      title, description, url: seasonUrl(season),
      type: 'website', siteName: 'Unseen Japan',
      images: ogImages(seasonHeroImage(season)),
    },
  };
}

export default function SeasonPage({ params }: { params: { season: string } }) {
  const season = seasonFromSlug(params.season);
  if (!season) notFound();
  const places = placesInSeason(season);
  const label = seasonLabel(season);

  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Seasons', href: hubUrl('#seasons') },
    { label },
  ];

  const allGroups: PlaceGroup[] = ALL_REGIONS.map((region) => ({
    title: region,
    href: regionUrl(region),
    places: places.filter((p) => p.region === region),
  }));

  const jsonLd = {
    '@graph': [
      itemListJsonLd(
        `Best places in Japan in ${label.toLowerCase()}`,
        topPlaces(places, 20),
        seasonUrl(season),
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
        eyebrow={`Season · ${places.length} places`}
        title={`Japan in ${label}`}
        sub={SEASON_COPY[season]}
        crumbs={crumbs}
        image={seasonHeroImage(season)}
        imageAlt={`Japan in ${label}`}
      >
        <div className="chip-row hub-hero-chips">
          {ALL_SEASONS.map((other) => (
            <a
              key={other}
              className={`chip hub-chip-dark${other === season ? ' on' : ''}`}
              href={seasonUrl(other)}
              aria-current={other === season ? 'page' : undefined}
            >
              {seasonLabel(other)}
            </a>
          ))}
        </div>
      </HubHero>
      <CollectionBody
        places={places}
        scopeLabel={`in ${label.toLowerCase()}`}
        allGroups={allGroups}
      />
    </HubShell>
  );
}
