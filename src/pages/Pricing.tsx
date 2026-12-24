import { Link } from 'react-router-dom';
import { Check, X, MessageCircle, ShieldCheck, Clock, RefreshCw, CreditCard } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

type LangText = { bn: string; en: string };

const PACKAGES: { bn: { name: string; tagline: string; features: string[] }; en: { name: string; tagline: string; features: string[] }; price: number; popular: boolean }[] = [
  {
    bn: {
      name: 'শুরু',
      tagline: 'ছোট ব্র্যান্ডের জন্য, অনলাইনে পা রাখার প্রথম ধাপ',
      features: [
        '১ পেজের সুন্দর ওয়েবসাইট',
        'ব্র্যান্ডের নাম, ঠিকানা, ফোন নম্বর',
        'পণ্যের তালিকা (১০টি পর্যন্ত)',
        'WhatsApp বাটন',
        'মোবাইলে পারফেক্ট দেখায়',
        'ডেলিভারি: ৫ দিনে',
        '১ বার ফ্রি পরিবর্তন',
      ],
    },
    en: {
      name: 'Starter',
      tagline: 'For small brands, your first step online',
      features: [
        'A beautiful 1-page website',
        'Brand name, address, phone number',
        'Product list (up to 10)',
        'WhatsApp button',
        'Looks perfect on mobile',
        'Delivery: in 5 days',
        '1 free change',
      ],
    },
    price: 3999,
    popular: false,
  },
  {
    bn: {
      name: 'জনপ্রিয়',
      tagline: 'বেশিরভাগ ব্র্যান্ডের জন্য এটাই যথেষ্ট',
      features: [
        '৫ পেজের ওয়েবসাইট',
        'সব পণ্য ছবিসহ দাম দেখানো',
        'WhatsApp অর্ডার বাটন',
        'গুগল ম্যাপে ব্যবসার লোকেশন',
        'বিকাশ / নগদ পেমেন্ট তথ্য',
        'ডেলিভারি: ৩ দিনে',
        '৩ বার ফ্রি পরিবর্তন',
      ],
    },
    en: {
      name: 'Popular',
      tagline: 'Enough for most brands',
      features: [
        '5-page website',
        'All products shown with photos and prices',
        'WhatsApp order button',
        'Business location on Google Maps',
        'bKash / Nagad payment info',
        'Delivery: in 3 days',
        '3 free changes',
      ],
    },
    price: 6999,
    popular: true,
  },
  {
    bn: {
      name: 'প্রিমিয়াম',
      tagline: 'বড় ব্র্যান্ড, ইন্টারনেটে পুরো ব্র্যান্ড চান যারা',
      features: [
        'প্রয়োজনমতো যত পেজ দরকার',
        'সব পণ্য, ক্যাটাগরি অনুযায়ী সাজানো',
        'WhatsApp অর্ডার + অর্ডার ফর্ম',
        'পণ্যের প্রফেশনাল ছবি তুলে দেওয়া',
        'গুগল ম্যাপ + বিজনেস প্রোফাইল সেটআপ',
        'ডেলিভারি: ৫ দিনে',
        '৬ বার ফ্রি পরিবর্তন',
        '৩ মাস ফ্রি মাসিক যত্ন',
      ],
    },
    en: {
      name: 'Premium',
      tagline: 'For big brands that want the whole brand on the internet',
      features: [
        'As many pages as you need',
        'All products, arranged by category',
        'WhatsApp order + order form',
        'Professional photos of your products',
        'Google Maps + business profile setup',
        'Delivery: in 5 days',
        '6 free changes',
        '3 months free monthly care',
      ],
    },
    price: 9999,
    popular: false,
  },
];

