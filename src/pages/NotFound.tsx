import { Link } from 'react-router-dom';
import { waLink } from '@/constants';

export default function NotFound() {
  return (
    <section className="bg-white pb-24 pt-36 dark:bg-navy-950">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="font-inter text-7xl font-bold text-aqua-600 dark:text-aqua-300">404</p>
        <h1 className="mt-6 text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-4xl">
          এই পাতাটা খুঁজে পাওয়া যায়নি
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-navy-900/60 dark:text-slate-300">
          ঠিকানাটা হয়তো ভুল টাইপ হয়েছে, অথবা পাতাটা সরিয়ে নেওয়া হয়েছে।
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="btn-aqua rounded-2xl px-8 py-4 text-lg font-bold"
          >
            হোমে ফিরুন
          </Link>
          <a
            href={waLink('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline rounded-2xl px-8 py-4 text-lg font-bold"
          >
            WhatsApp-এ মেসেজ করুন
          </a>
        </div>
      </div>
    </section>
  );
}
