import { ReactNode, useEffect, useRef, useState } from 'react';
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
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const { lang } = useLanguage();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * end));
      if (p < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);

  const display = lang === 'bn' ? toBn(value) : String(value);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
