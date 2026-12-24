import React from 'react';
import type { Metadata } from 'next';
import { creditsUrl, hubUrl, type Crumb } from '@/src/lib/hub';
import { allImages, imageCredit, type SiteImage as SiteImageData } from '@/src/lib/images';
import { PHOTOS } from '@/src/data/photos';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import SiteImage from '@/components/SiteImage';

/**
 * /credits — every photograph wired through src/data/images.json, with
 * author, licence and source link, plus the legacy Wikimedia Commons
 * photos still used as fallbacks. Hero images also carry a small
 * credit caption in place; this page is the complete list.
 */

export const metadata: Metadata = {
  title: 'Photo credits & licences | Unseen Japan',
  description:
    'Every photograph on Unseen Japan with its author, licence and '
    + 'source — place heroes, hub heroes, food, itinerary covers and more.',
  alternates: { canonical: creditsUrl() },
  openGraph: {
    title: 'Photo credits & licences | Unseen Japan',
    description: 'Authors, licences and sources for every Unseen Japan photograph.',
    url: creditsUrl(),
    type: 'website',
    siteName: 'Unseen Japan',
  },
};

function CreditCard({ image }: { image: SiteImageData }) {
  const name = image.alt || image.key;
  return (
    <article className="card km-card hub-place-card credit-card">
      <SiteImage image={image} alt={name} ratio="4-3" />
      <div className="km-card-main hub-card-main">
        <h3 className="km-card-name">{name}</h3>
        <p className="small muted credit-meta">
          <code>{image.key}</code>
          {image.width && image.height ? ` · ${image.width}×${image.height}` : ''}
        </p>
        <p className="small credit-meta">
          {imageCredit(image) || 'Author not recorded'}
          {image.licence && image.attribution ? ` · ${image.licence}` : ''}
        </p>
        {image.altBn ? <p className="small muted">{image.altBn}</p> : null}
      </div>
      {image.sourceUrl ? (
        <div className="km-card-actions">
          <a
            className="btn btn-sm btn-ghost"
            href={image.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Source ↗
          </a>
        </div>
      ) : null}
    </article>
  );
}

export default function CreditsPage() {
  // Manifest alias keys (train routes, diary slugs) share one file with
  // their service/article key; list each photograph once.
  const seenSrc = new Set<string>();
  const images = allImages().filter((image) => {
    if (seenSrc.has(image.src)) return false;
    seenSrc.add(image.src);
    return true;
  });
  const places = images.filter((image) => image.key.startsWith('place:'));
  const hubs = images.filter((image) => image.key.startsWith('hub:'));
  const other = images.filter(
    (image) => !image.key.startsWith('place:') && !image.key.startsWith('hub:'),
  );
  const crumbs: Crumb[] = [
    { label: 'Knowledge Hub', href: hubUrl() },
    { label: 'Photo credits' },
  ];

  return (
    <HubShell>
      <HubHero
        eyebrow="Sources & licences"
        title="Photo Credits"
        sub={`Every photograph wired into Unseen Japan — ${images.length} manifest images across place pages, hubs, food, itineraries and the home page — with its author, licence and source. ছবির কৃতিত্ব: প্রতিটি ছবির লেখক, লাইসেন্স ও উৎস এখানে দেওয়া আছে।`}
        crumbs={crumbs}
      />

      {images.length === 0 ? (
        <HubSection
          no="01"
          eyebrow="Manifest"
          title="No manifest images yet"
          sub="The image manifest (src/data/images.json) is empty, so place and hub surfaces are showing their gradient fallbacks. Credits will list here automatically as images land."
        >
          <div className="empty">
            Nothing to credit yet — check back as the photo collection lands.
          </div>
        </HubSection>
      ) : null}

      {places.length > 0 ? (
        <HubSection
          no="01"
          eyebrow="Place heroes"
          title={`Places (${places.length})`}
          sub="One hero photograph per place page, reused on its cards, map pin detail, search results and itinerary stops."
        >
          <div className="grid grid-4">
            {places.map((image) => <CreditCard key={image.key} image={image} />)}
          </div>
        </HubSection>
      ) : null}

      {hubs.length > 0 ? (
        <HubSection
          no="02"
          eyebrow="Hubs & covers"
          title={`Hubs, food & covers (${hubs.length})`}
          sub="Region, prefecture, category, season and station heroes, itinerary covers, dish photographs and index tiles."
          alt
        >
          <div className="grid grid-4">
            {hubs.map((image) => <CreditCard key={image.key} image={image} />)}
          </div>
        </HubSection>
      ) : null}

      {other.length > 0 ? (
        <HubSection
          no="03"
          eyebrow="More"
          title={`Other images (${other.length})`}
        >
          <div className="grid grid-4">
            {other.map((image) => <CreditCard key={image.key} image={image} />)}
          </div>
        </HubSection>
      ) : null}

      <HubSection
        no="§"
        eyebrow="Wikimedia Commons"
        title={`Legacy photographs (${PHOTOS.length})`}
        sub="The original credited Wikimedia Commons set, still used where a manifest image has not landed yet (for example the home hero fallback)."
        alt={hubs.length > 0}
      >
        <div className="grid grid-3">
          {PHOTOS.map((photo, i) => (
            <article className="card km-card hub-place-card" key={`${photo.source}-${i}`}>
              <div className="km-card-main hub-card-main">
                <h3 className="km-card-name">{photo.location}</h3>
                <p className="small credit-meta">
                  {photo.credit}{photo.licence ? ` · ${photo.licence}` : ''}
                </p>
              </div>
              {photo.source ? (
                <div className="km-card-actions">
                  <a
                    className="btn btn-sm btn-ghost"
                    href={photo.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source ↗
                  </a>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </HubSection>
    </HubShell>
  );
}
