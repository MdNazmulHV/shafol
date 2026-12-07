import { Link } from 'react-router-dom';
import { Check, X, MessageCircle, ShieldCheck, Clock, RefreshCw, CreditCard } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink, formatBnPrice, toBn } from '@/constants';

const PACKAGES = [
  {
    name: 'শুরু',
    price: 3999,
    tagline: 'ছোট দোকানের জন্য — অনলাইনে পা রাখার প্রথম ধাপ',
    popular: false,
    features: [
      '১ পেজের সুন্দর ওয়েবসাইট',
      'দোকানের নাম, ঠিকানা, ফোন নম্বর',
      'পণ্যের তালিকা (১০টি পর্যন্ত)',
      'WhatsApp বাটন',
      'মোবাইলে পারফেক্ট দেখায়',
      'ডেলিভারি: ৫ দিনে',
      '১ বার ফ্রি পরিবর্তন',
    ],
  },
  {
    name: 'জনপ্রিয়',
    price: 6999,
    tagline: 'বেশিরভাগ দোকানের জন্য এটাই যথেষ্ট',
    popular: true,
    features: [
      '৫ পেজের ওয়েবসাইট',
      'সব পণ্য ছবিসহ দাম দেখানো',
      'WhatsApp অর্ডার বাটন',
      'গুগল ম্যাপে দোকানের লোকেশন',
      'বিকাশ / নগদ পেমেন্ট তথ্য',
      'ডেলিভারি: ৩ দিনে',
      '৩ বার ফ্রি পরিবর্তন',
      'ফ্রি ডোমেইন (১ বছর)',
    ],
  },
  {
    name: 'প্রিমিয়াম',
    price: 9999,
    tagline: 'বড় দোকান, অনলাইনে পুরো দোকান চান যারা',
    popular: false,
    features: [
      'প্রয়োজনমতো যত পেজ দরকার',
      'সব পণ্য, ক্যাটাগরি অনুযায়ী সাজানো',
      'WhatsApp অর্ডার + অর্ডার ফর্ম',
      'পণ্যের প্রফেশনাল ছবি তুলে দেওয়া',
      'গুগল ম্যাপ + বিজনেস প্রোফাইল সেটআপ',
      'ডেলিভারি: ৫ দিনে',
      '৬ বার ফ্রি পরিবর্তন',
      'ফ্রি ডোমেইন + হোস্টিং (১ বছর)',
      '৩ মাস ফ্রি মাসিক যত্ন',
    ],
  },
];

const TABLE_ROWS: { label: string; values: (string | boolean)[] }[] = [
  { label: 'পেজ সংখ্যা', values: ['১টি', '৫টি', 'প্রয়োজনমতো'] },
  { label: 'ডেলিভারি সময়', values: ['৫ দিন', '৩ দিন', '৫ দিন'] },
  { label: 'ফ্রি পরিবর্তন', values: ['১ বার', '৩ বার', '৬ বার'] },
  { label: 'পণ্যের তালিকা', values: ['১০টি পর্যন্ত', 'সব পণ্য', 'সব পণ্য + ক্যাটাগরি'] },
  { label: 'ছবি তুলে দেওয়া', values: [false, false, true] },
  { label: 'WhatsApp অর্ডার', values: [true, true, true] },
  { label: 'গুগল ম্যাপ সেটআপ', values: [false, true, true] },
  { label: 'ফ্রি ডোমেইন (১ বছর)', values: [false, true, true] },
  { label: 'ফ্রি হোস্টিং (১ বছর)', values: [false, false, true] },
  { label: 'মাসিক যত্ন (ফ্রি)', values: [false, false, '৩ মাস'] },
  { label: 'পছন্দ না হলে টাকা দিতে হবে না', values: [true, true, true] },
];

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check size={20} className="mx-auto text-[#25D366]" />;
  if (v === false) return <X size={18} className="mx-auto text-navy-900/25 dark:text-slate-600" />;
  return <span className="text-[15px] text-navy-900/80 dark:text-slate-200">{v}</span>;
}

