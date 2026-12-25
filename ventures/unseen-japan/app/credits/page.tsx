import React from 'react';
import type { Metadata } from 'next';
import { creditsUrl } from '@/src/lib/hub';
import CreditsView from '@/components/hub/CreditsView';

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
  },
};

export default function CreditsPage() {
  return <CreditsView page={1} />;
}
