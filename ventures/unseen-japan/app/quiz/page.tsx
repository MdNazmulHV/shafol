import React from 'react';
import type { Metadata } from 'next';
import { BASE, hubUrl } from '@/src/lib/hub';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import Quiz from '@/components/Quiz';
import { firstImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'Japan Quiz — test what you know | Unseen Japan',
  description: 'A friendly quiz on Japan: prefectures, food, trains and customs, with an explanation after every answer.',
  alternates: { canonical: `${BASE}/quiz` },
  openGraph: { title: 'Japan Quiz | Unseen Japan', description: 'How well do you know the archipelago? Play and learn.', url: `${BASE}/quiz`, type: 'website', siteName: 'Unseen Japan', images: ogImages(firstImage(['hub:category-famous-hero', 'hub:home-hero'])) },
  twitter: { card: 'summary_large_image', title: 'Japan Quiz | Unseen Japan', description: 'How well do you know the archipelago? Play and learn.', images: ogImages(firstImage(['hub:category-famous-hero', 'hub:home-hero']))?.map((image) => image.url) },
};

export default function QuizPage() {
  return (
    <HubShell>
      <HubHero eyebrow="Play, then wander" title="The Japan Quiz"
        sub="Every wrong answer is a place to add to your map. Play a round, read the explanations, then follow the trail into the Knowledge Hub."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Quiz' }]}>
        <div style={{ marginTop: 20 }}><a className="btn btn-light" href={hubUrl()}>Explore what you missed</a></div>
      </HubHero>
      <Quiz lang="en" />
    </HubShell>
  );
}
