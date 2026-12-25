import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { creditsUrl } from '@/src/lib/hub';
import CreditsView, { creditsPageCount } from '@/components/hub/CreditsView';
import { homeHeroImage, ogImages } from '@/src/lib/images';

export function generateStaticParams() {
  return Array.from({ length: creditsPageCount() - 1 }, (_, i) => ({
    page: String(i + 2),
  }));
}

export function generateMetadata({ params }: { params: { page: string } }): Metadata {
  return {
    title: `Photo credits & licences, page ${params.page} | Unseen Japan`,
    description: 'Authors, licences and sources for every Unseen Japan photograph.',
    alternates: { canonical: `${creditsUrl()}/${params.page}` },
    openGraph: {
      title: `Photo credits & licences, page ${params.page} | Unseen Japan`,
      description: 'Authors, licences and sources for every Unseen Japan photograph.',
      url: `${creditsUrl()}/${params.page}`,
      type: 'website',
      siteName: 'Unseen Japan',
      images: ogImages(homeHeroImage()),
    },
    twitter: {
      card: 'summary_large_image',
      title: `Photo credits & licences, page ${params.page} | Unseen Japan`,
      description: 'Authors, licences and sources for every Unseen Japan photograph.',
      images: ogImages(homeHeroImage())?.map((image) => image.url),
    },
  };
}

export default function CreditsPagedPage({ params }: { params: { page: string } }) {
  const page = Number(params.page);
  if (!Number.isInteger(page) || page < 2 || page > creditsPageCount()) notFound();
  return <CreditsView page={page} />;
}
