import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <section className="bg-white pb-24 pt-36 dark:bg-navy-950">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="font-inter text-7xl font-bold text-aqua-600 dark:text-aqua-300">404</p>
        <h1 className="mt-6 text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-4xl">
          {t('এই পাতাটা খুঁজে পাওয়া যায়নি', 'This page could not be found')}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-navy-900/60 dark:text-slate-300">
          {t('ঠিকানাটা হয়তো ভুল টাইপ হয়েছে, অথবা পাতাটা সরিয়ে নেওয়া হয়েছে।', 'The address may have been typed wrong, or the page may have been moved.')}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="btn-aqua rounded-2xl px-8 py-4 text-lg font-bold"
          >
            {t('হোমে ফিরুন', 'Back to Home')}
          </Link>
          <a
            href={waLink(t('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my shop.'))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline rounded-2xl px-8 py-4 text-lg font-bold"
          >
            {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
          </a>
        </div>
      </div>
    </section>
  );
}
