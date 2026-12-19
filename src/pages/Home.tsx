import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  MessageCircle,
  User,
} from 'lucide-react';
import CountUp from '@/components/CountUp';
import Reveal from '@/components/Reveal';
import { getLenis } from '@/lib/lenis';
import { DEMOS, type Demo } from '@/lib/demos';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

/*
 * Home, visual-first pass 2026-12-19.
 * One headline, one line, two actions in the hero. Proof is shown as
 * big numbers and real screenshots, not paragraphs. Depth lives on
 * the service, work, pricing and blog pages, linked from tiles.
 * Honest segmentation throughout: 2 community projects (ELS MBSTU
 * and Come For Road Child MBSTU), 27 labelled demos, and no
 * commercial client yet. No invented stats.
 */

const pickDemos = (names: string[]): Demo[] =>
  names
    .map((name) => DEMOS.find((d) => d.name === name))
    .filter((d): d is Demo => Boolean(d));

const HERO_DEMOS = pickDemos(['Canvasly', 'Kacchi Adda']);
const WALL_DEMOS = pickDemos([
  'TazaHaat',
  'M/S. Goti Motors',
  'SwadGhar Restaurant',
  'FizzHouse',
  'Artboard',
  'Staynest',
]);

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
      {children}
    </p>
  );
}

function SectionTitle({
  eyebrow,
  title,
  linkTo,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  linkTo?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-3 text-[clamp(30px,4vw,44px)] font-semibold leading-[1.1] tracking-tight text-navy-900 dark:text-white">
            {title}
          </h2>
        </div>
        {linkTo && linkLabel && (
          <Link
            to={linkTo}
            className="group inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-aqua-700 hover:text-aqua-600 dark:text-aqua-300"
          >
            {linkLabel}
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
        )}
      </div>
    </Reveal>
  );
}

