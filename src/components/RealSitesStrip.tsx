import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import Reveal from './Reveal';
import { DEMOS, type Demo } from '@/lib/demos';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Live demos marquee: twenty-seven demo sites in uniform cards that
 * scroll left at a constant speed. The track is duplicated so the
 * loop is seamless. Hovering or the pause button freezes it. Every
 * card links to the live demo and is labelled as a demo, never as
 * the official site of a business. The one real site, ELS, is shown
 * in the hero and case study, not repeated here.
 */
export default function RealSitesStrip() {
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);

  const demoCard = (d: Demo, key: string, duplicate = false) => {
    const Tag = duplicate ? 'span' : 'a';
    return (
    <Tag
      key={key}
      {...(duplicate ? { 'aria-hidden': true } : { href: d.url })}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={duplicate ? -1 : undefined}
      className="group relative w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-[30px] border border-[#E5EFF1] bg-white shadow-card transition-[transform,opacity] duration-300 hover:-translate-y-1 hover:border-aqua-300 focus-visible:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-navy-900 sm:w-[380px] sm:max-w-none"
      aria-label={t(`${d.name}-এর ডেমো ওয়েবসাইট খুলুন`, `Open the ${d.name} demo website`)}
    >
      <span className="absolute left-4 top-4 z-10 rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-white">
        {t('ডেমো', 'DEMO')}
      </span>
      <picture><source type="image/avif" srcSet={`${d.shot.replace(/\.jpg$/, '-480.avif')} 480w, ${d.shot.replace(/\.jpg$/, '-800.avif')} 800w`} sizes="380px" /><source type="image/webp" srcSet={`${d.shot.replace(/\.jpg$/, '-480.webp')} 480w, ${d.shot.replace(/\.jpg$/, '-800.webp')} 800w`} sizes="380px" /><img
        src={d.shot}
        alt={t(d.shotAltBn, d.shotAltEn)}
        width={1400}
        height={990}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/11] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:aspect-[4/3]"
      /></picture>
      <span className="block px-5 py-4">
        <span className="block font-semibold text-navy-900 dark:text-white">{d.name}</span>
        <span className="mt-0.5 block text-sm text-[#475D65] dark:text-slate-400">{t(d.typeBn, d.typeEn)}</span>
      </span>
    </Tag>
    );
  };

  return (
    <section id="portfolio" className="scroll-mt-24 bg-white py-14 dark:bg-navy-950 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
                {t('লাইভ ডেমো', 'LIVE DEMOS')}
              </p>
              <h2 className="text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
                {t('লাইভ ডেমো ওয়েবসাইট', 'Live demo websites')}
              </h2>
              <p className="mt-2 text-base text-[#475D65] dark:text-slate-400">
                {t('২৭টি ডেমো ওয়েবসাইট। প্রতিটিতে ক্লিক করে লাইভ দেখুন।', '27 demo websites. Click any card to see it live.')}
              </p>
            </div>
            <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? t('স্ক্রল চালান', 'Play scrolling') : t('স্ক্রল থামান', 'Pause scrolling')}
                className="hidden min-h-[44px] items-center gap-1.5 rounded-full border border-[#E5EFF1] bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:border-aqua-300 hover:text-aqua-600 active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 dark:border-white/20 dark:bg-navy-900 dark:text-white sm:inline-flex"
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
                {paused ? t('চালান', 'Play') : t('থামান', 'Pause')}
              </button>
              <Link
                to="/work"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-aqua-700 transition-[transform,opacity] duration-200 hover:text-aqua-600 motion-reduce:transition-none dark:text-aqua-300"
              >
                {t('সব কাজ দেখুন', 'See all work')}
                <ArrowUpRight size={18} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={120}>
        <div className={`marquee mt-8 snap-x snap-mandatory overflow-x-auto pb-4 pt-2 md:snap-none md:overflow-hidden ${paused ? 'marquee-paused' : ''}`}>
          <div className="marquee-track flex w-max gap-4 px-6 pr-6 md:px-0 md:pr-4">
            {DEMOS.map((d) => demoCard(d, `a-${d.name}`))}
            <div aria-hidden="true" className="hidden md:contents">
              {DEMOS.map((d) => demoCard(d, `b-${d.name}`, true))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
