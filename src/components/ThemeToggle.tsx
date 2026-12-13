import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';

/** Compact theme toggle: one icon button, function unchanged. */
export default function ThemeToggle() {
  const { dark, toggle } = useTheme();
  const { t } = useLanguage();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t('লাইট মোড চালু করুন', 'Switch to light mode') : t('ডার্ক মোড চালু করুন', 'Switch to dark mode')}
      title={dark ? t('লাইট মোড', 'Light mode') : t('ডার্ক মোড', 'Dark mode')}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5EFF1] bg-white text-navy-900 transition hover:border-aqua-300 hover:text-aqua-600 focus-visible:outline-2 focus-visible:outline-aqua-500 dark:border-white/15 dark:bg-navy-900 dark:text-white dark:hover:text-aqua-300"
    >
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}
