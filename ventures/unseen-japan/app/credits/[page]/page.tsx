import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { creditsUrl } from '@/src/lib/hub';
import CreditsView, { creditsPageCount } from '@/components/hub/CreditsView';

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
  };
}

export default function CreditsPagedPage({ params }: { params: { page: string } }) {
  const page = Number(params.page);
  if (!Number.isInteger(page) || page < 2 || page > creditsPageCount()) notFound();
  return <CreditsView page={page} />;
}
