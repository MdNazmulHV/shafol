import React from 'react';
import type { Metadata } from 'next';
import { BASE } from '@/src/lib/hub';
import { ARTICLES } from '@/src/data/diary';
import { firstImage, hubImage, ogImages } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import SiteImage from '@/components/SiteImage';

export const metadata: Metadata = {
  title: 'Japan Travel Blog & Diary | Unseen Japan',
  description: 'Slow-travel notes from Japan in English and Bangla: first weeks, onsen manners, shinkansen basics, budgets and winter.',
  alternates: { canonical: `${BASE}/blog` },
  openGraph: { title: 'Japan Travel Blog | Unseen Japan', description: 'Stories from slow trains, small towns and the edges of the map.', url: `${BASE}/blog`, type: 'website', siteName: 'Unseen Japan', images: ogImages(firstImage(['hub:diary-first-week-japan', 'hub:home-hero'])) },
  twitter: { card: 'summary_large_image', title: 'Japan Travel Blog | Unseen Japan', description: 'Stories from slow trains, small towns and the edges of the map.', images: ogImages(firstImage(['hub:diary-first-week-japan', 'hub:home-hero']))?.map((image) => image.url) },
};

export default function BlogPage() {
  const articles = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <HubShell>
      <HubHero eyebrow="Stories from the road" title="Blog & Travel Diary"
        sub="Notes written for travellers who would rather understand one neighbourhood than photograph ten. Some pieces are in English, some in Bangla — each is labelled."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Blog' }]} />
      <HubSection no="01" eyebrow="Latest first" title="All stories">
        <div className="grid grid-3">
          {articles.map((a) => (
            <a key={a.id} className="card" href={`${BASE}/blog/${a.slug}`} style={{ display: 'block', height: '100%' }}>
              <SiteImage image={hubImage(`diary-${a.slug}`)} alt={a.title} ratio="4-3" fallbackLabel={a.category} fallbackMark="✎" />
              <div className="card-body">
                <span className="tag">{a.category}</span>{' '}
                <span className="tag tag-indigo">{a.lang === 'bn' ? 'বাংলা' : 'English'}</span>
                <h3 style={{ margin: '10px 0 6px', fontSize: '1.2rem' }}>{a.title}</h3>
                <p className="small muted">{a.excerpt}</p>
                <p className="small muted" style={{ marginTop: 12 }}>
                  {a.date} · {a.readMins} min read · <b style={{ color: 'var(--vermilion)' }}>Read →</b>
                </p>
              </div>
            </a>
          ))}
        </div>
      </HubSection>
    </HubShell>
  );
}
