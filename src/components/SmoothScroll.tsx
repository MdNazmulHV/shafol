import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenis } from '@/lib/lenis';

/**
 * Buttery smooth scrolling (Lenis). Runs its own requestAnimationFrame loop
 * (autoRaf), eases wheel input, and intercepts in-page anchor links.
 * Skipped entirely when the user prefers reduced motion — then the plain
 * CSS scroll-behavior fallback (also disabled for reduced motion) applies.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      autoRaf: true,
    });
    setLenis(lenis);
    // Lenis owns scrolling while active: the CSS scroll-behavior: smooth
    // fallback must not fight it (double easing on anchors / skip link).
    document.documentElement.classList.add('lenis-active');
    return () => {
      lenis.destroy();
      setLenis(null);
      document.documentElement.classList.remove('lenis-active');
    };
  }, []);

  return null;
}
