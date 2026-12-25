import React from 'react';
import type { Metadata } from 'next';
import {
  breadcrumbJsonLd, hubUrl, itinerariesUrl, jsonLdScript, knowledgeMapUrl,
  savedUrl, type Crumb,
} from '@/src/lib/hub';
import { hubImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import SavedPlaces from '@/components/hub/SavedPlaces';

export const metadata: Metadata = {
  title: 'Saved places, itinerary & visited prefectures | Unseen Japan',
  description:
    'Your saved Japan: places you starred, the itinerary you are building '
    + 'on the Knowledge Map, and the prefectures you have marked visited.',
  alternates: { canonical: savedUrl() },
  robots: { index: false, follow: true },
};

export default function SavedPage() {
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Saved' },
  ];
  return (
    <HubShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript({ '@graph': [breadcrumbJsonLd(crumbs)] }),
        }}
      />
      <HubHero
        eyebrow="Your Japan"
        title="Saved & Visited"
        sub="Places you saved, the itinerary you are building, and your visited-prefecture stamps — kept on this device and synced with your travel map."
        crumbs={crumbs}
        image={hubImage('saved-hero')}
        imageAlt="Saved places in Japan"
      >
        <div className="hub-hero-actions">
          <a className="btn btn-sm" href={knowledgeMapUrl()}>
            Add places on the Knowledge Map
          </a>
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={itinerariesUrl()}>
            Ready itineraries
          </a>
        </div>
      </HubHero>
      <section className="section">
        <div className="wrap">
          <SavedPlaces />
        </div>
      </section>
    </HubShell>
  );
}
