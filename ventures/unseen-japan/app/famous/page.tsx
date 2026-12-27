import React from 'react';
import type { Metadata } from 'next';
import { BASE, categoryUrl, collectionStats, hiddenPicks, placesInCategory, topPlaces } from '@/src/lib/hub';
import { categoryHeroImage, ogImages } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import PlaceGrid from '@/components/hub/PlaceGrid';
import StatBand from '@/components/hub/StatBand';

export const metadata: Metadata = {
  title: 'Famous Places in Japan — the icons, done well | Unseen Japan',
  description: 'Japan\'s best-known places with stories, hidden tips and nearest stations — plus quieter alternatives nearby.',
  alternates: { canonical: `${BASE}/famous` },
  openGraph: { title: 'Famous Places in Japan | Unseen Japan', description: 'The icons, with the details that make them worth it.', url: `${BASE}/famous`, type: 'website', siteName: 'Unseen Japan', images: ogImages(categoryHeroImage('Famous')) },
};

export default function FamousPage() {
  const famous = placesInCategory('Famous');
  const stats = collectionStats(famous);
  const icons = topPlaces(famous, 12);
  const quieter = hiddenPicks(famous, 6, { excludeIds: new Set(icons.map((p) => p.id)) });
  return (
    <HubShell>
      <HubHero eyebrow="The icons, without the crush" title="Famous Places in Japan"
        sub="Famous does not have to mean frantic. Start early, read the story behind the postcard, and pair each icon with somewhere quieter in the same prefecture."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'Famous' }]}
        image={categoryHeroImage('Famous')} imageAlt="A famous place in Japan" />
      <HubSection no="01" eyebrow="At a glance" title="The famous list, counted">
        <StatBand variant="cards" items={[
          { value: String(stats.total), label: 'famous places' },
          { value: String(stats.prefectures), label: 'prefectures' },
          { value: String(stats.stationHubs), label: 'station hubs' },
          { value: String(stats.hidden), label: 'also hidden gems' },
        ]} />
        <PlaceGrid places={icons} columns={3} />
        <p className="small muted" style={{ marginTop: 22 }}>
          <a href={categoryUrl('Famous')}><b>Browse every famous place →</b></a>
        </p>
      </HubSection>
      <HubSection no="02" eyebrow="Pair the icon" title="Quieter corners to add on"
        sub="Places our editors flag as hidden, drawn from the same famous-place pool — the detour that balances the headline sight." alt>
        <PlaceGrid places={quieter} columns={3} />
      </HubSection>
    </HubShell>
  );
}
