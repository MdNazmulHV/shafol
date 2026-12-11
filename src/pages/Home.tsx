import { Link } from 'react-router-dom';
import { MessageCircle, BadgeCheck, Smartphone, ArrowRight } from 'lucide-react';
import CountUp from '@/components/CountUp';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import RealSitesStrip from '@/components/RealSitesStrip';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import HeroShowcase from '@/components/HeroShowcase';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

const STEPS = [
  {
    icon: MessageCircle,
    bn: { title: 'WhatsApp-এ জানান', desc: 'কী ধরনের ওয়েবসাইট চান, শুধু এটুকু মেসেজ করুন। ০১৫২১-৭৪৯৬৮৭ নম্বরে।' },
    en: { title: 'Tell us on WhatsApp', desc: 'Just message what kind of website you need, to 01521-749687.' },
  },
  {
    icon: Smartphone,
    bn: { title: 'কথা বলে ডিজাইন ঠিক করি', desc: 'আপনার পরিচয়, কাজ আর পছন্দের রং জানান, আমরা একসাথে ডিজাইন ঠিক করব।' },
    en: { title: 'We agree the design together', desc: 'Tell us about your work and favourite colours, and we will settle the design together.' },
  },
  {
    icon: BadgeCheck,
    bn: { title: 'ওয়েবসাইট বানিয়ে দিই', desc: 'প্যাকেজ বেছে নিলেই কাজ শুরু। দাম আগেই জানিয়ে দেওয়া হবে, পরে কোনো লুকানো খরচ নেই।' },
    en: { title: 'We build the website', desc: 'Work starts once you pick a package. The price is told upfront, with no hidden cost later.' },
  },
];

const STATS = [
  { value: 1316, bn: 'ব্যবসা যাচাই করেছি', en: 'Businesses checked' },
  { value: 249, bn: 'টির কোনো ওয়েবসাইট নেই', en: 'have no website' },
  { value: 27, bn: 'টি ডেমো ওয়েবসাইট তৈরি', en: 'demo websites made' },
];

