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
    price: 3999,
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
    price: 6999,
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
    price: 14999,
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
  if (v === true) return <span className="inline-flex items-center justify-center gap-1.5 font-semibold text-aqua-700 dark:text-aqua-300"><Check size={18} aria-hidden="true" />{t('আছে', 'Included')}</span>;
  if (v === false) return <span className="inline-flex items-center justify-center gap-1.5 font-medium text-navy-900/60 dark:text-slate-400"><X size={16} aria-hidden="true" />{t('নেই', 'Not included')}</span>;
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
            title={t('কাজের পরিধি অনুযায়ী স্পষ্ট মূল্য।', 'Clear Pricing. Defined Scope.')}
            subtitle={t('প্রতিটি ওয়েবসাইটের প্রয়োজন আলাদা। পেজের সংখ্যা, ডিজাইনের জটিলতা ও প্রয়োজনীয় ফিচার অনুযায়ী প্রজেক্টের মূল্য নির্ধারণ করা হয়।', 'Every website has different requirements. Pricing depends on the number of pages, design complexity, and functionality needed for your project.')}
          />

          {/* Package cards */}
          <div className="mt-16 grid gap-8 lg:grid-cols-3 lg:items-stretch">
            {PACKAGES.map((p, i) => (
              <Reveal key={p.bn.name} delay={i * 150} className="h-full">
                  <div
                    className={`relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-aqua-400/60 ${
                      p.featured
                        ? 'border-aqua-400 bg-aqua-50 shadow-lift ring-2 ring-aqua-400/60 dark:border-aqua-400/40 dark:bg-aqua-400/10 lg:-translate-y-2'
                        : 'border-slate-200 bg-white dark:border-white/10 dark:bg-navy-900'
                    }`}
                  >
                    {p.featured && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-aqua-400 px-5 py-1.5 text-sm font-bold text-navy-900 shadow-lg">
                        {t('বেশিরভাগ প্রজেক্টের জন্য', 'For most projects')}
                      </span>
                    )}
                    <h2 className="text-2xl font-bold dark:text-white">{t(p.bn.name, p.en.name)}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-900/70 dark:text-slate-400">{t(p.bn.tagline, p.en.tagline)}</p>
                    <p className="mt-6 text-5xl font-bold text-aqua-700 dark:text-aqua-300">{price(p.price)}</p>
                    <p className="mt-1 text-sm text-navy-900/70 dark:text-slate-400">{t('এই প্যাকেজের নির্দিষ্ট দাম, পরিধি লিখিতভাবে ঠিক করা হয়', 'Exact package price, scope agreed in writing')}</p>
                    <ul className="mt-7 flex-1 space-y-3">
                      {p.bn.features.map((f, fi) => (
                        <li key={f} className="flex items-start gap-2.5 text-base text-navy-900/75 dark:text-slate-300">
                          {f.includes('ডোমেইন') ? <X size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-navy-900/50 dark:text-slate-400" /> : <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600 dark:text-aqua-300" />}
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
            <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-aqua-300/50 bg-aqua-50 dark:border-aqua-400/30 dark:bg-aqua-400/10 px-6 py-5 text-center">
              <ShieldCheck size={24} className="shrink-0 text-aqua-600 dark:text-aqua-300" />
              <p className="text-lg font-semibold text-navy-900/85 dark:text-slate-200">
                {t('ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে। সেটআপে আমরা সাহায্য করব, কোনো লুকানো খরচ নেই।', 'Domain and hosting are not included in the package price. You pay for them separately, in your own name. We help with setup, with no hidden cost.')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16"><div className="mx-auto max-w-5xl px-5 lg:px-8"><h2 className="text-3xl font-bold dark:text-white">{t('কাজের ধাপ','How Shafol builds your website')}</h2><p className="mt-4 text-lg text-navy-900/75 dark:text-slate-300">Shafol portfolio, professional, business, and landing page website design in Tangail, Bangladesh follows a clear process for Bangladesh and international online clients, with package scope, content needs, preview review, domain connection, and handover confirmed in writing before launch.</p><ol className="mt-8 list-decimal space-y-3 pl-6 text-lg text-navy-900/80 dark:text-slate-200"><li>Package, scope, agreement, and 50% deposit confirmation via WhatsApp or enquiry</li><li>Content and asset collection</li><li>Design, build, and prerendered SEO setup</li><li>Preview review</li><li>Domain connection and handover</li></ol></div></section>{/* Comparison table */}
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
                    <th scope="col" className="sticky left-0 bg-white p-4 text-left text-base font-semibold text-navy-900/70 dark:bg-navy-900 dark:text-slate-400">{t('সুবিধা', 'Feature')}</th>
                    {PACKAGES.map((p) => (
                      <th scope="col"
                        key={p.bn.name}
                        className={`p-4 text-base font-bold ${p.featured ? 'bg-aqua-50 text-aqua-700 underline decoration-2 underline-offset-4 dark:bg-aqua-400/10 dark:text-aqua-300' : 'text-navy-900/80 dark:text-slate-200'}`}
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
                      <th scope="row" className={`sticky left-0 p-4 text-left text-base text-navy-900/70 dark:text-slate-300 ${ri % 2 === 0 ? 'bg-white dark:bg-navy-900' : 'bg-slate-50 dark:bg-navy-950'}`}>{t(row.label.bn, row.label.en)}</th>
                      {row.values.map((v, vi) => (
                        <td key={vi} className={`p-4 ${PACKAGES[vi].featured ? 'bg-aqua-50 dark:bg-aqua-400/10' : ''}`}>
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
                { icon: Clock, bn: { title: 'সময়সীমা', desc: 'কাজের পরিধি, সময়সীমা ও মূল্য কাজ শুরুর আগেই আলোচনা করে ঠিক করা হয়।' }, en: { title: 'Timeline', desc: 'Scope, timeline, and cost are defined and agreed before development begins.' } },
                { icon: ShieldCheck, bn: { title: 'ডোমেইন ও হোস্টিং', desc: 'ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে। সেটআপে আমরা সাহায্য করব।' }, en: { title: 'Domain and hosting', desc: 'Domain and hosting are not included in the package price. You pay for them separately, in your own name. We help with setup.' } },
                { icon: RefreshCw, bn: { title: 'আপডেট ও রক্ষণাবেক্ষণ', desc: 'ওয়েবসাইট চালু হওয়ার পর আপডেট ও রক্ষণাবেক্ষণ প্রয়োজন অনুযায়ী আলোচনা করে ঠিক করা যায়।' }, en: { title: 'Updates and maintenance', desc: 'After launch, updates and maintenance can be arranged by agreement, based on your requirements.' } },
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

      <section className="py-14"><div className="mx-auto max-w-4xl px-5"><h2 className="text-3xl font-bold dark:text-white">Revision and delivery policy</h2><p className="mt-4 text-lg">Essential 3,999 BDT includes 2 revision rounds, extra round 500 BDT. Professional 6,999 BDT includes 3 rounds, extra 750 BDT. Custom 14,999 BDT includes 5 rounds, extra 1,000 BDT. One round is consolidated feedback within scope. Bug fixes free 14 days after launch.</p><p className="mt-4 text-lg">Payment: 50% before work starts, 50% after work is complete. Initial draft within 7 days after deal, content and advance final. Emergency draft 3 days with written confirmation. Customer referral gives 10 percent discount coupon. Shafol serves worldwide online every day 9 AM-5 PM.</p><p className="mt-4 text-lg">Prefer to skip the form? You can <Link className="text-aqua-700 underline dark:text-aqua-300" to="/whatsapp-order">order your package on WhatsApp</Link> with the message already filled in. Before ordering, please read our <Link className="text-aqua-700 underline dark:text-aqua-300" to="/terms">terms and conditions</Link> and <Link className="text-aqua-700 underline dark:text-aqua-300" to="/privacy">privacy policy</Link>.</p></div></section><BigCTA
        title={t('কোন প্যাকেজ আপনার জন্য ঠিক আছে বুঝতে পারছেন না?', 'Not sure which package is right for you?')}
        subtitle={t('আপনার প্রজেক্টের কথা WhatsApp-এ বলুন, আমরা দেখে বলব কোনটা আপনার জন্য সবচেয়ে ভালো।', 'Tell us about your project on WhatsApp and we will tell you which package suits you best.')}
      />
    </>
  );
}
