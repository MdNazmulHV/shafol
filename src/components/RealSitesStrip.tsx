import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { ELS_URL } from './ElsShowcase';
import { DEMOS } from '@/lib/demos';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Real-sites strip (B96): the one real site first, then the five live demo
 * sites, each with its real screenshot, date, name, one line and live link.
 * A compact horizontal strip, not a second showcase section. Every card is
 * a link to the live site. Demos are labelled as demos, never as official
 * sites of the businesses.
 */
export default function RealSitesStrip() {
  const { t } = useLanguage();
  return (
    <section className="border-b border-slate-200 bg-slate-50 py-12 dark:border-white/10 dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white md:text-3xl">
                {t('আসল সাইট আর লাইভ ডেমো', 'Real sites and live demos')}
              </h2>
              <p className="mt-2 text-base text-navy-900/70 dark:text-slate-300">
                {t('১টি আসল সাইট + ৫টি লাইভ ডেমো', '1 real site + 5 live demos')}
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-base font-bold text-aqua-700 hover:text-aqua-600 dark:text-aqua-300"
            >
              {t('সব কাজ দেখুন', 'See all work')}
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
            {/* The one real site, first */}
            <a
              href={ELS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover w-[240px] shrink-0 snap-start overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900 sm:w-[280px]"
              aria-label={t('English Language Society-র লাইভ ওয়েবসাইট খুলুন', 'Open the live English Language Society website')}
            >
              <img
                src="/els-homepage.jpg"
                alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                width={1400}
                height={990}
                loading="lazy"
                className="block h-auto w-full"
              />
              <div className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold leading-snug text-navy-900 dark:text-white">
                    English Language Society
                  </span>
                  <span className="rounded-full bg-aqua-500/10 px-2.5 py-0.5 text-xs font-bold text-aqua-600 dark:text-aqua-400">
                    {t('আসল সাইট', 'Real site')}
                  </span>
                </div>
                <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">
                  {t('MBSTU-র ইংলিশ ক্লাবের ওয়েবসাইট', 'Website of the English club of MBSTU')}
                </p>
                <p className="mt-2 text-xs text-navy-900/60 dark:text-slate-400">
                  {t('স্ক্রিনশট: ৭ ডিসেম্বর ২০২৬', 'Screenshot: 7 December 2026')}
                </p>
              </div>
            </a>
            {/* The five live demos */}
            {DEMOS.map((d) => (
              <a
                key={d.name}
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover w-[240px] shrink-0 snap-start overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900 sm:w-[280px]"
                aria-label={t(`${d.name}-এর ডেমো ওয়েবসাইট খুলুন`, `Open the ${d.name} demo website`)}
              >
                <img
                  src={d.shot}
                  alt={t(d.shotAltBn, d.shotAltEn)}
                  width={1400}
                  height={990}
                  loading="lazy"
                  className="block h-auto w-full"
                />
                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold leading-snug text-navy-900 dark:text-white">{d.name}</span>
                    <span className="rounded-full bg-aqua-500/10 px-2.5 py-0.5 text-xs font-bold text-aqua-600 dark:text-aqua-400">
                      {t('ডেমো', 'Demo')}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t(d.typeBn, d.typeEn)}</p>
                  <p className="mt-2 text-xs text-navy-900/60 dark:text-slate-400">
                    {t('স্ক্রিনশট: ৯ ডিসেম্বর ২০২৬', 'Screenshot: 9 December 2026')}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
