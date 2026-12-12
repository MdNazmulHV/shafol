import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Phone, Facebook } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, ADDRESS, ADDRESS_EN, HOURS, HOURS_EN, FACEBOOK_URL } from '@/constants';

const LINKS = [
  { to: '/', bn: 'হোম', en: 'Home' },
  { to: '/services', bn: 'সেবা', en: 'Services' },
  { to: '/work', bn: 'আমাদের কাজ', en: 'Our Work' },
  { to: '/pricing', bn: 'মূল্য', en: 'Pricing' },
  { to: '/about', bn: 'আমাদের সম্পর্কে', en: 'About' },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact' },
];

const LEGAL = [
  { to: '/privacy', bn: 'প্রাইভেসি পলিসি', en: 'Privacy Policy' },
  { to: '/terms', bn: 'শর্তাবলি', en: 'Terms & Conditions' },
];

export default function Footer() {
  const { t } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my brand.',
  );
  return (
    <footer className="relative border-t border-slate-200 bg-slate-50 transition-colors dark:border-white/10 dark:bg-navy-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size={46} />
            <p className="mt-4 max-w-xs text-base leading-relaxed text-navy-900/70 dark:text-slate-400">
              {t(
                'Shafol একটি Website Design & Development Studio। আমরা Personal, Professional, Business ও Organization Website তৈরি করি।',
                'Shafol is a Website Design & Development Studio creating personal, professional, business, and organizational websites.',
              )}
            </p>
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3.5 font-semibold text-[#075E54] transition-colors hover:bg-[#25D366]/20 active:scale-[0.97]"
            >
              <MessageCircle size={18} />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-[#1877F2]/40 bg-[#1877F2]/10 px-4 py-3.5 font-semibold text-[#0B5ED7] transition-colors hover:bg-[#1877F2]/20 active:scale-[0.97]"
            >
              <Facebook size={18} />
              {t('ফেসবুক পেজ', 'Facebook Page')}
            </a>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t('সব পেজ', 'All Pages')}</h3>
            <ul className="mt-4 space-y-1">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex min-h-[44px] items-center text-base text-navy-900/70 transition-colors hover:text-aqua-600 dark:text-slate-400 dark:hover:text-aqua-300"
                  >
                    {t(l.bn, l.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t('যোগাযোগ', 'Contact')}</h3>
            <ul className="mt-4 space-y-3.5 text-base text-navy-900/70 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <span>{t(ADDRESS, ADDRESS_EN)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <span>{t(HOURS, HOURS_EN)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="inline-flex min-h-[44px] items-center transition-colors hover:text-aqua-600"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t('শর্তাবলি', 'Terms')}</h3>
            <ul className="mt-4 space-y-1">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex min-h-[44px] items-center text-base text-navy-900/70 transition-colors hover:text-aqua-600 dark:text-slate-400 dark:hover:text-aqua-300"
                  >
                    {t(l.bn, l.en)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-3xl border border-aqua-200 bg-aqua-50 p-4 dark:border-aqua-400/25 dark:bg-aqua-400/10">
              <p className="font-hero text-lg font-extrabold leading-relaxed text-aqua-700 dark:text-aqua-300">
                {t('তুমি সফল হলে, সফল হবে বাংলাদেশ', 'If you succeed, Bangladesh will succeed')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-white/10 md:flex-row">
          <p className="text-sm text-navy-900/70 dark:text-slate-400">
            © {new Date().getFullYear()} {t('সফল Shafol, টাঙ্গাইল, বাংলাদেশ', 'Shafol, Tangail, Bangladesh')}
          </p>
          <p className="text-sm text-navy-900/70 dark:text-slate-400">
            {t('প্রতিষ্ঠাতা: মোঃ নাজমুল হাসান ভূঁইয়া', 'Founder: Md. Nazmul Hasan Bhuiyan')}
          </p>
        </div>
      </div>
    </footer>
  );
}
