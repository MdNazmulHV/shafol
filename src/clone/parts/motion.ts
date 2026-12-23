/**
 * Motion primitives for the clone parts. No CSS lives here: the stylesheet
 * owns the hidden state and the transition, this file only flips classes
 * and drives numbers.
 *
 * Reveal contract:
 *   <section ref={useReveal()} className="ub-reveal"> ... </section>
 * When the element enters the viewport it gains `ub-in` (once, by default).
 * Style `.ub-reveal` as the start state and `.ub-reveal.ub-in` as the end
 * state. Under prefers-reduced-motion, or without IntersectionObserver,
 * `ub-in` is added immediately so content is never left hidden.
 *
 * Count-up contract:
 *   const { ref, value } = useCountUp(1200);
 *   <span ref={ref}>{value.toLocaleString('en-US')}</span>
 * Initial value is the final number, so SSR / prerender / no-JS output
 * already reads correctly; the count replays from `start` on first view.
 *
 * Smooth anchors:
 *   useSmoothAnchors();               // delegate all a[href^="#"] clicks
 *   scrollToAnchor('#pricing');       // imperative, e.g. from a button
 *   onClick={handleAnchorClick}       // per-link handler
 *
 * Everything is SSR safe: no window/document access during render, and
 * every browser API is guarded inside effects or event handlers.
 */

import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, RefObject } from 'react';

/* ------------------------------------------------------------------ */
/* Reduced motion                                                      */
/* ------------------------------------------------------------------ */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/** True when the user asked the OS for reduced motion. False on the server. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Reactive version of prefersReducedMotion. Starts false so the first
 * client render matches SSR output, then syncs after mount and follows
 * OS setting changes live.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/* ------------------------------------------------------------------ */
/* useReveal                                                           */
/* ------------------------------------------------------------------ */

export type RevealOptions = {
  /** Fraction of the element that must be visible. Default 0.15. */
  threshold?: number;
  /** IntersectionObserver rootMargin. Default '0px 0px -8% 0px' (fires a touch early). */
  rootMargin?: string;
  /** Reveal once and stop observing. Default true; false toggles the class both ways. */
  once?: boolean;
  /** Class added on reveal. Default 'ub-in'. */
  className?: string;
  /** Stagger delay in ms, applied as transition-delay before revealing. Default 0. */
  delay?: number;
};

/**
 * Returns a ref to attach to the element that should reveal. Adds `ub-in`
 * when the element scrolls into view. Reduced-motion users and browsers
 * without IntersectionObserver get `ub-in` immediately on mount.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
): RefObject<T> {
  const ref = useRef<T>(null);
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -8% 0px',
    once = true,
    className = 'ub-in',
    delay = 0,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = () => {
      if (delay > 0) el.style.transitionDelay = `${delay}ms`;
      el.classList.add(className);
    };

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            el.classList.remove(className);
          }
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, className, delay]);

  return ref;
}

/**
 * Reveal every descendant matching `selector` (default '[data-ub-reveal]')
 * inside the returned ref's element, with an optional per-item stagger.
 * Handy for grids and lists rendered from data, where a hook per item is
 * awkward. Each item still gets `ub-in` individually as it enters view.
 */
export function useRevealGroup<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions & {
    selector?: string;
    /** Extra delay added per item index, in ms. Default 0. */
    stagger?: number;
  } = {},
): RefObject<T> {
  const ref = useRef<T>(null);
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -8% 0px',
    once = true,
    className = 'ub-in',
    delay = 0,
    selector = '[data-ub-reveal]',
    stagger = 0,
  } = options;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (items.length === 0) return;

    const reveal = (el: HTMLElement, index: number) => {
      const total = delay + index * stagger;
      if (total > 0) el.style.transitionDelay = `${total}ms`;
      el.classList.add(className);
    };

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      items.forEach((el, index) => reveal(el, index));
      return;
    }

    const indexOf = new Map(items.map((el, index) => [el, index]));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            reveal(el, indexOf.get(el) ?? 0);
            if (once) observer.unobserve(el);
          } else if (!once) {
            el.classList.remove(className);
          }
        }
      },
      { threshold, rootMargin },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, className, delay, selector, stagger]);

  return ref;
}

/* ------------------------------------------------------------------ */
/* useCountUp                                                          */
/* ------------------------------------------------------------------ */

export type CountUpOptions = {
  /** Animation length in ms. Default 1600. */
  duration?: number;
  /** Value the count starts from. Default 0. */
  start?: number;
  /** Decimal places kept in `value`. Default 0. */
  decimals?: number;
  /** Fraction visible before counting starts. Default 0.4. */
  threshold?: number;
  /** Wait until the element scrolls into view. Default true; false counts on mount. */
  startOnView?: boolean;
  /** Easing over progress 0..1. Default ease-out cubic. */
  easing?: (progress: number) => number;
  /** Called once when the count reaches `end`. Not called under reduced motion. */
  onComplete?: () => void;
};

