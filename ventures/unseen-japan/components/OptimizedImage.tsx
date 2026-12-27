import React from 'react';
import { BASE } from './shared';

/**
 * Responsive image through the Next/Vercel optimizer WITHOUT the
 * next/image client runtime (~5-6 kB First Load JS on every route).
 * The optimizer URL format is the same one next/image generates:
 * phones get a 360-828px AVIF/WebP variant of the 1600px q88 master
 * instead of the full file, quality stays q88, and no new binary
 * variants live in the repo. BASE is applied manually so subpath
 * hosting keeps working exactly as before.
 */
const WIDTHS = [384, 640, 828, 1080, 1600];

/**
 * SVG sources bypass the optimizer entirely: next.config does not allow
 * SVG optimisation, so /_next/image answers 400 for them (the 8 shop
 * artworks broke this way). Vector files need no responsive variants,
 * so they are served direct, with no srcset.
 */
export function isSvgSrc(src: string): boolean {
  return /\.svg(?:[?#].*)?$/i.test(src.trim());
}

/** Direct (unoptimised) src, with the base path applied to local paths. */
export function directSrc(src: string): string {
  if (!src.startsWith('/') || src.startsWith('//')) return src;
  if (!BASE || src === BASE || src.startsWith(`${BASE}/`)) return src;
  return `${BASE}${src}`;
}

export function optimizedSrc(src: string, width: number): string {
  if (isSvgSrc(src)) return directSrc(src);
  // Local paths go to the optimizer without the base path in `url`
  // (the optimizer resolves them against public/); the optimizer
  // endpoint itself lives under the base path.
  const path = src.startsWith('/') && BASE && src.startsWith(`${BASE}/`)
    ? src.slice(BASE.length)
    : src;
  return `${BASE}/_next/image?url=${encodeURIComponent(path)}&w=${width}&q=88`;
}

export function optimizedSrcSet(src: string): string {
  if (isSvgSrc(src)) return '';
  return WIDTHS.map((w) => `${optimizedSrc(src, w)} ${w}w`).join(', ');
}

export default function OptimizedImage({
  src,
  alt,
  className,
  style,
  sizes = '100vw',
  eager = false,
  width,
  height,
  ariaHidden = false,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  sizes?: string;
  /** LCP heroes: eager + fetchPriority high. Everything else lazy. */
  eager?: boolean;
  width?: number;
  height?: number;
  ariaHidden?: boolean;
}) {
  const svg = isSvgSrc(src);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={svg ? directSrc(src) : optimizedSrc(src, 1080)}
      srcSet={svg ? undefined : optimizedSrcSet(src)}
      sizes={svg ? undefined : sizes}
      alt={alt}
      className={className}
      style={style}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      aria-hidden={ariaHidden || undefined}
    />
  );
}
