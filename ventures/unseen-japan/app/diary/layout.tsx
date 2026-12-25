import React from 'react';
import type { Metadata } from 'next';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const metadata: Metadata = {
  title: 'Travel Diary | Unseen Japan',
  description: 'Stories from the road in Japan, daily place picks, and write and save your own travel diary entries.',
  alternates: { canonical: `${BASE}/diary` },
  openGraph: {
    title: 'Travel Diary | Unseen Japan',
    description: 'Stories from the road in Japan, daily place picks, and write and save your own travel diary entries.',
    url: `${BASE}/diary`,
    type: 'website',
    siteName: 'Unseen Japan',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
