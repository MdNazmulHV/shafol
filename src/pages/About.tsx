import { useEffect, useRef } from 'react';
import { MessageCircle, MapPin, Clock, Target, HeartHandshake, Eye, User, Facebook, ClipboardCheck, Camera } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import CountUp from '@/components/CountUp';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, ADDRESS, ADDRESS_EN, HOURS, HOURS_EN, FACEBOOK_URL } from '@/constants';

function LogoAnimation() {
  const ref = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { v.muted = true; void v.play().catch(() => undefined); }
          else v.pause();
        });
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <section className="overflow-hidden bg-white py-14 transition-colors dark:bg-navy-950 md:py-20" aria-label="Shafol logo animation">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <video
          ref={ref}
          className="block aspect-video w-full rounded-3xl border border-slate-200 object-cover shadow-[0_24px_60px_rgba(10,25,47,0.16)] dark:border-white/10"
          src="/shafol-logo-animation.mp4"
          poster="/shafol-logo-animation-poster.jpg"
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
    </section>
  );
}

export default function About() {
  const { t, num, lang } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my shop.',
  );
  return (
    <>
      {/* Founder hero */}
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal delay={120}>
              <h1 className="mt-6 text-[2.5rem] font-bold leading-snug dark:text-white md:text-[3.375rem]">
                {t('টাঙ্গাইলের প্রতিটি দোকান ', 'Every shop in Tangail should be found ')}
                <span className="text-aqua-700 dark:text-aqua-300">{t('অনলাইনে', 'online')}</span>
                {t(' পাওয়া যাক, এটাই আমাদের স্বপ্ন', ', that is our dream')}
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t('আমি ', 'I am ')}
                <strong className="text-navy-900 dark:text-white">{t('মোঃ নাজমুল হাসান ভূঁইয়া', 'Md. Nazmul Hasan Bhuiyan')}</strong>
                {t(', সফলের প্রতিষ্ঠাতা। টাঙ্গাইলের রাস্তায় রাস্তায় ঘুরে আমি দেখেছি, আমাদের দোকানি ভাইয়েরা সকাল থেকে রাত পর্যন্ত কষ্ট করেন, কিন্তু কাস্টমার তাদের খুঁজে পায় না। কারণ একটাই, অনলাইনে তাদের কোনো অস্তিত্ব নেই।', ', the founder of Shafol. Walking the streets of Tangail, I saw it, our shopkeepers work from morning to night, but customers cannot find them. For one reason only: they do not exist online.')}
              </p>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-4 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t('বড় এজেন্সির কাছে ওয়েবসাইট বানাতে লাখ টাকা লাগে, এটা দোকানির দোষ না। তাই সফল বানিয়েছি: সহজ বাংলায়, সাধ্যের দামে, আর সবচেয়ে বড় কথা, ', 'A big agency charges lakhs of taka for a website, that is not the shopkeeper\'s fault. So I built Shafol: in simple Bengali, at a price you can afford, and best of all, ')}
                <strong className="text-aqua-700 dark:text-aqua-300">{t('WhatsApp-এ কথা বলে শুরু করা যায়।', 'you can start just by talking on WhatsApp.')}</strong>
              </p>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-8 flex flex-col gap-3 text-base text-navy-900/70 dark:text-slate-300">
                <span className="flex items-center gap-2.5">
                  <MapPin size={18} className="text-aqua-600 dark:text-aqua-300" /> {t(ADDRESS, ADDRESS_EN)}
                </span>
                <span className="flex items-center gap-2.5">
                  <Clock size={18} className="text-aqua-600 dark:text-aqua-300" /> {t(HOURS, HOURS_EN)}
                </span>
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp: {WHATSAPP_DISPLAY}
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <Facebook size={18} className="text-[#1877F2]" /> {t('ফেসবুক পেজ: সফল Shafol', 'Facebook Page: Shafol')}
                </a>
              </div>
            </Reveal>
          </div>

          {/* Founder card */}
          <Reveal delay={300} direction="none">
            <div className="card-hover flex min-h-[480px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-navy-900 sm:p-10">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-aqua-200 bg-aqua-50 text-aqua-600 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300">
                <User size={64} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-navy-900 dark:text-white">{t('মোঃ নাজমুল হাসান ভূঁইয়া', 'Md. Nazmul Hasan Bhuiyan')}</h3>
              {lang === 'bn' && (
                <p className="font-inter mt-1 text-sm tracking-widest text-aqua-600 dark:text-aqua-300">
                  Md. Nazmul Hasan Bhuiyan
                </p>
              )}
              <p className="mt-5 max-w-xs text-center text-sm leading-relaxed text-navy-900/70 dark:text-slate-400">
                {t('"প্রযুক্তি শুধু বড় শহরের জন্য না, টাঙ্গাইলের প্রতিটি দোকানেরও অধিকার।"', '"Technology is not only for big cities, every shop in Tangail has a right to it too."')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <LogoAnimation />


      {/* The 249/300 story */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading
            title={t('২৪৯/৩০০, এই সংখ্যাটাই সফল শুরু করার কারণ', '249/300, this number is why Shafol began')}
          />
          <Reveal delay={200}>
            <div className="card-hover mt-12 rounded-3xl border border-aqua-200 bg-white p-8 dark:border-aqua-400/25 dark:bg-navy-900 md:p-12">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-10">
                <div>
                  <span className="text-6xl font-bold text-aqua-700 dark:text-aqua-300">
                    <CountUp end={249} />
                  </span>
                  <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('দোকানে ওয়েবসাইট নেই', 'Shops have no website')}</p>
                </div>
                <span className="text-4xl text-navy-900/25 dark:text-slate-400">/</span>
                <div>
                  <span className="text-6xl font-bold text-navy-900/70 dark:text-slate-300">
                    <CountUp end={300} />
                  </span>
                  <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('দোকান যাচাই করেছি', 'Shops checked')}</p>
                </div>
              </div>
              <div className="mt-10 space-y-5 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                <p>
                  {t(`২০২৫ সালে আমরা টাঙ্গাইল শহর ও টাঙ্গাইল সদরের ${num(300)}টি দোকান হাঁটতে হাঁটতে দেখেছি, ফ্যাশন হাউস, ফার্মেসি, বেকারি, ইলেকট্রনিক্স, মুদি দোকান। তার মধ্যে মাত্র ${num(51)}টি দোকানের কোনো না কোনো অনলাইন উপস্থিতি ছিল।`, `In 2025 we walked around Tangail town and Tangail Sadar and checked ${num(300)} shops, fashion houses, pharmacies, bakeries, electronics, grocery stores. Only ${num(51)} of them had any online presence at all.`)}
                </p>
                <p>
                  {t('বাকি ', 'The remaining ')}
                  <strong className="text-aqua-700 dark:text-aqua-300">{t(`${num(249)}টি দোকান`, `${num(249)} shops`)}</strong>
                  {t(' গুগলে খুঁজলে পাওয়াই যায় না। কাস্টমার জানেই না দোকানটা কোথায়, কী বিক্রি হয়, কখন খোলে। ফলে সেই কাস্টমার চলে যায় অনলাইনে আছে এমন বড় দোকানের কাছে।', ' cannot be found on Google at all. Customers do not know where the shop is, what it sells, or when it opens. So those customers go to the big shops that are online.')}
                </p>
                <p className="font-semibold text-navy-900 dark:text-white">
                  {t(`সফলের লক্ষ্য: এই ${num(249)}টি দোকানকে অনলাইনে আনা, একটা একটা করে, সহজ বাংলায়, সাধ্যের দামে।`, `Shafol's goal: bring these ${num(249)} shops online, one by one, in simple Bengali, at a price they can afford.`)}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How Shafol works (B102): the method only Shafol can claim. */}
      <section className="bg-slate-50 py-20 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading title={t('কীভাবে কাজ করি', 'How we work')} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                bn: { title: 'দোকানে যাই', desc: 'দোকানে গিয়ে দেখি, দোকানটা আসলেই আছে কিনা, কী বিক্রি হয়।' },
                en: { title: 'We go to the shop', desc: 'We go to the shop and see it, whether it really exists, what it sells.' },
              },
              {
                icon: ClipboardCheck,
                bn: { title: 'জিজ্ঞেস করি, যাচাই করি', desc: 'দোকানের নাম, ঠিকানা, ফোন নম্বর আর পণ্যের তালিকা হাতে লিখে নিই, নিজে যাচাই করি।' },
                en: { title: 'We ask and check', desc: 'We write down the shop name, address, phone number and product list by hand, and check them ourselves.' },
              },
              {
                icon: Camera,
                bn: { title: 'ছবি তুলি', desc: 'দোকান আর পণ্যের ছবি তুলি, যাতে ওয়েবসাইটে আসল ছবি থাকে।' },
                en: { title: 'We take photos', desc: 'We photograph the shop and the products, so the website has real photos.' },
              },
              {
                icon: Eye,
                bn: { title: 'আগে বানাই, লাইভ দেখাই', desc: 'ওয়েবসাইট বানিয়ে লাইভ দেখাই, তারপর দামের কথা বলি।' },
                en: { title: 'We build first, show it live', desc: 'We build the website and show it live, then talk about the price.' },
              },
            ].map((s, i) => (
              <Reveal key={s.bn.title} delay={i * 120}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <span className="absolute right-6 top-4 text-5xl font-bold text-aqua-400/20" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <s.icon size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold dark:text-white">{t(s.bn.title, s.en.title)}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70 dark:text-slate-300">{t(s.bn.desc, s.en.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading title={t('তিনটি প্রতিশ্রুতি', 'Three promises')} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                bn: { title: 'সহজ বাংলায় কথা', desc: 'কোনো ইংরেজি টেকনিক্যাল শব্দ না। দোকানি ভাই যেভাবে বোঝেন, সেভাবেই সব ব্যাখ্যা করি।' },
                en: { title: 'Plain Bengali talk', desc: 'No English technical words. We explain everything the way shopkeepers understand it.' },
              },
              {
                icon: HeartHandshake,
                bn: { title: 'আগে কথা, তারপর কাজ', desc: 'দাম আর ডিজাইন আগে ঠিক করি, তারপর কাজ শুরু করি। মাঝপথে কোনো চমক নেই।' },
                en: { title: 'Talk first, then work', desc: 'We fix the price and the design first, then start the work. No surprises halfway.' },
              },
              {
                icon: Eye,
                bn: { title: 'লুকানো কিছু নেই', desc: 'দাম আগে থেকেই স্পষ্ট। পরে কোনো লুকানো বিল না। যা বলি, তাই হয়।' },
                en: { title: 'Nothing hidden', desc: 'The price is clear from the start. No hidden bill later. What we say is what happens.' },
              },
            ].map((m, i) => (
              <Reveal key={m.bn.title} delay={i * 150}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <span className="absolute right-6 top-4 text-5xl font-bold text-aqua-400/20" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <m.icon size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold dark:text-white">{t(m.bn.title, m.en.title)}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/70 dark:text-slate-300">{t(m.bn.desc, m.en.desc)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BigCTA
        title={t('চলুন, আপনার দোকানের গল্পটাও অনলাইনে পৌঁছে দিই', "Come, let us take your shop's story online too")}
        subtitle={t('WhatsApp-এ মেসেজ করুন বা ফর্মটি পূরণ করুন।', 'Message us on WhatsApp or fill in the form.')}
      />
    </>
  );
}
