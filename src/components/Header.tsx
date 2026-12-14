import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, Menu, X } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

const DESKTOP_NAV = [
  { to: '/', bn: 'হোম', en: 'Home' },
  { to: '/services', bn: 'সেবা', en: 'Services' },
  { to: '/pricing', bn: 'প্যাকেজ', en: 'Pricing' },
  { to: '/work', bn: 'কাজ', en: 'Work' },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact' },
];

const NAV = [
  ...DESKTOP_NAV,
  { to: '/enquiry', bn: 'ওয়েবসাইট বানাতে চান?', en: 'Want a website?' },
  { to: '/about', bn: 'আমাদের কথা', en: 'About Us' },
  { to: '/community', bn: 'কমিউনিটি প্রোগ্রাম', en: 'Community Program' },
  { to: '/faq', bn: 'প্রশ্নোত্তর', en: 'FAQ' },
  { to: '/tools', bn: 'টুলস', en: 'Tools' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const { t } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my brand.',
  );

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuRef.current) menuRef.current.inert = !open;
    if (open) {
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
        if (e.key === 'Tab') {
          const els = menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
          if (!els || els.length === 0) return;
          const first = els[0];
          const last = els[els.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };
      wasOpenRef.current = true;
      document.addEventListener('keydown', onKey);
      const t = setTimeout(() => menuRef.current?.querySelector('a')?.focus(), 60);
      return () => {
        document.removeEventListener('keydown', onKey);
        clearTimeout(t);
      };
    }
    if (wasOpenRef.current) menuBtnRef.current?.focus();
    wasOpenRef.current = false;
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] border-b border-[#E5EFF1] bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-navy-950/85">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:h-[72px] lg:px-8">
        <Link to="/" aria-label={t('সফল হোম', 'Shafol home')} className="flex min-h-[44px] items-center transition active:scale-[0.97]">
          <Logo size={40} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t('প্রধান মেনু', 'Main menu')}>
          {DESKTOP_NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-aqua-50 font-bold text-aqua-700 dark:bg-aqua-400/15 dark:text-aqua-300'
                    : 'text-navy-900/70 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`
              }
            >
              {t(n.bn, n.en)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <LanguageToggle />
          <span className="hidden sm:block">
            <ThemeToggle />
          </span>
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-aqua hidden shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-base font-semibold md:inline-flex"
          >
            {t('মেসেজ করুন', 'Message Us')}
          </a>
          <button
            ref={menuBtnRef}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-navy-900 transition hover:bg-slate-100 active:scale-95 dark:border-white/15 dark:bg-navy-900 dark:text-white dark:hover:bg-white/10 lg:hidden"
            aria-label={open ? t('মেনু বন্ধ করুন', 'Close menu') : t('মেনু খুলুন', 'Open menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span
              className={`flex items-center justify-center transition-transform duration-300 motion-reduce:transition-none ${
                open ? 'rotate-90' : ''
              }`}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        aria-hidden={!open}
        className={`fixed inset-0 top-16 z-40 overflow-x-hidden bg-white/95 backdrop-blur-xl transition-all duration-300 dark:bg-navy-950/95 md:top-[72px] lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav className="flex h-full flex-col gap-1 overflow-x-hidden overflow-y-auto px-6 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]" aria-label={t('মোবাইল মেনু', 'Mobile menu')}>
          {NAV.map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-[16px] px-4 py-3.5 text-xl font-semibold transition-all duration-300 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                } ${
                  isActive
                    ? 'bg-aqua-50 font-semibold text-aqua-700 dark:bg-aqua-400/15 dark:text-aqua-300'
                    : 'text-navy-900/80 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                }`
              }
            >
              {i === 0 && <Home size={20} aria-hidden="true" />}
              {t(n.bn, n.en)}
            </NavLink>
          ))}
          <div className="mt-auto flex flex-col gap-3">
            <div className="flex min-h-[44px] items-center justify-between rounded-[16px] border border-[#E5EFF1] px-4 py-2 dark:border-white/15">
              <span className="font-semibold text-navy-900 dark:text-white">{t('থিম', 'Theme')}</span>
              <ThemeToggle />
            </div>
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-aqua rounded-full px-5 py-4 text-center text-lg font-bold"
            >
              {t('মেসেজ করুন', 'Message Us')}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
