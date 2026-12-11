import { Link } from 'react-router-dom';
import { MessageCircle, BadgeCheck, Smartphone, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import RealSitesStrip from '@/components/RealSitesStrip';
import RollingWebsites from '@/components/RollingWebsites';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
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
  const previewName = t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি', 'English Language Society');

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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-navy-950"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-5 pb-24 pt-32 text-center lg:px-8">
          <h1 className="font-hero text-[clamp(1.75rem,9vw,6.5rem)] font-extrabold leading-[1.3] [filter:drop-shadow(0_4px_28px_rgba(0,25,47,0.55))]">
            <span className="block text-white/90">{t('তুমি সফল হলে,', 'If you succeed,')}</span>
            <span className="block text-cyan-200/85">{t('সফল হবে বাংলাদেশ', 'Bangladesh will succeed')}</span>
          </h1>
          <a
            href="#rolling-websites"
            aria-label={t('নিচে আমাদের কাজ দেখুন', 'Scroll down to see our work')}
            className="mt-14 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/25 bg-white/5 text-cyan-100 backdrop-blur transition hover:border-aqua-400/60 hover:bg-aqua-400/10 active:scale-[0.97]"
          >
            <ArrowRight size={22} className="rotate-90" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Rolling websites, right after the hero. */}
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
