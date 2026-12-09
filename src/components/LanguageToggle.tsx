import { useLayoutEffect, useRef, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const bnRef = useRef<HTMLButtonElement>(null);
  const enRef = useRef<HTMLButtonElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });

  // The active pill slides behind the chosen language instead of the
  // colour snapping — same premium feel as the theme pill. Measured from
  // the real buttons so it fits both widths (বাংলা is wider than EN);
  // re-measured on language change, resize, and once fonts load.
  useLayoutEffect(() => {
    const measure = () => {
      const el = lang === 'bn' ? bnRef.current : enRef.current;
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts) {
      document.fonts.ready.then(measure).catch(() => undefined);
    }
    return () => window.removeEventListener('resize', measure);
  }, [lang]);

  const base =
    'relative z-10 flex h-11 items-center rounded-full px-3.5 text-sm font-bold transition-colors duration-200';
  const active = 'text-navy-950';
  const idle =
    'text-navy-900/60 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white';

  return (
    <div
      className="relative flex h-11 items-center rounded-full border border-slate-300 bg-white p-0.5 dark:border-white/15 dark:bg-navy-900"
      role="group"
      aria-label="ভাষা / Language"
    >
      <span
        aria-hidden="true"
        className="absolute bottom-0.5 top-0.5 rounded-full bg-aqua-400 shadow-[0_4px_12px_rgba(0,180,216,0.35)] transition-all duration-300 ease-out motion-reduce:transition-none"
        style={{ left: pill.left, width: pill.width }}
      />
      <button
        type="button"
        ref={bnRef}
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`${base} ${lang === 'bn' ? active : idle}`}
      >
        বাংলা
      </button>
      <button
        type="button"
        ref={enRef}
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`${base} ${lang === 'en' ? active : idle}`}
      >
        EN
      </button>
    </div>
  );
}
