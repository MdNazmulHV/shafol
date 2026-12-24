import React from 'react';
import type { Metadata } from 'next';
import { KNOWLEDGE_PLACES } from '@/src/data/knowledge';
import {
  BASE, breadcrumbJsonLd, hubUrl, itemListJsonLd, jsonLdScript,
  placesInRegion, type Crumb,
} from '@/src/lib/hub';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import CollectionBody from '@/components/hub/CollectionBody';
import type { PlaceGroup } from '@/components/hub/PlaceLinkIndex';

const guides = placesInRegion('Nationwide');

export const metadata: Metadata = {
  title: 'Practical Japan — passes, etiquette, seasons and know-how | Unseen Japan',
  description:
    'Nationwide Japan know-how from the knowledge base: rail passes, IC cards, onsen etiquette, '
    + 'halal-friendly eating, crowd avoidance and seasonal planning. Verify live details before booking.',
  alternates: { canonical: `${BASE}/practical` },
  openGraph: {
    title: 'Practical Japan | Unseen Japan',
    description: 'Japan know-how guides from the 919-place knowledge base.',
    url: `${BASE}/practical`,
    type: 'website',
    siteName: 'Unseen Japan',
  },
};

export default function PracticalPage() {
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Practical Japan' },
  ];
  const allGroups: PlaceGroup[] = [{
    title: 'Nationwide guides',
    places: guides,
  }];
  void KNOWLEDGE_PLACES;
  return (
    <HubShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(itemListJsonLd('Practical Japan guides', guides, `${BASE}/practical`)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(crumbs)) }}
      />
      <HubHero
        eyebrow="Knowledge Hub · Practical"
        title="Practical Japan"
        sub={'Passes, etiquette, seasons, food know-how and crowd wisdom from the knowledge base. '
          + 'Prices, dates and rules change — treat figures as estimates and verify live before booking.'}
        crumbs={crumbs}
      />
      <CollectionBody
        places={guides}
        scopeLabel="for practical Japan"
        allGroups={allGroups}
      />
    </HubShell>
  );
}
