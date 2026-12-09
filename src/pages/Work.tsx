import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import BigCTA from '@/components/BigCTA';
import BrowserMockup from '@/components/BrowserMockup';
import ElsShowcase from '@/components/ElsShowcase';
import Reveal from '@/components/Reveal';
import { useLanguage } from '@/hooks/useLanguage';

// Demo sites live on Netlify (verified public, HTTP 200, 9 Dec 2026).
// Source files: ~/workspace/shafol-brand/demo-sites/<slug>/index.html
const SADAIKHANA_URL = 'https://sadaikhana-demo.netlify.app';
const MAMUN_MOTORS_URL = 'https://mamun-motors-demo.netlify.app';
const KACCHI_DINE_URL = 'https://kacchi-dine-demo.netlify.app';
const SUGANDHA_URL = 'https://sugandha-demo.netlify.app';
const RED_QUEEN_URL = 'https://red-queen-demo.netlify.app';

type Demo = {
  name: string;
  typeBn: string;
  typeEn: string;
  phone: string;
  tel: string;
  url: string;
  shot: string;
  shotAltBn: string;
  shotAltEn: string;
};

const DEMOS: Demo[] = [
  {
    name: 'Sadaikhana',
    typeBn: 'মাছ, মাংস ও বাজার — হোম ডেলিভারি',
    typeEn: 'Fish, meat & groceries — home delivery',
    phone: '01795-351753',
    tel: '+8801795351753',
    url: SADAIKHANA_URL,
    shot: '/demo-sadaikhana.jpg',
    shotAltBn: 'সদাইখানার ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Sadaikhana demo website',
  },
  {
    name: 'M/S. Mamun Motors',
    typeBn: 'অনুমোদিত ইয়ামাহা ডিলার',
    typeEn: 'Authorised Yamaha dealer',
    phone: '01616302539',
    tel: '+8801616302539',
    url: MAMUN_MOTORS_URL,
    shot: '/demo-mamun-motors.jpg',
    shotAltBn: 'মামুন মোটরসের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Mamun Motors demo website',
  },
  {
    name: 'Kacchi Dine',
    typeBn: 'বিরিয়ানি হাউস',
    typeEn: 'Biryani house',
    phone: '01810-190839',
    tel: '+8801810190839',
    url: KACCHI_DINE_URL,
    shot: '/demo-kacchi-dine.jpg',
    shotAltBn: 'কাচ্চি ডাইনের ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Kacchi Dine demo website',
  },
  {
    name: 'Sugandha Restaurant',
    typeBn: 'রেস্তোরাঁ',
    typeEn: 'Restaurant',
    phone: '01780-452710',
    tel: '+8801780452710',
    url: SUGANDHA_URL,
    shot: '/demo-sugandha.jpg',
    shotAltBn: 'সুগন্ধা রেস্তোরাঁর ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Sugandha demo website',
  },
  {
    name: 'Red Queen Beauty Parlour 2',
    typeBn: 'বিউটি পার্লার',
    typeEn: 'Beauty parlour',
    phone: '01319-601100',
    tel: '+8801319601100',
    url: RED_QUEEN_URL,
    shot: '/demo-red-queen.jpg',
    shotAltBn: 'রেড কুইন বিউটি পার্লার ২-এর ডেমো ওয়েবসাইটের হোমপেজ',
    shotAltEn: 'Homepage of the Red Queen demo website',
  },
];

/**
 * Work page (v2 Part 6): real sites only. ELS first, then the five client
 * demo sites, each labelled honestly as a demo website built for the
 * business — never claimed as the business's official live site.
 * No phone mockups anywhere.
 */
export default function Work() {
  const { t } = useLanguage();
  return (
    <>
      <section className="bg-white pb-20 pt-36 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            as="h1"
            title={t('আমাদের বানানো কাজ', 'Our built work')}
            subtitle={t('একটি আসল সাইট আর পাঁচটি লাইভ ডেমো। সবই আমাদের কাজের নমুনা।', 'One real site and five live demos. All samples of our work.')}
          />

          <p className="mt-6 text-center text-sm font-semibold text-navy-900/70 dark:text-slate-400">
            {t('১টি আসল সাইট + ৫টি লাইভ ডেমো', '1 real site + 5 live demos')}
          </p>

          <div className="mt-10">
            <ElsShowcase />
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {DEMOS.map((d, i) => (
              <Reveal key={d.name} delay={100 + (i % 3) * 100}>
                <article className="card-hover h-full overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900">
                  <BrowserMockup
                    url={d.url}
                    href={d.url}
                    siteName={d.name}
                    linkLabel={t(`${d.name}-এর ডেমো ওয়েবসাইট খুলুন`, `Open the ${d.name} demo website`)}
                  >
                    <img
                      src={d.shot}
                      alt={t(d.shotAltBn, d.shotAltEn)}
                      width={1400}
                      height={990}
                      loading="lazy"
                      className="block h-auto w-full"
                    />
                  </BrowserMockup>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-bold leading-snug text-navy-900 dark:text-white">{d.name}</h3>
                      <span className="rounded-full bg-aqua-500/10 px-2.5 py-0.5 text-xs font-bold text-aqua-600 dark:text-aqua-400">
                        {t('ডেমো', 'Demo')}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-navy-900/60 dark:text-slate-400">
                      {t(d.typeBn, d.typeEn)}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-navy-900/65 dark:text-slate-300">
                      {t('এই ব্যবসার জন্য বানানো ডেমো ওয়েবসাইট।', 'Demo website built for this business.')}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-navy-900 dark:text-white">
                      <a href={`tel:${d.tel}`}>{d.phone}</a>
                    </p>
                    <a
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-aqua mt-5 flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-lg font-bold"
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
        title={t('আপনার দোকানের ওয়েবসাইট বানাতে চান?', 'Want a website for your shop?')}
        subtitle={t('দোকানের নাম বলুন, আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'Tell us your shop name, and see the websites we have made.')}
      />
    </>
  );
}
