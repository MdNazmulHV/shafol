import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { MessageCircle, ShieldCheck, Clock, BadgeCheck, Sparkles } from 'lucide-react';
import ParticleVortex from '@/components/ParticleVortex';
import MagneticButton from '@/components/MagneticButton';
import CountUp from '@/components/CountUp';
import PhoneMockup from '@/components/PhoneMockup';
import TiltCard from '@/components/TiltCard';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import ScrollSequence from '@/components/ScrollSequence';
import Marquee from '@/components/Marquee';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink, toBn, formatBnPrice } from '@/constants';

const STEPS = [
  {
    icon: '💬',
    title: 'WhatsApp-এ জানান',
    desc: 'আপনার দোকানের নাম আর কী বিক্রি করেন — শুধু এটুকু মেসেজ করুন। ০১৫২১-৭৪৯৬৮৭ নম্বরে।',
  },
  {
    icon: '📱',
    title: '৪৮ ঘণ্টায় ফ্রি ডেমো দেখুন',
    desc: 'আমরা আপনার দোকানের নমুনা ওয়েবসাইট বানিয়ে WhatsApp-এ পাঠাব। এক টাকাও লাগবে না।',
  },
  {
    icon: '✅',
    title: 'পছন্দ হলে তবেই টাকা দিন',
    desc: 'ডেমো পছন্দ না হলে টাকা দিতে হবে না। পছন্দ হলে প্যাকেজ বেছে শুরু করবেন।',
  },
];

