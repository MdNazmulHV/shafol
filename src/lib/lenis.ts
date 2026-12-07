import type Lenis from 'lenis';

/**
 * Module-level holder for the single Lenis instance created by
 * <SmoothScroll />. ScrollToTop reads it so route changes jump to the top
 * through Lenis instead of fighting it with window.scrollTo.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
}

export function getLenis(): Lenis | null {
  return lenis;
}

/** Instant jump to the top of the page, via Lenis when it exists. */
export function scrollToTopNow(): void {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }
}
