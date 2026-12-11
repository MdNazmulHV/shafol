import { Link } from 'react-router-dom';
import { MessageCircle, BadgeCheck, Eye, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import RollingWebsites from '@/components/RollingWebsites';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';

const STEPS = [
  {
    icon: MessageCircle,
    bn: { title: 'WhatsApp-এ জানান', desc: 'আপনার ব্যবসার নাম আর কী বিক্রি করেন, শুধু এটুকু মেসেজ করুন। নম্বর ০১৫২১-৭৪৯৬৮৭।' },
    en: { title: 'Tell us on WhatsApp', desc: 'Just message your business name and what you sell, to 01521-749687.' },
  },
  {
    icon: Eye,
    bn: { title: 'আমরা বানিয়ে লাইভ দেখাই', desc: 'আপনার ব্যবসার তথ্য দিয়ে ওয়েবসাইট বানিয়ে লাইভ লিংক পাঠাই। নিজের ফোনে খুলে ঘুরে দেখুন।' },
    en: { title: 'We build it and show it live', desc: 'We build the website with your business details and send you the live link. Open it on your own phone and look around.' },
  },
  {
    icon: BadgeCheck,
    bn: { title: 'দেখে সিদ্ধান্ত নিন', desc: 'পছন্দ হলে ওয়েবসাইট আপনার। পছন্দ না হলে নিতে হবে না, আগে দেখে তারপর সিদ্ধান্ত।' },
    en: { title: 'Decide after seeing it', desc: 'If you like it, the website is yours. If not, you do not have to take it. See first, then decide.' },
  },
];

export default function Home() {
  const { t, num, price } = useLanguage();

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

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-slate-50 py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            title={t('কীভাবে কাজ করি', 'How we work')}
            subtitle={t('টাঙ্গাইলে ১,৩১৬টি ব্যবসা আমরা নিজে হাতে যাচাই করেছি। বেশিরভাগেরই কোনো ওয়েবসাইট নেই, তাই আগে বানিয়ে লাইভ দেখাই, তারপর মালিক সিদ্ধান্ত নেন।', 'We hand-checked 1,316 businesses in Tangail. Most have no website, so we build first, show it live, and then the owner decides.')}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.bn.title} delay={i * 150}>
                <div className="card-hover h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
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

      {/* ================= PRICING TEASER ================= */}
      <section className="bg-white py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            title={t('প্যাকেজের দাম', 'Package prices')}
            subtitle={t('তিনটি প্যাকেজ, দাম আগেই জানা। কোন প্যাকেজে কী আছে, প্যাকেজ পেজে বিস্তারিত দেওয়া আছে।', 'Three packages, prices known upfront. What each package includes is listed on the Pricing page.')}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { name: t('শুরু', 'Starter'), price: 3999, popular: false },
              { name: t('জনপ্রিয়', 'Popular'), price: 6999, popular: true },
              { name: t('প্রিমিয়াম', 'Premium'), price: 9999, popular: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 120}>
                <div
                  className={`card-hover h-full rounded-3xl border p-7 text-center ${
                    p.popular
                      ? 'border-aqua-400 bg-aqua-50 shadow-[0_16px_40px_rgba(0,180,216,0.12)] dark:bg-aqua-400/10'
                      : 'border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900'
                  }`}
                >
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

      <BigCTA
        title={t('আপনার ব্যবসার ওয়েবসাইট দেখতে চান?', 'Want to see a website for your business?')}
        subtitle={t('WhatsApp-এ ব্যবসার নামটা পাঠান। বানিয়ে লাইভ দেখাব, পছন্দ হলে তবেই সিদ্ধান্ত।', 'Send your business name on WhatsApp. We build it and show it live, you decide only if you like it.')}
      />
    </>
  );
}
