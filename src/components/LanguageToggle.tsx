import { useLanguage } from '@/hooks/useLanguage';

/** Compact language switch: EN first, Bangla second, plain text. */
export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const base = 'flex h-11 min-w-[44px] items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors';
  const active = 'bg-[#EAF7F7] text-navy-900 dark:bg-aqua-400/15 dark:text-white';
  const idle = 'text-[#475D65] hover:text-navy-900 dark:text-slate-300 dark:hover:text-white';
  return (
    <div
      className="flex h-11 shrink-0 items-center gap-0.5 rounded-full border border-[#E5EFF1] bg-white p-1 dark:border-white/15 dark:bg-navy-900"
      role="group"
      aria-label="Language / ভাষা"
    >
      <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={`${base} ${lang === 'en' ? active : idle}`}>
        EN
      </button>
      <button type="button" onClick={() => setLang('bn')} aria-pressed={lang === 'bn'} className={`${base} ${lang === 'bn' ? active : idle}`}>
        বাংলা
      </button>
    </div>
  );
}
