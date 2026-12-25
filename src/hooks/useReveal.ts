import { useEffect, useRef } from 'react';

type ObserveOptions = {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
};

export function useReveal<T extends HTMLElement = HTMLDivElement>(
  callback?: (el: T) => void,
  options: ObserveOptions = {},
) {
  const ref = useRef<T>(null);
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            cbRef.current?.(entry.target as T);
            if (options.once !== false) obs.unobserve(entry.target);
          }
        });
      },
      { threshold: options.threshold ?? 0.05, rootMargin: options.rootMargin ?? '0px 0px 60px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [options.threshold, options.rootMargin, options.once]);

  return ref;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const stateRef = useRef<{ inView: boolean }>({ inView: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            stateRef.current.inView = true;
          }
        });
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, stateRef };
}
