import { Link } from 'react-router-dom';
import { MessageCircle, ShieldCheck, Clock, BadgeCheck, Smartphone } from 'lucide-react';
import CountUp from '@/components/CountUp';
import PhoneMockup from '@/components/PhoneMockup';
import SectionHeading from '@/components/SectionHeading';
import DemoSamples from '@/components/DemoSamples';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink, toBn, formatBnPrice } from '@/constants';

const STEPS = [
  {
    icon: MessageCircle,
    title: 'WhatsApp-এ জানান',
    desc: 'আপনার দোকানের নাম আর কী বিক্রি করেন — শুধু এটুকু মেসেজ করুন। ০১৫২১-৭৪৯৬৮৭ নম্বরে।',
  },
  {
    icon: Smartphone,
    title: '৪৮ ঘণ্টায় ফ্রি ডেমো দেখুন',
    desc: 'আমরা আপনার দোকানের নমুনা ওয়েবসাইট বানিয়ে WhatsApp-এ পাঠাব। এক টাকাও লাগবে না।',
  },
  {
    icon: BadgeCheck,
    title: 'পছন্দ হলে তবেই টাকা দিন',
    desc: 'ডেমো পছন্দ না হলে টাকা দিতে হবে না। পছন্দ হলে প্যাকেজ বেছে শুরু করবেন।',
  },
];

