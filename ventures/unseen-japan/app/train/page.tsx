import React from 'react';
import type { Metadata } from 'next';
import { BASE, stationsUrl } from '@/src/lib/hub';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import Trains from '@/components/Trains';
import { firstImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'Japan Trains — shinkansen and local lines | Unseen Japan',
  description: 'Compare shinkansen and scenic local trains across Japan: routes, durations, fares and how often they run.',
  alternates: { canonical: `${BASE}/train` },
  openGraph: { title: 'Japan Trains | Unseen Japan', description: 'Bullet trains and mountain locals, with durations and fares.', url: `${BASE}/train`, type: 'website', siteName: 'Unseen Japan', images: ogImages(firstImage(['hub:train-nozomi', 'hub:category-station-hero', 'hub:home-hero'])) },
  twitter: { card: 'summary_large_image', title: 'Japan Trains | Unseen Japan', description: 'Bullet trains and mountain locals, with durations and fares.', images: ogImages(firstImage(['hub:train-nozomi', 'hub:category-station-hero', 'hub:home-hero']))?.map((image) => image.url) },
};

export default function TrainPage() {
  return (
    <HubShell>
      <HubHero eyebrow="Japan by rail" title="Trains of Japan"
        sub="The shinkansen gets the headlines, but the slower lines along coasts and through mountain valleys are where the country shows itself. Compare both below — times and fares are estimates, so check before you travel."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Trains' }]}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
          <a className="btn btn-light" href={stationsUrl()}>Station hubs</a>
          <a className="btn" href={`${BASE}/blog/shinkansen-guide`}>Read: Shinkansen, explained simply</a>
        </div>
      </HubHero>
      <Trains lang="en" />
      <HubSection no="02" eyebrow="Before you board" title="Three small rail habits" alt>
        <div className="grid grid-3">
          {[
            ['Arrive ten minutes early', 'Platform markings show exactly where each car stops. Finding your mark early turns boarding into a calm, thirty-second step.'],
            ['Reserve the big-bag seats', 'Oversized luggage needs the rear-row seats on the main shinkansen lines, or a delivery service between hotels.'],
            ['Eat the station', 'Ekiben boxed meals celebrate the town you are leaving. Buying one is both lunch and a souvenir you can taste.'],
          ].map(([title, body]) => (
            <article key={title} className="card"><div className="card-body">
              <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>{title}</h3>
              <p className="small muted">{body}</p>
            </div></article>
          ))}
        </div>
      </HubSection>
    </HubShell>
  );
}
