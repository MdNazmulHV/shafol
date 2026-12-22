import { Check, X, MessageCircle, ShieldCheck, Clock, RefreshCw } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { Link } from 'react-router-dom';
import { waLink } from '@/constants';

type LangText = { bn: string; en: string };

const PACKAGES: { bn: { name: string; tagline: string; features: string[] }; en: { name: string; tagline: string; features: string[] }; price: number; featured: boolean }[] = [
  {
    bn: {
      name: 'Essential Website',
      tagline: 'Personal Portfolio ও সাধারণ ওয়েবসাইটের জন্য।',
      features: [
        'পরিচয়, দক্ষতা ও কাজের অংশ',
        'মোবাইল উপযোগী ডিজাইন',
        'যোগাযোগের লিংক',
        'ডোমেইন ও হোস্টিং: প্যাকেজে নেই, আলাদাভাবে আপনার নিজের নামে কিনতে হবে',
        'কাজের পরিধি, সময় ও মূল্য আগেই ঠিক করা হয়',
      ],
    },
    en: {
      name: 'Essential Website',
      tagline: 'For personal portfolios and simple websites with clearly defined requirements.',
      features: [
        'Introduction, skills and work sections',
        'Mobile friendly design',
        'Contact links',
        'Domain and hosting: not included, paid separately by you, in your own name',
        'Scope, timeline and cost agreed before work begins',
      ],
    },
    price: 9999,
    featured: false,
  },
  {
    bn: {
      name: 'Professional Website',
      tagline: 'বহু পেজের Personal, Professional ও Business Website-এর জন্য।',
      features: [
        'একাধিক পেজ ও বিস্তারিত অংশ',
        'সেবা, প্রজেক্ট ও অভিজ্ঞতার জায়গা',
        'জিজ্ঞাসার ফর্ম ও যোগাযোগ',
        'মোবাইল উপযোগী ডিজাইন',
        'ডোমেইন ও হোস্টিং: প্যাকেজে নেই, আলাদাভাবে আপনার নিজের নামে কিনতে হবে',
        'কাজের পরিধি, সময় ও মূল্য আগেই ঠিক করা হয়',
      ],
    },
    en: {
      name: 'Professional Website',
      tagline: 'For multi-page personal, professional, and business websites.',
      features: [
        'Multiple pages and detailed sections',
        'Room for services, projects and experience',
        'Enquiry form and contact',
        'Mobile friendly design',
        'Domain and hosting: not included, paid separately by you, in your own name',
        'Scope, timeline and cost agreed before work begins',
      ],
    },
    price: 14999,
    featured: true,
  },
  {
    bn: {
      name: 'Custom Website',
      tagline: 'Advanced Features, E-commerce ও বিশেষ প্রয়োজনের ওয়েবসাইটের জন্য।',
      features: [
        'বিশেষ ফিচার ও কাঠামো',
        'E-commerce ও ক্যাটালগ',
        'প্রয়োজন অনুযায়ী পরিকল্পনা',
        'মোবাইল উপযোগী ডিজাইন',
        'ডোমেইন ও হোস্টিং: প্যাকেজে নেই, আলাদাভাবে আপনার নিজের নামে কিনতে হবে',
        'কাজের পরিধি, সময় ও মূল্য আগেই ঠিক করা হয়',
      ],
    },
    en: {
      name: 'Custom Website',
      tagline: 'For projects requiring advanced functionality, e-commerce, or tailored solutions.',
      features: [
        'Special features and structure',
        'E-commerce and catalogue',
        'Planned around your requirements',
        'Mobile friendly design',
        'Domain and hosting: not included, paid separately by you, in your own name',
        'Scope, timeline and cost agreed before work begins',
      ],
    },
    price: 24999,
    featured: false,
  },
];

