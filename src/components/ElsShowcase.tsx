import { ArrowUpRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

export const ELS_URL = 'https://elsmbstu.qzz.io';

/**
 * The one real built website we show: the English Language Society of MBSTU
 * site (elsmbstu.qzz.io). A stylised browser frame, not a screenshot: the
 * frame carries the site's real tagline and verified facts, and the live
 * link lets visitors see the real site.
 */
export default function ElsShowcase() {
  const { t, num } = useLanguage();
  return (
    <Reveal delay={100}>
      <div className="card-hover overflow-hidden rounded-[2rem] border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900">
        <div className="grid items-center gap-8 p-6 md:p-8 lg:grid-cols-2">
          {/* Browser frame */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(10,25,47,0.10)] dark:border-white/10">
            <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-navy-950">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              <span className="ml-2 flex flex-1 items-center justify-center gap-1.5 truncate rounded-lg bg-white px-3 py-1.5 text-center text-[13px] font-medium text-navy-900/70 dark:bg-navy-900 dark:text-slate-300">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                elsmbstu.qzz.io
              </span>
            </div>
            <div className="bg-gradient-to-br from-navy-900 via-navy-800 to-[#0E4A5E] px-6 py-10 text-center md:py-12">
              <p className="text-xl font-bold leading-snug text-white md:text-2xl">
                Learn English, <span className="text-aqua-300">Access the World.</span>
              </p>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
                {t('এমবিএসটিইউর ইংলিশ ক্লাব — সবার জন্য ফ্রি।', 'The English club of MBSTU — free for everyone.')}
              </p>
              <div className="mt-6 flex items-center justify-center gap-6 text-center">
                <div>
                  <p className="text-lg font-bold text-white">{num(2018)}</p>
                  <p className="text-[11px] text-slate-400">{t('সালে প্রতিষ্ঠিত', 'Founded')}</p>
                </div>
                <div className="h-8 w-px bg-white/15" />
                <div>
                  <p className="text-lg font-bold text-white">{num(14)}</p>
                  <p className="text-[11px] text-slate-400">{t('ফ্রি লেসন', 'Free lessons')}</p>
                </div>
                <div className="h-8 w-px bg-white/15" />
                <div>
                  <p className="text-lg font-bold text-white">{num(30)}</p>
                  <p className="text-[11px] text-slate-400">{t('ইভেন্ট', 'Events')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="inline-block rounded-full border border-aqua-300 bg-aqua-50 px-4 py-1.5 text-sm font-semibold text-aqua-700 dark:border-aqua-400/40 dark:bg-aqua-400/10 dark:text-aqua-300">
              {t('আমাদের বানানো কাজ', 'Built by us')}
            </span>
            <h3 className="mt-4 text-2xl font-bold leading-snug text-navy-900 dark:text-white md:text-3xl">
              English Language Society of MBSTU
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-navy-900/65 dark:text-slate-300">
              {t('মাওলানা ভাসানী বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়ের ইংলিশ ক্লাবের ওয়েবসাইট। ২০১৮ সাল থেকে চলছে — ফ্রি লেসন, ইভেন্ট আর কমিটি, সব এক জায়গায়।', 'The website of the English club of Mawlana Bhashani Science and Technology University. Running since 2018 — free lessons, events and committee, all in one place.')}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={ELS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-aqua flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-lg font-bold"
              >
                {t('লাইভ সাইট দেখুন', 'See the live site')}
                <ArrowUpRight size={20} />
              </a>
              <a
                href={waLink(t('আমি ELS-এর মতো ওয়েবসাইট চাই।', 'I want a website like the ELS one.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-lg font-bold"
              >
                <MessageCircle size={20} className="text-[#25D366]" />
                {t('এমন ওয়েবসাইট চাই', 'I want a website like this')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