const MARQUEE_ITEMS = [
  'ফ্যাশন হাউস',
  'ফার্মেসি',
  'বেকারি',
  'ইলেকট্রনিক্স',
  'মুদি দোকান',
  'রেস্টুরেন্ট',
  'টেইলার্স',
  'মোবাইল শপ',
  'হার্ডওয়্যার',
  'জুয়েলার্স',
];

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        <ParticleVortex particleCount={1800} />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 30%, transparent 30%, rgba(10,25,47,0.75) 80%), linear-gradient(to bottom, rgba(10,25,47,0.4), #0a192f 95%)',
          }}
        />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 pb-20 pt-32 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-aqua-400/30 bg-aqua-400/10 px-4 py-1.5 text-sm font-semibold text-aqua-300">
                <Sparkles size={16} />
                টাঙ্গাইলের দোকানের জন্য ওয়েবসাইট
              </span>
            </Reveal>
            <h1 className="mt-6 text-4xl font-bold leading-[1.25] md:text-[3.4rem] md:leading-[1.2]">
                আগে <span className="text-glow text-aqua-300">ফ্রি ডেমো</span> দেখুন, পছন্দ হলে তবেই টাকা দিন।
            </h1>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65 md:text-xl">
                আপনার দোকানের নাম বলুন, ৪৮ ঘণ্টার মধ্যে আসল দোকানের মতো একটি ওয়েবসাইট ডেমো বানিয়ে
                WhatsApp-এ পাঠাব। পছন্দ হলে তবেই টাকা দিবেন — না হলে দিতে হবে না।
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <MagneticButton className="btn-aqua rounded-2xl px-8 py-4 text-lg font-bold">
                  <Link to="/free-demo">ফ্রি ডেমো নিন</Link>
                </MagneticButton>
                <MagneticButton className="btn-outline rounded-2xl px-8 py-4 text-lg font-bold">
                  <a
                    href={waLink('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5"
                  >
                    <MessageCircle size={22} className="text-[#25D366]" />
                    WhatsApp-এ মেসেজ করুন
                  </a>
                </MagneticButton>
              </div>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/55">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-aqua-400" /> কোনো অগ্রিম টাকা নেই
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={18} className="text-aqua-400" /> ৪৮ ঘণ্টায় ডেমো
                </span>
                <span className="flex items-center gap-2">
                  <BadgeCheck size={18} className="text-aqua-400" /> বিকাশ / নগদ / ক্যাশ
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={300} direction="none">
            <TiltCard maxTilt={9} className="mx-auto w-fit">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -inset-8 rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(0,180,216,0.2), transparent 70%)' }}
                />
                <PhoneMockup screen="home" shop="fashion" className="animate-floaty w-[280px] md:w-[320px]" />
                <div className="glass-strong absolute -left-8 top-16 hidden rounded-2xl px-4 py-3 md:block">
                  <p className="text-xs text-white/60">আজকের অর্ডার</p>
                  <p className="text-xl font-bold text-aqua-300">{toBn(12)} টি</p>
                </div>
                <div className="glass-strong absolute -right-6 bottom-24 hidden rounded-2xl px-4 py-3 md:block">
                  <p className="text-xs text-white/60">WhatsApp উত্তর</p>
                  <p className="text-xl font-bold text-[#25D366]">{toBn(5)} মিনিটে</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/25 p-1.5">
            <div className="h-2.5 w-1 animate-bounce rounded-full bg-aqua-400" />
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="border-y border-aqua-400/15 bg-navy-950/60 py-6">
        <Marquee
          items={MARQUEE_ITEMS.map((t) => (
            <span key={t} className="text-[15px] font-semibold text-white/70">
              {t}
            </span>
          ))}
        />
      </div>

      {/* ================= STAT ================= */}
      <section className="relative py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(0,180,216,0.08), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            badge="আসল সমস্যাটা"
            title="আমরা যাচাই করা ৩০০টি ব্যবসার মধ্যে ২৪৯টিরই কোনো ওয়েবসাইট নেই"
            subtitle="টাঙ্গাইলের দোকানগুলো ভালো চলে — কিন্তু গুগলে খুঁজলে পাওয়া যায় না। কাস্টমার আজকাল আগে অনলাইনে দেখে, তারপর দোকানে যায়।"
          />
          <Reveal delay={250}>
            <div className="mt-14 flex items-end justify-center gap-6 sm:gap-12">
              <div>
                <div className="text-6xl font-bold text-aqua-300 text-glow md:text-8xl">
                  <CountUp end={249} />
                </div>
                <p className="mt-2 text-sm text-white/50">ওয়েবসাইট নেই</p>
              </div>
              <div className="pb-8 text-4xl font-bold text-white/30 md:text-6xl">/</div>
              <div>
                <div className="text-6xl font-bold text-white/70 md:text-8xl">
                  <CountUp end={300} />
                </div>
                <p className="mt-2 text-sm text-white/50">ব্যবসা যাচাই করেছি</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mx-auto mt-12 h-4 max-w-xl overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-aqua-600 to-aqua-300 shadow-[0_0_24px_rgba(0,180,216,0.5)]"
                style={{ width: `${(249 / 300) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-white/50">
              অর্থাৎ প্রতি {toBn(100)}টি দোকানের মধ্যে {toBn(83)}টি অনলাইনে খুঁজে পাওয়া যায় না
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="relative py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading
            badge="কীভাবে কাজ হয়"
            title="মাত্র ৩টি ধাপ — সহজ কথায়"
            subtitle="কোনো ঝামেলা নেই, কোনো টেকনিক্যাল কথা নেই। আমরা সব কাজ করব, আপনি শুধু দেখে বলবেন।"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 150} clip={i === 1}>
                <div className="card-hover group relative h-full overflow-hidden rounded-3xl border border-aqua-400/20 bg-gradient-to-b from-white/[0.05] to-transparent p-8">
                  <span className="absolute -right-3 -top-6 text-[7rem] font-bold text-aqua-400/8">
                    {toBn(i + 1)}
                  </span>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-400/12 text-3xl">
                    {s.icon}
                  </div>
                  <p className="text-xs font-bold tracking-widest text-aqua-400">ধাপ {toBn(i + 1)}</p>
                  <h3 className="mt-1.5 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SCROLL SEQUENCE ================= */}
      <ScrollSequence
        screens={[
          { id: 'home', shop: 'fashion', title: 'দোকানের হোম পেজ', desc: 'দোকানের নাম, ছবি, জনপ্রিয় পণ্য — কাস্টমার খুলেই দেখবে।' },
          { id: 'products', shop: 'fashion', title: 'সব পণ্য দামসহ', desc: 'কী কী আছে, দাম কত — সব গুছিয়ে লেখা থাকবে।' },
          { id: 'whatsapp', shop: 'fashion', title: 'WhatsApp-এ অর্ডার', desc: 'কাস্টমার সরাসরি আপনার WhatsApp-এ মেসেজ করবে।' },
          { id: 'map', shop: 'fashion', title: 'দোকানের লোকেশন ম্যাপে', desc: 'গুগল ম্যাপে দোকানের ঠিকানা — কাস্টমার নিজেই খুঁজে আসবে।' },
          { id: 'payment', shop: 'fashion', title: 'বিকাশ / নগদ / ক্যাশ', desc: 'পেমেন্ট পদ্ধতি আপনার পছন্দমতো — বিকাশ, নগদ বা হাতে হাতে।' },
        ]}
      />

      {/* ================= DEMO SAMPLES ================= */}
      <DemoSamples />

      {/* ================= PRICING TEASER ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            badge="দাম কত?"
            title="সবচেয়ে সাশ্রয়ী প্যাকেজ থেকে শুরু"
            subtitle="একবারের খরচ, সারা বছরের সুবিধা। বিস্তারিত প্যাকেজ পেজে আছে।"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { name: 'শুরু', price: 3999, popular: false },
              { name: 'জনপ্রিয়', price: 6999, popular: true },
              { name: 'প্রিমিয়াম', price: 9999, popular: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 120} clip={p.popular}>
                <div
                  className={`card-hover relative h-full rounded-3xl border p-7 text-center ${
                    p.popular
                      ? 'border-aqua-400 bg-gradient-to-b from-aqua-400/15 to-transparent shadow-[0_0_50px_rgba(0,180,216,0.2)]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-900">
                      সবচেয়ে জনপ্রিয়
                    </span>
                  )}
                  <p className="text-lg font-semibold text-white/80">{p.name}</p>
                  <p className="mt-3 text-4xl font-bold text-aqua-300">{formatBnPrice(p.price)}</p>
                  <p className="mt-1 text-sm text-white/45">একবারের খরচ</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <Link to="/pricing" className="btn-outline inline-block rounded-2xl px-8 py-3.5 text-lg font-semibold">
                সব প্যাকেজের বিস্তারিত দেখুন →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <BigCTA />
    </>
  );
}
