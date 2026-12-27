import React from 'react';
import type { Metadata } from 'next';
import { KNOWLEDGE_PLACES, knowledgeFacets } from '@/src/data/knowledge';
import {
  ALL_CATEGORIES, ALL_REGIONS, BASE, TOTAL_PLACES, categoryUrl, hiddenPicks,
  hubUrl, knowledgeMapUrl, regionUrl, searchUrl, topPlaces, type Crumb,
} from '@/src/lib/hub';
import { hubIndexImage, ogImages } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import PlaceGrid from '@/components/hub/PlaceGrid';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: `All ${TOTAL_PLACES} places in Japan — stories, stations & food | Unseen Japan`,
  description:
    `The complete Unseen Japan place index: ${TOTAL_PLACES} places across `
    + '47 prefectures, each with its story, hidden tip, nearest station '
    + 'and food nearby. Start with the top places, or search them all.',
  alternates: { canonical: `${BASE}/places` },
  openGraph: {
    title: `All ${TOTAL_PLACES} places in Japan | Unseen Japan`,
    description: 'Top places, hidden picks, and search across the whole knowledge base.',
    url: `${BASE}/places`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(hubIndexImage()),
  },
};

export default function PlacesIndexPage() {
  const facets = knowledgeFacets();
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Places' },
  ];

  return (
    <HubShell>
      <HubHero
        eyebrow="The complete index"
        title={`All ${TOTAL_PLACES} Places`}
        sub="Every place in the Knowledge Hub has its own page — story, hidden tip, nearest station, food nearby and what to pair it with. Start with the essentials below, then search or browse by category and region."
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="Places across Japan"
      >
        <div className="hub-hero-actions">
          <a className="btn btn-sm" href={searchUrl()}>🔎 Search all places</a>
          <a className="btn btn-sm btn-light" href={knowledgeMapUrl()}>
            Open the Knowledge Map
          </a>
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={hubUrl()}>
            Knowledge Hub
          </a>
        </div>
      </HubHero>
      <StatBand
        items={[
          { value: String(TOTAL_PLACES), label: 'Places' },
          { value: '47', label: 'Prefectures' },
          { value: String(ALL_REGIONS.length), label: 'Regions' },
          { value: String(ALL_CATEGORIES.length), label: 'Categories' },
        ]}
      />
      <HubSection
        no="01"
        eyebrow="Highlights"
        title="Top places in Japan"
        sub="The essential icons, from the famous entries across all 47 prefectures."
      >
        <PlaceGrid places={topPlaces(KNOWLEDGE_PLACES, 12)} />
      </HubSection>
      <HubSection
        no="02"
        eyebrow="Unseen Japan"
        title="Hidden picks"
        sub="The quieter Japan most visitors never name."
        alt
      >
        <PlaceGrid places={hiddenPicks(KNOWLEDGE_PLACES, 6)} />
      </HubSection>
      <HubSection
        no="03"
        eyebrow="Browse"
        title="Find the rest by category or region"
        sub="All 917 place pages are reachable through search, the Knowledge Map, and these two indexes."
      >
        <h3 style={{ fontSize: '1.2rem', marginBottom: 12 }}>By category</h3>
        <div className="chip-row" style={{ marginBottom: 24 }}>
          {ALL_CATEGORIES.map((category) => (
            <a key={category} className="chip" href={categoryUrl(category)}>
              {category} · {facets.categoryCounts[category] ?? 0}
            </a>
          ))}
          <a className="chip" href={`${BASE}/explore`}>All categories →</a>
        </div>
        <h3 style={{ fontSize: '1.2rem', marginBottom: 12 }}>By region</h3>
        <div className="chip-row">
          {ALL_REGIONS.map((region) => (
            <a key={region} className="chip" href={regionUrl(region)}>
              {region} · {facets.regionCounts[region] ?? 0}
            </a>
          ))}
          <a className="chip" href={`${BASE}/regions`}>All regions →</a>
          <a className="chip" href={`${BASE}/prefectures`}>All 47 prefectures →</a>
          <a className="chip" href={searchUrl()}>🔎 Search places</a>
        </div>
      </HubSection>
    </HubShell>
  );
}
