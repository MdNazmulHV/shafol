import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, BadgeCheck, Smartphone, ArrowRight } from 'lucide-react';
import CountUp from '@/components/CountUp';
import BrowserMockup from '@/components/BrowserMockup';
import { ELS_URL } from '@/components/ElsShowcase';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

const STEPS = [
  {
    icon: MessageCircle,
    bn: { title: 'WhatsApp-এ জানান', desc: 'আপনার দোকানের নাম আর কী বিক্রি করেন — শুধু এটুকু মেসেজ করুন। ০১৫২১-৭৪৯৬৮৭ নম্বরে।' },
    en: { title: 'Tell us on WhatsApp', desc: 'Just message your shop name and what you sell, to 01521-749687.' },
  },
  {
    icon: Smartphone,
    bn: { title: 'কথা বলে ডিজাইন ঠিক করি', desc: 'দোকানের নাম, পণ্য আর পছন্দের রং জানান — আমরা একসাথে ডিজাইন ঠিক করব।' },
    en: { title: 'We agree the design together', desc: 'Tell us the shop name, products and your favourite colours, and we will settle the design together.' },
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
  { value: 5, bn: 'টি লাইভ ডেমো তৈরি', en: 'live demos made' },
];

export default function Home() {
  const { t, num, price } = useLanguage();
  const [shopName, setShopName] = useState('');
  const previewName = shopName.trim() || 'English Language Society';

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="bg-white pb-16 pt-32 transition-colors dark:bg-navy-950 md:pt-36">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <h1 className="text-4xl font-bold leading-[1.2] text-navy-900 dark:text-white md:text-[3.4rem] md:leading-[1.2]">
              {t('অদৃশ্য দোকান, এবার ', 'Invisible shops, now ')}
              <span className="text-aqua-600">{t('অনলাইনে।', 'online.')}</span>
            </h1>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-navy-900/55 dark:text-slate-400">
                {t('১টি আসল ওয়েবসাইট বানানো হয়েছে: ELS, elsmbstu.qzz.io', '1 real website built: ELS, elsmbstu.qzz.io')}
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-6 max-w-md">
                <label htmlFor="shop-name" className="sr-only">
                  {t('আপনার দোকানের নাম', 'Your shop name')}
                </label>
                <input
                  id="shop-name"
                  type="text"
                  value={shopName}
                  maxLength={40}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder={t('আপনার দোকানের নাম লিখুন', 'Type your shop name')}
                  className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-navy-900 outline-none transition placeholder:text-navy-900/40 focus:border-aqua-500 focus:ring-2 focus:ring-aqua-500/20 dark:border-white/15 dark:bg-navy-900 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/work"
                  className="btn-aqua flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-center text-lg font-bold"
                >
                  {t('আমাদের কাজ দেখুন', 'See Our Work')}
                  <ArrowRight size={22} />
                </Link>
                <a
                  href={waLink(t('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my shop.'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-lg font-bold"
                >
                  <MessageCircle size={22} className="text-[#25D366]" />
                  {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={300} direction="none">
            <div className="relative mx-auto w-full max-w-[640px]">
              <BrowserMockup
                url="elsmbstu.qzz.io"
                href={ELS_URL}
                siteName={previewName}
                linkLabel={t('ELS-এর লাইভ ওয়েবসাইট খুলুন', 'Open the live ELS website')}
              >
                <div className="bg-gradient-to-br from-navy-900 via-navy-800 to-[#0E4A5E] px-6 py-10 text-center md:py-12">
                  <p className="text-xl font-bold leading-snug text-white md:text-2xl">
                    Learn English, <span className="text-aqua-300">Access the World.</span>
                  </p>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-slate-300">
                    {t('এমবিএসটিইউর ইংলিশ ক্লাব, সবার জন্য ফ্রি।', 'The English club of MBSTU, free for everyone.')}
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
              </BrowserMockup>
              <p className="mt-4 text-center text-sm text-navy-900/50 dark:text-slate-400">
                {t('English Language Society, MBSTU: আমাদের বানানো ওয়েবসাইট। লাইভ দেখুন।', 'English Language Society, MBSTU: a website we built. See it live.')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= STATS STRIP ================= */}
      <section className="border-y border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 text-center lg:grid-cols-3 lg:px-8">
          {STATS.map((s) => (
            <div key={s.bn}>
              <p className="text-4xl font-bold text-navy-900 md:text-5xl">{num(s.value)}</p>
              <p className="mt-2 text-sm text-navy-900/55">{t(s.bn, s.en)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ০১ · THE PROBLEM ================= */}
      <section className="bg-white py-24 transition-colors dark:bg-navy-950">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            badge={t('০১ · আসল সমস্যাটা', '01 · The Real Problem')}
            title={t('আমরা যাচাই করা ৩০০টি ব্যবসার মধ্যে ২৪৯টিরই কোনো ওয়েবসাইট নেই', 'Of the 300 businesses we checked, 249 have no website at all')}
            subtitle={t('টাঙ্গাইলের দোকানগুলো ভালো চলে — কিন্তু গুগলে খুঁজলে পাওয়া যায় না। কাস্টমার আজকাল আগে অনলাইনে দেখে, তারপর দোকানে যায়।', "Tangail's shops do good business, but you cannot find them on Google. Today customers look online first, then visit the shop.")}
          />
          <Reveal delay={250}>
            <div className="mt-14 flex items-end justify-center gap-6 sm:gap-12">
              <div>
                <div className="text-6xl font-bold text-aqua-600 md:text-8xl">
                  <CountUp end={249} />
                </div>
                <p className="mt-2 text-sm text-navy-900/50 dark:text-slate-400">{t('ওয়েবসাইট নেই', 'No website')}</p>
              </div>
              <div className="pb-8 text-4xl font-bold text-navy-900/25 dark:text-white/25 md:text-6xl">/</div>
              <div>
                <div className="text-6xl font-bold text-navy-900/70 dark:text-white/70 md:text-8xl">
                  <CountUp end={300} />
                </div>
                <p className="mt-2 text-sm text-navy-900/50 dark:text-slate-400">{t('ব্যবসা যাচাই করেছি', 'Businesses checked')}</p>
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
            <p className="mt-3 text-sm text-navy-900/50 dark:text-slate-400">
              {t(`অর্থাৎ প্রতি ${num(100)}টি দোকানের মধ্যে ${num(83)}টি অনলাইনে খুঁজে পাওয়া যায় না`, `That means ${num(83)} out of every ${num(100)} shops cannot be found online`)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= ০২ · HOW IT WORKS ================= */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading
            badge={t('০২ · কীভাবে কাজ হয়', '02 · How It Works')}
            title={t('মাত্র ৩টি ধাপ — সহজ কথায়', 'Just 3 steps, in simple words')}
            subtitle={t('কোনো ঝামেলা নেই, কোনো টেকনিক্যাল কথা নেই। আমরা সব কাজ করব, আপনি শুধু দেখে বলবেন।', 'No hassle, no technical talk. We do all the work, you just look and tell us.')}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.bn.title} delay={i * 150}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8">
                  <span className="absolute right-6 top-4 text-6xl font-bold text-aqua-400/20">
                    {num(i + 1)}
                  </span>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-600">
                    <s.icon size={28} />
                  </div>
                  <p className="text-xs font-bold tracking-widest text-aqua-600">{t('ধাপ', 'Step')} {num(i + 1)}</p>
                  <h3 className="mt-1.5 text-xl font-bold text-navy-900">{t(s.bn.title, s.en.title)}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/60">{t(s.bn.desc, s.en.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ০৩ · DEMO SAMPLES ================= */}
      <DemoSamples />

      {/* ================= ০৪ · PRICING TEASER ================= */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-950">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            badge={t('০৪ · দাম কত?', '04 · How Much?')}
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
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-white">
                      {t('সবচেয়ে জনপ্রিয়', 'Most popular')}
                    </span>
                  )}
                  <p className="text-lg font-semibold text-navy-900/80 dark:text-slate-200">{p.name}</p>
                  <p className="mt-3 text-4xl font-bold text-aqua-600">{price(p.price)}</p>
                  <p className="mt-1 text-sm text-navy-900/45 dark:text-slate-400">{t('একবারের খরচ', 'One-time cost')}</p>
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
