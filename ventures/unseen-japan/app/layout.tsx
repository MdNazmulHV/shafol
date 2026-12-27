import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { homeHeroImage, ogImages } from '@/src/lib/images';

/**
 * Root metadata doubles as the home page's own metadata (app/page.tsx is a
 * client component and cannot export metadata); every hub route overrides
 * title/description/canonical/OG with its own. metadataBase makes the
 * BASE-relative canonical and OG image URLs absolute in the rendered head.
 * Set NEXT_PUBLIC_SITE_URL to the production origin (same variable the
 * sitemap uses); NEXT_PUBLIC_BASE_PATH is already inside the canonical
 * paths, so metadataBase is the bare origin.
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://unseen-japan.vercel.app')
  .replace(/\/+$/, '');
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Unseen Japan — by Shafol Ventures',
  description: 'Explore all 47 prefectures of Japan: interactive travel map, prefecture guide, trip planner, trains, famous food, quizzes and a travel diary.',
  alternates: { canonical: `${BASE}/` },
  icons: { icon: `${BASE}/favicon.svg`, shortcut: `${BASE}/favicon.svg` },
  manifest: `${BASE}/manifest.webmanifest`,
  openGraph: {
    title: 'Unseen Japan — by Shafol Ventures',
    description: '917 places across all 47 prefectures: knowledge map, stories, hidden tips, stations, food, festivals and ready itineraries.',
    url: `${BASE}/`,
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(homeHeroImage()),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unseen Japan — by Shafol Ventures',
    description: '917 places across all 47 prefectures of Japan, on one knowledge map.',
    images: ogImages(homeHeroImage())?.map((image) => image.url),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div id="main">{children}</div>
      </body>
    </html>
  );
}