const TABLE_ROWS: { label: LangText; values: (LangText | boolean)[] }[] = [
  { label: { bn: 'কার জন্য', en: 'Best for' }, values: [{ bn: 'Personal Portfolio', en: 'Personal portfolio' }, { bn: 'Professional ও Business', en: 'Professional and business' }, { bn: 'বিশেষ প্রয়োজন', en: 'Tailored requirements' }] },
  { label: { bn: 'পেজ ও অংশ', en: 'Pages and sections' }, values: [{ bn: 'পরিচয়, দক্ষতা, কাজ', en: 'Introduction, skills, work' }, { bn: 'একাধিক পেজ', en: 'Multiple pages' }, { bn: 'প্রয়োজন অনুযায়ী', en: 'Planned around requirements' }] },
  { label: { bn: 'জিজ্ঞাসার ফর্ম', en: 'Enquiry form' }, values: [false, true, true] },
  { label: { bn: 'E-commerce ও ক্যাটালগ', en: 'E-commerce and catalogue' }, values: [false, false, true] },
  { label: { bn: 'মোবাইল উপযোগী ডিজাইন', en: 'Mobile friendly design' }, values: [true, true, true] },
  { label: { bn: 'ডোমেইন ও হোস্টিং', en: 'Domain and hosting' }, values: [{ bn: 'প্যাকেজে নেই, নিজের নামে আলাদা কিনতে হবে', en: 'Not included, paid separately in your own name' }, { bn: 'প্যাকেজে নেই, নিজের নামে আলাদা কিনতে হবে', en: 'Not included, paid separately in your own name' }, { bn: 'প্যাকেজে নেই, নিজের নামে আলাদা কিনতে হবে', en: 'Not included, paid separately in your own name' }] },
  { label: { bn: 'রিভিশন রাউন্ড', en: 'Revision rounds included' }, values: [{ bn: '২ রাউন্ড, অতিরিক্ত ৫০০ টাকা', en: '2 rounds, extra Tk 500' }, { bn: '৩ রাউন্ড, অতিরিক্ত ৭৫০ টাকা', en: '3 rounds, extra Tk 750' }, { bn: '৫ রাউন্ড, অতিরিক্ত ১,০০০ টাকা', en: '5 rounds, extra Tk 1,000' }] },
  { label: { bn: 'প্রথম ড্রাফট', en: 'First draft' }, values: [{ bn: 'পরিধি, কনটেন্ট ও অগ্রিম ঠিক হলে ৭ দিনে', en: 'Within 7 days after scope, content and advance are final' }, { bn: 'পরিধি, কনটেন্ট ও অগ্রিম ঠিক হলে ৭ দিনে', en: 'Within 7 days after scope, content and advance are final' }, { bn: 'পরিধি, কনটেন্ট ও অগ্রিম ঠিক হলে ৭ দিনে', en: 'Within 7 days after scope, content and advance are final' }] },
  { label: { bn: 'পরিধি, সময় ও মূল্য আগেই ঠিক', en: 'Scope, timeline and cost agreed first' }, values: [true, true, true] },
];

function Cell({ v }: { v: LangText | boolean }) {
  const { t } = useLanguage();
  if (v === true) return <span className="inline-flex items-center justify-center gap-1.5 font-semibold text-aqua-700"><Check size={18} aria-hidden="true" />{t('আছে', 'Included')}</span>;
  if (v === false) return <span className="inline-flex items-center justify-center gap-1.5 font-medium text-navy-900/60"><X size={16} aria-hidden="true" />{t('নেই', 'Not included')}</span>;
  return <span className="text-base text-navy-900/80">{t(v.bn, v.en)}</span>;
}

