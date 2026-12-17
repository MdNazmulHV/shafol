import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { MessageCircle, MapPin, Clock, Facebook, Linkedin, Github, Link2, Check } from 'lucide-react';
import Logo from './Logo';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, ADDRESS, ADDRESS_EN, HOURS, HOURS_EN, FACEBOOK_URL, LINKEDIN_URL } from '@/constants';

const LINKS = [
  { to: '/', bn: 'হোম', en: 'Home' },
  { to: '/services', bn: 'সেবা', en: 'Services' },
  { to: '/work', bn: 'আমাদের কাজ', en: 'Our Work' },
  { to: '/pricing', bn: 'মূল্য', en: 'Pricing' },
  { to: '/about', bn: 'আমাদের সম্পর্কে', en: 'About' },
  { to: '/community', bn: 'কমিউনিটি ওয়েবসাইট প্রোগ্রাম', en: 'Community Website Program' },
  { to: '/faq', bn: 'প্রশ্নোত্তর', en: 'FAQ' },
  { to: '/enquiry', bn: 'ওয়েবসাইটের জন্য আবেদন', en: 'Start a Website Enquiry' },
  { to: '/tools', bn: 'ফ্রি টুলস', en: 'Free Tools' },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact' },
];

const SITE_URL = 'https://shafol.dpdns.org/';


const LEGAL = [
  { to: '/privacy', bn: 'প্রাইভেসি পলিসি', en: 'Privacy Policy' },
  { to: '/terms', bn: 'শর্তাবলি', en: 'Terms & Conditions' },
];

export default function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const pageUrl = SITE_URL.replace(/\/$/, '') + (pathname === '/' ? '/' : pathname);
  const shareLinks = [
    { labelBn: 'WhatsApp-এ শেয়ার করুন', labelEn: 'Share on WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`Shafol: ${pageUrl}`)}`, Icon: MessageCircle },
    { labelBn: 'Facebook-এ শেয়ার করুন', labelEn: 'Share on Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`, Icon: Facebook },
    { labelBn: 'LinkedIn-এ শেয়ার করুন', labelEn: 'Share on LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`, Icon: Linkedin },
  ];
  const [copied, setCopied] = useState(false);
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my brand.',
  );
  return (
    <footer className="relative bg-[#F7FAFC] transition-colors dark:bg-navy-950">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo size={46} />
            <p className="mt-4 max-w-xs text-base leading-relaxed text-[#475D65] dark:text-slate-400">
              {t(
                'Shafol একটি Website Design & Development Studio। আমরা Personal, Professional, Business ও Organization Website তৈরি করি।',
                'Shafol is a Website Design & Development Studio creating personal, professional, business, and organizational websites.',
              )}
            </p>
            <a
              href={waLink(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E5EFF1] bg-[#25D366]/10 px-4 py-3.5 font-semibold text-[#075E54] transition-colors hover:bg-[#25D366]/20 active:scale-[0.97]"
            >
              <MessageCircle size={18} />
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E5EFF1] bg-[#1877F2]/10 px-4 py-3.5 font-semibold text-[#0B5ED7] transition-colors hover:bg-[#1877F2]/20 active:scale-[0.97]"
            >
              <Facebook size={18} />
              {t('ফেসবুক পেজ', 'Facebook Page')}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E5EFF1] bg-[#0A66C2]/10 px-4 py-3.5 font-semibold text-[#0A66C2] transition-colors hover:bg-[#0A66C2]/20 active:scale-[0.97]"
            >
              <Linkedin size={18} />
              {t('লিংকডইন পেজ', 'LinkedIn Page')}
            </a>
            <a
              href="https://github.com/MdNazmulHV/shafol"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#E5EFF1] bg-navy-900/5 px-4 py-3.5 font-semibold text-navy-900 transition-colors hover:bg-navy-900/10 active:scale-[0.97] dark:text-white"
            >
              <Github size={18} />
              {t('GitHub-এ Shafol', 'Shafol on GitHub')}
            </a>
          </div>

          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">{t('সব পেজ', 'All Pages')}</p>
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
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">{t('যোগাযোগ', 'Contact')}</p>
            <ul className="mt-4 space-y-3.5 text-base text-[#475D65] dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <span>{t(ADDRESS, ADDRESS_EN)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={18} className="mt-0.5 shrink-0 text-aqua-600" />
                <span>{t(HOURS, HOURS_EN)}</span>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">{t('শর্তাবলি', 'Terms')}</p>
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
            <div className="mt-6 rounded-[20px] border border-[#E5EFF1] bg-white p-4 dark:border-white/10 dark:bg-navy-900">
              <p className="font-hero text-lg font-extrabold leading-relaxed text-aqua-700 dark:text-aqua-300">
                {t('তুমি সফল হলে, সফল হবে বাংলাদেশ', 'If you succeed, Bangladesh will succeed')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-8 dark:border-white/10">
          <span className="mr-1 text-sm font-semibold text-navy-900 dark:text-white">
            {t('Shafol শেয়ার করুন', 'Share Shafol')}
          </span>
          {shareLinks.map(({ labelBn, labelEn, href, Icon }) => (
            <a
              key={labelEn}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(labelBn, labelEn)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5EFF1] bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-aqua-400 hover:text-aqua-700 active:scale-[0.97] dark:border-white/15 dark:bg-navy-900 dark:text-white"
            >
              <Icon size={16} aria-hidden="true" />
              {t(labelBn, labelEn)}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(pageUrl).then(() => {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }).catch(() => {});
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5EFF1] bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-aqua-400 hover:text-aqua-700 active:scale-[0.97] dark:border-white/15 dark:bg-navy-900 dark:text-white"
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
            {copied ? t('লিংক কপি হয়েছে', 'Link copied') : t('লিংক কপি করুন', 'Copy link')}
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-[#475D65] dark:text-slate-400" suppressHydrationWarning>
            © {new Date().getFullYear()} {t('সফল Shafol, টাঙ্গাইল, বাংলাদেশ', 'Shafol, Tangail, Bangladesh')}
          </p>
          <p className="text-sm text-[#475D65] dark:text-slate-400">
            {t('প্রতিষ্ঠাতা: মোঃ নাজমুল হাসান ভূঁইয়া', 'Founder: Md. Nazmul Hasan Bhuiyan')}
          </p>
        </div>
      </div>
    </footer>
  );
}
