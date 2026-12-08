import { useEffect, useRef } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Combined theme toggle: the hanging lamp with real pendulum physics PLUS
 * the Figma Light/Dark Mode Toggle Switch, scaled down, in the same button.
 *
 * The lamp (pull string, spring physics, amber glow in dark mode) is
 * unchanged. Beside it sits the Figma pill, drawn in Figma units
 * (viewBox 375x130): teal track with sun and clouds in light mode, navy
 * track with cratered moon, stars and a hill in dark mode. The knob slides
 * 245 units in 300ms ease-out, the gradients cross-fade, clouds slide out
 * and stars move in. Pull the string or tap the pill: both switch the theme.
 * Reduced motion: the lamp never moves and the pill switches instantly.
 * The pill hides below 380px so the 360px header never overflows; the lamp
 * alone is the toggle there.
 */
export default function LampToggle() {
  const { dark, toggle } = useTheme();
  const { t } = useLanguage();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const physRef = useRef({ angle: 0, velocity: 0, last: 0 });
  const reducedRef = useRef(false);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const pendingRef = useRef(false);
  const loopSinceRef = useRef(0);
  const startLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedRef.current) return;
    const start = performance.now();
    const step = (now: number) => {
      // Pause the loop while the tab is hidden; it restarts on visibilitychange.
      if (document.hidden) {
        runningRef.current = false;
        return;
      }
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
      // At rest: stop the loop (it restarts on the next pull). The loop runs
      // at least one idle-sway period (~7s) so the gentle sway still shows.
      if (now - loopSinceRef.current > 7000 && Math.abs(s.angle) < 0.05 && Math.abs(s.velocity) < 1) {
        if (svgRef.current) svgRef.current.style.transform = 'rotate(0deg)';
        runningRef.current = false;
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    startLoopRef.current = () => {
      if (runningRef.current || reducedRef.current) return;
      runningRef.current = true;
      loopSinceRef.current = performance.now();
      physRef.current.last = 0;
      rafRef.current = requestAnimationFrame(step);
    };
    const onVisibility = () => {
      if (!document.hidden) startLoopRef.current();
    };
    document.addEventListener('visibilitychange', onVisibility);
    startLoopRef.current();
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, []);

  const pull = () => {
    // Ignore a second pull while one is pending: two fast pulls used to
    // queue two flips and net to no change.
    if (pendingRef.current) return;
    pendingRef.current = true;
    if (!reducedRef.current) {
      // Kick the pendulum through the centre, so it swings and settles.
      const s = physRef.current;
      s.velocity += (s.angle >= 0 ? -1 : 1) * 65;
      startLoopRef.current();
    }
    window.setTimeout(() => {
      toggle();
      pendingRef.current = false;
    }, 180);
  };

  return (
    <button
      type="button"
      onClick={pull}
      aria-label={dark ? t('লাইট মোড চালু করুন', 'Switch to light mode') : t('ডার্ক মোড চালু করুন', 'Switch to dark mode')}
      title={dark ? t('লাইট মোড', 'Light mode') : t('ডার্ক মোড', 'Dark mode')}
      className="relative flex h-16 w-auto shrink-0 items-center justify-center gap-1 rounded-xl px-1 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-aqua-500 dark:hover:bg-white/10"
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

      {/* Figma toggle pill, in Figma units (375x130), scaled down */}
      <svg viewBox="0 0 375 130" className="hidden h-auto w-[52px] shrink-0 min-[380px]:block md:w-[90px]" aria-hidden="true">
        <defs>
          <linearGradient id="pillTrackLight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#77C2D0" />
            <stop offset="100%" stopColor="#3D91A7" />
          </linearGradient>
          <linearGradient id="pillTrackDark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#041326" />
            <stop offset="100%" stopColor="#0E314C" />
          </linearGradient>
          <linearGradient id="pillSun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF500" />
            <stop offset="100%" stopColor="#FFC700" />
          </linearGradient>
          <linearGradient id="pillHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C2F45" />
            <stop offset="100%" stopColor="#151F25" />
          </linearGradient>
          <linearGradient id="pillShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="30%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <clipPath id="pillClip">
            <rect x="0" y="0" width="375" height="130" rx="80" />
          </clipPath>
        </defs>
        <g clipPath="url(#pillClip)">
          {/* track, cross-fading between light and dark gradients */}
          <rect x="0" y="0" width="375" height="130" fill="url(#pillTrackLight)" className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 0 : 1} />
          <rect x="0" y="0" width="375" height="130" fill="url(#pillTrackDark)" className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 1 : 0} />
          {/* hill, dark only: rises from below the track (Figma Y145) to Y75 */}
          <g
            className="transition-all duration-300 ease-out motion-reduce:transition-none"
            opacity={dark ? 1 : 0}
            style={{ transform: dark ? 'translateY(0px)' : 'translateY(70px)' }}
          >
            <ellipse cx="26" cy="176" rx="136" ry="101" fill="url(#pillHill)" />
          </g>
          {/* stars, dark only */}
          <g fill="#C7C7C7" className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 1 : 0}>
            <circle cx="55" cy="38" r="7" />
            <circle cx="95" cy="24" r="6" />
            <circle cx="135" cy="55" r="8" />
            <circle cx="175" cy="28" r="6" />
            <circle cx="205" cy="62" r="7" />
            <circle cx="80" cy="80" r="6" />
            <circle cx="150" cy="92" r="7" />
            <circle cx="115" cy="100" r="5" />
            <circle cx="220" cy="40" r="5" />
          </g>
          {/* clouds, light only: slide out and fade in dark */}
          <g
            className="transition-all duration-300 ease-out motion-reduce:transition-none"
            opacity={dark ? 0 : 1}
            style={{ transform: dark ? 'translate(60px, -30px)' : 'translate(0px, 0px)' }}
          >
            <g opacity="0.5" fill="#F2F7F8">
              <ellipse cx="168" cy="32" rx="28" ry="14" />
              <ellipse cx="195" cy="36" rx="20" ry="12" />
              <ellipse cx="150" cy="38" rx="18" ry="10" />
            </g>
            <g opacity="0.75" fill="#FFFFFF">
              <ellipse cx="300" cy="48" rx="20" ry="11" />
              <ellipse cx="320" cy="52" rx="14" ry="9" />
            </g>
            <g fill="#E9F4F6">
              <ellipse cx="180" cy="92" rx="30" ry="16" />
              <ellipse cx="210" cy="96" rx="22" ry="13" />
              <ellipse cx="155" cy="96" rx="20" ry="11" />
            </g>
          </g>
          {/* knob: slides 245 units, sun cross-fades to cratered moon */}
          <g
            className="transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translate(${dark ? 258 : 13}px, 13px)` }}
          >
            <circle cx="52" cy="52" r="58" fill="#FFC700" className="transition-opacity duration-300 motion-reduce:transition-none" style={{ opacity: dark ? 0 : 0.25 }} />
            <circle cx="52" cy="52" r="52" fill="url(#pillSun)" className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 0 : 1} />
            <circle cx="52" cy="52" r="58" fill="#FFFFFF" className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 0.2 : 0} />
            <circle cx="52" cy="52" r="52" fill="#FFFFFF" className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 1 : 0} />
            <g className="transition-opacity duration-300 motion-reduce:transition-none" opacity={dark ? 1 : 0}>
              <circle cx="38" cy="40" r="11" fill="#EFEAD7" />
              <circle cx="66" cy="62" r="14" fill="#DDD8CA" />
              <circle cx="70" cy="34" r="8" fill="#E5E0CF" />
              <circle cx="34" cy="70" r="7" fill="#E5E0CF" />
            </g>
          </g>
          {/* inner shade at the top edge */}
          <rect x="0" y="0" width="375" height="130" fill="url(#pillShade)" />
        </g>
      </svg>
    </button>
  );
}
