import { ReactNode, useEffect, useRef, useState } from 'react';
import { toBn } from '@/constants';

type CountUpProps = {
  end: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  useBnDigits?: boolean;
};

export default function CountUp({
  end,
  duration = 1800,
  className = '',
  prefix = '',
  suffix = '',
  useBnDigits = true,
}: CountUpProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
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

  const display = useBnDigits ? toBn(value) : String(value);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