export default function Home() {
  const { t, num, price } = useLanguage();
  const previewName = t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি', 'English Language Society');

  return (
    <>
      {/* ================= HERO ================= */}
      {/* Light futuristic hero, Unseen Bangladesh style: white ground, faint
          aqua grid, navy type. The motto is the tagline and the H1. The
          interactive showcase is the visual centrepiece. The old dark video
          background does not fit a light hero, so it is out of the hero;
          the video files stay in public/. */}
      <section className="hero-grid relative overflow-hidden bg-white pb-16 pt-28 transition-colors dark:bg-navy-950 md:pb-20 md:pt-36">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">
          <div>
            <Reveal direction="none">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-aqua-400/40 bg-aqua-50 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                <span className="h-2 w-2 rounded-full bg-aqua-400" aria-hidden="true" />
                WEBSITE DESIGN &amp; DEVELOPMENT STUDIO
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="font-hero mt-7 text-[clamp(2.4rem,6.2vw,4.6rem)] font-extrabold leading-[1.18] text-navy-900 dark:text-white">
                <span className="block">{t('তুমি সফল হলে,', 'If you succeed,')}</span>
                <span className="block text-aqua-600 dark:text-aqua-300">{t('সফল হবে বাংলাদেশ', 'Bangladesh will succeed')}</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-4 text-sm font-semibold tracking-wide text-navy-900/50 dark:text-slate-400">
                Your Work Deserves a Website.
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">
                {t(
                  'শিক্ষার্থী, পেশাজীবী, ফ্রিল্যান্সার ও উদ্যোক্তাদের জন্য Personal Portfolio এবং Professional Website তৈরি করি। পাশাপাশি Business, Brand ও Organization Website নিয়েও কাজ করি।',
                  'We build Personal Portfolio and Professional Websites for students, professionals, freelancers and entrepreneurs. We also build Business, Brand and Organization websites.',
                )}
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href={waLink(
                    t(
                      'আসসালামু আলাইকুম, আমি আমার প্রজেক্ট নিয়ে কথা বলতে চাই। আমি একটি ওয়েবসাইট বানাতে চাই।',
                      'Hello, I would like to talk about my project. I want a website built.',
                    ),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aqua flex items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-lg font-bold"
                >
                  <MessageCircle size={22} aria-hidden="true" />
                  {t('প্রজেক্ট নিয়ে কথা বলুন', 'Talk About Your Project')}
                </a>
                <Link
                  to="/work"
                  className="btn-outline flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-lg font-bold"
                >
                  {t('আমাদের কাজ দেখুন', 'See Our Work')}
                  <ArrowRight size={22} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <HeroShowcase />
          </Reveal>
        </div>
      </section>

      {/* ================= POSITIONING INTRO ================= */}
      <section className="border-t border-slate-100 bg-white py-14 transition-colors dark:border-white/5 dark:bg-navy-950 md:py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <Reveal direction="none">
            <h2 className="font-display text-3xl font-bold leading-snug text-navy-900 dark:text-white md:text-4xl">
              {t(
                'আপনার পরিচয়, দক্ষতা ও কাজের জন্য একটি নিজস্ব ওয়েবসাইট।',
                'A website of your own, for your identity, skills and work.',
              )}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-navy-900/70 dark:text-slate-300">
              {t(
                'Personal Portfolio থেকে শুরু করে Professional Website, Business Website ও Custom Web Solutions। আপনার প্রয়োজন বুঝে আমরা পরিকল্পনা, ডিজাইন ও ওয়েবসাইট তৈরি করি।',
                'From Personal Portfolio to Professional Website, Business Website and Custom Web Solutions. We plan, design and build around what you need.',
              )}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= REAL SITES STRIP (B96) ================= */}
      <RealSitesStrip />

      {/* ================= STATS STRIP ================= */}
      <section className="border-y border-slate-200 bg-slate-50 py-10 dark:border-white/10 dark:bg-navy-950">
        <Reveal direction="none">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-5 text-center md:gap-8 lg:px-8">
            {STATS.map((s) => (
              <div key={s.bn}>
                <p className="font-display text-3xl font-bold text-navy-900 dark:text-white md:text-5xl">{num(s.value)}</p>
                <p className="mt-2 text-sm text-navy-900/70 dark:text-slate-400">{t(s.bn, s.en)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ================= ০১ · THE PROBLEM ================= */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            eyebrow={t('০১', '01')}
            title={t('আমরা যাচাই করা ৩০০টি ব্যবসার মধ্যে ২৪৯টিরই কোনো ওয়েবসাইট নেই', 'Of the 300 businesses we checked, 249 have no website at all')}
            subtitle={t('টাঙ্গাইলের ব্যবসাগুলো ভালো চলে, কিন্তু গুগলে খুঁজলে পাওয়া যায় না। কাস্টমার আজকাল আগে অনলাইনে দেখে, তারপর কিনতে যায়। আমরা সেই ব্র্যান্ডগুলোকে ইন্টারনেটে নিয়ে যাই।', "Tangail's businesses do well, but you cannot find them on Google. Today customers look online first, then buy. We bring those brands onto the internet.")}
          />
          <Reveal delay={250}>
            <div className="mt-14 flex items-end justify-center gap-6 sm:gap-12">
              <div>
                <div className="font-display text-6xl font-bold text-aqua-600 md:text-8xl">
                  <CountUp end={249} />
                </div>
                <p className="mt-2 text-sm text-navy-900/70 dark:text-slate-400">{t('ওয়েবসাইট নেই', 'No website')}</p>
              </div>
              <div className="pb-8 text-4xl font-bold text-navy-900/25 dark:text-white/25 md:text-6xl">/</div>
              <div>
                <div className="font-display text-6xl font-bold text-navy-900/70 dark:text-white/70 md:text-8xl">
                  <CountUp end={300} />
                </div>
                <p className="mt-2 text-sm text-navy-900/70 dark:text-slate-400">{t('ব্যবসা যাচাই করেছি', 'Businesses checked')}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mx-auto mt-12 h-4 max-w-xl overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-aqua-400"
                style={{ width: `${(249 / 300) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-navy-900/70 dark:text-slate-400">
              {t(`অর্থাৎ প্রতি ${num(100)}টি ব্যবসার মধ্যে ${num(83)}টি অনলাইনে খুঁজে পাওয়া যায় না`, `That means ${num(83)} out of every ${num(100)} businesses cannot be found online`)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= ০২ · HOW IT WORKS ================= */}
      <section className="bg-slate-50 py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow={t('০২', '02')}
            title={t('মাত্র ৩টি ধাপ, সহজ কথায়', 'Just 3 steps, in simple words')}
            subtitle={t('কোনো ঝামেলা নেই, কোনো টেকনিক্যাল কথা নেই। আমরা সব কাজ করব, আপনি শুধু দেখে বলবেন।', 'No hassle, no technical talk. We do all the work, you just look and tell us.')}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.bn.title} delay={i * 150}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <span className="font-display absolute right-6 top-4 text-6xl font-bold text-aqua-400/20">
                    {num(i + 1)}
                  </span>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-600 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <s.icon size={28} />
                  </div>
                  <p className="text-xs font-bold tracking-widest text-aqua-600 dark:text-aqua-300">{t('ধাপ', 'Step')} {num(i + 1)}</p>
                  <h3 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-white">{t(s.bn.title, s.en.title)}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70 dark:text-slate-300">{t(s.bn.desc, s.en.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ০৩ · DEMO SAMPLES ================= */}
      <DemoSamples siteName={previewName} eyebrow={t('০৩', '03')} />

      {/* ================= ০৪ · PRICING TEASER ================= */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            eyebrow={t('০৪', '04')}
            title={t('সবচেয়ে সাশ্রয়ী প্যাকেজ থেকে শুরু', 'Starting from the most affordable package')}
            subtitle={t('একবারের খরচ, সারা বছরের সুবিধা। বিস্তারিত প্যাকেজ পেজে আছে।', 'A one-time cost, with benefits all year. Full details are on the Pricing page.')}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { name: t('শুরু', 'Starter'), price: 3999, popular: false },
              { name: t('জনপ্রিয়', 'Popular'), price: 6999, popular: true },
              { name: t('প্রিমিয়াম', 'Premium'), price: 9999, popular: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 120}>
                <div
                  className={`card-hover relative h-full rounded-3xl border p-7 text-center ${
                    p.popular
                      ? 'border-aqua-400 bg-aqua-50 shadow-[0_16px_40px_rgba(0,180,216,0.12)] dark:bg-aqua-400/10'
                      : 'border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900'
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-950">
                      {t('সবচেয়ে জনপ্রিয়', 'Most popular')}
                    </span>
                  )}
                  <p className="text-lg font-semibold text-navy-900/80 dark:text-slate-200">{p.name}</p>
                  <p className="font-display mt-3 text-4xl font-bold text-aqua-600">{price(p.price)}</p>
                  <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('একবারের খরচ', 'One-time cost')}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <Link to="/pricing" className="btn-outline inline-block rounded-2xl px-8 py-3.5 text-lg font-semibold">
                {t('সব প্যাকেজের বিস্তারিত দেখুন →', 'See all package details →')}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <BigCTA showFacebook />
    </>
  );
}
