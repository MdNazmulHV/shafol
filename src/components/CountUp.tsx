import { useEffect, useRef, useState } from 'react';
import { toBn } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

type CountUpProps = {
  end: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
};

export default function CountUp({
  end,
  duration = 1800,
  className = '',
  prefix = '',
  suffix = '',
}: CountUpProps) {
  // Prerender and no-JS show the final value; animation replays from 0 on view.
  const [value, setValue] = useState(end);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const { lang } = useLanguage();

  // Start counting only when the number scrolls into view, starting on
  // mount wastes the whole animation on stats below the fold, so the user
  // arrives after it finished.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end);
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      setValue(0);
      setStarted(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setValue(0);
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, end, duration]);

  const grouped = value.toLocaleString('en-US');
  const display = lang === 'bn' ? toBn(grouped) : grouped;

  const finalGrouped = end.toLocaleString('en-US');
  const finalDisplay = lang === 'bn' ? toBn(finalGrouped) : finalGrouped;
  return (
    <span ref={ref} className={className} aria-label={`${prefix}${finalDisplay}${suffix}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
