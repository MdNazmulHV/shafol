import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, BadgeCheck, Smartphone, ArrowRight, Pause, Play } from 'lucide-react';
import CountUp from '@/components/CountUp';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import RealSitesStrip from '@/components/RealSitesStrip';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

const STEPS = [
  {
    icon: MessageCircle,
    bn: { title: 'WhatsApp-এ জানান', desc: 'আপনার দোকানের নাম আর কী বিক্রি করেন, শুধু এটুকু মেসেজ করুন। ০১৫২১-৭৪৯৬৮৭ নম্বরে।' },
    en: { title: 'Tell us on WhatsApp', desc: 'Just message your shop name and what you sell, to 01521-749687.' },
  },
  {
    icon: Smartphone,
    bn: { title: 'কথা বলে ডিজাইন ঠিক করি', desc: 'দোকানের নাম, পণ্য আর পছন্দের রং জানান, আমরা একসাথে ডিজাইন ঠিক করব।' },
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
  const previewName = shopName.trim() || t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি', 'English Language Society');
  // Video is in the first paint; it is hidden only for reduced motion or a slow
  // connection (3G included). Otherwise the bright poster stays. A video error
  // falls back to the poster too.
  const [showVideo, setShowVideo] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection;
    const slow = conn ? ['slow-2g', '2g', '3g'].includes(conn.effectiveType ?? '') : false;
    if (reduced || slow) setShowVideo(false);
  }, []);

  return (
    <>
      {/* ================= HERO ================= */}
      {/* Video hero: white wavy video bg + poster fallback + bottom scrim. Motto is the biggest message, navy text with a soft white glow, no box behind the text. */}
      <section
        className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-20 pt-32 md:pt-36"
        style={{ minHeight: '100svh' }}
      >
        <img
          src="/hero-video-poster.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {showVideo && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            poster="/hero-video-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            ref={(el) => {
              videoRef.current = el;
              if (el) el.muted = true;
            }}
            onError={(e) => {
              // A <source> error (e.g. the mobile source skipped by its media
              // query) is not a video failure. Hide only when the <video>
              // itself errors, i.e. every source failed.
              if (e.target === e.currentTarget) setShowVideo(false);
            }}
          >
            <source src="/hero-video-mobile.mp4" media="(max-width: 768px)" type="video/mp4" />
            <source src="/hero-video.mp4" type="video/mp4" />
          </video>
        )}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,rgba(2,12,27,0.55),rgba(2,12,27,0.22)_55%,transparent_100%)]"
          aria-hidden="true"
        />
        {showVideo && (
          <button
            type="button"
            onClick={() => {
              const v = videoRef.current;
              if (!v) return;
              if (v.paused) {
                v.play();
                setVideoPaused(false);
              } else {
                v.pause();
                setVideoPaused(true);
              }
            }}
            aria-label={videoPaused ? t('ভিডিও চালান', 'Play video') : t('ভিডিও থামান', 'Pause video')}
            className="absolute bottom-5 left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-navy-900 shadow-lg transition hover:bg-white"
          >
            {videoPaused ? <Play size={20} /> : <Pause size={20} />}
          </button>
        )}
        <div className="relative mx-auto max-w-4xl px-3 text-center lg:px-8">
          <p className="whitespace-pre-line bg-gradient-to-b from-white via-white to-cyan-200 bg-clip-text font-hero text-[2.5rem] font-extrabold leading-[1.25] text-transparent [filter:drop-shadow(0_2px_18px_rgba(2,12,27,0.6))] md:text-[5rem] md:leading-[1.2]">
            {t('তুমি সফল হলে,\nসফল হবে বাংলাদেশ', 'If you succeed, Bangladesh will succeed')}
          </p>
          <h1 className="mt-8 font-hero text-[1.75rem] font-extrabold leading-[1.2] text-white [text-shadow:0_1px_16px_rgba(2,12,27,0.5),0_0_8px_rgba(2,12,27,0.45)] md:text-[2.75rem] md:leading-[1.2]">
            {t('অদৃশ্য দোকান, এবার ', 'Invisible shops, now ')}
            <span className="text-cyan-300">{t('অনলাইনে।', 'online.')}</span>
          </h1>
          <Reveal delay={300}>
            <div className="mx-auto mt-6 max-w-md">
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
                className="h-12 w-full rounded-xl border border-white/25 bg-white/25 px-4 text-base text-navy-900 outline-none backdrop-blur-md transition placeholder:text-navy-900/60 focus:border-aqua-400 focus:ring-2 focus:ring-aqua-400/30"
              />
            </div>
          </Reveal>
          {/* Live preview under the input (N4): typing a shop name shows
              what the website would be named, with a link to build it. */}
          {shopName.trim() && (
            <div className="mx-auto mt-4 max-w-md rounded-2xl border border-white/25 bg-white/15 p-4 text-left backdrop-blur-md">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                <span className="ml-2 truncate text-xs text-white/80">{shopName.trim()}</span>
              </div>
              <p className="mt-3 text-xl font-bold text-white">{shopName.trim()}</p>
              <p className="mt-1 text-sm leading-relaxed text-white/80">
                {t('এই নামে আপনার ওয়েবসাইট এমন দেখাবে', 'Your website with this name will look like this')}
              </p>
              <Link
                to="/enquiry"
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-white/90 px-4 py-2 text-sm font-bold text-navy-900 transition hover:bg-white"
              >
                {t('এই নামে ওয়েবসাইট বানান', 'Build a website with this name')}
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
          <Reveal delay={360}>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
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
                className="flex items-center justify-center gap-2.5 rounded-2xl border-2 border-white/70 px-8 py-4 text-lg font-bold text-white transition hover:bg-white/10 active:scale-[0.97]"
              >
                <MessageCircle size={22} className="text-[#25D366]" />
                {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= MOTTO STRIP ================= */}
      <section className="bg-aqua-400 px-5 py-6 text-center md:py-8">
        <p className="font-display text-2xl font-bold leading-snug text-navy-950 md:text-[2rem]">
          {t('তুমি সফল হলে, সফল হবে বাংলাদেশ', 'If you succeed, Bangladesh will succeed')}
        </p>
      </section>

      {/* ================= REAL SITES STRIP (B96) ================= */}
      <RealSitesStrip />

      {/* ================= STATS STRIP ================= */}
      <section className="border-y border-slate-200 bg-slate-50 py-10 dark:border-white/10 dark:bg-navy-950">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-5 text-center md:gap-8 lg:px-8">
          {STATS.map((s) => (
            <div key={s.bn}>
              <p className="font-display text-3xl font-bold text-navy-900 dark:text-white md:text-5xl">{num(s.value)}</p>
              <p className="mt-2 text-sm text-navy-900/70 dark:text-slate-400">{t(s.bn, s.en)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ০১ · THE PROBLEM ================= */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            eyebrow={t('০১', '01')}
            title={t('আমরা যাচাই করা ৩০০টি ব্যবসার মধ্যে ২৪৯টিরই কোনো ওয়েবসাইট নেই', 'Of the 300 businesses we checked, 249 have no website at all')}
            subtitle={t('টাঙ্গাইলের দোকানগুলো ভালো চলে, কিন্তু গুগলে খুঁজলে পাওয়া যায় না। কাস্টমার আজকাল আগে অনলাইনে দেখে, তারপর দোকানে যায়।', "Tangail's shops do good business, but you cannot find them on Google. Today customers look online first, then visit the shop.")}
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
              {t(`অর্থাৎ প্রতি ${num(100)}টি দোকানের মধ্যে ${num(83)}টি অনলাইনে খুঁজে পাওয়া যায় না`, `That means ${num(83)} out of every ${num(100)} shops cannot be found online`)}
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
