import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import LampToggle from './LampToggle';
import LanguageToggle from './LanguageToggle';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

const NAV = [
  { to: '/', bn: 'হোম', en: 'Home' },
  { to: '/services', bn: 'সেবা', en: 'Services' },
  { to: '/pricing', bn: 'প্যাকেজ', en: 'Pricing' },
  { to: '/work', bn: 'কাজের নমুনা', en: 'Our Work' },
  { to: '/about', bn: 'আমাদের কথা', en: 'About Us' },
  { to: '/faq', bn: 'প্রশ্নোত্তর', en: 'FAQ' },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my shop.',
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200 bg-white/90 shadow-[0_8px_24px_rgba(10,25,47,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-navy-950/90'
          : 'bg-white dark:bg-navy-950'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" aria-label={t('সফল হোম', 'Shafol home')}>
          <Logo size={42} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t('প্রধান মেনু', 'Main menu')}>
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2 text-[15px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-aqua-50 text-aqua-700 dark:bg-aqua-400/15 dark:text-aqua-300'
                    : 'text-navy-900/70 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
                }`
              }
            >
              {t(n.bn, n.en)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <LampToggle />
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-aqua hidden rounded-xl px-5 py-2.5 text-[15px] font-semibold md:inline-flex"
          >
            {t('মেসেজ করুন', 'Message Us')}
          </a>
          <a
            href={waLink(waMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10 text-[#25D366] transition-all hover:bg-[#25D366]/20 md:flex"
            aria-label={t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
          >
            <MessageCircle size={22} />
          </a>
          <button
            ref={menuBtnRef}
            onClick={() => setOpen(!open)}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-300 bg-white text-navy-900 dark:border-white/15 dark:bg-navy-900 dark:text-white lg:hidden"
            aria-label={open ? t('মেনু বন্ধ করুন', 'Close menu') : t('মেনু খুলুন', 'Open menu')}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 top-[72px] z-40 bg-white/95 backdrop-blur-xl transition-all duration-300 dark:bg-navy-950/95 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav className="flex h-full flex-col gap-1 overflow-y-auto px-6 py-8" aria-label={t('মোবাইল মেনু', 'Mobile menu')}>
          {NAV.map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3.5 text-xl font-semibold transition-all duration-300 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
                } ${
                  isActive
                    ? 'bg-aqua-50 text-aqua-700 dark:bg-aqua-400/15 dark:text-aqua-300'
                    : 'text-navy-900/80 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                }`
              }
            >
              {t(n.bn, n.en)}
            </NavLink>
          ))}
          <div className="mt-auto flex flex-col gap-3 pb-8">
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-aqua rounded-2xl px-5 py-4 text-center text-lg font-bold"
            >
              {t('মেসেজ করুন', 'Message Us')}
            </a>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-4 text-lg font-bold text-[#25D366]"
            >
              <MessageCircle size={22} />
              WhatsApp: 01521-749687
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
