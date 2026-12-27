import React from 'react';
import type { Metadata } from 'next';
import { creditsUrl } from '@/src/lib/hub';
import CreditsView from '@/components/hub/CreditsView';
import { homeHeroImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'Photo credits & licences | Unseen Japan',
  description:
    'Every photograph on Unseen Japan with its author, licence and '
    + 'source — place heroes, hub heroes, food, itinerary covers and more.',
  alternates: { canonical: creditsUrl() },
  openGraph: {
    title: 'Photo credits & licences | Unseen Japan',
    description: 'Authors, licences and sources for every Unseen Japan photograph.',
    url: creditsUrl(),
    type: 'website',
    siteName: 'Unseen Japan',
    images: ogImages(homeHeroImage()),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photo credits & licences | Unseen Japan',
    description: 'Authors, licences and sources for every Unseen Japan photograph.',
    images: ogImages(homeHeroImage())?.map((image) => image.url),
  },
};

export default function CreditsPage() {
  return <CreditsView page={1} />;
}
