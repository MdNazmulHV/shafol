import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Globe2,
  Handshake,
  Layers3,
  Linkedin,
  MapPin,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import { getLenis } from '@/lib/lenis';
import { DEMOS, type Demo } from '@/lib/demos';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

/*
 * Homepage rebuild, Studio Infinity direction, 2026-12-23.
 * One dominant idea: invisible to visible. Bengali headline is the
 * image, one saturated aqua disc carries the system card, proof is
 * drawn as large honest numbers, and the first action is a meeting.
 * Facts lock: Community 2, Demo 27, Commercial 0, goal 50.
 * Setup Tk 9,999 / 14,999 featured / 24,999. Care from Tk 2,999.
 * Exact package scope is agreed in writing before work starts.
 */

const pickDemos = (names: string[]): Demo[] =>
  names
    .map((name) => DEMOS.find((demo) => demo.name === name))
    .filter((demo): demo is Demo => Boolean(demo));

const WORK_DEMOS = pickDemos(['Kacchi Adda', 'Canvasly']);

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] ${
        light ? 'bg-white/12 text-aqua-200 ring-1 ring-white/20' : 'bg-navy-900 text-white'
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-aqua-400" aria-hidden="true" />
      {children}
    </p>
  );
}

function SectionTitle({
  eyebrow,
  title,
  body,
  linkTo,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  linkTo?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-6 text-[clamp(36px,5vw,58px)] font-semibold leading-[1.04] tracking-tight text-navy-900">
            {title}
          </h2>
          {body && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#475D65]">{body}</p>}
        </div>
        {linkTo && linkLabel && (
          <Link
            to={linkTo}
            className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D7E6EC] bg-white px-5 py-3 font-semibold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700"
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

function DemoCard({ demo }: { demo: Demo }) {
  const { t } = useLanguage();
  return (
    <a
      href={demo.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t(`${demo.name} ডেমো ওয়েবসাইট খুলুন`, `Open the ${demo.name} demo website`)}
      className="card-deep group block h-full overflow-hidden rounded-[30px] border border-[#D7E6EC] bg-white transition duration-300 hover:border-aqua-400 motion-safe:hover:-translate-y-1.5"
    >
      <span className="relative block overflow-hidden">
        <img
          src={demo.shot}
          alt={t(demo.shotAltBn, demo.shotAltEn)}
          width={1400}
          height={990}
          loading="lazy"
          decoding="async"
          className="block aspect-[16/10] w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-navy-900 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
          {t('ডেমো', 'Demo')}
        </span>
      </span>
      <span className="flex items-center justify-between gap-3 px-6 py-5">
        <span>
          <span className="block text-xl font-semibold text-navy-900">{demo.name}</span>
          <span className="mt-1 block text-sm font-medium text-[#475D65]">
            {t('ডেমো ওয়েবসাইট, লেবেল করা', 'Demo website, clearly labelled')}
          </span>
        </span>
        <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-aqua-600" />
      </span>
    </a>
  );
}

function HeroSystemCard() {
  const { t, price } = useLanguage();
  const rows = [
    { icon: Sparkles, bn: 'পরিচয় ও বার্তা', en: 'Identity and message' },
    { icon: Store, bn: 'Facebook উপস্থিতি', en: 'Facebook presence' },
    { icon: Search, bn: 'Google প্রোফাইল', en: 'Google profile' },
    { icon: Linkedin, bn: 'LinkedIn উপস্থিতি', en: 'LinkedIn presence' },
    { icon: MonitorSmartphone, bn: 'Website, নিজের ঠিকানা', en: 'Website, your own address' },
    { icon: Megaphone, bn: 'Content system', en: 'Content system' },
    { icon: MessageCircle, bn: 'WhatsApp বিক্রির পথ', en: 'WhatsApp sales path' },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
      <div
        aria-hidden="true"
        className="mnc-disc disc-aqua absolute -right-10 -top-16 h-[330px] w-[330px] rounded-full sm:-right-16 sm:h-[430px] sm:w-[430px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full border-[24px] border-aqua-400/20"
      />
      <div className="frame-lift relative overflow-hidden rounded-[37px] border border-white bg-white">
        <div className="flex items-center justify-between gap-4 bg-navy-900 px-6 py-5 text-white sm:px-8">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-aqua-300">
              SHAFOL SYSTEM
            </p>
            <p className="mt-1 text-xl font-semibold">
              {t('এক ব্যবসা, এক system', 'One business, one system')}
            </p>
            <p className="mt-1 text-sm font-medium text-white/70">
              {t('Package অনুযায়ী scope লিখিতভাবে ঠিক হয়', 'Scope by package, agreed in writing')}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/65">
              {t('শুরু', 'From')}
            </p>
            <p className="font-display text-2xl font-semibold tabular-nums text-aqua-300">
              {price(9999)}
            </p>
          </div>
        </div>

        <ul className="divide-y divide-[#EAF2F5] px-6 sm:px-8">
          {rows.map((row) => (
            <li key={row.en} className="flex min-h-[54px] items-center gap-4 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3F2F8] text-aqua-700">
                <row.icon size={19} aria-hidden="true" />
              </span>
              <span className="font-semibold text-navy-900">{t(row.bn, row.en)}</span>
              <ArrowRight size={18} aria-hidden="true" className="ml-auto shrink-0 text-aqua-600" />
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-3 divide-x divide-[#EAF2F5] border-t border-[#EAF2F5] bg-[#F7FAFC] text-center">
          {[
            { bn: 'Package অনুযায়ী scope', en: 'Scope by package' },
            { bn: '৫০% / ৫০%', en: '50% / 50%' },
            { bn: 'Monthly care', en: 'Monthly care' },
          ].map((item) => (
            <p key={item.en} className="px-2 py-4 text-sm font-bold text-navy-900">
              {t(item.bn, item.en)}
            </p>
          ))}
        </div>
      </div>

      <a
        href="https://elsmbstu.qzz.io/"
        target="_blank"
        rel="noopener noreferrer"
        className="relative mx-auto mt-4 flex w-[calc(100%-2rem)] items-center justify-between gap-3 rounded-full bg-navy-900 px-5 py-3.5 text-sm font-bold text-white shadow-lift transition hover:bg-navy-800"
      >
        <span>{t('Community build live: ELS MBSTU', 'Community build live: ELS MBSTU')}</span>
        <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-aqua-300" />
      </a>
    </div>
  );
}

function ProofStrip() {
  const { t, num } = useLanguage();
  const tiles = [
    {
      value: 2,
      labelBn: 'Community build',
      labelEn: 'Community builds',
      noteBn: 'Live, community label সহ',
      noteEn: 'Live and labelled community',
      to: '/community',
    },
    {
      value: 27,
      labelBn: 'Demo build',
      labelEn: 'Demo builds',
      noteBn: 'কাল্পনিক নাম, DEMO চিহ্ন',
      noteEn: 'Fictional names, marked DEMO',
      to: '/work',
    },
    {
      value: 0,
      labelBn: 'Commercial client',
      labelEn: 'Commercial clients',
      noteBn: 'আজ পর্যন্ত, বানিয়ে বলি না',
      noteEn: 'Today. We will not invent one',
    },
    {
      value: 50,
      labelBn: 'ব্যবসাকে সাহায্য করার লক্ষ্য',
      labelEn: 'Businesses to help',
      noteBn: 'প্রথম বছরের লক্ষ্য',
      noteEn: 'Year one goal',
      to: '/ventures',
    },
  ];

  return (
    <section aria-label={t('সৎ সংখ্যা', 'Honest numbers')} className="bg-white pb-16 pt-2 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[37px] border border-[#D7E6EC] bg-[#F7FAFC]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7E6EC] px-6 py-5 sm:px-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-aqua-700">
                {t('সৎ সংখ্যা', 'Honest numbers')}
              </p>
              <p className="text-sm font-semibold text-[#475D65]">
                {t('Real হলেই update হবে', 'Updated only when real')}
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {tiles.map((tile, index) => {
                const inner = (
                  <>
                    <span className="font-display block text-[clamp(58px,8vw,84px)] font-semibold leading-none tabular-nums tracking-tight text-navy-900">
                      {num(tile.value)}
                    </span>
                    <span className="mt-4 block text-base font-bold text-navy-900">
                      {t(tile.labelBn, tile.labelEn)}
                    </span>
                    <span className="mt-1 block text-sm font-medium leading-relaxed text-[#475D65]">
                      {t(tile.noteBn, tile.noteEn)}
                    </span>
                  </>
                );
                const cls = `block min-h-[210px] px-6 py-8 transition hover:bg-white sm:px-8 ${
                  index % 2 === 0 ? 'border-r border-[#D7E6EC]' : ''
                } ${index < 2 ? 'border-b border-[#D7E6EC] lg:border-b-0' : ''} ${
                  index < 3 ? 'lg:border-r lg:border-[#D7E6EC]' : 'lg:border-r-0'
                }`;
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TwoDoors() {
  const { t, price } = useLanguage();
  return (
    <section className="bg-[#F7FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('দুই engine', 'Two engines')}
          title={t('এক parent। দুই engine।', 'One parent. Two engines.')}
          body={t(
            'চলমান business এর জন্য paid system। নির্বাচিত startup এর জন্য partner desk। দুই deal আলাদা, দুটোই লিখিত।',
            'A paid system for existing businesses. A partner desk for selected startups. Two clear deals, both in writing.',
          )}
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="field-aqua relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[37px] p-7 text-white sm:p-10">
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/15" />
              <div className="relative">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-white/85">
                  Shafol Studio
                </p>
                <h3 className="mt-5 max-w-md text-[clamp(34px,4vw,48px)] font-semibold leading-[1.05] tracking-tight">
                  {t('আপনার ব্যবসার complete online system', 'The complete online system for your business')}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/90">
                  {t(
                    'Facebook, Google, LinkedIn, website, content আর WhatsApp বিক্রির পথ। Setup শুরু ',
                    'Facebook, Google, LinkedIn, website, content and the WhatsApp sales path. Setup from ',
                  )}
                  <strong className="tabular-nums">{price(9999)}</strong>
                  {t(', monthly care শুরু ', ', monthly care from ')}
                  <strong className="tabular-nums">{price(2999)}</strong>
                  {t('।', '.')}
                </p>
              </div>
              <Link
                to="/pricing"
                className="relative mt-auto inline-flex min-h-[52px] w-fit items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-navy-900 transition hover:bg-[#E3F2F8]"
              >
                {t('Package দেখুন', 'See packages')}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </article>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <article className="field-navy relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[37px] p-7 text-white sm:p-10">
              <div aria-hidden="true" className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border-[34px] border-aqua-400/20" />
              <div className="relative">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-aqua-300">
                  Shafol Ventures
                </p>
                <h3 className="mt-5 max-w-md text-[clamp(34px,4vw,48px)] font-semibold leading-[1.05] tracking-tight">
                  {t('আমরা ব্যবসাও বানাই, শুধু website না', 'We build businesses, not only websites')}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">
                  {t(
                    'নির্বাচিত startup পায় digital build ও growth support। লিখিত চুক্তিতে 10-15% share। Founder চালান operations, cash investment এর প্রতিশ্রুতি নেই।',
                    'Selected startups get digital build and growth support for 10-15% share by written agreement. Founders keep operations. No cash investment promise.',
                  )}
                </p>
              </div>
              <Link
                to="/ventures"
                className="relative mt-auto inline-flex min-h-[52px] w-fit items-center gap-2 rounded-full bg-aqua-400 px-7 py-3.5 font-bold text-navy-950 transition hover:bg-aqua-300"
              >
                {t('Partner হিসেবে আবেদন', 'Apply as a partner')}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PainToSystem() {
  const { t } = useLanguage();
  const pains = [
    {
      icon: Search,
      bn: 'Customer Google এ খোঁজে। আপনি সেখানে নেই।',
      en: 'Customers search on Google. You are not there.',
    },
    {
      icon: Store,
      bn: 'Facebook page আছে। তবু order কোনো system এ আসে না।',
      en: 'Your Facebook page exists. Orders still arrive without a system.',
    },
    {
      icon: ShieldCheck,
      bn: 'অপরিচিত মানুষ বিশ্বাস করবে, এমন link আপনার নেই।',
      en: 'You have no link that makes a stranger trust you.',
    },
  ];
  const system = [
    { bn: 'পরিচয়', en: 'Identity' },
    { bn: 'Facebook', en: 'Facebook' },
    { bn: 'Google', en: 'Google' },
    { bn: 'LinkedIn', en: 'LinkedIn' },
    { bn: 'Website', en: 'Website' },
    { bn: 'Content', en: 'Content' },
    { bn: 'Sales', en: 'Sales' },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('সমস্যা থেকে system', 'Pain to system')}
          title={t(
            'শুধু Facebook page মানেই business system না।',
            'A Facebook page alone is not a business system.',
          )}
          linkTo="/services"
          linkLabel={t('সব সেবা', 'All services')}
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pains.map((pain, index) => (
            <Reveal key={pain.en} delay={index * 90} className="h-full">
              <article className="card-deep h-full rounded-[30px] border border-[#D7E6EC] bg-[#F7FAFC] p-7 sm:p-8">
                <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-navy-900 text-aqua-300">
                  <pain.icon size={26} aria-hidden="true" />
                </span>
                <p className="mt-7 text-2xl font-semibold leading-snug tracking-tight text-navy-900">
                  {t(pain.bn, pain.en)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-5 rounded-[37px] border border-[#D7E6EC] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-aqua-700">
                {t('Shafol যা জোড়া দেয়', 'What Shafol connects')}
              </p>
              <p className="text-sm font-semibold text-[#475D65]">
                {t('Exact scope লিখিতভাবে final', 'Exact scope final in writing')}
              </p>
            </div>
            <ol className="mt-7 flex flex-wrap items-center gap-2.5">
              {system.map((item, index) => (
                <li key={item.en} className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex min-h-[48px] items-center rounded-full px-5 py-3 font-bold ${
                      index === 4
                        ? 'bg-aqua-400 text-navy-950'
                        : 'border border-[#D7E6EC] bg-[#F7FAFC] text-navy-900'
                    }`}
                  >
                    {t(item.bn, item.en)}
                  </span>
                  {index < system.length - 1 && (
                    <ArrowRight size={17} aria-hidden="true" className="text-aqua-600" />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WorkPreview() {
  const { t } = useLanguage();
  return (
    <section id="portfolio" className="scroll-mt-24 bg-[#F7FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('কাজ', 'Work')}
          title={t('খুলে দেখা যায় এমন কাজ।', 'Work you can open. Labels you can trust.')}
          body={t(
            'আগে community কাজ। Demo পরিষ্কারভাবে চিহ্নিত। প্রথম paid client না আসা পর্যন্ত Commercial জায়গা সৎ থাকবে।',
            'Community work first. Demos marked clearly. Commercial stays honest until the first paid client.',
          )}
          linkTo="/work"
          linkLabel={t('সব কাজ', 'All work')}
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <Reveal className="h-full">
            <a
              href="https://elsmbstu.qzz.io/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(
                'English Language Society of MBSTU community website খুলুন',
                'Open the English Language Society of MBSTU community website',
              )}
              className="card-deep group block h-full overflow-hidden rounded-[30px] border border-[#D7E6EC] bg-white transition duration-300 hover:border-aqua-400 motion-safe:hover:-translate-y-1.5"
            >
              <span className="relative block overflow-hidden">
                <picture>
                  <source media="(max-width: 640px)" srcSet="/els-homepage-mobile.webp" type="image/webp" />
                  <source srcSet="/els-homepage.webp" type="image/webp" />
                  <img
                    src="/els-homepage.webp"
                    srcSet="/els-homepage-mobile.webp 480w, /els-homepage.webp 1400w"
                    sizes="(max-width: 1024px) 100vw, 400px"
                    alt={t(
                      'English Language Society of MBSTU website এর homepage',
                      'Homepage of the English Language Society of MBSTU website',
                    )}
                    width={1400}
                    height={990}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/10] w-full object-cover object-top transition duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                </picture>
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-navy-900">
                  {t('Community, live', 'Community, live')}
                </span>
              </span>
              <span className="flex items-center justify-between gap-3 px-6 py-5">
                <span>
                  <span className="block text-xl font-semibold text-navy-900">ELS MBSTU</span>
                  <span className="mt-1 block text-sm font-medium text-[#475D65]">
                    English Language Society of MBSTU
                  </span>
                </span>
                <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 text-aqua-600" />
              </span>
            </a>
          </Reveal>
          {WORK_DEMOS.map((demo, index) => (
            <Reveal key={demo.name} delay={(index + 1) * 90} className="h-full">
              <DemoCard demo={demo} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { t, num } = useLanguage();
  const steps = [
    {
      titleBn: 'Meeting',
      titleEn: 'Meeting',
      bodyBn: 'Business, customer আর goal বুঝবো।',
      bodyEn: 'We understand your business, customer and goal.',
    },
    {
      titleBn: 'লিখিত scope',
      titleEn: 'Written scope',
      bodyBn: 'Package, দাম আর timeline লিখিতভাবে final।',
      bodyEn: 'Package, price and timeline final in writing.',
    },
    {
      titleBn: 'Advance',
      titleEn: 'Advance',
      bodyBn: '৫০% advance, কাজ শুরু।',
      bodyEn: '50% advance, work starts.',
    },
    {
      titleBn: 'First draft',
      titleEn: 'First draft',
      bodyBn: 'Scope, content, advance final হওয়ার ৭ দিনের মধ্যে।',
      bodyEn: 'Within 7 days after scope, content and advance are final.',
    },
    {
      titleBn: 'Revision ও launch',
      titleEn: 'Revisions and launch',
      bodyBn: 'Package অনুযায়ী revision। শেষে বাকি ৫০%।',
      bodyEn: 'Revision rounds by package. Final 50% on completion.',
    },
    {
      titleBn: 'Monthly care',
      titleEn: 'Monthly care',
      bodyBn: 'Check, update আর monthly rhythm।',
      bodyEn: 'Checks, updates and a monthly rhythm.',
    },
  ];

  return (
    <section id="process" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('প্রক্রিয়া', 'Process')}
          title={t('যেভাবে কাজ হবে।', 'How it works.')}
          body={t(
            'Meeting এ আগের live কাজ দেখাই। আপনার live draft তৈরি হয় লিখিত agreement আর advance এর পর।',
            'In the meeting we show previous live work. Your live draft is built after written agreement and advance.',
          )}
        />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.titleEn} delay={(index % 3) * 90} className="h-full">
              <li className="card-deep flex h-full gap-5 rounded-[30px] border border-[#D7E6EC] bg-[#F7FAFC] p-6 sm:p-7">
                <span className="disc-aqua font-display flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-semibold tabular-nums text-white">
                  {num(String(index + 1).padStart(2, '0'))}
                </span>
                <span>
                  <span className="block text-xl font-semibold text-navy-900">
                    {t(step.titleBn, step.titleEn)}
                  </span>
                  <span className="mt-2 block leading-relaxed text-[#475D65]">
                    {t(step.bodyBn, step.bodyEn)}
                  </span>
                </span>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PricingPreview() {
  const { t, price } = useLanguage();
  const packages = [
    {
      name: 'Essential',
      amount: 9999,
      lineBn: 'সঠিক শুরু। পরিষ্কার online ঠিকানা।',
      lineEn: 'Start right. A clear online address.',
      featured: false,
    },
    {
      name: 'Professional',
      amount: 14999,
      lineBn: 'Complete system এর জন্য recommended scope।',
      lineEn: 'Recommended scope for the complete system.',
      featured: true,
    },
    {
      name: 'Custom',
      amount: 24999,
      lineBn: 'বড় scope, কাজ শুরুর আগে লিখিতভাবে final।',
      lineEn: 'Bigger scope, agreed in writing before work starts.',
      featured: false,
    },
  ];

  return (
    <section id="pricing-preview" className="scroll-mt-24 bg-[#F7FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('Package', 'Pricing')}
          title={t('পরিষ্কার দাম। কোনো নাটক নেই।', 'Clear price. No theatre.')}
          body={t(
            'Payment আগে ৫০%, পরে ৫০%। Domain ও hosting আপনার নামে। Exact scope লিখিতভাবে final।',
            'Payment 50% before, 50% after. Domain and hosting in your name. Exact scope final in writing.',
          )}
          linkTo="/pricing"
          linkLabel={t('পুরো pricing', 'Full pricing')}
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {packages.map((pack, index) => (
            <Reveal key={pack.name} delay={index * 90} className="h-full">
              <article
                className={`card-deep relative flex h-full flex-col rounded-[30px] border p-7 sm:p-8 ${
                  pack.featured
                    ? 'field-navy border-transparent text-white lg:-translate-y-3'
                    : 'border-[#D7E6EC] bg-white text-navy-900'
                }`}
              >
                {pack.featured && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-aqua-400 px-4 py-1.5 text-xs font-bold text-navy-950">
                    {t('Featured', 'Featured')}
                  </span>
                )}
                <h3
                  className={`font-mono text-xs font-semibold uppercase tracking-[0.1em] ${
                    pack.featured ? 'text-aqua-300' : 'text-[#475D65]'
                  }`}
                >
                  {pack.name}
                </h3>
                <p
                  className={`font-display mt-5 text-[clamp(44px,5vw,60px)] font-semibold leading-none tabular-nums tracking-tight ${
                    pack.featured ? 'text-aqua-300' : 'text-navy-900'
                  }`}
                >
                  {price(pack.amount)}
                </p>
                <p className={`mt-4 text-lg leading-relaxed ${pack.featured ? 'text-white/85' : 'text-[#475D65]'}`}>
                  {t(pack.lineBn, pack.lineEn)}
                </p>
                <Link
                  to="/pricing"
                  aria-label={t(`${pack.name} package এর বিস্তারিত`, `See ${pack.name} package details`)}
                  className={`mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold ${
                    pack.featured ? 'btn-aqua' : 'btn-outline'
                  }`}
                >
                  {t('বিস্তারিত দেখুন', 'See details')}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 grid gap-4 rounded-[30px] border border-[#D7E6EC] bg-white p-6 sm:p-8 lg:grid-cols-2">
            <p className="flex items-start gap-3 text-lg font-semibold leading-relaxed text-navy-900">
              <Layers3 size={24} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600" />
              <span>
                {t('Monthly care শুরু মাসে ', 'Monthly care from ')}
                <strong className="tabular-nums">{price(2999)}</strong>
                {t('। Fixed-output care, পুরো marketing department না।', '. Fixed-output care, not a full marketing department.')}
              </span>
            </p>
            <p className="flex items-start gap-3 text-lg font-semibold leading-relaxed text-navy-900">
              <Handshake size={24} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600" />
              <span>
                {t(
                  'Existing Shafol customer যাকে refer করবেন, সেই নতুন client ১০% discount পাবেন। শুধু existing customer এর referral।',
                  'A new client referred by an existing Shafol customer gets 10% discount. Existing customers only.',
                )}
              </span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VenturesPreview() {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <div className="field-navy relative overflow-hidden rounded-[37px] px-7 py-10 text-white sm:px-10 md:py-14 lg:px-14">
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-aqua-400/25"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Eyebrow light>Shafol Ventures</Eyebrow>
                <h2 className="mt-6 text-[clamp(36px,5vw,58px)] font-semibold leading-[1.04] tracking-tight">
                  {t(
                    'Partner in progress: Jazura। Agreement pending।',
                    'Partner in progress: Jazura. Agreement pending.',
                  )}
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
                  {t(
                    'প্রথম বছরের লক্ষ্য 50টি startup ও business কে ঠিকভাবে online এ তোলা। Equity partner সর্বোচ্চ 5 থেকে 10টি, লিখিত চুক্তিতে 10-15% share। Sign হলেই signed বলবো।',
                    'Year one goal: help 50 startups and businesses come online properly. Equity partners stay selective, 5 to 10 maximum, at 10-15% share by written agreement. We say signed only when it is signed.',
                  )}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-[30px] bg-white p-7 text-navy-900 sm:p-8">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-aqua-700">
                    {t('Partner desk', 'Partner desk')}
                  </p>
                  <ul className="mt-5 space-y-3 font-semibold">
                    {[
                      t('Founder চালান operations', 'Founders keep operations'),
                      t('Shafol বানায় online system', 'Shafol builds the online system'),
                      t('Vesting ও monthly report', 'Vesting and monthly report'),
                      t('Cash investment এর প্রতিশ্রুতি নেই', 'No cash investment promise'),
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <Check size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/ventures"
                    className="btn-aqua mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold"
                  >
                    {t('Shafol Ventures দেখুন', 'See Shafol Ventures')}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FaqPreview() {
  const { t, price } = useLanguage();
  const faqs = [
    {
      qBn: 'শুরু করতে কত লাগে?',
      qEn: 'What does it cost to start?',
      aBn: `Setup শুরু ${price(9999)} থেকে। Professional ${price(14999)}। Monthly care শুরু ${price(2999)} থেকে।`,
      aEn: `Setup starts at ${price(9999)}. Professional is ${price(14999)}. Monthly care starts at ${price(2999)}.`,
    },
    {
      qBn: 'First draft কত দ্রুত?',
      qEn: 'How fast is the first draft?',
      aBn: 'Scope, content আর advance final হওয়ার ৭ দিনের মধ্যে।',
      aEn: 'Within 7 days after scope, content and advance are final.',
    },
    {
      qBn: 'Domain কার নামে থাকবে?',
      qEn: 'Whose name is the domain in?',
      aBn: 'আপনার নামে। Domain ও hosting আপনি provider কে সরাসরি payment করবেন, Shafol setup এ সাহায্য করবে।',
      aEn: 'Your name. You pay the provider directly for domain and hosting, and Shafol helps with setup.',
    },
    {
      qBn: 'Google ranking বা sales guarantee দেন?',
      qEn: 'Do you guarantee Google ranking or sales?',
      aBn: 'না। আমরা system বানাই, maintained রাখি, সৎভাবে report দিই।',
      aEn: 'No. We build the system, keep it maintained, and report honestly.',
    },
    {
      qBn: 'Commercial client এখনো 0 কেন?',
      qEn: 'Why are commercial clients still 0?',
      aBn: 'কারণ প্রথম paid client এখনো আসেনি। Community কাজ আর labelled demo দেখে সিদ্ধান্ত নিন, বানানো proof দেখে না।',
      aEn: 'Because the first paid client has not arrived yet. Judge the community work and labelled demos, not invented proof.',
    },
  ];

  return (
    <section className="bg-[#F7FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionTitle
          eyebrow={t('প্রশ্নোত্তর', 'FAQ')}
          title={t('সোজা প্রশ্ন। সোজা উত্তর।', 'Straight questions. Straight answers.')}
          linkTo="/faq"
          linkLabel={t('সব প্রশ্ন', 'All questions')}
        />
        <div className="mt-12 grid gap-4">
          {faqs.map((faq, index) => (
            <Reveal key={faq.qEn} delay={index * 60}>
              <details className="card-deep group rounded-[24px] border border-[#D7E6EC] bg-white px-6 py-5 sm:px-8">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-navy-900 marker:hidden">
                  <span>{t(faq.qBn, faq.qEn)}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E3F2F8] text-aqua-700 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-2 pt-3 text-lg leading-relaxed text-[#475D65]">
                  {t(faq.aBn, faq.aEn)}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, price } = useLanguage();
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
      <section className="relative overflow-hidden bg-[#F7FAFC] pb-16 pt-28 md:pb-24 md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 48% 42% at 92% 4%, rgba(0,180,216,0.20), transparent 66%), radial-gradient(ellipse 36% 34% at 0% 22%, rgba(0,119,182,0.10), transparent 66%), linear-gradient(180deg, #EEF8FB 0%, #F7FAFC 72%)',
          }}
        />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <div className="lg:col-span-6">
            <Eyebrow>{t('Shafol Studio + Shafol Ventures', 'Shafol Studio + Shafol Ventures')}</Eyebrow>
            <h1 className="font-hero mt-7 text-[clamp(52px,11vw,84px)] font-bold leading-[1.08] tracking-tight">
              <span className="sr-only">
                {t(
                  'সফল Shafol: বাংলাদেশে আপনার Digital Business Solution। ',
                  'Shafol: Your Digital Business Solution in Bangladesh. ',
                )}
              </span>
              <span className="block text-navy-900">তুমি সফল হলে,</span>
              <span className="block text-aqua-600">সফল হবে বাংলাদেশ।</span>
            </h1>
            <p className="mt-7 text-[clamp(26px,3vw,36px)] font-semibold leading-tight tracking-tight text-navy-900">
              {t('আপনার Digital Business Solution', 'Your Digital Business Solution')}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#475D65]">
              {t(
                'আমরা আপনার business zero থেকে online এ গড়ি। Facebook, Google, LinkedIn, website, content system আর sales system, এক complete system হিসেবে। লিখিত scope। পরিষ্কার দাম। Monthly care।',
                'We build your business online from zero. Facebook, Google, LinkedIn, website, content system and sales system, as one complete system. Written scope. Clear price. Monthly care.',
              )}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/contact"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-navy-900 px-8 py-4 font-bold text-white transition hover:bg-navy-800 motion-safe:hover:-translate-y-0.5"
              >
                {t('Meeting বুক করুন', 'Book a meeting')}
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="btn-outline inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full px-8 py-4 font-bold"
              >
                {t('Package দেখুন', 'See packages')}
              </Link>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-bold text-navy-900">
              <span>
                {t('Setup শুরু ', 'Setup from ')}
                <span className="tabular-nums">{price(9999)}</span>
              </span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
              <span>{t('Payment আগে ৫০%, পরে ৫০%', 'Payment 50% before, 50% after')}</span>
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-aqua-400" />
              <span className="inline-flex items-center gap-1.5 text-[#475D65]">
                <MapPin size={15} aria-hidden="true" className="text-aqua-600" />
                {t('টাঙ্গাইল, বাংলাদেশ', 'Tangail, Bangladesh')}
              </span>
            </p>
          </div>

          <Reveal immediate className="lg:col-span-6">
            <HeroSystemCard />
          </Reveal>
        </div>
      </section>

      <ProofStrip />
      <TwoDoors />
      <PainToSystem />
      <WorkPreview />
      <Process />
      <PricingPreview />
      <VenturesPreview />
      <FaqPreview />

      <section id="start-project" className="scroll-mt-24 bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <Reveal>
            <div className="field-aqua relative overflow-hidden rounded-[37px] px-6 py-14 text-center sm:px-10 md:py-20">
              <div
                aria-hidden="true"
                className="absolute -left-24 -top-28 h-72 w-72 rounded-full bg-white/15"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border-[36px] border-white/15"
              />
              <div className="relative mx-auto max-w-3xl">
                <p className="font-hero text-xl font-bold text-white">
                  তুমি সফল হলে, সফল হবে বাংলাদেশ।
                </p>
                <h2 className="mt-5 text-[clamp(40px,6vw,64px)] font-semibold leading-[1.04] tracking-tight text-white">
                  {t('Business নিয়ে আসুন। Map নিয়ে যান।', 'Bring your business. Leave with a map.')}
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
                  {t(
                    'Business এর নাম, ছবি আর price list আনুন। এক বসাতেই online system, দাম আর পরের ধাপ map করে দেবো।',
                    'Bring your business name, photos and price list. We will map your online system, price and next step in one sitting.',
                  )}
                </p>
                <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-navy-900 px-8 py-4 font-bold text-white transition hover:bg-navy-800"
                  >
                    {t('Meeting বুক করুন', 'Book a meeting')}
                    <ArrowRight size={19} aria-hidden="true" />
                  </Link>
                  <a
                    href={waLink(
                      t(
                        'আসসালামু আলাইকুম, আমি আমার business এর online system নিয়ে meeting করতে চাই।',
                        'Hello, I would like a meeting about the online system for my business.',
                      ),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-navy-900 transition hover:bg-[#E3F2F8]"
                  >
                    <MessageCircle size={20} aria-hidden="true" className="text-aqua-600" />
                    {t('WhatsApp এ chat করুন', 'Chat on WhatsApp')}
                  </a>
                </div>
                <p className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white/90">
                  <Globe2 size={16} aria-hidden="true" />
                  {t('প্রতিদিন সকাল ৯টা থেকে বিকেল ৫টা', 'Every day, 9 AM to 5 PM')}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label={t('আরও জানুন', 'Learn more')} className="bg-[#F7FAFC] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-2.5 px-6 lg:px-8">
          <span className="mr-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-aqua-700">
            <BriefcaseBusiness size={16} aria-hidden="true" />
            {t('আরও জানুন', 'Learn more')}
          </span>
          {[
            { bn: 'সব সেবা', en: 'All services', to: '/services' },
            { bn: 'কমিউনিটি কাজ', en: 'Community work', to: '/community' },
            { bn: 'আমাদের কথা', en: 'About Shafol', to: '/about' },
            { bn: 'সব গাইড', en: 'All guides', to: '/blog' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#D7E6EC] bg-white px-4 py-2 text-sm font-bold text-navy-900 transition hover:border-aqua-400 hover:text-aqua-700"
            >
              {t(item.bn, item.en)}
              <ArrowUpRight size={15} aria-hidden="true" className="text-aqua-600" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