export default function Pricing() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge="প্যাকেজ ও দাম"
            title="স্পষ্ট দাম, লুকানো কিছু নেই"
            subtitle="একবারের খরচ — মাসে মাসে বড় কোনো বিল নেই। প্যাকেজের দাম পরে বাড়ানো বা কমানো হতে পারে, তাই আজই ঠিক করুন।"
          />

          {/* Package cards */}
          <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-stretch">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.name} delay={i * 150} clip={p.popular} className="h-full">
                  <div
                    className={`relative flex h-full flex-col rounded-3xl border p-8 ${
                      p.popular
                        ? 'border-aqua-400 bg-aqua-50 shadow-[0_16px_40px_rgba(10,25,47,0.10)] dark:border-aqua-400/40 dark:bg-aqua-400/10 lg:scale-[1.04]'
                        : 'border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900'
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-5 py-1.5 text-sm font-bold text-navy-900 shadow-lg">
                        সবচেয়ে জনপ্রিয়
                      </span>
                    )}
                    <h3 className="text-2xl font-bold dark:text-white">{p.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-900/55 dark:text-slate-400">{p.tagline}</p>
                    <p className="mt-6 text-5xl font-bold text-aqua-700 dark:text-aqua-300">{formatBnPrice(p.price)}</p>
                    <p className="mt-1 text-sm text-navy-900/45 dark:text-slate-400">একবারের খরচ</p>
                    <ul className="mt-7 flex-1 space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-[15px] text-navy-900/75 dark:text-slate-300">
                          <Check size={18} className="mt-0.5 shrink-0 text-[#25D366]" />
                          {f.replace(/\{(\d+)\}/g, (_, d) => toBn(d))}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(`আমি "${p.name}" প্যাকেজ (${formatBnPrice(p.price)}) নিতে চাই। আগে ফ্রি ডেমো দেখতে চাই।`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-8 flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-lg font-bold transition-transform hover:scale-[1.03] ${
                        p.popular ? 'btn-aqua' : 'btn-outline'
                      }`}
                    >
                      <MessageCircle size={20} />
                      এই প্যাকেজ নিতে চাই
                    </a>
                  </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/8 px-6 py-5 text-center">
              <ShieldCheck size={24} className="shrink-0 text-[#25D366]" />
              <p className="text-lg font-semibold text-navy-900/85 dark:text-slate-200">
                পছন্দ না হলে টাকা দিতে হবে না — আগে সবসময় ফ্রি ডেমো দেখুন
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            badge="তুলনা করে দেখুন"
            title="কোন প্যাকেজে কী কী আছে"
          />
          <Reveal delay={150} clip>
            <div className="mt-12 overflow-x-auto rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900">
              <table className="w-full min-w-[560px] text-center">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10">
                    <th className="p-4 text-left text-base font-semibold text-navy-900/50 dark:text-slate-400">সুবিধা</th>
                    {PACKAGES.map((p) => (
                      <th
                        key={p.name}
                        className={`p-4 text-base font-bold ${p.popular ? 'bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300' : 'text-navy-900/80 dark:text-slate-200'}`}
                      >
                        {p.name}
                        <p className="mt-1 text-sm font-semibold text-navy-900/50 dark:text-slate-400">{formatBnPrice(p.price)}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE_ROWS.map((row, ri) => (
                    <tr key={row.label} className={ri % 2 === 0 ? 'bg-white dark:bg-navy-900' : 'dark:bg-navy-950'}>
                      <td className="p-4 text-left text-[15px] text-navy-900/70 dark:text-slate-300">{row.label}</td>
                      {row.values.map((v, vi) => (
                        <td key={vi} className={`p-4 ${PACKAGES[vi].popular ? 'bg-aqua-50 dark:bg-aqua-400/10' : ''}`}>
                          <Cell v={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                { icon: Clock, title: 'ডেলিভারি সময়', desc: 'শুরু: ৫ দিন, জনপ্রিয়: ৩ দিন, প্রিমিয়াম: ৫ দিন। ফ্রি ডেমো তবে ৪৮ ঘণ্টায় পাবেন।' },
                { icon: RefreshCw, title: 'পরিবর্তন (রিভিশন)', desc: 'ডেমো দেখে না পছন্দ হলে বলবেন — আমরা ঠিক করে দেব। প্যাকেজ অনুযায়ী ১ থেকে ৬ বার ফ্রি।' },
                { icon: CreditCard, title: 'পেমেন্ট', desc: 'বিকাশ, নগদ বা ক্যাশ — যেভাবে সুবিধা। ডেমো পছন্দ হওয়ার পরে দিলেই হবে।' },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-navy-900">
                  <c.icon size={28} className="text-aqua-600 dark:text-aqua-300" />
                  <h3 className="mt-3 text-lg font-bold dark:text-white">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-navy-900/60 dark:text-slate-300">{c.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BigCTA
        title="কোন প্যাকেজ আপনার জন্য ঠিক আছে বুঝতে পারছেন না?"
        subtitle="দোকানের নাম WhatsApp-এ বলুন — আমরা দেখে বলব কোনটা আপনার জন্য সবচেয়ে ভালো।"
      />
    </>
  );
}