const STATS = [
  { value: '১,৩১৬', label: 'ব্যবসা যাচাই করেছি' },
  { value: '২৪৯', label: 'টির কোনো ওয়েবসাইট নেই' },
  { value: '৫', label: 'টি লাইভ ডেমো তৈরি' },
  { value: '৪৮ ঘণ্টা', label: 'ডেমো পেতে সময় লাগে' },
];

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="bg-white pb-16 pt-32 md:pt-36">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-aqua-200 bg-aqua-50 px-4 py-1.5 text-sm font-semibold text-aqua-700">
                টাঙ্গাইলের দোকানের জন্য ওয়েবসাইট
              </span>
            </Reveal>
            <h1 className="mt-6 text-4xl font-bold leading-[1.25] text-navy-900 md:text-[3.4rem] md:leading-[1.2]">
              আগে <span className="text-aqua-600">ফ্রি ডেমো</span> দেখুন, পছন্দ হলে তবেই টাকা দিন।
            </h1>
            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-900/65 md:text-xl">
                আপনার দোকানের নাম বলুন, ৪৮ ঘণ্টার মধ্যে আসল দোকানের মতো একটি ওয়েবসাইট ডেমো বানিয়ে
                WhatsApp-এ পাঠাব। পছন্দ হলে তবেই টাকা দিবেন — না হলে দিতে হবে না।
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link to="/free-demo" className="btn-aqua rounded-2xl px-8 py-4 text-center text-lg font-bold">
                  ফ্রি ডেমো নিন
                </Link>
                <a
                  href={waLink('আসসালামু আলাইকুম, আমি আমার দোকানের জন্য ওয়েবসাইট চাই।')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline flex items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-lg font-bold"
                >
                  <MessageCircle size={22} className="text-[#25D366]" />
                  WhatsApp-এ মেসেজ করুন
                </a>
              </div>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-navy-900/55">
                <span className="flex items-center gap-2">
                  <ShieldCheck size={18} className="text-aqua-600" /> কোনো অগ্রিম টাকা নেই
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={18} className="text-aqua-600" /> ৪৮ ঘণ্টায় ডেমো
                </span>
                <span className="flex items-center gap-2">
                  <BadgeCheck size={18} className="text-aqua-600" /> বিকাশ / নগদ / ক্যাশ
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={300} direction="none">
            <div className="relative mx-auto w-fit">
              <PhoneMockup screen="home" shop="fashion" className="w-[280px] md:w-[320px]" />
              <div className="absolute -left-8 top-16 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm md:block">
                <p className="text-xs text-navy-900/50">আজকের অর্ডার</p>
                <p className="text-xl font-bold text-aqua-600">{toBn(12)} টি</p>
              </div>
              <div className="absolute -right-6 bottom-24 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm md:block">
                <p className="text-xs text-navy-900/50">WhatsApp উত্তর</p>
                <p className="text-xl font-bold text-[#25D366]">{toBn(5)} মিনিটে</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= STATS STRIP ================= */}
      <section className="border-y border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 text-center lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold text-navy-900 md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-navy-900/55">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ০১ · THE PROBLEM ================= */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            badge="০১ · আসল সমস্যাটা"
            title="আমরা যাচাই করা ৩০০টি ব্যবসার মধ্যে ২৪৯টিরই কোনো ওয়েবসাইট নেই"
            subtitle="টাঙ্গাইলের দোকানগুলো ভালো চলে — কিন্তু গুগলে খুঁজলে পাওয়া যায় না। কাস্টমার আজকাল আগে অনলাইনে দেখে, তারপর দোকানে যায়।"
          />
          <Reveal delay={250}>
            <div className="mt-14 flex items-end justify-center gap-6 sm:gap-12">
              <div>
                <div className="text-6xl font-bold text-aqua-600 md:text-8xl">
                  <CountUp end={249} />
                </div>
                <p className="mt-2 text-sm text-navy-900/50">ওয়েবসাইট নেই</p>
              </div>
              <div className="pb-8 text-4xl font-bold text-navy-900/25 md:text-6xl">/</div>
              <div>
                <div className="text-6xl font-bold text-navy-900/70 md:text-8xl">
                  <CountUp end={300} />
                </div>
                <p className="mt-2 text-sm text-navy-900/50">ব্যবসা যাচাই করেছি</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mx-auto mt-12 h-4 max-w-xl overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-aqua-400"
                style={{ width: `${(249 / 300) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-navy-900/50">
              অর্থাৎ প্রতি {toBn(100)}টি দোকানের মধ্যে {toBn(83)}টি অনলাইনে খুঁজে পাওয়া যায় না
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= ০২ · HOW IT WORKS ================= */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading
            badge="০২ · কীভাবে কাজ হয়"
            title="মাত্র ৩টি ধাপ — সহজ কথায়"
            subtitle="কোনো ঝামেলা নেই, কোনো টেকনিক্যাল কথা নেই। আমরা সব কাজ করব, আপনি শুধু দেখে বলবেন।"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 150}>
                <div className="card-hover relative h-full rounded-3xl border border-slate-200 bg-white p-8">
                  <span className="absolute right-6 top-4 text-6xl font-bold text-aqua-400/20">
                    {toBn(i + 1)}
                  </span>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-600">
                    <s.icon size={28} />
                  </div>
                  <p className="text-xs font-bold tracking-widest text-aqua-600">ধাপ {toBn(i + 1)}</p>
                  <h3 className="mt-1.5 text-xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/60">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ০৩ · DEMO SAMPLES ================= */}
      <DemoSamples />

      {/* ================= ০৪ · PRICING TEASER ================= */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            badge="০৪ · দাম কত?"
            title="সবচেয়ে সাশ্রয়ী প্যাকেজ থেকে শুরু"
            subtitle="একবারের খরচ, সারা বছরের সুবিধা। বিস্তারিত প্যাকেজ পেজে আছে।"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { name: 'শুরু', price: 3999, popular: false },
              { name: 'জনপ্রিয়', price: 6999, popular: true },
              { name: 'প্রিমিয়াম', price: 9999, popular: false },
            ].map((p, i) => (
              <Reveal key={p.name} delay={i * 120}>
                <div
                  className={`card-hover relative h-full rounded-3xl border p-7 text-center ${
                    p.popular
                      ? 'border-aqua-400 bg-aqua-50 shadow-[0_16px_40px_rgba(0,180,216,0.12)]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-white">
                      সবচেয়ে জনপ্রিয়
                    </span>
                  )}
                  <p className="text-lg font-semibold text-navy-900/80">{p.name}</p>
                  <p className="mt-3 text-4xl font-bold text-aqua-600">{formatBnPrice(p.price)}</p>
                  <p className="mt-1 text-sm text-navy-900/45">একবারের খরচ</p>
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

      <BigCTA showFacebook />
    </>
  );
}
