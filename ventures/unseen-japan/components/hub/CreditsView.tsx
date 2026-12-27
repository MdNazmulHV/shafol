import React from 'react';
import { creditsUrl, hubUrl, type Crumb } from '@/src/lib/hub';
import { allImages, imageCredit, type SiteImage as SiteImageData } from '@/src/lib/images';
import { PHOTOS } from '@/src/data/photos';
import HubShell from '@/components/hub/HubShell';
import HubHero from '@/components/hub/HubHero';
import HubSection from '@/components/hub/HubSection';
import SiteImage from '@/components/SiteImage';

/**
 * /credits — every photograph in the image collection, with
 * author, licence and source link, plus the legacy Wikimedia Commons
 * photos still used as fallbacks. Hero images also carry a small
 * credit caption in place; this page is the complete list.
 */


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

export const CREDITS_PAGE_SIZE = 96;

export function creditsPageCount(): number {
  const seen = new Set<string>();
  const total = allImages().filter((i) => !seen.has(i.src) && seen.add(i.src)).length;
  return Math.max(1, Math.ceil(total / CREDITS_PAGE_SIZE));
}

export default function CreditsView({ page = 1 }: { page?: number }) {
  // Manifest alias keys (train routes, diary slugs) share one file with
  // their service/article key; list each photograph once.
  const seenSrc = new Set<string>();
  const images = allImages().filter((image) => {
    if (seenSrc.has(image.src)) return false;
    seenSrc.add(image.src);
    return true;
  });
  // Static pagination: rendering all 1,118 credit cards in one HTML
  // document was the heaviest page on the site. 96 per page, prerendered.
  const pageCount = Math.max(1, Math.ceil(images.length / CREDITS_PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pageCount);
  const pageImages = images.slice((current - 1) * CREDITS_PAGE_SIZE, current * CREDITS_PAGE_SIZE);
  const places = pageImages.filter((image) => image.key.startsWith('place:'));
  const hubs = pageImages.filter((image) => image.key.startsWith('hub:'));
  const other = pageImages.filter(
    (image) => !image.key.startsWith('place:') && !image.key.startsWith('hub:'),
  );
  const isLast = current === pageCount;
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
          eyebrow="Photo collection"
          title="No photographs yet"
          sub="The photo collection is still being prepared, so place and hub pages are showing their gradient artwork for now. Credits will list here automatically as photographs are added."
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

      {isLast ? (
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
      ) : null}
      {pageCount > 1 ? (
        <nav className="wrap" aria-label="Credits pages" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: '0 22px 64px' }}>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <a key={n} className={`chip ${n === current ? 'on' : ''}`}
              href={n === 1 ? creditsUrl() : `${creditsUrl()}/${n}`}
              aria-current={n === current ? 'page' : undefined}>
              {n}
            </a>
          ))}
        </nav>
      ) : null}
    </HubShell>
  );
}
