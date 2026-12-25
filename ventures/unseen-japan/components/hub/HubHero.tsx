import React from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import type { Crumb } from '@/src/lib/hub';
import type { SiteImage } from '@/src/lib/images';
import { imageAltText, imageCreditText } from '@/components/SiteImage';
import Breadcrumbs from './Breadcrumbs';

/**
 * Dark page head in the Knowledge Map page style. When the manifest has
 * a hero image for this page it becomes the background under the same
 * indigo gradient overlay, with a small credit caption; without one the
 * header is exactly the existing gradient.
 */
export default function HubHero({
  eyebrow,
  title,
  sub,
  crumbs,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  crumbs: Crumb[];
  image?: SiteImage | null;
  /** Fallback alt when the manifest alt is empty (defaults to title). */
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  const credit = image ? imageCreditText(image) : '';
  return (
    <header className={`km-page-head${image ? ' has-img' : ''}`}>
      {image ? (
        <OptimizedImage
          className="hub-hero-img"
          src={image.src.startsWith('/') ? image.src : image.url}
          alt={imageAltText(image, 'en', imageAlt ?? title)}
          sizes="100vw"
          eager
          width={image.width}
          height={image.height}
        />
      ) : null}
      <div className="wrap">
        <Breadcrumbs crumbs={crumbs} onDark />
        <p className="eyebrow" style={{ color: '#ffd9a0', marginTop: 18 }}>
          {eyebrow}
        </p>
        <h1>{title}</h1>
        {sub ? <p className="hub-hero-sub">{sub}</p> : null}
        {children}
      </div>
      {image && credit ? (
        <p className="img-credit">
          Photo:{' '}
          {image.sourceUrl ? (
            <a href={image.sourceUrl} target="_blank" rel="noreferrer">{credit}</a>
          ) : credit}
        </p>
      ) : null}
    </header>
  );
}
