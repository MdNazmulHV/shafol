import React from 'react';
import type { Metadata } from 'next';
import { firstImage, ogImages } from '@/src/lib/images';

/**
 * Own metadata for /knowledge-map (page.tsx is a client component, so it
 * lives here). Canonical/OG paths are BASE-relative and resolved absolute
 * against metadataBase in app/layout.tsx.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Knowledge Map — 919 places pin by pin | Unseen Japan',
  description:
    'Every Unseen Japan place on one interactive map: filter by region, '
    + 'prefecture, category and season, tap a pin for its story, hidden '
    + 'tip, nearest station and food nearby, and build your itinerary.',
  alternates: { canonical: `${BASE}/knowledge-map` },
  openGraph: {
    title: 'Knowledge Map | Unseen Japan',
    description: '919 places, 47 prefectures, one map. Filter, tap a pin, build your itinerary.',
    url: `${BASE}/knowledge-map`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(firstImage(['hub:knowledge-map-hero', 'hub:hub-index-hero', 'hub:home-hero'])),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Knowledge Map | Unseen Japan',
    description: '919 places across all 47 prefectures of Japan, pin by pin.',
    images: ogImages(firstImage(['hub:knowledge-map-hero', 'hub:hub-index-hero', 'hub:home-hero']))
      ?.map((image) => image.url),
  },
};

export default function KnowledgeMapLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
