import React from 'react';
import type { Metadata } from 'next';
import { BASE, TOTAL_PLACES, hubUrl, knowledgeMapUrl, searchUrl, type Crumb } from '@/src/lib/hub';
import { hubIndexImage } from '@/src/lib/images';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';

export const metadata: Metadata = {
  title: 'Page not found — a wrong turn in Japan | Unseen Japan',
  description:
    'This page does not exist (yet). Head back to the Knowledge Hub, '
    + 'search all places, or open the Knowledge Map.',
  // Never let a 404 inherit the home page canonical from the root layout.
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Page not found' },
  ];
  const doors: Array<[string, string, string]> = [
    ['🏠 Home', 'Start again from the front door.', `${BASE}/`],
    ['✿ Knowledge Hub', `All ${TOTAL_PLACES} places, regions, prefectures and categories.`, hubUrl()],
    ['🔎 Search', 'Find any place, prefecture, station or dish by name.', searchUrl()],
    ['🗺️ Knowledge Map', 'Every place as a pin — filter and build an itinerary.', knowledgeMapUrl()],
    ['🧭 Prefecture Guide', 'All 47 prefectures, plus ask the Unseen Guide.', `${BASE}/guide`],
    ['📍 All Places', 'Top places, hidden picks and the full index.', `${BASE}/places`],
  ];

  return (
    <HubShell>
      <HubHero
        eyebrow="404 · wrong turn"
        title="This Page Is Still Unseen"
        sub="The page you are looking for does not exist — a mistyped address, an old link, or a place our map has not reached yet. The rest of Japan is one tap away."
        crumbs={crumbs}
        image={hubIndexImage()}
        imageAlt="Unseen Japan"
      >
        <div className="hub-hero-actions">
          <a className="btn btn-sm" href={hubUrl()}>Open the Knowledge Hub</a>
          <a className="btn btn-sm btn-light" href={searchUrl()}>Search places</a>
          <a className="btn btn-sm btn-ghost hub-btn-dark-ghost" href={`${BASE}/`}>
            Back home
          </a>
        </div>
      </HubHero>
      <HubSection
        no="✿"
        eyebrow="Ways back in"
        title="Where would you like to go?"
        sub="The main doors into Unseen Japan — every one a real page."
      >
        <div className="grid grid-3">
          {doors.map(([title, text, href]) => (
            <article className="card km-card hub-place-card" key={href}>
              <div className="km-card-main hub-card-main">
                <h3 className="km-card-name"><a href={href}>{title}</a></h3>
                <p className="small">{text}</p>
              </div>
              <div className="km-card-actions">
                <a className="btn btn-sm btn-ghost" href={href}>Open →</a>
              </div>
            </article>
          ))}
        </div>
      </HubSection>
    </HubShell>
  );
}
