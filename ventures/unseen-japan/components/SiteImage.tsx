import React from 'react';
import type { SiteImage as SiteImageData } from '@/src/lib/images';

/**
 * One wired manifest image (or its gradient fallback) in the site look.
 *
 * Plain <img> on purpose: manifest files are pre-sized WebP under
 * public/images, and a plain tag keeps NEXT_PUBLIC_BASE_PATH handling
 * exact (the src arrives BASE-resolved from src/lib/images.ts or the
 * /api/images + /api/places payloads). The wrapper carries the
 * aspect-ratio so lazy loading never shifts layout; missing images get
 * the brand gradient/pattern with a label, never a wrong photo.
 *
 * Safe in server and client components (type-only manifest import).
 */

export type ImageRatio = '16-9' | '21-9' | '4-3' | '3-2' | '1-1';

export function imageAltText(
  image: SiteImageData,
  lang: 'en' | 'bn',
  fallback: string,
): string {
  return (lang === 'bn' ? image.altBn || image.alt : image.alt) || fallback;
}

export function imageCreditText(image: SiteImageData): string {
  if (image.attribution) return image.attribution;
  return [image.author, image.licence].filter(Boolean).join(' · ');
}

export default function SiteImage({
  image,
  alt,
  lang = 'en',
  ratio = '16-9',
  className = '',
  eager = false,
  credit = false,
  fallbackLabel,
  fallbackMark = '✿',
}: {
  image: SiteImageData | null | undefined;
  /** Fallback alt when the manifest alt is empty. */
  alt: string;
  lang?: 'en' | 'bn';
  ratio?: ImageRatio;
  className?: string;
  /** Hero images load eagerly; everything else lazy. */
  eager?: boolean;
  /** Small credit caption overlaid on the image (heroes). */
  credit?: boolean;
  /** Label shown on the gradient fallback; omit for a plain gradient. */
  fallbackLabel?: string;
  fallbackMark?: string;
}) {
  if (!image) {
    return (
      <div
        className={`site-img img-fallback ratio-${ratio} ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="img-fallback-mark" aria-hidden="true">{fallbackMark}</span>
        {fallbackLabel ? (
          <span className="img-fallback-label" aria-hidden="true">{fallbackLabel}</span>
        ) : null}
      </div>
    );
  }
  const creditText = credit ? imageCreditText(image) : '';
  return (
    <figure className={`site-img ratio-${ratio} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.url}
        alt={imageAltText(image, lang, alt)}
        width={image.width}
        height={image.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {creditText ? (
        <figcaption className="img-credit">
          {lang === 'bn' ? 'ছবি: ' : 'Photo: '}
          {image.sourceUrl ? (
            <a href={image.sourceUrl} target="_blank" rel="noreferrer">{creditText}</a>
          ) : creditText}
        </figcaption>
      ) : null}
    </figure>
  );
}
