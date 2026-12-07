import { useEffect, useRef } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Hanging lamp theme toggle with real pendulum physics.
 *
 * A small spring simulation (requestAnimationFrame) drives the swing:
 * pull the string and the lamp swings with decaying motion, like a real
 * hanging lamp. A tiny idle sway (~1.2 degrees, ~7s period) keeps it
 * alive when nobody touches it. The rotation is written straight to the
 * SVG element, so there is no React re-render every frame.
 * Reduced motion: the lamp never moves.
 */
export default function LampToggle() {
  const { dark, toggle } = useTheme();
  const { t } = useLanguage();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const physRef = useRef({ angle: 0, velocity: 0, last: 0 });
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedRef.current) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const s = physRef.current;
      const dt = Math.min((now - (s.last || now)) / 1000, 0.05);
      s.last = now;
      // Pendulum spring: k sets swing speed (~1.7s period), c the decay.
      const accel = -14 * s.angle - 0.45 * s.velocity;
      s.velocity += accel * dt;
      s.angle += s.velocity * dt;
      const idle = 1.2 * Math.sin(((now - start) / 1000) * 0.9);
      if (svgRef.current) {
        svgRef.current.style.transform = `rotate(${(s.angle + idle).toFixed(3)}deg)`;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pull = () => {
    if (!reducedRef.current) {
      // Kick the pendulum through the centre, so it swings and settles.
      const s = physRef.current;
      s.velocity += (s.angle >= 0 ? -1 : 1) * 65;
    }
    window.setTimeout(toggle, 180);
  };

  return (
    <button
      type="button"
      onClick={pull}
      aria-label={dark ? t('লাইট মোড চালু করুন', 'Switch to light mode') : t('ডার্ক মোড চালু করুন', 'Switch to dark mode')}
      title={dark ? 'লাইট মোড' : 'ডার্ক মোড'}
      className="relative flex h-16 w-12 shrink-0 items-start justify-center rounded-xl transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-aqua-500 dark:hover:bg-white/10"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 48 64"
        className="h-16 w-12"
        style={{ transformOrigin: '24px 0px' }}
        aria-hidden="true"
      >
        {/* cord */}
        <line x1="24" y1="0" x2="24" y2="8" stroke="#94A3B8" strokeWidth="2" />
        {/* shade */}
        <path d="M13 8 L35 8 L41 22 L7 22 Z" className="fill-navy-900 dark:fill-slate-500" />
        {/* glow cone + halo, only when the lamp is on (dark mode) */}
        {dark && (
          <>
            <circle cx="24" cy="28" r="14" fill="#FCD34D" opacity="0.22" />
            <path d="M19 34 L29 34 L38 56 L10 56 Z" fill="#FCD34D" opacity="0.12" />
          </>
        )}
        {/* bulb */}
        <circle
          cx="24"
          cy="28"
          r="6"
          fill={dark ? '#FDE68A' : '#CBD5E1'}
          stroke={dark ? '#F59E0B' : '#94A3B8'}
          strokeWidth="1"
        />
        {/* pull string + bead */}
        <line x1="24" y1="34" x2="24" y2="50" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="24" cy="53" r="3" fill="#00B4D8" />
      </svg>
    </button>
  );
}
