import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import BigCTA from '@/components/BigCTA';
import BrowserMockup from '@/components/BrowserMockup';
import ElsShowcase from '@/components/ElsShowcase';
import Reveal from '@/components/Reveal';
import { COMMUNITY_PROJECTS, DEMOS } from '@/lib/demos';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Work page, segmented honestly in three parts:
 * 1. Community projects: ELS MBSTU (real live site, not a demo) and
 *    Come For Road Child MBSTU (community project, demo-labelled site).
 * 2. Demo projects: the 27 labelled demos, never claimed as a
 *    business's official live site or as client work.
 * 3. Commercial projects: none listed yet, said plainly.
 * ItemList total for this page is COMMUNITY_PROJECTS.length +
 * DEMOS.length = 2 + 27 = 29 (schema is built in scripts/prerender.mjs).
 * One H1, section H2s, project H3s. No phone mockups anywhere.
 */
export default function Work() {
  const { t } = useLanguage();
  const crc = COMMUNITY_PROJECTS.find((p) => p.status === 'demo-labelled');

  return (
    <>
      <section className="bg-white pb-20 pt-28 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            as="h1"
            title={t('আমাদের বানানো কাজ', 'Our built work')}
            subtitle={t(
              'প্রথমে কমিউনিটি প্রজেক্ট, তারপর ২৭টি লেবেল করা ডেমো। বাণিজ্যিক ক্লায়েন্টের কাজ এখনো তালিকায় নেই, সেটাও পরিষ্কার করে বলা আছে।',
              'Community projects first, then 27 labelled demos. No commercial client work is listed yet, and that is stated plainly below.',
            )}
          />

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-navy-900/70 dark:text-slate-400">
            <li className="rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-4 py-2 dark:border-white/15 dark:bg-navy-900">
              {t('২টি কমিউনিটি প্রজেক্ট', '2 community projects')}
            </li>
            <li className="rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-4 py-2 dark:border-white/15 dark:bg-navy-900">
              {t('২৭টি লেবেল করা ডেমো', '27 labelled demos')}
            </li>
            <li className="rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-4 py-2 dark:border-white/15 dark:bg-navy-900">
              {t('বাণিজ্যিক প্রজেক্ট: এখনো নেই', 'Commercial projects: none yet')}
            </li>
          </ul>

          {/* 1. Community projects */}
          <h2 className="mt-14 text-center text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
            {t('কমিউনিটি প্রজেক্ট', 'Community projects')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
            {t(
              'আসল কমিউনিটির জন্য বানানো কাজ। প্রতিটি কার্ডে লেখা আছে সাইটটি আসল লাইভ, নাকি ডেমো হিসেবে চিহ্নিত।',
              'Work built for real communities. Each card says whether the site is real and live, or labelled as a demo.',
            )}
          </p>

          <div className="mt-10">
            <ElsShowcase headingLevel="h3" />
          </div>

          {crc && (
            <Reveal delay={80}>
              <article className="work-card card-hover mt-8 overflow-hidden rounded-[30px] border border-[#D7E6EC] bg-white shadow-card dark:border-white/10 dark:bg-navy-900">
                <div className="grid items-center gap-8 p-6 md:p-8 lg:grid-cols-2">
                  <BrowserMockup
                    url="come-for-road-child-mbstu demo"
                    href={crc.url}
                    siteName={crc.name}
                    linkLabel={t(
                      'Come For Road Child MBSTU-এর ডেমো হিসেবে চিহ্নিত সাইট খুলুন',
                      'Open the demo-labelled Come For Road Child MBSTU site',
                    )}
                  >
                    {/* No screenshot asset exists for this site, so the
                        frame holds a plain labelled panel instead of a
                        fake or borrowed image. */}
                    <div
                      aria-hidden="true"
                      className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EAF7F7] via-white to-[#E5EFF1] p-8 text-center dark:from-navy-900 dark:via-navy-900 dark:to-navy-950"
                    >
                      <span className="rounded-full bg-navy-900 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                        {t('ডেমো হিসেবে চিহ্নিত', 'DEMO-LABELLED')}
                      </span>
                      <span className="text-2xl font-bold leading-snug text-navy-900 dark:text-white md:text-3xl">
                        Come For Road Child MBSTU
                      </span>
                      <span className="text-sm font-semibold text-aqua-700 dark:text-aqua-300">
                        {t('কমিউনিটি প্রজেক্ট', 'Community project')}
                      </span>
                    </div>
                  </BrowserMockup>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-aqua-500/15 px-4 py-1.5 text-xs font-bold tracking-wide text-aqua-700 dark:text-aqua-300">
                        {t('কমিউনিটি প্রজেক্ট', 'COMMUNITY PROJECT')}
                      </span>
                      <span className="rounded-full bg-navy-900 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                        {t('ডেমো হিসেবে চিহ্নিত সাইট', 'DEMO-LABELLED SITE')}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-bold leading-snug text-navy-900 dark:text-white md:text-3xl">
                      Come For Road Child MBSTU
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                      {t(
                        'MBSTU-এর একটি কমিউনিটি সংগঠনের জন্য বানানো প্রজেক্ট। লিংকের সাইটটি ডেমো হিসেবে চিহ্নিত, তাই এটিকে সংগঠনের অফিসিয়াল লাইভ ওয়েবসাইট হিসেবে দেখানো হচ্ছে না।',
                        'A project built for a community organisation at MBSTU. The linked site is labelled as a demo, so it is not presented as the official live website of the organisation.',
                      )}
                    </p>
                    <a
                      href={crc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(
                        'Come For Road Child MBSTU-এর ডেমো হিসেবে চিহ্নিত সাইট দেখুন',
                        'See the demo-labelled Come For Road Child MBSTU site',
                      )}
                      className="btn-aqua mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-lg font-bold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:inline-flex"
                    >
                      {t('ডেমো হিসেবে চিহ্নিত সাইট দেখুন', 'See the demo-labelled site')}
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* 2. Demo projects */}
          <h2 className="mt-16 text-center text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
            {t('ডেমো প্রজেক্ট: ২৭টি লেবেল করা ডেমো', 'Demo projects: 27 labelled demos')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
            {t(
              'প্রতিটি ডেমোতে DEMO লেবেল আছে। এগুলো আমাদের ডিজাইন আর কাজের নমুনা, কোনো ব্যবসার অফিসিয়াল সাইট বা ক্লায়েন্টের কাজ নয়।',
              'Every demo carries a DEMO label. These are samples of our design and build, not the official site of a business and not client work.',
            )}
          </p>
          <nav aria-label={t('ডেমো ওয়েবসাইটের তালিকা', 'Demo website index')} className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
            {DEMOS.map((d) => (
              <a
                key={d.name}
                href={`#demo-${d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-4 py-2 text-sm font-semibold text-navy-900 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:border-aqua-400 hover:text-aqua-700 focus-visible:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/15 dark:bg-navy-900 dark:text-white"
              >
                {d.name} {t('ডেমো', 'demo')}
              </a>
            ))}
          </nav>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {DEMOS.map((d, i) => (
              <Reveal key={d.name} delay={(i % 3) * 60}>
                <article id={`demo-${d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="work-card card-hover h-full scroll-mt-28 overflow-hidden rounded-[30px] border border-[#D7E6EC] bg-white shadow-card dark:border-white/10 dark:bg-navy-900">
                  <BrowserMockup
                    url={d.url}
                    href={d.url}
                    siteName={d.name}
                    linkLabel={t(`${d.name}-এর ডেমো ওয়েবসাইট খুলুন`, `Open the ${d.name} demo website`)}
                  >
                    <picture><source type="image/avif" srcSet={`${d.shot.replace(/\.jpg$/, '-480.avif')} 480w, ${d.shot.replace(/\.jpg$/, '-800.avif')} 800w`} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" /><source type="image/webp" srcSet={`${d.shot.replace(/\.jpg$/, '-480.webp')} 480w, ${d.shot.replace(/\.jpg$/, '-800.webp')} 800w`} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" /><img
                      src={d.shot}
                      alt={t(d.shotAltBn, d.shotAltEn)}
                      width={1400}
                      height={990}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    /></picture>
                  </BrowserMockup>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold leading-snug text-navy-900 dark:text-white">{d.name}</h3>
                      <span className="rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                        {t('ডেমো', 'DEMO')}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-navy-900/60 dark:text-slate-400">
                      {t(d.typeBn, d.typeEn)}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                      {t(d.noteBn ?? 'এই ব্যবসার জন্য বানানো ডেমো ওয়েবসাইট।', d.noteEn ?? 'Demo website built for this business.')}
                    </p>
                    {d.phone && d.tel && (
                      <p className="mt-3 text-sm font-semibold text-navy-900 dark:text-white">
                        <a href={`tel:${d.tel}`}>{d.phone}</a>
                      </p>
                    )}
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(`${d.name}-এর লাইভ ডেমো ওয়েবসাইট খুলুন`, `Open the live ${d.name} demo website`)}
                      className="btn-aqua mt-5 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-lg font-bold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      {t('লাইভ ডেমো দেখুন', 'See the live demo')}
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 3. Commercial projects */}
          <h2 className="mt-16 text-center text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
            {t('বাণিজ্যিক প্রজেক্ট', 'Commercial projects')}
          </h2>
          <Reveal delay={60}>
            <div className="mx-auto mt-8 max-w-3xl rounded-[30px] border border-[#D7E6EC] bg-[#F7FAFC] p-6 text-center shadow-card dark:border-white/10 dark:bg-navy-900 md:p-10">
              <p className="text-xl font-bold leading-snug text-navy-900 dark:text-white">
                {t('এই জায়গাটি আমাদের প্রথম বাণিজ্যিক লঞ্চের জন্য রাখা।', 'This space is reserved for our first commercial launch.')}
              </p>
              <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t(
                  'এখনো কোনো বাণিজ্যিক ক্লায়েন্টের প্রজেক্ট তালিকায় নেই। কোনো পেইড ক্লায়েন্টের সাইট লাইভ হলে এবং ক্লায়েন্ট দেখাতে রাজি হলে, আসল নাম আর লাইভ লিংকসহ এখানেই আসবে। ততদিন উপরের কমিউনিটি আর ডেমো কাজ ঠিক যেমন, তেমনই লেবেল করা থাকবে।',
                  'No commercial client project is listed yet. When a paid client site goes live and the client agrees to be shown, it will appear here with its real name and live link. Until then, the community and demo work above stays labelled for exactly what it is.',
                )}
              </p>
              <Link
                to="/pricing"
                className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-aqua-300 bg-white px-6 py-3 font-bold text-navy-900 transition-[transform,opacity] duration-200 hover:-translate-y-0.5 hover:border-aqua-400 hover:text-aqua-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/20 dark:bg-navy-950 dark:text-white"
              >
                {t('প্যাকেজ দেখুন', 'View packages')}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      <BigCTA
        title={t('আপনার ব্র্যান্ডের ওয়েবসাইট বানাতে চান?', 'Want a website for your brand?')}
        subtitle={t('ব্র্যান্ডের নাম বলুন, আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'Tell us your brand name, and see the websites we have made.')}
      />
    </>
  );
}
