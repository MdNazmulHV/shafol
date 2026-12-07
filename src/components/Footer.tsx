import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, Clock, Phone, Facebook } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, ADDRESS, ADDRESS_EN, HOURS, HOURS_EN, FACEBOOK_URL } from '@/constants';

const LINKS = [
  { to: '/', bn: 'হোম', en: 'Home' },
  { to: '/services', bn: 'সেবা', en: 'Services' },
  { to: '/pricing', bn: 'প্যাকেজ ও দাম', en: 'Pricing' },
  { to: '/enquiry', bn: 'ওয়েবসাইট বানাতে চান?', en: 'Want a website?' },
  { to: '/work', bn: 'কাজের নমুনা', en: 'Our Work' },
  { to: '/about', bn: 'আমাদের কথা', en: 'About Us' },
  { to: '/faq', bn: 'প্রশ্নোত্তর', en: 'FAQ' },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact' },
];

const LEGAL = [
  { to: '/privacy', bn: 'প্রাইভেসি পলিসি', en: 'Privacy Policy' },
  { to: '/terms', bn: 'শর্তাবলি', en: 'Terms' },
];

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="relative border-t border-slate-200 bg-slate-50 transition-colors dark:border-white/10 dark:bg-navy-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua-400/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size={46} />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-navy-900/60 dark:text-slate-400">
              {t('আমরা ওয়েবসাইট বানাই। আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'We build websites. See the websites we have made.')}
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3.5 font-semibold text-[#25D366] transition-colors hover:bg-[#25D366]/20"
            >
              <MessageCircle size={18} />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#1877F2]/40 bg-[#1877F2]/10 px-4 py-3.5 font-semibold text-[#1877F2] transition-colors hover:bg-[#1877F2]/20"
            >
              <Facebook size={18} />
              {t('ফেসবুক পেজ', 'Facebook Page')}
            </a>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t('সব পেজ', 'All Pages')}</h3>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] text-navy-900/60 transition-colors hover:text-aqua-600 dark:text-slate-400 dark:hover:text-aqua-300"
                  >
                    {t(l.bn, l.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t('যোগাযোগ', 'Contact')}</h3>
            <ul className="mt-4 space-y-3.5 text-[15px] text-navy-900/60 dark:text-slate-400">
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
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-aqua-600"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t('শর্তাবলি', 'Terms')}</h3>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-[15px] text-navy-900/60 transition-colors hover:text-aqua-600 dark:text-slate-400 dark:hover:text-aqua-300"
                  >
                    {t(l.bn, l.en)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-aqua-200 bg-aqua-50 p-4 dark:border-aqua-400/25 dark:bg-aqua-400/10">
              <p className="text-sm leading-relaxed text-navy-900/65 dark:text-slate-300">
                {t('আমরা ওয়েবসাইট বানাই। আমাদের করা কাজগুলো দেখুন।', 'We build websites. See our work.')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-white/10 md:flex-row">
          <p className="text-sm text-navy-900/45 dark:text-slate-500">
            © {new Date().getFullYear()} {t('সফল Shafol — টাঙ্গাইল, বাংলাদেশ', 'Shafol — Tangail, Bangladesh')}
          </p>
          <p className="text-sm text-navy-900/45 dark:text-slate-500">
            {t('প্রতিষ্ঠাতা: মোঃ নাজমুল হাসান ভূঁইয়া', 'Founder: Md. Nazmul Hasan Bhuiyan')}
          </p>
        </div>
      </div>
    </footer>
  );
}