function BrowserBar({ label, badge }: { label: string; badge: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-[#E5EFF1] bg-[#F7FAFC] px-4 py-2.5 dark:border-white/10 dark:bg-navy-950/60">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
      </span>
      <span className="ml-1 min-w-0 truncate rounded-full bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#475D65] dark:bg-white/10 dark:text-slate-300">
        {label}
      </span>
      <span className="ml-auto shrink-0 rounded-full bg-navy-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
        {badge}
      </span>
    </div>
  );
}

function DemoCard({ demo, eager = false }: { demo: Demo; eager?: boolean }) {
  const { t } = useLanguage();
  return (
    <a
      href={demo.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(`${demo.name} ডেমো ওয়েবসাইট খুলুন`, `Open the ${demo.name} demo website`)}
      className="group block overflow-hidden rounded-[24px] border border-[#E5EFF1] bg-white shadow-card transition duration-300 hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900 motion-safe:hover:-translate-y-1"
    >
      <span className="relative block overflow-hidden">
        <img
          src={demo.shot}
          alt={t(demo.shotAltBn, demo.shotAltEn)}
          width={1400}
          height={990}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="block aspect-[16/10] w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
          {t('ডেমো', 'Demo')}
        </span>
      </span>
      <span className="flex items-center justify-between gap-2 px-4 py-3">
        <span className="truncate font-semibold text-navy-900 dark:text-white">{demo.name}</span>
        <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-aqua-600 dark:text-aqua-300" />
      </span>
    </a>
  );
}

/* ================= PROOF NUMBERS ================= */

function ProofStrip() {
  const { t, num } = useLanguage();
  const tiles = [
    {
      value: num(2),
      labelBn: 'কমিউনিটি প্রজেক্ট',
      labelEn: 'community projects',
      to: '/community',
    },
    {
      value: num(27),
      labelBn: 'লেবেল করা ডেমো',
      labelEn: 'labelled demos',
      to: '/work',
    },
    {
      value: num(0),
      labelBn: 'বাণিজ্যিক ক্লায়েন্ট, এখনো',
      labelEn: 'commercial clients yet',
      to: undefined,
    },
  ];
  return (
    <section aria-label={t('প্রমাণ সংখ্যায়', 'Proof in numbers')} className="bg-white dark:bg-navy-950">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-px overflow-hidden px-6 py-10 sm:py-12 lg:grid-cols-4 lg:px-8">
        {tiles.map((tile) => {
          const inner = (
            <>
              <span className="font-display block text-[clamp(44px,6vw,64px)] font-semibold leading-none tabular-nums tracking-tight text-navy-900 dark:text-white">
                {tile.value}
              </span>
              <span className="mt-2 block text-sm font-semibold text-[#475D65] dark:text-slate-300">
                {t(tile.labelBn, tile.labelEn)}
              </span>
            </>
          );
          const cls =
            'block rounded-[24px] px-4 py-5 transition hover:bg-[#EEF6F9] dark:hover:bg-white/5 sm:px-6';
          return tile.to ? (
            <Link key={tile.labelEn} to={tile.to} className={cls}>
              {inner}
            </Link>
          ) : (
            <div key={tile.labelEn} className={cls}>
              {inner}
            </div>
          );
        })}
        <div className="block rounded-[24px] px-4 py-5 sm:px-6">
          <span className="font-display block text-[clamp(44px,6vw,64px)] font-semibold leading-none tabular-nums tracking-tight text-aqua-600 dark:text-aqua-300">
            <CountUp end={1316} />
          </span>
          <span className="mt-2 block text-sm font-semibold text-[#475D65] dark:text-slate-300">
            {t('টাঙ্গাইলের ব্যবসা, হাতে যাচাই', 'Tangail businesses, hand-checked')}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ================= WORK, SEGMENTED ================= */

function WorkWall() {
  const { t } = useLanguage();
  const community = [
    {
      name: 'English Language Society of MBSTU',
      short: 'ELS MBSTU',
      href: 'https://elsmbstu.qzz.io/',
      external: true,
    },
    {
      name: 'Come For Road Child MBSTU',
      short: 'CRC MBSTU',
      href: 'https://come-for-road-child-mbstu-de-md-nazmul-hasan-bhuiyan-s-projects.vercel.app/',
      external: false,
    },
  ];
  return (
    <section id="portfolio" className="scroll-mt-24 bg-[#F7FAFC] py-16 dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('কাজ', 'WORK')}
          title={t('আসল আগে। ডেমো লেবেল করা।', 'Real first. Demos labelled.')}
          linkTo="/work"
          linkLabel={t('সব কাজ', 'All work')}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12">
          {community.map((site, i) => {
            const inner = (
              <>
                <span className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                    {t('কমিউনিটি', 'Community')}
                  </span>
                  <ArrowUpRight size={19} aria-hidden="true" className="text-aqua-600 dark:text-aqua-300" />
                </span>
                <span className="font-display mt-6 block text-[clamp(30px,4vw,42px)] font-semibold leading-none tracking-tight text-navy-900 dark:text-white">
                  {site.short}
                </span>
                <span className="mt-2 block font-medium text-[#475D65] dark:text-slate-300">{site.name}</span>
              </>
            );
            const cls =
              'block h-full rounded-[30px] border border-[#E5EFF1] bg-white p-6 shadow-card transition duration-300 hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900 sm:p-8 motion-safe:hover:-translate-y-1';
            return (
              <Reveal key={site.short} delay={i * 100} className="h-full">
                {site.external ? (
                  <a href={site.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link
                    to={site.href}
                    aria-label={t(
                      'Come For Road Child MBSTU কমিউনিটি প্রজেক্ট, কমিউনিটি প্রোগ্রাম দেখুন',
                      'Come For Road Child MBSTU community project, see the demo-labelled site',
                    )}
                    className={cls}
                  >
                    {inner}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WALL_DEMOS.map((demo, i) => (
            <Reveal key={demo.name} delay={(i % 3) * 90} className="h-full">
              <DemoCard demo={demo} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <Link
            to="/work"
            className="group mt-4 flex min-h-[44px] items-center justify-center gap-3 rounded-[30px] bg-navy-900 px-6 py-6 text-center text-white transition hover:bg-navy-800"
          >
            <span className="font-display text-4xl font-semibold tabular-nums">27</span>
            <span className="font-semibold">{t('লেবেল করা ডেমো, সব দেখুন', 'labelled demos, see them all')}</span>
            <ArrowRight size={19} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= SERVICES AS TILES ================= */

const SERVICES = [
  {
    icon: User,
    noBn: '০১',
    noEn: '01',
    titleBn: 'Personal Portfolio',
    titleEn: 'Personal Portfolio',
    chipsBn: ['CV', 'প্রজেক্ট', 'যোগাযোগ'],
    chipsEn: ['CV', 'Projects', 'Contact'],
    to: '/portfolio-website',
    featured: true,
  },
  {
    icon: Briefcase,
    noBn: '০২',
    noEn: '02',
    titleBn: 'Professional Website',
    titleEn: 'Professional Website',
    chipsBn: ['সেবা', 'অভিজ্ঞতা', 'জিজ্ঞাসা'],
    chipsEn: ['Services', 'Experience', 'Enquiry'],
    to: '/services',
    featured: false,
  },
  {
    icon: Building2,
    noBn: '০৩',
    noEn: '03',
    titleBn: 'Business ও Brand',
    titleEn: 'Business and Brand',
    chipsBn: ['ব্র্যান্ড', 'সেবা', 'WhatsApp'],
    chipsEn: ['Brand', 'Services', 'WhatsApp'],
    to: '/business-website',
    featured: false,
  },
] as const;

function Services() {
  const { t, lang } = useLanguage();
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('সেবা', 'SERVICES')}
          title={t('পোর্টফোলিও আগে।', 'Portfolio first.')}
          linkTo="/services"
          linkLabel={t('সব সেবা', 'All services')}
        />
        <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.titleEn} delay={i * 100} className="h-full">
              <Link
                to={s.to}
                className={`group flex h-full min-h-[240px] flex-col rounded-[30px] border p-6 transition duration-300 sm:p-8 motion-safe:hover:-translate-y-1 ${
                  s.featured
                    ? 'border-aqua-400 bg-[#EEF6F9] shadow-lift ring-2 ring-aqua-400/50 dark:bg-aqua-400/10'
                    : 'border-[#E5EFF1] bg-white shadow-card hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900'
                }`}
              >
                <span className="flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-aqua-400 text-navy-950">
                    <s.icon size={26} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-sm font-medium tabular-nums text-aqua-600 dark:text-aqua-300">
                    {t(s.noBn, s.noEn)}
                  </span>
                </span>
                <span className="mt-8 block text-[clamp(24px,2.6vw,30px)] font-semibold leading-tight tracking-tight text-navy-900 dark:text-white">
                  {t(s.titleBn, s.titleEn)}
                </span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {(lang === 'bn' ? s.chipsBn : s.chipsEn).map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[#D7E6EC] bg-white px-3.5 py-1.5 text-sm font-semibold text-navy-900 dark:border-white/15 dark:bg-white/5 dark:text-white"
                    >
                      {chip}
                    </span>
                  ))}
                </span>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold text-aqua-700 dark:text-aqua-300">
                  {t('দেখুন', 'Explore')}
                  <ArrowRight size={17} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PRICING AS BIG NUMBERS ================= */

const PACKAGES = [
  {
    name: 'Essential',
    price: 3999,
    lineBn: 'পোর্টফোলিওর পরিষ্কার ঠিকানা',
    lineEn: 'A clear home for your portfolio',
    pointsBn: ['পরিচয় ও কাজ', 'মোবাইল উপযোগী', 'যোগাযোগ লিংক'],
    pointsEn: ['Intro and work', 'Mobile friendly', 'Contact links'],
    featured: false,
  },
  {
    name: 'Professional',
    price: 6999,
    lineBn: 'বহু পেজ, গুরুত্বের কাজে',
    lineEn: 'Multi-page, for serious work',
    pointsBn: ['একাধিক পেজ', 'সেবা ও প্রজেক্ট', 'জিজ্ঞাসার ফর্ম'],
    pointsEn: ['Multiple pages', 'Services and projects', 'Enquiry form'],
    featured: true,
  },
  {
    name: 'Custom',
    price: 14999,
    lineBn: 'বিশেষ ফিচার, ঠিক করা পরিধি',
    lineEn: 'Advanced features, agreed scope',
    pointsBn: ['E-commerce', 'বিশেষ ফিচার', 'নিজস্ব কাঠামো'],
    pointsEn: ['E-commerce', 'Special features', 'Custom structure'],
    featured: false,
  },
] as const;

function Pricing() {
  const { t, price, lang } = useLanguage();
  return (
    <section id="pricing-preview" className="scroll-mt-24 bg-[#F7FAFC] py-16 dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('প্যাকেজ', 'PRICING')}
          title={t('দাম স্পষ্ট। আগেই।', 'Clear price. Upfront.')}
          linkTo="/pricing"
          linkLabel={t('বিস্তারিত দাম', 'Full pricing')}
        />
        <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-[30px] border bg-white p-6 dark:bg-navy-900 sm:p-8 ${
                  p.featured
                    ? 'border-aqua-400 shadow-lift ring-2 ring-aqua-400/60 lg:-translate-y-2'
                    : 'border-[#E5EFF1] shadow-card dark:border-white/10'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-950">
                    {t('প্রধান প্যাকেজ', 'Featured')}
                  </span>
                )}
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[#475D65] dark:text-slate-300">
                  {p.name}
                </h3>
                <p
                  className={`font-display mt-4 text-[clamp(40px,4.5vw,54px)] font-semibold leading-none tabular-nums tracking-tight ${
                    p.featured ? 'text-aqua-600 dark:text-aqua-300' : 'text-navy-900 dark:text-white'
                  }`}
                >
                  {price(p.price)}
                </p>
                <p className="mt-3 font-medium text-[#475D65] dark:text-slate-300">{t(p.lineBn, p.lineEn)}</p>
                <ul className="mb-8 mt-6 space-y-2.5">
                  {(lang === 'bn' ? p.pointsBn : p.pointsEn).map((point) => (
                    <li key={point} className="flex items-center gap-2.5 font-medium text-navy-900/85 dark:text-slate-200">
                      <Check size={17} aria-hidden="true" className="shrink-0 text-aqua-600 dark:text-aqua-300" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pricing"
                  aria-label={t(`${p.name} প্যাকেজের বিস্তারিত দেখুন`, `See ${p.name} package details`)}
                  className={`mt-auto inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold ${
                    p.featured ? 'btn-aqua' : 'btn-outline'
                  }`}
                >
                  {t('বিস্তারিত', 'Details')}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={140}>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {[
              { bn: 'ডোমেইন আপনার নামে', en: 'Domain in your name', to: '/blog/domain-hosting-ownership' },
              { bn: 'লুকানো খরচ নেই', en: 'No hidden cost', to: '/pricing' },
              { bn: 'পরিধি লিখিতভাবে ঠিক', en: 'Scope agreed in writing', to: '/pricing' },
            ].map((chip) => (
              <Link
                key={chip.en}
                to={chip.to}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700 dark:border-white/15 dark:bg-navy-900 dark:text-white"
              >
                <Check size={15} aria-hidden="true" className="text-aqua-600 dark:text-aqua-300" />
                {t(chip.bn, chip.en)}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PROCESS + GUIDES ================= */

function ProcessAndGuides() {
  const { t } = useLanguage();
  const steps = [
    { noBn: '০১', noEn: '01', bn: 'WhatsApp-এ কথা', en: 'Talk on WhatsApp' },
    { noBn: '০২', noEn: '02', bn: 'ডিজাইন ও পরিধি ঠিক', en: 'Agree design and scope' },
    { noBn: '০৩', noEn: '03', bn: 'তৈরি, দেখা, লাইভ', en: 'Build, review, live' },
  ];
  const guides = [
    { bn: 'পোর্টফোলিওর দাম', en: 'Portfolio website price', to: '/blog/portfolio-website-price-bangladesh' },
    { bn: 'শিক্ষার্থীর পোর্টফোলিও', en: 'Student portfolio guide', to: '/blog/student-portfolio-website' },
    { bn: 'ডোমেইনের মালিকানা', en: 'Domain ownership', to: '/blog/domain-hosting-ownership' },
    { bn: 'সব প্রশ্নোত্তর', en: 'All questions', to: '/faq' },
    { bn: 'সব গাইড', en: 'All guides', to: '/blog' },
  ];
  return (
    <section id="process" className="scroll-mt-24 bg-white py-16 dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('প্রক্রিয়া', 'PROCESS')}
          title={t('অদৃশ্য থেকে দৃশ্যমান।', 'Invisible to visible.')}
        />
        <ol className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.en} delay={i * 100} className="h-full">
              <li className="flex h-full items-center gap-5 rounded-[30px] border border-[#E5EFF1] bg-[#F7FAFC] p-6 dark:border-white/10 dark:bg-navy-900 sm:p-7">
                <span className="font-display flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-aqua-400 text-xl font-semibold tabular-nums text-navy-950">
                  {t(step.noBn, step.noEn)}
                </span>
                <span className="text-xl font-semibold leading-snug text-navy-900 dark:text-white">
                  {t(step.bn, step.en)}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={140}>
          <div className="mt-12 flex flex-wrap items-center gap-2.5">
            <span className="mr-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
              {t('সিদ্ধান্তের আগে পড়ুন', 'READ FIRST')}
            </span>
            {guides.map((guide) => (
              <Link
                key={guide.to}
                to={guide.to}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700 dark:border-white/15 dark:bg-navy-900 dark:text-white"
              >
                {t(guide.bn, guide.en)}
                <ArrowUpRight size={15} aria-hidden="true" className="text-aqua-600 dark:text-aqua-300" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */

export default function Home() {
  const { t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(el, { offset: -84, immediate: reduced });
      } else {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#F7FAFC] pb-14 pt-28 dark:bg-navy-950 md:pb-20 md:pt-36">
        <div
          aria-hidden="true"
          className="hero-mesh pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 88% 0%, rgba(0,180,216,0.16), transparent 65%), radial-gradient(ellipse 40% 35% at 0% 25%, rgba(0,119,182,0.08), transparent 65%)',
          }}
        />
        <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-aqua-700 dark:border-white/15 dark:bg-navy-900 dark:text-aqua-300">
              <span className="h-2 w-2 rounded-full bg-aqua-400" aria-hidden="true" />
              {t('পোর্টফোলিও আগে · Professional Website', 'Portfolio first · Professional websites')}
            </p>
            <h1 className="font-hero mt-7 text-[clamp(44px,11vw,76px)] font-semibold leading-[1.12] tracking-tight">
              <span className="sr-only">
                {t(
                  'সফল Shafol: বাংলাদেশে Personal Portfolio ও Professional Website Design Studio। ',
                  'Shafol: Personal Portfolio and Professional Website Design Studio in Bangladesh. ',
                )}
              </span>
              <span className="block text-navy-900 dark:text-white">তুমি সফল হলে,</span>
              <span className="block text-aqua-600 dark:text-aqua-300">সফল হবে বাংলাদেশ।</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#475D65] dark:text-slate-300">
              {t(
                'Personal Portfolio ও Professional Website, বাংলাদেশ থেকে।',
                'If you succeed, Bangladesh will succeed. Portfolio and professional websites, from Bangladesh.',
              )}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/work"
                className="btn-aqua flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                {t('কাজ দেখুন', 'See the work')}
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <a
                href={waLink(
                  t('আসসালামু আলাইকুম, আমি ওয়েবসাইট নিয়ে কথা বলতে চাই।', 'Hello, I would like to talk about a website.'),
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                <MessageCircle size={19} aria-hidden="true" className="text-aqua-600 dark:text-aqua-300" />
                {t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}
              </a>
            </div>
          </div>

          <Reveal immediate className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-56 w-56 rounded-full border-[28px] border-aqua-400/15"
            />
            <div className="relative">
              <a
                href="https://elsmbstu.qzz.io/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(
                  'English Language Society of MBSTU কমিউনিটি ওয়েবসাইট খুলুন',
                  'Open the English Language Society of MBSTU community website',
                )}
                className="group block overflow-hidden rounded-[30px] border border-[#E5EFF1] bg-white shadow-lift transition duration-300 hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900 md:rounded-[37px] motion-safe:hover:-translate-y-1"
              >
                <BrowserBar label="elsmbstu.qzz.io" badge={t('কমিউনিটি', 'Community')} />
                <span className="block overflow-hidden">
                  <picture>
                    <source media="(max-width: 640px)" srcSet="/els-homepage-mobile.webp" type="image/webp" />
                    <source srcSet="/els-homepage.webp" type="image/webp" />
                    <img
                      src="/els-homepage.webp"
                      srcSet="/els-homepage-mobile.webp 480w, /els-homepage.webp 1400w"
                      sizes="(max-width: 640px) 100vw, 800px"
                      alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                      width={1400}
                      height={990}
                      loading="eager"
                      decoding="async"
                      className="block aspect-[16/10] w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-[1.02]"
                    />
                  </picture>
                </span>
                <span className="flex items-center justify-between gap-3 px-5 py-4">
                  <span className="font-semibold text-navy-900 dark:text-white">
                    English Language Society of MBSTU
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-aqua-600 dark:text-aqua-300" />
                </span>
              </a>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {HERO_DEMOS.map((demo) => (
                  <DemoCard key={demo.name} demo={demo} />
                ))}
              </div>
              <p className="absolute -left-2 top-16 hidden -rotate-3 rounded-full bg-navy-900 px-4 py-2 text-sm font-bold text-white shadow-lift sm:block">
                {t('২৭টি লেবেল করা ডেমো', '27 labelled demos')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <ProofStrip />
      <WorkWall />
      <Services />
      <Pricing />
      <ProcessAndGuides />

      {/* ================= FINAL CTA ================= */}
      <section id="start-project" className="scroll-mt-24 bg-[#F7FAFC] pb-16 dark:bg-navy-950 md:pb-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[37px] border border-[#E5EFF1] bg-[#EEF6F9] px-6 py-14 text-center dark:border-white/10 dark:bg-navy-900 md:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 50% 60% at 50% 0%, rgba(0,180,216,0.18), transparent 70%)',
                }}
              />
              <div className="relative">
                <p className="font-hero text-lg font-semibold text-aqua-700 dark:text-aqua-300">
                  তুমি সফল হলে, সফল হবে বাংলাদেশ।
                </p>
                <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(34px,5vw,56px)] font-semibold leading-[1.1] tracking-tight text-navy-900 dark:text-white">
                  {t('আপনার নাম। আপনার ওয়েবসাইট।', 'Your name. Your website.')}
                </h2>
                <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <a
                    href={waLink(
                      t('আসসালামু আলাইকুম, আমি ওয়েবসাইট নিয়ে কথা বলতে চাই।', 'Hello, I would like to talk about a website.'),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-aqua flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold"
                  >
                    <MessageCircle size={20} aria-hidden="true" />
                    {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                  </a>
                  <Link
                    to="/enquiry"
                    className="btn-outline flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold"
                  >
                    {t('প্রজেক্ট শুরু করুন', 'Start a project')}
                    <ArrowRight size={19} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
