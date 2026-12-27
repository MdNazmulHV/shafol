import React from 'react';
import type { Metadata } from 'next';
import { BASE, hubUrl, knowledgeMapUrl, searchUrl, TOTAL_PLACES } from '@/src/lib/hub';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import TravelMap from '@/components/TravelMap';
import Guide from '@/components/Guide';
import { firstImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'Japan Travel Map — 47 prefectures | Unseen Japan',
  description: 'Mark the prefectures you have visited, browse all 47, then open the Knowledge Map for every place pin by pin.',
  alternates: { canonical: `${BASE}/map` },
  openGraph: { title: 'Japan Travel Map | Unseen Japan', description: 'All 47 prefectures on one map, with a guide to each region.', url: `${BASE}/map`, type: 'website', siteName: 'Unseen Japan', images: ogImages(firstImage(['hub:hub-index-hero', 'hub:home-hero'])) },
  twitter: { card: 'summary_large_image', title: 'Japan Travel Map | Unseen Japan', description: 'All 47 prefectures on one map, with a guide to each region.', images: ogImages(firstImage(['hub:hub-index-hero', 'hub:home-hero']))?.map((image) => image.url) },
};

export default function MapPage() {
  return (
    <HubShell>
      <HubHero eyebrow="Start with the shape of the country" title="Japan Travel Map"
        sub={`Trace the archipelago from Hokkaido to Okinawa, stamp the prefectures you have already walked, and use the gaps as your next itinerary. For all ${TOTAL_PLACES} individual places, open the Knowledge Map.`}
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Map' }]}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
          <a className="btn btn-light" href={knowledgeMapUrl()}>Open the Knowledge Map</a>
          <a className="btn" href={hubUrl()}>Browse the Knowledge Hub</a>
          <a className="btn btn-ghost" href={searchUrl()} style={{ color: '#fff', borderColor: 'rgba(255,255,255,.55)' }}>Search places</a>
        </div>
      </HubHero>
      <TravelMap lang="en" />
      <HubSection no="02" eyebrow="Prefecture by prefecture" title="Read the map, region by region"
        sub="Each prefecture card below opens its own guide: capital, local food, best season and the quieter corners worth the detour.">
        <p className="small muted">Prefer a list? <a href={hubUrl('#regions')}><b>Jump to the region index →</b></a></p>
      </HubSection>
      <Guide lang="en" />
    </HubShell>
  );
}
