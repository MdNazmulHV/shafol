import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  User,
  ShieldCheck,
  Smartphone,
  Languages,
  Wallet,
  Handshake,
  Gauge,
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
    <p>
      <span className="eyebrow-pill">{children}</span>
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
      <div className="flex flex-wrap items-end justify-between gap-4 pb-4">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="title-accent mt-5 text-[clamp(36px,5vw,58px)] font-semibold leading-[1.05] tracking-tight text-navy-900">
            {title}
          </h2>
        </div>
        {linkTo && linkLabel && (
          <Link
            to={linkTo}
            className="group inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-aqua-700 hover:text-aqua-600"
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
    <div className="flex items-center gap-2 border-b border-[#E5EFF1] bg-[#F7FAFC] px-4 py-2.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
      </span>
      <span className="ml-1 min-w-0 truncate rounded-full bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#475D65]">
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
      className="card-deep shot-rich group block overflow-hidden rounded-[24px] border border-[#D7E6EC] bg-white transition duration-300 hover:border-aqua-400 motion-safe:hover:-translate-y-1.5"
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
        <span className="truncate font-semibold text-navy-900">{demo.name}</span>
        <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-aqua-600" />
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
    <section aria-label={t('প্রমাণ সংখ্যায়', 'Proof in numbers')} className="field-navy">
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-px overflow-hidden px-6 py-10 sm:py-12 lg:grid-cols-4 lg:px-8">
        {tiles.map((tile) => {
          const inner = (
            <>
              <span className="font-display block text-[clamp(52px,7vw,76px)] font-semibold leading-none tabular-nums tracking-tight text-white">
                {tile.value}
              </span>
              <span className="mt-3 block text-sm font-semibold text-aqua-200">
                {t(tile.labelBn, tile.labelEn)}
              </span>
            </>
          );
          const cls =
            'block rounded-[24px] px-4 py-6 transition hover:bg-white/10 sm:px-6';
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
        <div className="block rounded-[24px] px-4 py-6 sm:px-6">
          <span className="font-display block text-[clamp(52px,7vw,76px)] font-semibold leading-none tabular-nums tracking-tight text-aqua-300">
            <CountUp end={1316} />
          </span>
          <span className="mt-3 block text-sm font-semibold text-aqua-200">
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
    <section id="portfolio" className="scroll-mt-24 bg-[#F7FAFC] py-16 md:py-24">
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
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-navy-900">
                    {t('কমিউনিটি', 'Community')}
                  </span>
                  <ArrowUpRight size={22} aria-hidden="true" className="text-white" />
                </span>
                <span className="font-display mt-10 block text-[clamp(40px,5vw,58px)] font-semibold leading-none tracking-tight text-white">
                  {site.short}
                </span>
                <span className="mt-3 block font-medium text-white/85">{site.name}</span>
              </>
            );
            const cls =
              'card-deep relative block h-full overflow-hidden rounded-[30px] p-6 transition duration-300 sm:p-8 motion-safe:hover:-translate-y-1.5 ' +
              (i === 0 ? 'field-aqua' : 'field-navy');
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
            className="field-aqua group mt-4 flex min-h-[44px] items-center justify-center gap-3 rounded-[30px] px-6 py-7 text-center text-white transition motion-safe:hover:-translate-y-0.5"
          >
            <span className="font-display text-5xl font-semibold tabular-nums">27</span>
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
    <section id="services" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('সেবা', 'SERVICES')}
          title={t('সবকিছু, এক ঠিকানায়।', 'Everything online, one address.')}
          linkTo="/services"
          linkLabel={t('সব সেবা', 'All services')}
        />
        <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.titleEn} delay={i * 100} className="h-full">
              <Link
                to={s.to}
                className={`card-deep group relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-[30px] border p-6 transition duration-300 sm:p-8 motion-safe:hover:-translate-y-1.5 ${
                  s.featured
                    ? 'field-aqua border-transparent'
                    : 'border-[#D7E6EC] bg-white hover:border-aqua-400'
                }`}
              >
                <span className="flex items-start justify-between">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-[18px] ${s.featured ? 'bg-white text-aqua-700' : 'bg-aqua-400 text-navy-950'}`}>
                    <s.icon size={26} aria-hidden="true" />
                  </span>
                  <span aria-hidden="true" className={`font-display text-[64px] font-semibold leading-none tabular-nums ${s.featured ? 'text-white/35' : 'text-aqua-400/30'}`}>
                    {t(s.noBn, s.noEn)}
                  </span>
                </span>
                <span className={`mt-8 block text-[clamp(26px,2.8vw,34px)] font-semibold leading-tight tracking-tight ${s.featured ? 'text-white' : 'text-navy-900'}`}>
                  {t(s.titleBn, s.titleEn)}
                </span>
                <span className="mt-5 flex flex-wrap gap-2">
                  {(lang === 'bn' ? s.chipsBn : s.chipsEn).map((chip) => (
                    <span
                      key={chip}
                      className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${s.featured ? 'bg-white/20 text-white' : 'border border-[#D7E6EC] bg-[#F7FAFC] text-navy-900'}`}
                    >
                      {chip}
                    </span>
                  ))}
                </span>
                <span className={`mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold ${s.featured ? 'text-white' : 'text-aqua-700'}`}>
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
    price: 9999,
    lineBn: 'পোর্টফোলিওর পরিষ্কার ঠিকানা',
    lineEn: 'A clear home for your portfolio',
    pointsBn: ['পরিচয় ও কাজ', 'মোবাইল উপযোগী', 'যোগাযোগ লিংক'],
    pointsEn: ['Intro and work', 'Mobile friendly', 'Contact links'],
    featured: false,
  },
  {
    name: 'Professional',
    price: 14999,
    lineBn: 'বহু পেজ, গুরুত্বের কাজে',
    lineEn: 'Multi-page, for serious work',
    pointsBn: ['একাধিক পেজ', 'সেবা ও প্রজেক্ট', 'জিজ্ঞাসার ফর্ম'],
    pointsEn: ['Multiple pages', 'Services and projects', 'Enquiry form'],
    featured: true,
  },
  {
    name: 'Custom',
    price: 24999,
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
    <section id="pricing-preview" className="scroll-mt-24 bg-[#F7FAFC] py-16 md:py-24">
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
                className={`card-deep relative flex h-full flex-col rounded-[30px] border p-6 sm:p-8 ${
                  p.featured
                    ? 'field-navy border-transparent lg:-translate-y-3'
                    : 'border-[#D7E6EC] bg-white'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-950">
                    {t('প্রধান প্যাকেজ', 'Featured')}
                  </span>
                )}
                <h3 className={`font-mono text-xs font-medium uppercase tracking-[0.08em] ${p.featured ? 'text-aqua-300' : 'text-[#475D65]'}`}>
                  {p.name}
                </h3>
                <p
                  className={`font-display mt-4 text-[clamp(44px,5vw,60px)] font-semibold leading-none tabular-nums tracking-tight ${
                    p.featured ? 'text-aqua-300' : 'text-navy-900'
                  }`}
                >
                  {price(p.price)}
                </p>
                <p className={`mt-3 font-medium ${p.featured ? 'text-white/85' : 'text-[#475D65]'}`}>{t(p.lineBn, p.lineEn)}</p>
                <ul className="mb-8 mt-6 space-y-2.5">
                  {(lang === 'bn' ? p.pointsBn : p.pointsEn).map((point) => (
                    <li key={point} className={`flex items-center gap-2.5 font-medium ${p.featured ? 'text-white/90' : 'text-navy-900/85'}`}>
                      <Check size={17} aria-hidden="true" className={`shrink-0 ${p.featured ? 'text-aqua-300' : 'text-aqua-600'}`} />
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700"
              >
                <Check size={15} aria-hidden="true" className="text-aqua-600" />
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
    <section id="process" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('প্রক্রিয়া', 'PROCESS')}
          title={t('অদৃশ্য থেকে দৃশ্যমান।', 'Invisible to visible.')}
        />
        <ol className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.en} delay={i * 100} className="h-full">
              <li className="card-deep flex h-full items-center gap-5 rounded-[30px] border border-[#D7E6EC] bg-white p-6 sm:p-7">
                <span className="disc-aqua font-display flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full text-2xl font-semibold tabular-nums text-white">
                  {t(step.noBn, step.noEn)}
                </span>
                <span className="text-xl font-semibold leading-snug text-navy-900">
                  {t(step.bn, step.en)}
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={140}>
          <div className="mt-12 flex flex-wrap items-center gap-2.5">
            <span className="mr-2 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600">
              {t('সিদ্ধান্তের আগে পড়ুন', 'READ FIRST')}
            </span>
            {guides.map((guide) => (
              <Link
                key={guide.to}
                to={guide.to}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700"
              >
                {t(guide.bn, guide.en)}
                <ArrowUpRight size={15} aria-hidden="true" className="text-aqua-600" />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= TRUST, HONEST ================= */

function TrustHonest() {
  const { t, num } = useLanguage();
  return (
    <section id="trust" className="scroll-mt-24 bg-[#F7FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('বিশ্বাস', 'TRUST')}
          title={t('যা আছে, তাই দেখাই।', 'What exists, we show.')}
          linkTo="/community"
          linkLabel={t('কমিউনিটি প্রোগ্রাম', 'Community program')}
        />
        <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3">
          <Reveal className="h-full">
            <article className="card-deep flex h-full flex-col rounded-[30px] border border-[#D7E6EC] bg-white p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600">
                {t('কমিউনিটি ক্লায়েন্ট', 'COMMUNITY CLIENTS')}
              </p>
              <p className="font-display mt-4 text-[clamp(44px,5vw,60px)] font-semibold leading-none tabular-nums text-navy-900">
                {num(2)}
              </p>
              <ul className="mt-5 space-y-2.5 font-medium text-navy-900/85">
                <li className="flex items-center gap-2.5">
                  <Check size={17} aria-hidden="true" className="shrink-0 text-aqua-600" />
                  English Language Society of MBSTU
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={17} aria-hidden="true" className="shrink-0 text-aqua-600" />
                  Come For Road Child MBSTU
                </li>
              </ul>
              <p className="mt-auto pt-6 text-sm font-medium text-[#475D65]">
                {t('বাণিজ্যিক ক্লায়েন্ট এখনো নেই, সেটাও স্পষ্ট।', 'No commercial client yet, stated plainly.')}
              </p>
            </article>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <article className="field-navy card-deep flex h-full flex-col rounded-[30px] p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-300">
                {t('মতামত', 'TESTIMONIALS')}
              </p>
              <p className="font-display mt-4 text-[clamp(30px,3.4vw,40px)] font-semibold leading-tight text-white">
                {t('এখনো কোনো বানানো মতামত নেই।', 'No invented testimonial. Ever.')}
              </p>
              <p className="mt-4 font-medium leading-relaxed text-white/85">
                {t(
                  'প্রথম বাণিজ্যিক ক্লায়েন্টের আসল কথাই এখানে আসবে, তার নাম ও অনুমতি সহ।',
                  'The first commercial client will speak here, with name and permission.',
                )}
              </p>
              <Link
                to="/enquiry"
                className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-6 font-semibold text-aqua-300 hover:text-aqua-200"
              >
                {t('প্রথম ক্লায়েন্ট হোন', 'Become the first client')}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </article>
          </Reveal>

          <Reveal delay={200} className="h-full">
            <article className="card-deep flex h-full flex-col rounded-[30px] border border-[#D7E6EC] bg-white p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600">
                {t('Google রিভিউ', 'GOOGLE REVIEWS')}
              </p>
              <p className="mt-4 flex items-end gap-3">
                <span className="font-display text-[clamp(44px,5vw,60px)] font-semibold leading-none tabular-nums text-navy-900">
                  {num(0)}
                </span>
                <span className="flex pb-2 text-aqua-400" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={20} />
                  ))}
                </span>
              </p>
              <p className="mt-4 font-medium leading-relaxed text-[#475D65]">
                {t(
                  'এখনো কোনো Google রিভিউ নেই। ভুয়া রিভিউ আমরা বসাই না, কিনিও না।',
                  'No Google review yet. We do not plant or buy fake reviews.',
                )}
              </p>
              <a
                href="https://g.page/r/CadKCWMQv6xLEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-6 font-semibold text-aqua-700 hover:text-aqua-600"
              >
                {t('Google প্রোফাইল দেখুন', 'See the Google profile')}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </article>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-semibold text-navy-900">
              <MapPin size={15} aria-hidden="true" className="text-aqua-600" />
              {t('টাঙ্গাইল, বাংলাদেশ', 'Tangail, Bangladesh')}
            </span>
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-semibold text-navy-900">
              <Clock size={15} aria-hidden="true" className="text-aqua-600" />
              {t('প্রতিদিন সকাল ৯টা থেকে বিকেল ৫টা', 'Every day, 9 AM to 5 PM')}
            </span>
            <a
              href={waLink(
                t('আসসালামু আলাইকুম, আমি ওয়েবসাইট নিয়ে কথা বলতে চাই।', 'Hello, I would like to talk about a website.'),
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              <MessageCircle size={15} aria-hidden="true" />
              {t('WhatsApp-এ যোগাযোগ', 'Contact on WhatsApp')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


/* ================= NOTIONHIVE PATTERN, SHAFOL HONEST ================= */

function SelectedWorks() {
  const { t } = useLanguage();
  const cards=[
    {tagBn:'কমিউনিটি, লাইভ',tagEn:'Community, live',title:'ELS MBSTU',resultBn:'আসল ওয়েবসাইট, এখন লাইভ',resultEn:'Real website, live now',href:'https://elsmbstu.qzz.io/',ext:true},
    {tagBn:'কমিউনিটি, ডেমো লেবেল',tagEn:'Community, demo labelled',title:'CRC MBSTU',resultBn:'২৭৬ ছবির আর্কাইভ সহ ডেমো',resultEn:'Demo with 276 photo archive',href:'https://come-for-road-child-mbstu-de-md-nazmul-hasan-bhuiyan-s-projects.vercel.app/',ext:true},
    {tagBn:'ডেমো, লেবেল করা',tagEn:'Demos, labelled',title:'27 Demos',resultBn:'ক্লায়েন্ট কাজ বলে চালানো হয় না',resultEn:'Never passed off as client work',href:'/work',ext:false},
  ];
  return (
    <section className="bg-white py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <SectionTitle eyebrow={t('নির্বাচিত কাজ','SELECTED WORKS')} title={t('ফলাফল, সৎভাবে।','Results, honestly.')} linkTo="/work" linkLabel={t('সব কাজ','All work')} />
      <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3">
        {cards.map((c,i)=>(<Reveal key={c.title} delay={i*100} className="h-full">
          {c.ext ? <a href={c.href} target="_blank" rel="noopener noreferrer" className="card-deep block h-full rounded-[30px] border border-[#D7E6EC] bg-[#F7FAFC] p-6 transition hover:border-aqua-400 motion-safe:hover:-translate-y-1.5 sm:p-8">
            <span className="rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">{t(c.tagBn,c.tagEn)}</span>
            <span className="font-display mt-8 block text-4xl font-semibold text-navy-900">{c.title}</span>
            <span className="mt-3 block font-medium text-[#475D65]">{t(c.resultBn,c.resultEn)}</span>
          </a> : <Link to={c.href} className="card-deep block h-full rounded-[30px] border border-[#D7E6EC] bg-[#F7FAFC] p-6 transition hover:border-aqua-400 motion-safe:hover:-translate-y-1.5 sm:p-8">
            <span className="rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">{t(c.tagBn,c.tagEn)}</span>
            <span className="font-display mt-8 block text-4xl font-semibold text-navy-900">{c.title}</span>
            <span className="mt-3 block font-medium text-[#475D65]">{t(c.resultBn,c.resultEn)}</span>
          </Link>}
        </Reveal>))}
      </div>
    </div></section>
  );
}

function Advantage() {
  const { t } = useLanguage();
  const tiles=[
    {icon:Wallet,bn:'দাম আগেই স্পষ্ট',en:'Clear price upfront'},
    {icon:Languages,bn:'বাংলা ও English',en:'Bangla and English'},
    {icon:Smartphone,bn:'মোবাইল আগে',en:'Mobile first'},
    {icon:ShieldCheck,bn:'ডোমেইন আপনার নামে',en:'Domain in your name'},
    {icon:Gauge,bn:'দ্রুত লোড',en:'Fast loading'},
    {icon:Handshake,bn:'সৎ প্রমাণ, বানানো নয়',en:'Honest proof, never invented'},
  ];
  return (
    <section className="bg-[#F7FAFC] py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <SectionTitle eyebrow={t('সফল সুবিধা','THE SHAFOL ADVANTAGE')} title={t('কেন সফল?','Why Shafol?')} />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
        {tiles.map((tile,i)=>(<Reveal key={tile.en} delay={(i%3)*90} className="h-full">
          <div className="card-deep flex h-full items-center gap-4 rounded-[24px] border border-[#D7E6EC] bg-white p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-aqua-400 text-navy-950"><tile.icon size={24} aria-hidden="true" /></span>
            <span className="text-lg font-semibold text-navy-900">{t(tile.bn,tile.en)}</span>
          </div>
        </Reveal>))}
      </div>
    </div></section>
  );
}

function WhoWeHelp() {
  const { t } = useLanguage();
  const groups=[
    {bn:'শিক্ষার্থী ও চাকরিপ্রার্থী',en:'Students and job seekers',to:'/portfolio-website'},
    {bn:'ফ্রিল্যান্সার ও পেশাজীবী',en:'Freelancers and professionals',to:'/services'},
    {bn:'ব্যবসা ও ব্র্যান্ড',en:'Businesses and brands',to:'/business-website'},
    {bn:'ক্লাব ও সংগঠন',en:'Clubs and organisations',to:'/community'},
  ];
  return (
    <section className="bg-white py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <SectionTitle eyebrow={t('কার জন্য','WHO WE HELP')} title={t('আপনার কাজ, আপনার ঠিকানা।','Your work, your address.')} />
      <div className="mt-10 flex flex-wrap gap-3 md:mt-12">
        {groups.map((g)=>(<Link key={g.en} to={g.to} className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-6 py-3 text-lg font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700">{t(g.bn,g.en)}<ArrowUpRight size={18} aria-hidden="true" className="text-aqua-600" /></Link>))}
      </div>
    </div></section>
  );
}

function FaqPreview() {
  const { t } = useLanguage();
  const faqs=[
    {qBn:'দাম কত?',qEn:'How much does it cost?',aBn:'Essential ৳৯,৯৯৯, Professional ৳১৪,৯৯৯, Custom ৳২৪,৯৯৯। ডোমেইন ও হোস্টিং আপনার নামে আলাদা।',aEn:'Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999. Domain and hosting stay separate in your name.'},
    {qBn:'কত দিন লাগবে?',qEn:'How long does it take?',aBn:'পরিধি, কনটেন্ট ও অগ্রিম ঠিক হলে ৭ দিনে প্রথম খসড়া।',aEn:'First draft within 7 days after scope, content and advance are final.'},
    {qBn:'পেমেন্ট কীভাবে?',qEn:'How does payment work?',aBn:'কাজ শুরুর আগে ৫০%, শেষে ৫০%।',aEn:'50% before work starts, 50% after completion.'},
  ];
  return (
    <section className="bg-[#F7FAFC] py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <SectionTitle eyebrow={t('প্রশ্নোত্তর','FAQ')} title={t('সাধারণ প্রশ্ন।','Common questions.')} linkTo="/faq" linkLabel={t('সব প্রশ্ন','All questions')} />
      <div className="mt-10 grid gap-4 md:mt-12">
        {faqs.map((f)=>(<details key={f.qEn} className="card-deep rounded-[24px] border border-[#D7E6EC] bg-white p-6">
          <summary className="cursor-pointer text-lg font-semibold text-navy-900">{t(f.qBn,f.qEn)}</summary>
          <p className="mt-3 font-medium leading-relaxed text-[#475D65]">{t(f.aBn,f.aEn)}</p>
        </details>))}
      </div>
    </div></section>
  );
}

function TalkExpert() {
  const { t } = useLanguage();
  const choices=[
    {label:'Essential · Tk 9,999',to:'/enquiry?package=essential'},
    {label:'Professional · Tk 14,999',to:'/enquiry?package=professional'},
    {label:'Custom · Tk 24,999',to:'/enquiry?package=custom'},
    {labelBn:'বাজেট এখনো ঠিক নয়',labelEn:'Budget not decided yet',to:'/enquiry'},
  ];
  return (
    <section className="bg-white py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <Reveal><div className="field-navy frame-lift rounded-[37px] px-6 py-12 md:px-12 md:py-16">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-300">{t('বিশেষজ্ঞের সঙ্গে কথা','TALK TO AN EXPERT')}</p>
        <h2 className="mt-4 max-w-2xl text-[clamp(34px,5vw,54px)] font-semibold leading-tight text-white">{t('বাজেট বেছে নিন, কথা শুরু হোক।','Pick a budget, start the talk.')}</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {choices.map((c)=>(<Link key={c.to} to={c.to} className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-navy-900 transition hover:bg-aqua-300">{'label' in c ? c.label : t(c.labelBn!,c.labelEn!)}<ArrowRight size={17} aria-hidden="true" /></Link>))}
        </div>
      </div></Reveal>
    </div></section>
  );
}

function LatestBlog() {
  const { t } = useLanguage();
  const posts=[
    {slug:'bangla-voice-search-website-optimization',title:'Bangla Voice Search Website Optimization'},
    {slug:'garment-buying-house-website-bangladesh-trust-checklist',title:'Garment Buying House Website in Bangladesh: A Trust Checklist'},
    {slug:'ecommerce-website-bkash-nagad-bangladesh',title:'Ecommerce Website with bKash and Nagad in Bangladesh'},
  ];
  return (
    <section className="bg-[#F7FAFC] py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
      <SectionTitle eyebrow={t('সর্বশেষ গাইড','LATEST GUIDES')} title={t('সিদ্ধান্তের আগে পড়ুন।','Read before you decide.')} linkTo="/blog" linkLabel={t('সব গাইড','All guides')} />
      <div className="mt-10 grid gap-4 md:mt-12 lg:grid-cols-3">
        {posts.map((post,i)=>(<Reveal key={post.slug} delay={i*100} className="h-full">
          <Link to={'/blog/'+post.slug} className="card-deep flex h-full flex-col rounded-[30px] border border-[#D7E6EC] bg-white p-6 transition hover:border-aqua-400 motion-safe:hover:-translate-y-1.5 sm:p-8">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600">Shafol Guide</span>
            <span className="mt-4 text-xl font-semibold leading-snug text-navy-900">{post.title}</span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-semibold text-aqua-700">{t('পড়ুন','Read guide')}<ArrowRight size={17} aria-hidden="true" /></span>
          </Link>
        </Reveal>))}
      </div>
    </div></section>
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
      <section className="field-mesh relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
        <div
          aria-hidden="true"
          className="hero-mesh pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 88% 0%, rgba(0,180,216,0.16), transparent 65%), radial-gradient(ellipse 40% 35% at 0% 25%, rgba(0,119,182,0.08), transparent 65%)',
          }}
        />
        <span aria-hidden="true" className="ghost-word -top-6 left-0 text-[26vw] lg:text-[19rem]">সফল</span>
        <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-aqua-700">
              <span className="h-2 w-2 rounded-full bg-aqua-400" aria-hidden="true" />
              {t('আপনার Digital Business Solution', 'Your Digital Business Solution')}
            </p>
            <h1 className="font-hero mt-7 text-[clamp(50px,12vw,88px)] font-semibold leading-[1.1] tracking-tight">
              <span className="sr-only">
                {t(
                  'সফল Shafol: বাংলাদেশে আপনার Digital Business Solution। ',
                  'Shafol: Your Digital Business Solution in Bangladesh. ',
                )}
              </span>
              <span className="block text-navy-900">তুমি সফল হলে,</span>
              <span className="block text-aqua-600">সফল হবে বাংলাদেশ।</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#475D65]">
              {t(
                'আপনার ব্যবসা অনলাইনে তুলে দিই শুরু থেকে। Facebook, Google, LinkedIn, website, content, বিক্রির system, সব এক জায়গা থেকে।',
                'We build your business online from zero. Facebook, Google, LinkedIn, website, content, sales system. One team, one address.',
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
                <MessageCircle size={19} aria-hidden="true" className="text-aqua-600" />
                {t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full bg-navy-900 px-4 py-2 text-sm font-bold text-white">{t('২টি কমিউনিটি প্রজেক্ট', '2 community projects')}</span>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy-900 ring-1 ring-[#D7E6EC]">{t('২৭টি লেবেল করা ডেমো', '27 labelled demos')}</span>
              <span className="rounded-full bg-aqua-400 px-4 py-2 text-sm font-bold text-navy-950">{t('৳৯,৯৯৯ থেকে শুরু', 'From Tk 9,999')}</span>
            </div>
          </div>

          <Reveal immediate className="relative lg:col-span-7">
            <div aria-hidden="true" className="disc-aqua absolute -right-14 -top-14 h-72 w-72 rounded-full opacity-90" />
            <div aria-hidden="true" className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full border-[22px] border-aqua-400/25" />
            <div className="relative">
              <a
                href="https://elsmbstu.qzz.io/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(
                  'English Language Society of MBSTU কমিউনিটি ওয়েবসাইট খুলুন',
                  'Open the English Language Society of MBSTU community website',
                )}
                className="frame-lift shot-rich group block overflow-hidden rounded-[30px] border border-white bg-white transition duration-300 md:rounded-[37px] motion-safe:hover:-translate-y-1"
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
                  <span className="font-semibold text-navy-900">
                    English Language Society of MBSTU
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-aqua-600" />
                </span>
              </a>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {HERO_DEMOS.map((demo) => (
                  <DemoCard key={demo.name} demo={demo} />
                ))}
              </div>
              <p className="float-slow absolute -left-2 top-16 hidden rounded-full bg-navy-900 px-4 py-2 text-sm font-bold text-white shadow-lift sm:block" style={{ '--tilt': '-3deg' } as React.CSSProperties}>
                {t('২৭টি লেবেল করা ডেমো', '27 labelled demos')}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="ticker overflow-hidden bg-navy-900 py-4" aria-hidden="true">
        <div className="ticker-track flex w-max items-center gap-8 whitespace-nowrap pr-8">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex items-center gap-8">
              {['Personal Portfolio', 'Professional Website', 'Business and Brand', 'বাংলা ও English', 'Tangail, Bangladesh', 'তুমি সফল হলে, সফল হবে বাংলাদেশ'].map((word) => (
                <span key={word} className="flex items-center gap-8 text-lg font-semibold text-white">
                  {word}
                  <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

            <section className="bg-white py-16 md:py-24"><div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle eyebrow={t('দুই পথ','TWO ENGINES')} title={t('দুইভাবে সফল আপনার সাথে বানায়।','Two ways Shafol builds with you.')} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="field-aqua rounded-[30px] p-8 text-white"><p className="font-mono text-xs font-bold uppercase tracking-widest">Shafol Studio</p><h3 className="mt-3 text-3xl font-bold">{t('Cash engine, paid service','Cash engine, paid service')}</h3><p className="mt-3 text-white/90">{t('চলমান ব্যবসার জন্য paid digital solution: profile, Page, Google, website, এক মাসের content idea, WhatsApp order system। দাম আগে থেকে স্পষ্ট, 9,999 BDT থেকে।','Paid digital solution for existing business: profile, Page, Google, website, one month content ideas, WhatsApp order system. Price clear upfront, from Tk 9,999.')}</p><Link to="/pricing" className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-white px-6 py-3 font-bold text-navy-900">{t('প্যাকেজ দেখুন','See packages')}</Link></article>
          <article className="field-navy rounded-[30px] p-8 text-white"><p className="font-mono text-xs font-bold uppercase tracking-widest">Shafol Ventures</p><h3 className="mt-3 text-3xl font-bold">{t('Partner engine, নির্বাচিত startup','Partner engine, selected startups')}</h3><p className="mt-3 text-white/90">{t('নির্বাচিত startup পায় পুরো digital build ও growth support। লিখিত চুক্তিতে Shafol নেয় 10-15% share। Founder চালায় operations, Shafol বানায় online system। Scorecard দিয়ে বাছাই, সবাই না।','Selected startups get full digital build and growth support. Shafol takes 10-15% share by written agreement. Founders run operations, Shafol builds the online system. Selection by scorecard, not everyone.')}</p><Link to="/ventures" className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-aqua-400 px-6 py-3 font-bold text-navy-950">{t('Partner হিসেবে আবেদন','Apply as partner')}</Link></article>
        </div>
        <p className="mt-6 text-[#475D65]">{t('Equity client কাজের payment এর বিকল্প না। দুই engine, দুই স্পষ্ট deal।','Equity does not replace payment for client work. Two engines, two clear deals.')}</p>
      </div></section>
      <ProofStrip />
      <WorkWall />
      <Services />
      <Pricing />
      <ProcessAndGuides />
      <TrustHonest />
      <SelectedWorks />
      <Advantage />
      <WhoWeHelp />
      <FaqPreview />
      <TalkExpert />
      <LatestBlog />

      {/* ================= FINAL CTA ================= */}
      <section id="start-project" className="scroll-mt-24 bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <Reveal>
            <div className="field-aqua frame-lift relative overflow-hidden rounded-[37px] px-6 py-14 text-center md:py-20">
              <span aria-hidden="true" className="ghost-word -bottom-10 left-1/2 -translate-x-1/2 text-[9rem] md:text-[13rem]" style={{ WebkitTextStrokeColor: 'rgba(255,255,255,0.35)' }}>সফল</span>
              <div className="relative">
                <p className="font-hero text-lg font-semibold text-white">
                  তুমি সফল হলে, সফল হবে বাংলাদেশ।
                </p>
                <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(38px,6vw,64px)] font-semibold leading-[1.08] tracking-tight text-white">
                  {t('আপনার নাম। আপনার ওয়েবসাইট।', 'Your name. Your website.')}
                </h2>
                <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <a
                    href={waLink(
                      t('আসসালামু আলাইকুম, আমি ওয়েবসাইট নিয়ে কথা বলতে চাই।', 'Hello, I would like to talk about a website.'),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-navy-900 px-8 py-4 text-base font-semibold text-white transition hover:bg-navy-800"
                  >
                    <MessageCircle size={20} aria-hidden="true" />
                    {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                  </a>
                  <Link
                    to="/enquiry"
                    className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-navy-900 transition hover:bg-[#EEF6F9]"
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
