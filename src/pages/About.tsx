import { MessageCircle, MapPin, Clock, Target, HeartHandshake, Eye } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import CountUp from '@/components/CountUp';
import CursorReveal from '@/components/CursorReveal';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink, toBn } from '@/constants';

export default function About() {
  return (
    <>
      {/* Founder hero */}
      <section className="relative overflow-hidden pb-20 pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <Reveal>
              <span className="inline-block rounded-full border border-aqua-400/30 bg-aqua-400/10 px-4 py-1.5 text-sm font-semibold text-aqua-300">
                আমাদের কথা
              </span>
            </Reveal>
            <Reveal delay={120} clip>
              <h1 className="mt-6 text-4xl font-bold leading-snug md:text-5xl">
                টাঙ্গাইলের প্রতিটি দোকান <span className="text-aqua-300">অনলাইনে</span> পাওয়া যাক —
                এটাই আমাদের স্বপ্ন
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 text-lg leading-relaxed text-white/65">
                আমি <strong className="text-white">মোঃ নাজমুল হাসান ভূঁইয়া</strong>, শফলের প্রতিষ্ঠাতা।
                টাঙ্গাইলের রাস্তায় রাস্তায় ঘুরে আমি দেখেছি — আমাদের দোকানি ভাইয়েরা সকাল থেকে রাত পর্যন্ত
                কষ্ট করেন, কিন্তু কাস্টমার তাদের খুঁজে পায় না। কারণ একটাই — অনলাইনে তাদের কোনো অস্তিত্ব নেই।
              </p>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-4 text-lg leading-relaxed text-white/65">
                বড় এজেন্সির কাছে ওয়েবসাইট বানাতে লাখ টাকা লাগে — এটা দোকানির দোষ না। তাই শফল বানিয়েছি:
                সহজ বাংলায়, সাধ্যের দামে, আর সবচেয়ে বড় কথা — <strong className="text-aqua-300">আগে ফ্রি ডেমো দেখুন, পছন্দ হলে তবেই টাকা দিন।</strong>
              </p>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-8 flex flex-col gap-3 text-[15px] text-white/60">
                <span className="flex items-center gap-2.5">
                  <MapPin size={18} className="text-aqua-400" /> টাঙ্গাইল সদর, টাঙ্গাইল, বাংলাদেশ
                </span>
                <span className="flex items-center gap-2.5">
                  <Clock size={18} className="text-aqua-400" /> প্রতিদিন সকাল ৯টা - রাত ৯টা
                </span>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-aqua-300"
                >
                  <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp: 01521-749687
                </a>
              </div>
            </Reveal>
          </div>

          {/* Founder card with cursor reveal */}
          <Reveal delay={300} direction="none">
            <CursorReveal
              className="rounded-[2rem] border border-aqua-400/25"
              radius={200}
              backdrop="rgba(6,15,30,0.9)"
            >
              <div className="relative flex h-[480px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-10">
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 20%, rgba(0,180,216,0.25), transparent 50%), radial-gradient(circle at 80% 80%, rgba(0,150,199,0.2), transparent 50%)',
                  }}
                />
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-aqua-400/40 bg-aqua-400/10 text-6xl shadow-[0_0_60px_rgba(0,180,216,0.3)]">
                  👤
                </div>
                <h3 className="relative mt-6 text-2xl font-bold">মোঃ নাজমুল হাসান ভূঁইয়া</h3>
                <p className="font-inter relative mt-1 text-sm tracking-widest text-aqua-300">
                  Md. Nazmul Hasan Bhuiyan
                </p>
                <p className="relative mt-3 rounded-full border border-aqua-400/30 bg-aqua-400/10 px-4 py-1 text-sm font-semibold text-aqua-300">
                  প্রতিষ্ঠাতা, শফল
                </p>
                <p className="relative mt-5 max-w-xs text-center text-sm leading-relaxed text-white/50">
                  "প্রযুক্তি শুধু বড় শহরের জন্য না — টাঙ্গাইলের প্রতিটি দোকানেরও অধিকার।"
                </p>
              </div>
            </CursorReveal>
          </Reveal>
        </div>
      </section>

      {/* The 249/300 story */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading
            badge="গল্পটা কী"
            title="২৪৯/৩০০ — এই সংখ্যাটাই শফল শুরু করার কারণ"
          />
          <Reveal delay={200} clip>
            <div className="mt-12 rounded-3xl border border-aqua-400/20 bg-white/[0.03] p-8 md:p-12">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-10">
                <div>
                  <span className="text-6xl font-bold text-aqua-300 text-glow">
                    <CountUp end={249} />
                  </span>
                  <p className="mt-1 text-sm text-white/50">দোকানে ওয়েবসাইট নেই</p>
                </div>
                <span className="text-4xl text-white/25">/</span>
                <div>
                  <span className="text-6xl font-bold text-white/70">
                    <CountUp end={300} />
                  </span>
                  <p className="mt-1 text-sm text-white/50">দোকান যাচাই করেছি</p>
                </div>
              </div>
              <div className="mt-10 space-y-5 text-lg leading-relaxed text-white/70">
                <p>
                  ২০২৫ সালে আমরা টাঙ্গাইল শহর ও টাঙ্গাইল সদরের {toBn(300)}টি দোকান হাঁটতে হাঁটতে দেখেছি —
                  ফ্যাশন হাউস, ফার্মেসি, বেকারি, ইলেকট্রনিক্স, মুদি দোকান। তার মধ্যে মাত্র{' '}
                  {toBn(300 - 249)}টি দোকানের কোনো না কোনো অনলাইন উপস্থিতি ছিল।
                </p>
                <p>
                  বাকি <strong className="text-aqua-300">{toBn(249)}টি দোকান</strong> গুগলে খুঁজলে পাওয়াই
                  যায় না। কাস্টমার জানেই না দোকানটা কোথায়, কী বিক্রি হয়, কখন খোলে। ফলে সেই কাস্টমার চলে
                  যায় অনলাইনে আছে এমন বড় দোকানের কাছে।
                </p>
                <p className="font-semibold text-white">
                  শফলের লক্ষ্য: এই {toBn(249)}টি দোকানকে অনলাইনে আনা — একটা একটা করে, সহজ বাংলায়, সাধ্যের
                  দামে।
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading badge="আমাদের মিশন" title="তিনটি প্রতিশ্রুতি" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: 'সহজ বাংলায় কথা',
                desc: 'কোনো ইংরেজি টেকনিক্যাল শব্দ না। দোকানি ভাই যেভাবে বোঝেন, সেভাবেই সব ব্যাখ্যা করি।',
              },
              {
                icon: HeartHandshake,
                title: 'আগে ডেমো, পরে টাকা',
                desc: 'ঝুঁকি আমাদের, সুবিধা আপনার। ডেমো পছন্দ না হলে আপনার এক টাকাও লাগবে না।',
              },
              {
                icon: Eye,
                title: 'লুকানো কিছু নেই',
                desc: 'দাম আগে থেকেই স্পষ্ট। পরে কোনো লুকানো বিল না। যা বলি, তাই হয়।',
              },
            ].map((m, i) => (
              <Reveal key={m.title} delay={i * 150} clip={i === 1}>
                <div className="card-hover h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-400/12 text-aqua-300">
                    <m.icon size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{m.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/60">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BigCTA
        title="চলুন, আপনার দোকানের গল্পটাও অনলাইনে পৌঁছে দিই"
        subtitle="WhatsApp-এ মেসেজ করুন বা ফ্রি ডেমোর ফর্ম পূরণ করুন — ৪৮ ঘণ্টায় উত্তর।"
      />
    </>
  );
}
