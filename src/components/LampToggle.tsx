import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/hooks/useTheme';

/**
 * Hanging lamp theme toggle. The lamp hangs from the top of the header.
 * Pull the string (click) and the lamp swings, then the theme switches.
 * The bulb glows amber in dark mode. Light is the default.
 */
export default function LampToggle() {
  const { dark, toggle } = useTheme();
  const [pulling, setPulling] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  const pull = () => {
    if (pulling) return;
    setPulling(true);
    timers.current.push(window.setTimeout(toggle, 180));
    timers.current.push(window.setTimeout(() => setPulling(false), 750));
  };

  return (
    <button
      type="button"
      onClick={pull}
      aria-label={dark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
      title={dark ? 'লাইট মোড' : 'ডার্ক মোড'}
      className="relative flex h-16 w-12 shrink-0 items-start justify-center rounded-xl transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-aqua-500 dark:hover:bg-white/10"
    >
      <svg
        viewBox="0 0 48 64"
        className={`h-16 w-12 ${pulling ? 'animate-lampSwing' : ''}`}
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
        <g className={pulling ? 'animate-pullString' : ''}>
          <line x1="24" y1="34" x2="24" y2="50" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="24" cy="53" r="3" fill="#00B4D8" />
        </g>
      </svg>
    </button>
  );
}
