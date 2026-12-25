import React from 'react';
import OptimizedImage, { isSvgSrc } from './OptimizedImage';
import type { SiteImage as SiteImageData } from '@/src/lib/images';

/**
 * One wired manifest image (or its gradient fallback) in the site look.
 *
 * Optimizer srcset on purpose: the manifest masters are 1600px q88 WebP
 * under public/images, and the Next/Vercel optimizer serves each device
 * a right-sized AVIF/WebP variant at the same q88 (a phone card
 * downloads ~40 KB, not the ~400 KB master) with no extra binary files
 * in the repo and no next/image client runtime in the bundle. The
 * wrapper carries the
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
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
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
  /** Responsive sizes hint; heroes pass 100vw, cards the default. */
  sizes?: string;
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
      <OptimizedImage
        // SVG artwork bypasses the optimizer (direct src, no srcset);
        // image.url already carries the base path for that direct load.
        src={isSvgSrc(image.src) || !image.src.startsWith('/') ? image.url : image.src}
        alt={imageAltText(image, lang, alt)}
        sizes={sizes}
        eager={eager}
        width={image.width}
        height={image.height}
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
