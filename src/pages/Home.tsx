import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, BadgeCheck, Smartphone, ArrowRight, Sparkles, Eye, Globe, Search } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import RealSitesStrip from '@/components/RealSitesStrip';
import RollingWebsites from '@/components/RollingWebsites';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink } from '@/constants';
import { DEMOS } from '@/lib/demos';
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

const HERO_MAIN = DEMOS.find((d) => d.name === 'FizzHouse') ?? DEMOS[0];
const HERO_SIDE = ['Kacchi Adda', 'Alpona Beauty Parlour']
  .map((name) => DEMOS.find((d) => d.name === name))
  .filter((d): d is NonNullable<typeof d> => Boolean(d));

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function Home() {
  const { t, num, price } = useLanguage();
  const previewName = t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি', 'English Language Society');
  const heroRef = useRef<HTMLElement | null>(null);

  // Subtle mouse parallax on the glow layers only. Skipped for reduced
  // motion and touch pointers, so mobile stays calm and fast.
  const onHeroMove = (e: React.MouseEvent) => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5).toFixed(3);
    const y = ((e.clientY - r.top) / r.height - 0.5).toFixed(3);
    el.style.setProperty('--mx', x);
    el.style.setProperty('--my', y);
  };

  const chips = [
    { icon: Search, bn: 'হাতে যাচাই করে গবেষণা', en: 'Researched by hand' },
    { icon: Eye, bn: 'আগে বানিয়ে লাইভ দেখাই', en: 'Built and shown live first' },
    { icon: BadgeCheck, bn: 'তারপর সিদ্ধান্ত আপনার', en: 'Then the decision is yours' },
  ];

  return (
    <>
      {/* ================= HERO (restored) ================= */}
      {/* Previous hero, restored on top per user instruction: full-screen
          abstract hero video (no humans, muted, no audio), dimmed
          brightness-95, motto as the H1 in exactly two lines, Baloo Da 2
          ExtraBold via font-hero, plain colours with drop-shadow only.
          Never background-clip:text or text-stroke on Bengali, it breaks
          combining marks. English motto capped at 52px on desktop in
          index.css. Reduced motion: poster still, no video. */}
      <section className="relative flex overflow-hidden bg-navy-950 text-white" style={{ minHeight: '100svh' }}>
        <img
          src="/hero-video-poster.jpg"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover brightness-95"
        />
        <video
          ref={(el) => {
            if (el && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              el.muted = true;
              el.play().catch(() => undefined);
            }
          }}
          onCanPlay={(e) => {
            e.currentTarget.muted = true;
            e.currentTarget.play().catch(() => undefined);
          }}
          className="absolute inset-0 h-full w-full object-cover brightness-95 motion-reduce:hidden"
          poster="/hero-video-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        >
          <source media="(max-width: 767px)" src="/hero-video-mobile.mp4" type="video/mp4" />
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040D1C] to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-5 pb-24 pt-32 text-center lg:px-8">
          <h1 className="font-hero text-[clamp(1.75rem,9vw,6.5rem)] font-extrabold leading-[1.3] [filter:drop-shadow(0_4px_28px_rgba(0,25,47,0.55))]">
            <span className="block text-white/90">{t('তুমি সফল হলে,', 'If you succeed,')}</span>
            <span className="block text-cyan-200/85">{t('সফল হবে বাংলাদেশ', 'Bangladesh will succeed')}</span>
          </h1>
          <a
            href="#showcase"
            aria-label={t('নিচে আমাদের কাজ দেখুন', 'Scroll down to see our work')}
            className="mt-14 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/25 bg-white/5 text-cyan-100 backdrop-blur transition hover:border-aqua-400/60 hover:bg-aqua-400/10 active:scale-[0.97]"
          >
            <ArrowRight size={22} className="rotate-90" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ================= SHOWCASE ================= */}
      {/* Futuristic showcase below the restored hero: says what Shafol
          does, builds websites for small businesses, shown live first,
          and shows the product in browser frames using real demo
          thumbnails. Background is pure CSS (grid, glow orbs, circuit
          lines). */}
      <section
        ref={heroRef}
        onMouseMove={onHeroMove}
        id="showcase"
        className="hero-future relative overflow-hidden bg-[#040D1C] pb-20 pt-16 text-white md:pb-28 md:pt-24"
      >
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb hero-orb-a" aria-hidden="true" />
        <div className="hero-orb hero-orb-b" aria-hidden="true" />
        <div className="hero-ring" aria-hidden="true" />
        <svg className="hero-circuit" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-20 560 H360 L460 460 H820 L920 560 H1460" />
          <path d="M-20 140 H300 L400 240 H760 L860 140 H1460" />
          <circle cx="460" cy="460" r="5" />
          <circle cx="920" cy="560" r="5" />
          <circle cx="400" cy="240" r="5" />
          <circle cx="860" cy="140" r="5" />
        </svg>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#040D1C] to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
          <div className="text-center lg:text-left">
            <p className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-aqua-400/40 bg-aqua-400/10 px-4 py-2 text-sm font-bold text-cyan-200 shadow-[0_0_24px_rgba(0,180,216,0.25)] backdrop-blur">
              <span className="hero-pulse-dot" aria-hidden="true" />
              <Globe size={16} aria-hidden="true" />
              {t('সফল Shafol, ওয়েবসাইট বানানোর কোম্পানি', 'Shafol, a website building company')}
            </p>

            <h2 className="font-hero hero-rise hero-rise-1 mt-7 text-[clamp(2.35rem,7.2vw,4.9rem)] font-extrabold leading-[1.28] [filter:drop-shadow(0_4px_28px_rgba(0,180,216,0.35))]">
              <span className="block text-white">{t('ছোট ব্যবসার ওয়েবসাইট', 'Websites for small businesses,')}</span>
              <span className="block text-cyan-300">{t('বানিয়ে লাইভ দেখাই আগে', 'built and shown live first')}</span>
            </h2>

            <p className="hero-rise hero-rise-2 mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-200/90 lg:mx-0 md:text-xl">
              {t(
                'দোকান, রেস্টুরেন্ট, পার্লার, যেকোনো ছোট ব্যবসার জন্য আমরা ওয়েবসাইট বানাই। প্রতিটি ব্যবসা হাতে যাচাই করি, আগে বানিয়ে লাইভ দেখাই, তারপর সিদ্ধান্ত আপনার।',
                'We build websites for shops, restaurants, parlours and every kind of small business. We research each business by hand, build the site and show it live first, then the decision is yours.',
              )}
            </p>

            <div className="hero-rise hero-rise-3 mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href={waLink(t('আসসালামু আলাইকুম, আমি আমার ব্যবসার জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my business.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-aqua flex min-h-[56px] items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-center text-lg font-bold"
              >
                <MessageCircle size={22} aria-hidden="true" />
                {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
              </a>
              <Link
                to="/work"
                className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/5 px-8 py-4 text-center text-lg font-bold text-white backdrop-blur transition hover:border-aqua-400/60 hover:bg-aqua-400/10 active:scale-[0.97]"
              >
                {t('আমাদের কাজ দেখুন', 'See Our Work')}
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            </div>

            <ul className="hero-rise hero-rise-4 mt-9 flex flex-wrap justify-center gap-2.5 lg:justify-start">
              {chips.map((c) => (
                <li
                  key={c.bn}
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold text-slate-100 backdrop-blur"
                >
                  <c.icon size={16} className="text-aqua-300" aria-hidden="true" />
                  {t(c.bn, c.en)}
                </li>
              ))}
            </ul>

            <p className="font-hero hero-rise hero-rise-5 mt-10 flex items-center justify-center gap-2.5 text-xl font-extrabold text-cyan-200 [filter:drop-shadow(0_2px_16px_rgba(0,180,216,0.45))] lg:justify-start md:text-2xl">
              <Sparkles size={22} className="shrink-0 text-aqua-300" aria-hidden="true" />
              {t('তুমি সফল হলে, সফল হবে বাংলাদেশ', 'If you succeed, Bangladesh will succeed')}
            </p>
          </div>

          {/* Product: real demo sites in floating browser frames. */}
          <div className="hero-rise hero-rise-2 relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(0,180,216,0.28),transparent_65%)] blur-2xl"
              aria-hidden="true"
            />
            <a
              href={HERO_MAIN.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(HERO_MAIN.shotAltBn, HERO_MAIN.shotAltEn)}
              className="hero-frame-main group relative block overflow-hidden rounded-3xl border border-white/20 bg-navy-900 shadow-[0_32px_80px_rgba(0,0,0,0.55),0_0_0_1px_rgba(0,180,216,0.15),0_0_60px_rgba(0,180,216,0.22)]"
            >
              <span className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-[#FF5F57]" />
                <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-[#FEBC2E]" />
                <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-[#28C840]" />
                <span className="ml-2 flex-1 truncate rounded-lg bg-white/10 px-3 py-1.5 text-center font-mono text-[13px] font-medium text-cyan-100/90">
                  {hostOf(HERO_MAIN.url)}
                </span>
              </span>
              <img
                src={HERO_MAIN.shot}
                alt={t(HERO_MAIN.shotAltBn, HERO_MAIN.shotAltEn)}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-navy-950/70 px-4 py-2 text-sm font-bold text-white backdrop-blur">
                {HERO_MAIN.name} · {t(HERO_MAIN.typeBn, HERO_MAIN.typeEn)}
              </span>
            </a>

            {HERO_SIDE.map((d, i) => (
              <a
                key={d.name}
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(d.shotAltBn, d.shotAltEn)}
                className={`hero-frame-side group absolute hidden w-52 overflow-hidden rounded-2xl border border-white/20 bg-navy-900 shadow-[0_24px_50px_rgba(0,0,0,0.5),0_0_36px_rgba(0,180,216,0.2)] sm:block ${
                  i === 0 ? '-left-6 -top-10 -rotate-3 xl:-left-14' : '-bottom-10 -right-4 rotate-2 xl:-right-10'
                }`}
                style={{ animationDelay: `${i * 1.4}s` }}
              >
                <span className="flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-3 py-2">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#28C840]" />
                  <span className="ml-1 flex-1 truncate rounded bg-white/10 px-2 py-0.5 text-center font-mono text-[10px] text-cyan-100/80">
                    {hostOf(d.url)}
                  </span>
                </span>
                <img
                  src={d.shot}
                  alt={t(d.shotAltBn, d.shotAltEn)}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                />
                <span className="block truncate px-3 py-2 text-xs font-bold text-white">{d.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Rolling websites, right after the showcase. */}
      <RollingWebsites />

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


      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-slate-50 py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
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

      {/* ================= DEMO SAMPLES ================= */}
      <DemoSamples siteName={previewName} />

      {/* ================= PRICING TEASER ================= */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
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