const TABLE_ROWS: { label: LangText; values: (LangText | boolean)[] }[] = [
  { label: { bn: 'পেজ সংখ্যা', en: 'Number of pages' }, values: [{ bn: '১টি', en: '1' }, { bn: '৫টি', en: '5' }, { bn: 'প্রয়োজনমতো', en: 'As needed' }] },
  { label: { bn: 'ডেলিভারি সময়', en: 'Delivery time' }, values: [{ bn: '৫ দিন', en: '5 days' }, { bn: '৩ দিন', en: '3 days' }, { bn: '৫ দিন', en: '5 days' }] },
  { label: { bn: 'ফ্রি পরিবর্তন', en: 'Free changes' }, values: [{ bn: '১ বার', en: '1 free change' }, { bn: '৩ বার', en: '3 free changes' }, { bn: '৬ বার', en: '6 free changes' }] },
  { label: { bn: 'পণ্যের তালিকা', en: 'Product list' }, values: [{ bn: '১০টি পর্যন্ত', en: 'Up to 10' }, { bn: 'সব পণ্য', en: 'All products' }, { bn: 'সব পণ্য + ক্যাটাগরি', en: 'All products + categories' }] },
  { label: { bn: 'ছবি তুলে দেওয়া', en: 'Photos taken for you' }, values: [false, false, true] },
  { label: { bn: 'WhatsApp অর্ডার', en: 'WhatsApp order' }, values: [true, true, true] },
  { label: { bn: 'গুগল ম্যাপ সেটআপ', en: 'Google Map setup' }, values: [false, true, true] },
  { label: { bn: 'মাসিক যত্ন (ফ্রি)', en: 'Monthly care (free)' }, values: [false, false, { bn: '৩ মাস', en: '3 months' }] },
];

function Cell({ v }: { v: LangText | boolean }) {
  const { t } = useLanguage();
  if (v === true) return <Check size={20} className="mx-auto text-[#25D366]" />;
  if (v === false) return <X size={18} className="mx-auto text-navy-900/40 dark:text-slate-400" />;
  return <span className="text-base text-navy-900/80 dark:text-slate-200">{t(v.bn, v.en)}</span>;
}

