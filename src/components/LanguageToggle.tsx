import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  const base =
    'flex h-11 items-center rounded-full px-3.5 text-sm font-bold transition-colors duration-200';
  const active =
    'bg-aqua-400 text-navy-950 shadow-[0_4px_12px_rgba(0,180,216,0.35)] dark:bg-aqua-400 dark:text-navy-950';
  const idle =
    'text-navy-900/60 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white';

  return (
    <div
      className="flex h-11 items-center rounded-full border border-slate-300 bg-white p-0.5 dark:border-white/15 dark:bg-navy-900"
      role="group"
      aria-label="ভাষা / Language"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`${base} ${lang === 'bn' ? active : idle}`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`${base} ${lang === 'en' ? active : idle}`}
      >
        EN
      </button>
    </div>
  );
}
