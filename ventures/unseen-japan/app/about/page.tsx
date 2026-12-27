import React from 'react';
import type { Metadata } from 'next';
import { BASE, creditsUrl, hubUrl, knowledgeMapUrl, TOTAL_PLACES } from '@/src/lib/hub';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import StatBand from '@/components/hub/StatBand';
import { homeHeroImage, ogImages } from '@/src/lib/images';

export const metadata: Metadata = {
  title: 'About Unseen Japan — a Shafol Ventures project',
  description: 'Why Unseen Japan exists: a knowledge hub for all 47 prefectures, built by Shafol Ventures for travellers who go beyond the famous route.',
  alternates: { canonical: `${BASE}/about` },
  openGraph: { title: 'About Unseen Japan', description: 'A Shafol Ventures project mapping all 47 prefectures of Japan.', url: `${BASE}/about`, type: 'website', siteName: 'Unseen Japan', images: ogImages(homeHeroImage()) },
  twitter: { card: 'summary_large_image', title: 'About Unseen Japan', description: 'A Shafol Ventures project mapping all 47 prefectures of Japan.', images: ogImages(homeHeroImage())?.map((image) => image.url) },
};

export default function AboutPage() {
  return (
    <HubShell>
      <HubHero eyebrow="A Shafol Ventures project" title="About Unseen Japan"
        sub="Most itineraries visit the same few cities. We built this site for the other Japan — the prefectures, stations and small towns that rarely make the brochure."
        crumbs={[{ label: 'Home', href: `${BASE}/` }, { label: 'About' }]} />
      <HubSection no="01" eyebrow="Why we made it" title="The whole archipelago, not just the highlights">
        <StatBand variant="cards" items={[
          { value: String(TOTAL_PLACES), label: 'places mapped' },
          { value: '47', label: 'prefectures' },
          { value: '9', label: 'regions' },
          { value: '2', label: 'languages · EN / বাংলা' },
        ]} />
        <div className="article-body" style={{ maxWidth: 760, marginTop: 26 }}>
          <p>
            Unseen Japan is a knowledge hub for travelling the full length of the country. Every place in the
            dataset carries the practical details a traveller actually needs — the nearest station, how long to
            allow, the best season, what to eat nearby — alongside the story that makes it worth the train ride.
          </p>
          <p>
            We write for two readers at once: the first-time visitor planning a calm first week, and the returning
            traveller looking for a reason to go one prefecture further. That is why famous sights sit beside hidden
            ones here, and why our diary is published in both English and Bangla.
          </p>
          <p>
            Unseen Japan is created and maintained by Shafol Ventures. Times, fares and seasons on this site are
            guidance gathered for planning; always confirm the details that matter before you travel.
          </p>
        </div>
      </HubSection>
      <HubSection no="02" eyebrow="Credits & contact" title="Sources, and how to reach us" alt>
        <div className="grid grid-3">
          <article className="card"><div className="card-body">
            <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>Photo credits</h3>
            <p className="small muted">Every photograph on the site, with its author, licence and source. Our map artwork is original and credited as such.</p>
            <p style={{ marginTop: 12 }}><a className="btn btn-sm btn-ghost" href={creditsUrl()}>View credits</a></p>
          </div></article>
          <article className="card"><div className="card-body">
            <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>Contact</h3>
            <p className="small muted">Questions, corrections or a place we should add? Reach the team through the contact section on the home page, or send a map order enquiry and we will reply by email.</p>
            <p style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <a className="btn btn-sm" href={`${BASE}/#contact`}>Contact us</a>
              <a className="btn btn-sm btn-ghost" href={`${BASE}/map-bundles`}>Map bundles</a>
            </p>
          </div></article>
          <article className="card"><div className="card-body">
            <h3 style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>Start exploring</h3>
            <p className="small muted">Open the map, browse the hub by region or season, or read the diary before your next journey.</p>
            <p style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <a className="btn btn-sm" href={knowledgeMapUrl()}>Knowledge Map</a>
              <a className="btn btn-sm btn-ghost" href={hubUrl()}>Knowledge Hub</a>
              <a className="btn btn-sm btn-ghost" href={`${BASE}/blog`}>Blog</a>
            </p>
          </div></article>
        </div>
      </HubSection>
    </HubShell>
  );
}