export default function Pricing() {
  const { t, price } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
          as="h1"
            title={t('স্পষ্ট দাম, লুকানো কিছু নেই', 'Clear prices, nothing hidden')}
            subtitle={t('একবারের খরচ, মাসে মাসে বড় কোনো বিল নেই।', 'A one-time cost, no big monthly bills.')}
          />

          {/* Package cards */}
          <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-stretch">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.bn.name} delay={i * 150} className="h-full">
                  <div
                    className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-aqua-400/60 ${
                      p.popular
                        ? 'border-aqua-400 bg-aqua-50 shadow-lift dark:border-aqua-400/40 dark:bg-aqua-400/10 lg:scale-[1.04]'
                        : 'border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900'
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-5 py-1.5 text-sm font-bold text-navy-900 shadow-lg">
                        {t('সবচেয়ে জনপ্রিয়', 'Most popular')}
                      </span>
                    )}
                    <h3 className="text-2xl font-bold dark:text-white">{t(p.bn.name, p.en.name)}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-900/70 dark:text-slate-400">{t(p.bn.tagline, p.en.tagline)}</p>
                    <p className="mt-6 text-5xl font-bold text-aqua-700 dark:text-aqua-300">{price(p.price)}</p>
                    <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('একবারের খরচ', 'One-time cost')}</p>
                    <ul className="mt-7 flex-1 space-y-3">
                      {p.bn.features.map((f, fi) => (
                        <li key={f} className="flex items-start gap-2.5 text-base text-navy-900/75 dark:text-slate-300">
                          <Check size={18} className="mt-0.5 shrink-0 text-[#25D366]" />
                          {t(f, p.en.features[fi])}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(t(`আমি "${p.bn.name}" প্যাকেজ (${price(p.price)}) নিতে চাই।`, `I want the "${p.en.name}" package (${price(p.price)}).`))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-8 flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-lg font-bold transition-transform hover:scale-[1.03] active:scale-[0.97] ${
                        p.popular ? 'btn-aqua' : 'btn-outline'
                      }`}
                    >
                      <MessageCircle size={20} />
                      {t('এই প্যাকেজ নিতে চাই', 'I want this package')}
                    </a>
                  </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-[#25D366]/30 bg-[#25D366]/10 px-6 py-5 text-center">
              <ShieldCheck size={24} className="shrink-0 text-[#25D366]" />
              <p className="text-lg font-semibold text-navy-900/85 dark:text-slate-200">
                {t('কাজ শুরুর আগে দাম চূড়ান্ত, পরে কোনো লুকানো খরচ নেই', 'The price is fixed before work starts, no hidden cost later')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            title={t('কোন প্যাকেজে কী কী আছে', 'What each package includes')}
          />
          <Reveal delay={150}>
            <div className="relative mt-12">
              <div className="hidden overflow-x-auto rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900 md:block">
              <table className="w-full min-w-[560px] text-center">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10">
                    <th className="sticky left-0 bg-white p-4 text-left text-base font-semibold text-navy-900/70 dark:bg-navy-900 dark:text-slate-400">{t('সুবিধা', 'Feature')}</th>
                    {PACKAGES.map((p) => (
                      <th
                        key={p.bn.name}
                        className={`p-4 text-base font-bold ${p.popular ? 'bg-aqua-50 text-aqua-700 underline decoration-2 underline-offset-4 dark:bg-aqua-400/10 dark:text-aqua-300' : 'text-navy-900/80 dark:text-slate-200'}`}
                      >
                        {t(p.bn.name, p.en.name)}
                        <p className="mt-1 text-sm font-semibold text-navy-900/70 dark:text-slate-400">{price(p.price)}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE_ROWS.map((row, ri) => (
                    <tr key={row.label.bn} className={ri % 2 === 0 ? 'bg-white dark:bg-navy-900' : 'bg-slate-50 dark:bg-navy-950'}>
                      <td className={`sticky left-0 p-4 text-left text-base text-navy-900/70 dark:text-slate-300 ${ri % 2 === 0 ? 'bg-white dark:bg-navy-900' : 'bg-slate-50 dark:bg-navy-950'}`}>{t(row.label.bn, row.label.en)}</td>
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
              {/* Mobile: stacked per-package comparison, no sideways scroll */}
              <div className="grid gap-5 md:hidden">
                {PACKAGES.map((p, pi) => (
                  <div
                    key={p.bn.name}
                    className={`card-hover rounded-3xl border p-5 ${
                      p.popular
                        ? 'border-aqua-300 bg-aqua-50/60 dark:border-aqua-400/40 dark:bg-aqua-400/10'
                        : 'border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-bold text-navy-900 dark:text-white">{t(p.bn.name, p.en.name)}</h3>
                      <p className="shrink-0 text-lg font-bold text-aqua-700 dark:text-aqua-300">{price(p.price)}</p>
                    </div>
                    <ul className="mt-3 divide-y divide-slate-100 dark:divide-white/10">
                      {TABLE_ROWS.map((row) => (
                        <li key={row.label.bn} className="flex items-center justify-between gap-4 py-3">
                          <span className="text-base text-navy-900/70 dark:text-slate-300">{t(row.label.bn, row.label.en)}</span>
                          <span className="shrink-0">
                            <Cell v={row.values[pi]} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                { icon: Clock, bn: { title: 'ডেলিভারি সময়', desc: 'শুরু: ৫ দিন, জনপ্রিয়: ৩ দিন, প্রিমিয়াম: ৫ দিন।' }, en: { title: 'Delivery time', desc: 'Starter: 5 days, Popular: 3 days, Premium: 5 days.' } },
                { icon: RefreshCw, bn: { title: 'পরিবর্তন (রিভিশন)', desc: 'ওয়েবসাইট দেখে রং বা লেখা বদলাতে চাইলে বলবেন, আমরা ঠিক করে দেব। প্যাকেজ অনুযায়ী ১ থেকে ৬ বার ফ্রি।' }, en: { title: 'Changes (revisions)', desc: 'If you want the colours or text changed after seeing the website, just tell us, we will fix it. Free 1 to 6 times depending on the package.' } },
                { icon: CreditCard, bn: { title: 'পেমেন্ট', desc: 'বিকাশ, নগদ বা ক্যাশ, যেভাবে সুবিধা। কাজ শুরুর আগে ৫০%, কাজ শেষে বাকি ৫০%।' }, en: { title: 'Payment', desc: 'bKash, Nagad or cash, whichever suits you. 50% before work starts, the remaining 50% after.' } },
              ].map((c) => (
                <div key={c.bn.title} className="card-hover rounded-3xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-navy-900">
                  <c.icon size={28} className="text-aqua-600 dark:text-aqua-300" />
                  <h3 className="mt-3 text-lg font-bold dark:text-white">{t(c.bn.title, c.en.title)}</h3>
                  <p className="mt-2 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">{t(c.bn.desc, c.en.desc)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <BigCTA
        title={t('কোন প্যাকেজ আপনার জন্য ঠিক আছে বুঝতে পারছেন না?', 'Not sure which package is right for you?')}
        subtitle={t('ব্র্যান্ডের নাম WhatsApp-এ বলুন, আমরা দেখে বলব কোনটা আপনার জন্য সবচেয়ে ভালো।', 'Tell us your brand name on WhatsApp and we will tell you which one suits you best.')}
      />
    </>
  );
}