export default function Pricing() {
  const { t, price } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28">
        <div aria-hidden="true" className="hero-pattern hero-pattern-band" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
          as="h1"
            title={t('ডিজিটাল সলিউশন প্যাকেজ। স্পষ্ট দাম।', 'Digital Solution Packages. Clear Pricing.')}
            subtitle={t('Setup প্যাকেজ একবারের, monthly care আলাদা। পরিধি লিখিতভাবে ঠিক করে তবেই কাজ শুরু, লুকানো খরচ নেই।', 'Setup packages are one-time, monthly care is separate. Scope is agreed in writing before work starts, with no hidden cost.')}
          />

          {/* Package cards */}
          <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-stretch">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.bn.name} delay={i * 150} className="h-full">
                  <div
                    className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-aqua-400/60 ${
                      p.featured
                        ? 'field-navy border-transparent shadow-lift lg:-translate-y-2'
                        : 'border-[#D7E6EC] bg-white'
                    }`}
                  >
                    {p.featured && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-5 py-1.5 text-sm font-bold text-navy-900 shadow-lg">
                        {t('প্রধান প্যাকেজ', 'Featured')}
                      </span>
                    )}
                    <h2 className={`text-2xl font-bold ${p.featured ? 'text-white' : 'text-navy-900'}`}>{t(p.bn.name, p.en.name)}</h2>
                    <p className={`mt-1.5 text-sm leading-relaxed ${p.featured ? 'text-white/85' : 'text-navy-900/70'}`}>{t(p.bn.tagline, p.en.tagline)}</p>
                    <p className={`mt-6 text-[clamp(44px,5vw,58px)] font-bold leading-none tabular-nums ${p.featured ? 'text-aqua-300' : 'text-aqua-700'}`}>{price(p.price)}</p>
                    <p className={`mt-2 text-sm ${p.featured ? 'text-white/80' : 'text-navy-900/70'}`}>{t('এই প্যাকেজের নির্দিষ্ট দাম, পরিধি লিখিতভাবে ঠিক করা হয়', 'Exact package price, scope agreed in writing')}</p>
                    <ul className="mt-7 flex-1 space-y-3">
                      {p.bn.features.map((f, fi) => (
                        <li key={f} className={`flex items-start gap-2.5 text-base ${p.featured ? 'text-white/90' : 'text-navy-900/75'}`}>
                          {f.includes('ডোমেইন') ? <X size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-navy-900/50" /> : <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600" />}
                          {t(f, p.en.features[fi])}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={waLink(t(`আমি "${p.bn.name}" প্যাকেজ (${price(p.price)}) নিতে চাই।`, `Hi Shafol, I want to order the ${p.en.name} Package (${p.price.toLocaleString('en-US')} BDT).`))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t(`WhatsApp-এ ${p.bn.name} প্যাকেজ (${price(p.price)}) অর্ডার করুন`, `Order the ${p.en.name} package (${price(p.price)}) on WhatsApp`)}
                      className={`mt-8 flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-lg font-bold transition-transform hover:scale-[1.03] active:scale-[0.97] ${
                        p.featured ? 'btn-aqua' : 'btn-outline'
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
            <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-aqua-300/50 bg-aqua-50 px-6 py-5 text-center">
              <ShieldCheck size={24} className="shrink-0 text-aqua-600" />
              <p className="text-lg font-semibold text-navy-900/85">
                {t('ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে। সেটআপে আমরা সাহায্য করব, কোনো লুকানো খরচ নেই।', 'Domain and hosting are not included in the package price. You pay for them separately, in your own name. We help with setup, with no hidden cost.')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20"><div className="mx-auto max-w-6xl px-5 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-navy-900">{t('কাজের ধাপ','How Shafol builds your website')}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-navy-900/65">{t('পোর্টফোলিও, প্রফেশনাল, ব্যবসা বা ল্যান্ডিং পেজ, ধাপ একই। সব লিখিতভাবে ঠিক করে তবেই শুরু।','Portfolio, professional, business or landing page, the steps stay the same. Everything is agreed in writing first.')}</p>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            t('প্যাকেজ, পরিধি, সমঝোতা, ৫০% অগ্রিম','Package, scope, agreement, 50% deposit'),
            t('লেখা ও ছবি সংগ্রহ','Content and photos collected'),
            t('ডিজাইন, বিল্ড, SEO সেটআপ','Design, build, SEO setup'),
            t('প্রিভিউ দেখে মতামত','Preview review'),
            t('ডোমেইন সংযোগ ও হস্তান্তর','Domain connection and handover'),
          ].map((step,i)=>(
            <li key={step} className="card-hover rounded-3xl border border-slate-200 bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-aqua-50 text-lg font-bold text-aqua-700">{i+1}</span>
              <p className="mt-4 font-semibold leading-relaxed text-navy-900">{step}</p>
            </li>))}
        </ol>
      </div></section>{/* Comparison table */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            title={t('কোন প্যাকেজে কী কী আছে', 'What each package includes')}
          />
          <Reveal delay={150}>
            <div className="relative mt-12">
              <div className="hidden overflow-x-auto rounded-3xl border border-slate-200 bg-white md:block">
              <table className="w-full min-w-[560px] text-center">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th scope="col" className="sticky left-0 bg-white p-4 text-left text-base font-semibold text-navy-900/70">{t('সুবিধা', 'Feature')}</th>
                    {PACKAGES.map((p) => (
                      <th scope="col"
                        key={p.bn.name}
                        className={`p-4 text-base font-bold ${p.featured ? 'bg-aqua-50 text-aqua-700 underline decoration-2 underline-offset-4' : 'text-navy-900/80'}`}
                      >
                        {t(p.bn.name, p.en.name)}
                        <p className="mt-1 text-sm font-semibold text-navy-900/70">{price(p.price)}</p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TABLE_ROWS.map((row, ri) => (
                    <tr key={row.label.bn} className={ri % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <th scope="row" className={`sticky left-0 p-4 text-left text-base text-navy-900/70 ${ri % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>{t(row.label.bn, row.label.en)}</th>
                      {row.values.map((v, vi) => (
                        <td key={vi} className={`p-4 ${PACKAGES[vi].featured ? 'bg-aqua-50' : ''}`}>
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
                      p.featured
                        ? 'border-aqua-300 bg-aqua-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-bold text-navy-900">{t(p.bn.name, p.en.name)}</h3>
                      <p className="shrink-0 text-lg font-bold text-aqua-700">{price(p.price)}</p>
                    </div>
                    <ul className="mt-3 divide-y divide-slate-100">
                      {TABLE_ROWS.map((row) => (
                        <li key={row.label.bn} className="flex items-center justify-between gap-4 py-3">
                          <span className="text-base text-navy-900/70">{t(row.label.bn, row.label.en)}</span>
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
                { icon: Clock, bn: { title: 'সময়সীমা', desc: 'কাজের পরিধি, সময়সীমা ও মূল্য কাজ শুরুর আগেই আলোচনা করে ঠিক করা হয়।' }, en: { title: 'Timeline', desc: 'Scope, timeline, and cost are defined and agreed before development begins.' } },
                { icon: ShieldCheck, bn: { title: 'ডোমেইন ও হোস্টিং', desc: 'ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে। সেটআপে আমরা সাহায্য করব।' }, en: { title: 'Domain and hosting', desc: 'Domain and hosting are not included in the package price. You pay for them separately, in your own name. We help with setup.' } },
                { icon: RefreshCw, bn: { title: 'Monthly care plan', desc: 'Care Essential মাসে ২,৯৯৯ টাকা, Care Growth মাসে ৫,৯৯৯ টাকা, Care Partner মাসে ৯,৯৯৯ টাকা। পরিধি লিখিতভাবে ঠিক করা হয়, প্রতি মাসে advance।' }, en: { title: 'Monthly care plan', desc: 'Care Essential Tk 2,999 per month, Care Growth Tk 5,999 per month, Care Partner Tk 9,999 per month. Scope agreed in writing, paid monthly in advance.' } },
              ].map((c) => (
                <div key={c.bn.title} className="card-hover rounded-3xl border border-slate-200 bg-white p-6">
                  <c.icon size={28} className="text-aqua-600" />
                  <h3 className="mt-3 text-lg font-bold">{t(c.bn.title, c.en.title)}</h3>
                  <p className="mt-2 text-base leading-relaxed text-navy-900/70">{t(c.bn.desc, c.en.desc)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7FAFC] py-14 md:py-16"><div className="mx-auto max-w-6xl px-5 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-navy-900">{t('Monthly care plan','Monthly care plan')}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-navy-900/65">{t('Launch এর পর online presence চালু রাখতে। পরিধি লিখিতভাবে ঠিক, প্রতি মাসে advance, ad budget ও domain hosting আলাদা।','Keep your online presence running after launch. Scope agreed in writing, paid monthly in advance, ad budget and domain hosting separate.')}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {n:'Care Essential',p:2999,d:t('Check, ছোট update, monthly report','Checks, small updates, monthly report'),f:false},
            {n:'Care Growth',p:5999,d:t('Content ও Google update, review call','Content and Google updates, review call'),f:true},
            {n:'Care Partner',p:9999,d:t('বেশি content, website improvement, review call','More content, website improvement, review calls'),f:false},
          ].map(x=>(
            <div key={x.n} className={`relative rounded-3xl border p-6 text-center ${x.f?'field-navy border-transparent text-white':'border-slate-200 bg-white'}`}>
              {x.f && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-900">{t('প্রধান','Featured')}</span>}
              <p className="font-bold">{x.n}</p><p className={`mt-2 text-3xl font-bold ${x.f?'text-aqua-300':'text-aqua-700'}`}>{price(x.p)}</p>
              <p className={`mt-1 text-sm ${x.f?'text-white/80':'text-navy-900/60'}`}>{t('প্রতি মাসে','per month')}</p>
              <p className={`mt-3 ${x.f?'text-white/90':'text-navy-900/65'}`}>{x.d}</p>
            </div>))}
        </div>
      </div></section>

      <section className="py-14 md:py-16"><div className="mx-auto max-w-6xl px-5 lg:px-8">
        <h2 className="text-center text-3xl font-bold text-navy-900">{t('রিভিশন ও ডেলিভারি','Revision and delivery policy')}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {n:'Essential',p:'Tk 9,999',d:t('২ রাউন্ড রিভিশন, বাড়তি রাউন্ড ৫০০ টাকা','2 revision rounds, extra round Tk 500')},
            {n:'Professional',p:'Tk 14,999',d:t('৩ রাউন্ড রিভিশন, বাড়তি রাউন্ড ৭৫০ টাকা','3 revision rounds, extra round Tk 750')},
            {n:'Custom',p:'Tk 24,999',d:t('৫ রাউন্ড রিভিশন, বাড়তি রাউন্ড ১,০০০ টাকা','5 revision rounds, extra round Tk 1,000')},
          ].map(x=>(
            <div key={x.n} className="card-hover rounded-3xl border border-slate-200 bg-white p-6 text-center">
              <p className="font-bold text-navy-900">{x.n}</p><p className="mt-1 text-2xl font-bold text-aqua-700">{x.p}</p><p className="mt-2 text-navy-900/65">{x.d}</p>
            </div>))}
        </div>
        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2 text-sm font-medium text-navy-900/80">
          {[t('লঞ্চের পর ১৪ দিন ফ্রি বাগ ফিক্স','Free bug fixes 14 days after launch'),t('৫০% আগে, ৫০% কাজ শেষে','50% before, 50% after completion'),t('ড্রাফট ৭ দিনে, জরুরি হলে ৩ দিনে','Draft in 7 days, 3 days if urgent'),t('শুধু existing customer এর referral এ নতুন client এর ১০% ছাড়','10% off for a new client referred by an existing Shafol customer only'),t('প্রতিদিন ৯টা-৫টা, অনলাইনে সারা বিশ্বে','Every day 9 AM-5 PM, online worldwide')].map(c=>(
            <li key={c} className="rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-3.5 py-2">{c}</li>))}
        </ul>
        <p className="mt-6 text-center text-navy-900/65">
          <Link className="font-semibold text-aqua-700 underline" to="/whatsapp-order">{t('WhatsApp-এ অর্ডার করুন','Order on WhatsApp')}</Link>
          {' · '}<Link className="font-semibold text-aqua-700 underline" to="/terms">{t('শর্তাবলি','Terms')}</Link>
          {' · '}<Link className="font-semibold text-aqua-700 underline" to="/privacy">{t('গোপনীয়তা','Privacy')}</Link>
        </p>
      </div></section><BigCTA
        title={t('কোন প্যাকেজ আপনার জন্য ঠিক আছে বুঝতে পারছেন না?', 'Not sure which package is right for you?')}
        subtitle={t('আপনার প্রজেক্টের কথা WhatsApp-এ বলুন, আমরা দেখে বলব কোনটা আপনার জন্য সবচেয়ে ভালো।', 'Tell us about your project on WhatsApp and we will tell you which package suits you best.')}
      />
    </>
  );
}
