import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Theme toggle: the Figma Light/Dark Mode Toggle Switch, scaled down.
 *
 * Teal track with sun and clouds in light mode, navy track with cratered
 * moon, stars and a hill in dark mode. The knob slides 245 units in
 * 500ms ease-in-out so the left-right shift is clearly felt, the gradients
 * cross-fade, clouds slide out and stars move in. Tap the pill to switch.
 * Reduced motion: the pill switches instantly.
 */
export default function ThemeToggle() {
  const { dark, toggle } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t('লাইট মোড চালু করুন', 'Switch to light mode') : t('ডার্ক মোড চালু করুন', 'Switch to dark mode')}
      title={dark ? t('লাইট মোড', 'Light mode') : t('ডার্ক মোড', 'Dark mode')}
      className="flex h-11 shrink-0 items-center justify-center rounded-xl px-1 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-aqua-500 dark:hover:bg-white/10"
    >
      {/* Figma toggle pill, in Figma units (375x130), scaled down */}
      <svg viewBox="0 0 375 130" className="block h-auto w-[52px] shrink-0 md:w-[90px]" aria-hidden="true">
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
          <rect x="0" y="0" width="375" height="130" fill="url(#pillTrackLight)" className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 0 : 1} />
          <rect x="0" y="0" width="375" height="130" fill="url(#pillTrackDark)" className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 1 : 0} />
          {/* hill, dark only: rises from below the track (Figma Y145) to Y75 */}
          <g
            className="transition-all duration-500 ease-in-out motion-reduce:transition-none"
            opacity={dark ? 1 : 0}
            style={{ transform: dark ? 'translateY(0px)' : 'translateY(70px)' }}
          >
            <ellipse cx="26" cy="176" rx="136" ry="101" fill="url(#pillHill)" />
          </g>
          {/* stars, dark only */}
          <g fill="#C7C7C7" className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 1 : 0}>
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
            className="transition-all duration-500 ease-in-out motion-reduce:transition-none"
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
            className="transition-transform duration-500 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translate(${dark ? 258 : 13}px, 13px)` }}
          >
            <circle cx="52" cy="52" r="58" fill="#FFC700" className="transition-opacity duration-500 motion-reduce:transition-none" style={{ opacity: dark ? 0 : 0.25 }} />
            <circle cx="52" cy="52" r="52" fill="url(#pillSun)" className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 0 : 1} />
            <circle cx="52" cy="52" r="58" fill="#FFFFFF" className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 0.2 : 0} />
            <circle cx="52" cy="52" r="52" fill="#FFFFFF" className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 1 : 0} />
            <g className="transition-opacity duration-500 motion-reduce:transition-none" opacity={dark ? 1 : 0}>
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
