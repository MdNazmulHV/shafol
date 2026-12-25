import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Layers, Briefcase, Tag, MessageCircle, Download, X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

const ITEMS = [
  { to: '/', bn: 'হোম', en: 'Home', Icon: Home, end: true },
  { to: '/services', bn: 'সেবা', en: 'Services', Icon: Layers, end: false },
  { to: '/work', bn: 'কাজ', en: 'Work', Icon: Briefcase, end: false },
  { to: '/pricing', bn: 'প্যাকেজ', en: 'Pricing', Icon: Tag, end: false },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact', Icon: MessageCircle, end: false },
];

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

/**
 * Mobile app shell: bottom navigation (below lg only) with active state and
 * safe-area padding, plus a graceful install chip when the browser offers
 * PWA installation. Desktop keeps the top navigation, untouched.
 */
export default function BottomNav() {
  const { t } = useLanguage();
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem('shafol-install-dismissed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as InstallEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem('shafol-install-dismissed', '1');
    } catch {
      /* private mode: chip simply stays dismissed for this session */
    }
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice.catch(() => undefined);
    setInstallEvent(null);
  };

  return (
    <>
      {installEvent && !dismissed && (
        <div className="fixed bottom-[calc(84px+env(safe-area-inset-bottom))] left-4 z-40 flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 py-1.5 pl-4 pr-1.5 shadow-lift backdrop-blur dark:border-white/10 dark:bg-navy-900/95 lg:hidden">
          <button
            type="button"
            onClick={install}
            className="flex min-h-[44px] items-center gap-2 text-sm font-bold text-navy-900 dark:text-white"
          >
            <Download size={18} className="text-aqua-600 dark:text-aqua-300" />
            {t('অ্যাপ ইনস্টল করুন', 'Install app')}
          </button>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t('বন্ধ করুন', 'Dismiss')}
            className="flex h-11 w-11 items-center justify-center rounded-full text-navy-900/60 dark:text-slate-400"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <nav
        aria-label={t('অ্যাপ মেনু', 'App menu')}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(10,25,47,0.08)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-navy-950/95 lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5">
          {ITEMS.map(({ to, bn, en, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex min-h-[64px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold leading-none transition-colors ${
                  isActive
                    ? 'text-aqua-700 dark:text-aqua-300'
                    : 'text-navy-900/55 active:text-navy-900 dark:text-slate-400 dark:active:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex h-8 w-14 items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none ${
                      isActive ? 'bg-aqua-500/15 dark:bg-aqua-400/20' : ''
                    }`}
                  >
                    <Icon size={22} strokeWidth={isActive ? 2.4 : 2} />
                  </span>
                  {t(bn, en)}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}
