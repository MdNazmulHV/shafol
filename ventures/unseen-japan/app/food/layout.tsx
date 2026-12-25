import React from 'react';
import type { Metadata } from 'next';
import { firstImage, ogImages } from '@/src/lib/images';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Famous Food & Products of Japan | Unseen Japan',
  description: 'What each prefecture tastes like: famous dishes and products across Japan, saved to your personal food list.',
  alternates: { canonical: `${BASE}/food` },
  openGraph: {
    title: 'Famous Food & Products of Japan | Unseen Japan',
    description: 'What each prefecture tastes like: famous dishes and products across Japan, saved to your personal food list.',
    url: `${BASE}/food`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(firstImage(['hub:category-food-hero', 'hub:home-hero'])),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Famous Food & Products of Japan | Unseen Japan',
    description: 'What each prefecture tastes like: famous dishes and products across Japan, saved to your personal food list.',
    images: ogImages(firstImage(['hub:category-food-hero', 'hub:home-hero']))?.map((image) => image.url),
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
