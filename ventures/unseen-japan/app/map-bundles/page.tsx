import React from 'react';
import type { Metadata } from 'next';
import { BASE, creditsUrl } from '@/src/lib/hub';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import Shop from '@/components/Shop';
import { firstImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'Illustrated Japan Map Bundles | Unseen Japan',
  description: 'Original illustrated maps of Japan and its regions, made by Shafol Ventures. Send an order enquiry — no payment is taken on site.',
  alternates: { canonical: `${BASE}/map-bundles` },
  openGraph: { title: 'Illustrated Japan Map Bundles | Unseen Japan', description: 'The complete 47-prefecture map and regional sheets.', url: `${BASE}/map-bundles`, type: 'website', siteName: 'Unseen Japan', images: ogImages(firstImage(['hub:hub-index-hero', 'hub:home-hero'])) },
  twitter: { card: 'summary_large_image', title: 'Illustrated Japan Map Bundles | Unseen Japan', description: 'The complete 47-prefecture map and regional sheets.', images: ogImages(firstImage(['hub:hub-index-hero', 'hub:home-hero']))?.map((image) => image.url) },
};

export default function MapBundlesPage() {
  return (
    <HubShell>
      <HubHero eyebrow="Japan on your wall" title="Map Bundles"
        sub="Our own illustrated sheets: the whole archipelago on one page, and region by region for the corners you love most. Checkout sends an order enquiry and we reply by email — no payment is taken here."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Map bundles' }]} />
      <Shop lang="en" />
      <HubSection no="02" eyebrow="How ordering works" title="An enquiry, not a checkout" alt>
        <div className="grid grid-3">
          {[
            ['Pick your sheets', 'Add the complete map, a single region, or the full bundle to the cart above.'],
            ['Send the enquiry', 'Leave a name and email. Nothing is charged and no card details are asked for.'],
            ['We reply by email', 'Availability, postage and payment are confirmed with you directly before anything is sent.'],
          ].map(([title, body]) => (
            <article key={title} className="card"><div className="card-body">
              <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>{title}</h3>
              <p className="small muted">{body}</p>
            </div></article>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 22 }}>
          Map artwork on this page is original work by Shafol Ventures. Photograph credits for the rest of the site live on the{' '}
          <a href={creditsUrl()}><b>credits page</b></a>.
        </p>
      </HubSection>
    </HubShell>
  );
}