export type CountUpResult<T extends HTMLElement> = {
  /** Attach to the element displaying the number. */
  ref: RefObject<T>;
  /** Current value. Equals `end` during SSR and before the count runs. */
  value: number;
  /** True once the count has finished (or was skipped for reduced motion). */
  done: boolean;
};

const easeOutCubic = (progress: number) => 1 - Math.pow(1 - progress, 3);

/**
 * Counts from `start` to `end` the first time the element enters view.
 * SSR, no-JS and reduced-motion all show `end` straight away, so the
 * printed number is never wrong, only unanimated.
 */
export function useCountUp<T extends HTMLElement = HTMLSpanElement>(
  end: number,
  options: CountUpOptions = {},
): CountUpResult<T> {
  const {
    duration = 1600,
    start = 0,
    decimals = 0,
    threshold = 0.4,
    startOnView = true,
    easing = easeOutCubic,
  } = options;

  const ref = useRef<T>(null);
  const [value, setValue] = useState(end);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(options.onComplete);
  onCompleteRef.current = options.onComplete;

  useEffect(() => {
    const el = ref.current;
    if (!el || end === start) {
      setValue(end);
      setDone(true);
      return;
    }
    if (prefersReducedMotion() || duration <= 0) {
      setValue(end);
      setDone(true);
      return;
    }

    let raf = 0;
    let observer: IntersectionObserver | null = null;
    let cancelled = false;

    const run = () => {
      setValue(start);
      setDone(false);
      const startedAt = performance.now();
      const tick = (now: number) => {
        if (cancelled) return;
        const progress = Math.min((now - startedAt) / duration, 1);
        const current = start + (end - start) * easing(progress);
        const factor = 10 ** decimals;
        setValue(Math.round(current * factor) / factor);
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setValue(end);
          setDone(true);
          onCompleteRef.current?.();
        }
      };
      raf = requestAnimationFrame(tick);
    };

    if (!startOnView || typeof IntersectionObserver === 'undefined') {
      run();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            run();
          }
        },
        { threshold },
      );
      observer.observe(el);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
    // easing identity is intentionally not a dependency: callers pass inline
    // functions, and re-running the count on every render would restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end, start, duration, decimals, threshold, startOnView]);

  return { ref, value, done };
}

/* ------------------------------------------------------------------ */
/* Smooth anchors                                                      */
/* ------------------------------------------------------------------ */

export type SmoothAnchorOptions = {
  /** Pixels subtracted for a fixed header. Default 0. */
  offset?: number;
  /** Update the URL hash (without jumping). Default true. */
  updateHash?: boolean;
  /** Move keyboard focus to the target after scrolling. Default true. */
  focusTarget?: boolean;
};

function resolveAnchorTarget(target: string | HTMLElement): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  if (typeof target !== 'string') return target;
  const id = target.startsWith('#') ? target.slice(1) : target;
  if (!id) return null;
  try {
    return document.getElementById(decodeURIComponent(id));
  } catch {
    return document.getElementById(id);
  }
}

/**
 * Scrolls to an element or '#id' smoothly, instantly under reduced motion.
 * Returns false when the target does not exist, so callers can fall back
 * to default browser behaviour. Safe to call on the server (returns false).
 */
export function scrollToAnchor(
  target: string | HTMLElement,
  options: SmoothAnchorOptions = {},
): boolean {
  if (typeof window === 'undefined') return false;
  const el = resolveAnchorTarget(target);
  if (!el) return false;

  const { offset = 0, updateHash = true, focusTarget = true } = options;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });

  if (updateHash && el.id) {
    window.history.pushState(null, '', `#${el.id}`);
  }
  if (focusTarget) {
    // preventScroll: focus must not undo the smooth scroll with a jump.
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  return true;
}

/**
 * Click handler for a single anchor link:
 *   <a href="#pricing" onClick={handleAnchorClick}>Pricing</a>
 * Leaves modified clicks (new tab, etc.) and missing targets to the browser.
 */
export function handleAnchorClick(
  event: ReactMouseEvent<HTMLAnchorElement>,
  options: SmoothAnchorOptions = {},
): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  const href = event.currentTarget.getAttribute('href');
  if (!href || !href.startsWith('#') || href === '#') return;
  if (scrollToAnchor(href, options)) event.preventDefault();
}

/**
 * Delegated smooth scrolling for every same-page anchor on the page.
 * Call once near the root of the clone. Skips links that open elsewhere
 * (target/download attributes) and modified clicks.
 */
export function useSmoothAnchors(options: SmoothAnchorOptions = {}): void {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor) return;
      if (anchor.hasAttribute('download')) return;
      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#') return;
      if (scrollToAnchor(href, optionsRef.current)) event.preventDefault();
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
