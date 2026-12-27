import React from 'react';
import type { Metadata } from 'next';
import { firstImage, ogImages } from '@/src/lib/images';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Prefecture Guide & Unseen Guide | Unseen Japan',
  description: 'All 47 prefectures of Japan with hidden gems, access, cost and best season, plus ask Unseen Guide for a route shaped around you.',
  alternates: { canonical: `${BASE}/guide` },
  openGraph: {
    title: 'Prefecture Guide & Unseen Guide | Unseen Japan',
    description: 'All 47 prefectures of Japan with hidden gems, access, cost and best season, plus ask Unseen Guide for a route shaped around you.',
    url: `${BASE}/guide`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(firstImage(['hub:hub-index-hero', 'hub:home-hero'])),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prefecture Guide & Unseen Guide | Unseen Japan',
    description: 'All 47 prefectures of Japan with hidden gems, access, cost and best season, plus ask Unseen Guide for a route shaped around you.',
    images: ogImages(firstImage(['hub:hub-index-hero', 'hub:home-hero']))?.map((image) => image.url),
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
