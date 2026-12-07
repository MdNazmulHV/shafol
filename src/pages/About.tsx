import { MessageCircle, MapPin, Clock, Target, HeartHandshake, Eye, User, Facebook } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import CountUp from '@/components/CountUp';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink, toBn, FACEBOOK_URL } from '@/constants';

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
              <span className="inline-block rounded-full border border-aqua-300 bg-aqua-50 px-4 py-1.5 text-sm font-semibold text-aqua-700 dark:border-aqua-400/40 dark:bg-aqua-400/10 dark:text-aqua-300">
                আমাদের কথা
              </span>
            </Reveal>
            <Reveal delay={120} clip>
              <h1 className="mt-6 text-4xl font-bold leading-snug dark:text-white md:text-5xl">
                টাঙ্গাইলের প্রতিটি দোকান <span className="text-aqua-700 dark:text-aqua-300">অনলাইনে</span> পাওয়া যাক —
                এটাই আমাদের স্বপ্ন
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 text-lg leading-relaxed text-navy-900/65 dark:text-slate-300">
                আমি <strong className="text-navy-900 dark:text-white">মোঃ নাজমুল হাসান ভূঁইয়া</strong>, সফলের প্রতিষ্ঠাতা।
                টাঙ্গাইলের রাস্তায় রাস্তায় ঘুরে আমি দেখেছি — আমাদের দোকানি ভাইয়েরা সকাল থেকে রাত পর্যন্ত
                কষ্ট করেন, কিন্তু কাস্টমার তাদের খুঁজে পায় না। কারণ একটাই — অনলাইনে তাদের কোনো অস্তিত্ব নেই।
              </p>
            </Reveal>
            <Reveal delay={360}>
              <p className="mt-4 text-lg leading-relaxed text-navy-900/65 dark:text-slate-300">
                বড় এজেন্সির কাছে ওয়েবসাইট বানাতে লাখ টাকা লাগে — এটা দোকানির দোষ না। তাই সফল বানিয়েছি:
                সহজ বাংলায়, সাধ্যের দামে, আর সবচেয়ে বড় কথা — <strong className="text-aqua-700 dark:text-aqua-300">আগে ফ্রি ডেমো দেখুন, পছন্দ হলে তবেই টাকা দিন।</strong>
              </p>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-8 flex flex-col gap-3 text-[15px] text-navy-900/60 dark:text-slate-300">
                <span className="flex items-center gap-2.5">
                  <MapPin size={18} className="text-aqua-600 dark:text-aqua-300" /> টাঙ্গাইল সদর, টাঙ্গাইল, বাংলাদেশ
                </span>
                <span className="flex items-center gap-2.5">
                  <Clock size={18} className="text-aqua-600 dark:text-aqua-300" /> প্রতিদিন সকাল ৯টা - রাত ৯টা
                </span>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <MessageCircle size={18} className="text-[#25D366]" /> WhatsApp: 01521-749687
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-aqua-700 dark:hover:text-aqua-300"
                >
                  <Facebook size={18} className="text-[#1877F2]" /> ফেসবুক পেজ: সফল Shafol
                </a>
              </div>
            </Reveal>
          </div>

          {/* Founder card */}
          <Reveal delay={300} direction="none">
            <div className="flex h-[480px] flex-col items-center justify-center rounded-[2rem] border border-slate-200 bg-slate-50 p-10 dark:border-white/10 dark:bg-navy-900">
              <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-aqua-200 bg-aqua-50 text-aqua-600 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300">
                <User size={64} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-navy-900 dark:text-white">মোঃ নাজমুল হাসান ভূঁইয়া</h3>
              <p className="font-inter mt-1 text-sm tracking-widest text-aqua-600 dark:text-aqua-300">
                Md. Nazmul Hasan Bhuiyan
              </p>
              <p className="mt-3 rounded-full border border-aqua-200 bg-aqua-50 px-4 py-1 text-sm font-semibold text-aqua-700 dark:border-aqua-400/30 dark:bg-aqua-400/10 dark:text-aqua-300">
                প্রতিষ্ঠাতা, সফল
              </p>
              <p className="mt-5 max-w-xs text-center text-sm leading-relaxed text-navy-900/50 dark:text-slate-400">
                "প্রযুক্তি শুধু বড় শহরের জন্য না — টাঙ্গাইলের প্রতিটি দোকানেরও অধিকার।"
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The 249/300 story */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-5">
          <SectionHeading
            badge="গল্পটা কী"
            title="২৪৯/৩০০ — এই সংখ্যাটাই সফল শুরু করার কারণ"
          />
          <Reveal delay={200} clip>
            <div className="mt-12 rounded-3xl border border-aqua-200 bg-white p-8 dark:border-aqua-400/25 dark:bg-navy-900 md:p-12">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-10">
                <div>
                  <span className="text-6xl font-bold text-aqua-700 dark:text-aqua-300">
                    <CountUp end={249} />
                  </span>
                  <p className="mt-1 text-sm text-navy-900/50 dark:text-slate-400">দোকানে ওয়েবসাইট নেই</p>
                </div>
                <span className="text-4xl text-navy-900/25 dark:text-slate-600">/</span>
                <div>
                  <span className="text-6xl font-bold text-navy-900/70 dark:text-slate-300">
                    <CountUp end={300} />
                  </span>
                  <p className="mt-1 text-sm text-navy-900/50 dark:text-slate-400">দোকান যাচাই করেছি</p>
                </div>
              </div>
              <div className="mt-10 space-y-5 text-lg leading-relaxed text-navy-900/70 dark:text-slate-300">
                <p>
                  ২০২৫ সালে আমরা টাঙ্গাইল শহর ও টাঙ্গাইল সদরের {toBn(300)}টি দোকান হাঁটতে হাঁটতে দেখেছি —
                  ফ্যাশন হাউস, ফার্মেসি, বেকারি, ইলেকট্রনিক্স, মুদি দোকান। তার মধ্যে মাত্র{' '}
                  {toBn(300 - 249)}টি দোকানের কোনো না কোনো অনলাইন উপস্থিতি ছিল।
                </p>
                <p>
                  বাকি <strong className="text-aqua-700 dark:text-aqua-300">{toBn(249)}টি দোকান</strong> গুগলে খুঁজলে পাওয়াই
                  যায় না। কাস্টমার জানেই না দোকানটা কোথায়, কী বিক্রি হয়, কখন খোলে। ফলে সেই কাস্টমার চলে
                  যায় অনলাইনে আছে এমন বড় দোকানের কাছে।
                </p>
                <p className="font-semibold text-navy-900 dark:text-white">
                  সফলের লক্ষ্য: এই {toBn(249)}টি দোকানকে অনলাইনে আনা — একটা একটা করে, সহজ বাংলায়, সাধ্যের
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
                <div className="card-hover h-full rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <m.icon size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold dark:text-white">{m.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy-900/60 dark:text-slate-300">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BigCTA
        title="চলুন, আপনার দোকানের গল্পটাও অনলাইনে পৌঁছে দিই"
        subtitle="WhatsApp-এ মেসেজ করুন বা ফ্রি ডেমোর ফর্ম পূরণ করুন।"
      />
    </>
  );
}
