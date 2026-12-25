import React from 'react';
import type { Metadata } from 'next';
import { BASE, itineraryUrl, itinerariesUrl } from '@/src/lib/hub';
import { ITINERARIES } from '@/src/lib/itineraries';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import Planner from '@/components/Planner';
import { firstImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'Plan a Trip to Japan — days, budget, route | Unseen Japan',
  description: 'Shape a Japan trip around your days and budget, then borrow a ready-made itinerary built from real places.',
  alternates: { canonical: `${BASE}/plan` },
  openGraph: { title: 'Plan a Trip to Japan | Unseen Japan', description: 'A calm planner for days, travellers and budget, plus ready itineraries.', url: `${BASE}/plan`, type: 'website', siteName: 'Unseen Japan', images: ogImages(firstImage(['hub:itinerary-golden-route-cover', 'hub:home-hero'])) },
  twitter: { card: 'summary_large_image', title: 'Plan a Trip to Japan | Unseen Japan', description: 'A calm planner for days, travellers and budget, plus ready itineraries.', images: ogImages(firstImage(['hub:itinerary-golden-route-cover', 'hub:home-hero']))?.map((image) => image.url) },
};

export default function PlanPage() {
  return (
    <HubShell>
      <HubHero eyebrow="Fewer bases, deeper days" title="Plan Your Japan Trip"
        sub="Good Japan trips are usually smaller than first drafts. Set your days and budget below, keep one base for several nights, and leave deliberate gaps — the unplanned hour is often the one you retell."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Plan' }]} />
      <Planner lang="en" />
      <HubSection no="02" eyebrow="Ready-made routes" title="Start from an itinerary"
        sub="Each route is assembled from places in our dataset, paced by their own time-needed estimates. Open one, then bend it around your dates." alt>
        <div className="grid grid-3">
          {ITINERARIES.slice(0, 6).map((it) => (
            <a key={it.slug} className="card" href={itineraryUrl(it.slug)} style={{ display: 'block', height: '100%' }}>
              <div className="card-body">
                <span className="tag">{it.eyebrow}</span>
                <h3 style={{ margin: '10px 0 6px', fontSize: '1.2rem' }}>{it.title}</h3>
                <p className="small muted">{it.description}</p>
                <p className="small muted" style={{ marginTop: 12 }}>{it.pacing} · <b style={{ color: 'var(--vermilion)' }}>Open route →</b></p>
              </div>
            </a>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 22 }}><a href={itinerariesUrl()}><b>See every itinerary →</b></a></p>
      </HubSection>
    </HubShell>
  );
}
