import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import BigCTA from '@/components/BigCTA';
import BrowserMockup from '@/components/BrowserMockup';
import ElsShowcase from '@/components/ElsShowcase';
import Reveal from '@/components/Reveal';
import { DEMOS } from '@/lib/demos';
import { useLanguage } from '@/hooks/useLanguage';

/**
 * Work page (v2 Part 6): real sites only. ELS first, then the 27 labelled
 * demo sites, each labelled honestly as a demo
 * website built for the business (or a concept demo of a fictional brand),
 * never claimed as the business's official live site.
 * No phone mockups anywhere.
 */
export default function Work() {
  const { t } = useLanguage();
  return (
    <>
      <section className="bg-white pb-20 pt-28 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            as="h1"
            title={t('আমাদের বানানো কাজ', 'Our built work')}
            subtitle={t('একটি আসল সাইট আর সাতাশটি লাইভ ডেমো। সবই আমাদের কাজের নমুনা।', 'English Language Society of MBSTU (ELS MBSTU) is the verified real project. The other 27 websites are labelled concept demos built by Shafol.')}
          />

          <p className="mt-6 text-center text-sm font-semibold text-navy-900/70 dark:text-slate-400">
            {t('১টি আসল সাইট + ২৭টি লাইভ ডেমো', '1 real site + 27 live demos')}
          </p>

          <div className="mt-10">
            <ElsShowcase />
          </div>

          <h2 className="mt-14 text-center text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
            {t('২৭টি লেবেল করা ডেমো ওয়েবসাইট', '27 labelled demo websites')}
          </h2>
          <nav aria-label={t('ডেমো ওয়েবসাইটের তালিকা', 'Demo website index')} className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
            {DEMOS.map((d) => (
              <a
                key={d.name}
                href={`#demo-${d.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="inline-flex min-h-[44px] items-center rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700 dark:border-white/15 dark:bg-navy-900 dark:text-white"
              >
                {d.name} {t('ডেমো', 'demo')}
              </a>
            ))}
          </nav>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {DEMOS.map((d, i) => (
              <Reveal key={d.name} delay={100 + (i % 3) * 100}>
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
                      className="block h-auto w-full"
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
                      className="btn-aqua mt-5 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-lg font-bold"
                    >
                      {t('লাইভ ডেমো দেখুন', 'See the live demo')}
                      <ArrowUpRight size={20} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BigCTA
        title={t('আপনার ব্র্যান্ডের ওয়েবসাইট বানাতে চান?', 'Want a website for your brand?')}
        subtitle={t('ব্র্যান্ডের নাম বলুন, আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'Tell us your brand name, and see the websites we have made.')}
      />
    </>
  );
}
