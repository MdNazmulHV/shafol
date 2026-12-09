import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { formatBnPrice } from '@/constants';

export type Lang = 'bn' | 'en';

const STORAGE_KEY = 'shafol-lang';

const TITLES: Record<Lang, { title: string; desc: string }> = {
  bn: {
    title: 'সফল Shafol — অদৃশ্য দোকান, এবার অনলাইনে।',
    desc: 'সফল Shafol — অদৃশ্য দোকান, এবার অনলাইনে। যাদের ইন্টারনেটে কোনো অস্তিত্ব নেই, শুধু তাদের জন্য। আমরা ওয়েবসাইট বানাই — আমাদের করা ওয়েবসাইটগুলো দেখুন।',
  },
  en: {
    title: 'Shafol — Invisible shops, now online.',
    desc: 'Shafol — Invisible shops, now online. For those with no presence on the internet, only for them. We build websites. See the websites we have made.',
  },
};

function readStored(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'bn';
  } catch {
    return 'bn';
  }
}

function toBnDigits(s: string): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return s.replace(/\d/g, (d) => map[Number(d)]);
}

type LanguageValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  /** Pick the string for the current language. */
  t: (bn: string, en: string) => string;
  /** A number as digits for the current language (grouped, e.g. 1,316 / ১,৩১৬). */
  num: (n: number | string) => string;
  /** A price for the current language (৳৩,৯৯৯ / Tk 3,999). */
  price: (n: number) => string;
};

const LanguageContext = createContext<LanguageValue | null>(null);

/** Bengali is the default. Choice persists in localStorage, like the theme. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStored());

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TITLES[lang].title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', TITLES[lang].desc);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // storage unavailable; language still applies for this visit
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);
  const toggle = useCallback(() => setLangState((l) => (l === 'bn' ? 'en' : 'bn')), []);
  const t = useCallback((bn: string, en: string) => (lang === 'bn' ? bn : en), [lang]);
  const num = useCallback(
    (n: number | string) => {
      const grouped = typeof n === 'number' ? n.toLocaleString('en-US') : n;
      return lang === 'bn' ? toBnDigits(grouped) : grouped;
    },
    [lang],
  );
  const price = useCallback(
    (n: number) => (lang === 'bn' ? formatBnPrice(n) : `Tk ${n.toLocaleString('en-US')}`),
    [lang],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggle, t, num, price }),
    [lang, setLang, toggle, t, num, price],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
