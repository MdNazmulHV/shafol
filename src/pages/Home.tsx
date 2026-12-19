import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  FileCheck2,
  FolderKanban,
  Layers,
  Mail,
  MessageCircle,
  MessagesSquare,
  Minus,
  MonitorSmartphone,
  Plus,
  Smartphone,
  User,
} from 'lucide-react';
import CountUp from '@/components/CountUp';
import SectionHeading from '@/components/SectionHeading';
import RealSitesStrip from '@/components/RealSitesStrip';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { StudioStatus } from '@/components/InteractiveChrome';
import { getLenis } from '@/lib/lenis';
import { waLink } from '@/constants';
import { useLanguage } from '@/hooks/useLanguage';

/* Homepage visual redesign pass, 2026-12-13. Light chapters alternate
   canvas and white, one container, pill buttons, 30px cards, 37px
   stages. Hero shows the real ELS site, demos stay labelled. */

function SectionHead({
  eyebrowBn,
  eyebrowEn,
  titleBn,
  titleEn,
  subBn,
  subEn,
  children,
}: {
  eyebrowBn?: string;
  eyebrowEn?: string;
  titleBn: string;
  titleEn: string;
  subBn?: string;
  subEn?: string;
  children?: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-8">
        {eyebrowBn && eyebrowEn && (
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
            {t(eyebrowBn, eyebrowEn)}
          </p>
        )}
        <h2 className="text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
          {t(titleBn, titleEn)}
        </h2>
        {subBn && subEn && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475D65] dark:text-slate-300">
            {t(subBn, subEn)}
          </p>
        )}
      </Reveal>
      {children && (
        <Reveal delay={120} className="lg:col-span-4 lg:justify-self-end">
          {children}
        </Reveal>
      )}
    </div>
  );
}


/**
 * Proof field: 28 tiles, one for each labelled demo (27, aqua) and
 * the one real live project (navy, ELS MBSTU). Only verified counts,
 * no sampled proportion. Tiles light up once in view, reduced
 * motion shows the final field immediately.
 */
function DataField() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={t(
        '২৭টি লেবেল করা ডেমো ওয়েবসাইট আর ১টি আসল লাইভ প্রজেক্ট',
        '27 labelled demo websites and 1 real live project',
      )}
      className="grid grid-cols-7 gap-2 sm:gap-3"
    >
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`data-dot flex aspect-square items-center justify-center rounded-[14px] text-[10px] font-bold uppercase tracking-wide sm:text-xs ${
            i === 0
              ? 'bg-navy-900 text-white'
              : 'bg-aqua-50 text-aqua-700 ring-1 ring-inset ring-aqua-200 dark:bg-aqua-400/10 dark:text-aqua-300'
          } ${visible ? 'data-dot-on' : ''}`}
          style={{ transitionDelay: visible ? `${Math.min(i * 45, 1100)}ms` : '0ms' }}
        >
          {i === 0 ? t('আসল', 'Real') : t('ডেমো', 'Demo')}
        </span>
      ))}
    </div>
  );
}

const STEPS = [
  {
    icon: MessageCircle,
    bn: { title: 'WhatsApp-এ জানান', desc: 'আপনার লক্ষ্য আর কী ধরনের ওয়েবসাইট চান, শুধু এটুকু মেসেজ করুন।' },
    en: { title: 'Tell us on WhatsApp', desc: 'Message us your goal and the kind of website you have in mind.' },
  },
  {
    icon: Smartphone,
    bn: { title: 'কথা বলে ডিজাইন ঠিক করি', desc: 'আপনার কাজের নমুনা আর পছন্দের স্টাইল দেখে আমরা একসাথে ডিজাইনের দিক ঠিক করব।' },
    en: { title: 'We agree the design together', desc: 'Share your work samples and the style direction you like, and we will settle the design together.' },
  },
  {
    icon: BadgeCheck,
    bn: { title: 'ওয়েবসাইট বানিয়ে দিই', desc: 'প্যাকেজ বেছে নিলেই কাজ শুরু। দাম আগেই জানিয়ে দেওয়া হবে, পরে কোনো লুকানো খরচ নেই।' },
    en: { title: 'We build the website', desc: 'Work starts once you pick a package. The price is told upfront, with no hidden cost later.' },
  },
];

const EXPLORER = [
  {
    id: 'intro',
    icon: User,
    bn: 'Introduction',
    en: 'Introduction',
    descBn: 'আপনি কে এবং কী কাজ করেন, তার একটি সংক্ষিপ্ত পরিচয়।',
    descEn: 'A concise introduction that tells visitors who you are and what you do.',
    exBn: 'নাম, পেশা আর এক লাইনে আপনার কাজের পরিচয়, সাথে যোগাযোগের বোতাম।',
    exEn: 'Your name, profession and a one line introduction, with a contact button.',
  },
  {
    id: 'about',
    icon: BookOpen,
    bn: 'About',
    en: 'About',
    descBn: 'আপনার পরিচয়, শিক্ষা, অভিজ্ঞতা ও কাজের পথচলা।',
    descEn: 'Your background, story, education, and professional journey.',
    exBn: 'কোথা থেকে শুরু, এখন কী করেন, আর কোন দিকে এগোচ্ছেন, সংক্ষেপে লেখা।',
    exEn: 'Where you started, what you do now, and where you are heading, in short.',
  },
  {
    id: 'skills',
    icon: Layers,
    bn: 'Skills',
    en: 'Skills',
    descBn: 'আপনার দক্ষতা ও বিশেষজ্ঞতার ক্ষেত্রগুলো।',
    descEn: 'Your areas of expertise and key capabilities.',
    exBn: 'মূল দক্ষতাগুলো পরিষ্কার তালিকায়, যাতে এক নজরে বোঝা যায় আপনি কী পারেন।',
    exEn: 'Your core skills in a clear list, so visitors see your strengths at a glance.',
  },
  {
    id: 'experience',
    icon: Briefcase,
    bn: 'Experience',
    en: 'Experience',
    descBn: 'আপনার কাজের অভিজ্ঞতা ও পূর্ববর্তী দায়িত্ব।',
    descEn: 'Your professional experience and previous roles.',
    exBn: 'পদ, প্রতিষ্ঠান আর সময়কাল অনুযায়ী সাজানো কাজের ইতিহাস।',
    exEn: 'Your work history arranged by role, organization and period.',
  },
  {
    id: 'projects',
    icon: FolderKanban,
    bn: 'Projects',
    en: 'Projects',
    descBn: 'আপনার দক্ষতা ও কাজের নমুনা হিসেবে নির্বাচিত প্রজেক্ট।',
    descEn: 'Selected work that demonstrates your capabilities.',
    exBn: 'প্রতিটি প্রজেক্টের ছবি, সংক্ষিপ্ত বিবরণ আর লাইভ লিংক।',
    exEn: 'A preview, short description and live link for each project.',
  },
  {
    id: 'achievements',
    icon: Award,
    bn: 'Achievements',
    en: 'Achievements',
    descBn: 'আপনার অর্জন, সার্টিফিকেট ও স্বীকৃতি।',
    descEn: 'Your certifications, accomplishments, and recognitions.',
    exBn: 'সার্টিফিকেট, পুরস্কার আর গুরুত্বপূর্ণ অর্জন এক জায়গায়।',
    exEn: 'Certificates, awards and notable accomplishments in one place.',
  },
  {
    id: 'contact',
    icon: Mail,
    bn: 'Contact',
    en: 'Contact',
    descBn: 'আপনার সঙ্গে যোগাযোগ করার সহজ মাধ্যম।',
    descEn: 'Simple and accessible ways for people to contact you.',
    exBn: 'WhatsApp, ইমেইল আর সোশ্যাল লিংক, এক ক্লিকেই যোগাযোগ।',
    exEn: 'WhatsApp, email and social links, reachable in one click.',
  },
] as const;

function ExplorerPreview({ activeId }: { activeId: string }) {
  const { t } = useLanguage();
  const bar = 'rounded bg-[#E3F2F8] dark:bg-white/15';
  return (
    <div key={activeId} className="explorer-in w-full p-5 md:p-8" aria-hidden="true">
      {activeId === 'intro' && (
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-aqua-600 dark:text-aqua-300">{t('হ্যালো, আমি', 'HELLO, I AM')}</p>
          <p className="mt-2 text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">{t('আপনার নাম', 'Your Name')}</p>
          <p className="mt-2 text-[#475D65] dark:text-slate-300">{t('আপনার পেশা ও কাজের সংক্ষিপ্ত পরিচয়', 'Your profession and a short line about your work')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-aqua-400 px-5 py-2.5 text-sm font-bold text-navy-950">{t('কাজ দেখুন', 'View Work')}</span>
            <span className="rounded-full border border-navy-900/25 px-5 py-2.5 text-sm font-bold text-navy-900 dark:border-white/30 dark:text-white">{t('যোগাযোগ', 'Contact')}</span>
          </div>
        </div>
      )}
      {activeId === 'about' && (
        <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EAF7F7] text-3xl font-bold text-aqua-600 dark:bg-aqua-400/15 dark:text-aqua-300">
            {t('নাম', 'YN')}
          </span>
          <div className="space-y-2.5">
            <div className={`${bar} h-3.5 w-11/12`} />
            <div className={`${bar} h-3.5 w-full`} />
            <div className={`${bar} h-3.5 w-4/5`} />
            <div className={`${bar} h-3.5 w-3/5`} />
          </div>
        </div>
      )}
      {activeId === 'skills' && (
        <div className="flex flex-wrap gap-2.5">
          {(t('ডিজাইন,ডেভেলপমেন্ট,মার্কেটিং,কনটেন্ট,যোগাযোগ,পরিকল্পনা', 'Design,Development,Marketing,Content,Communication,Planning')).split(',').map((s) => (
            <span key={s} className="rounded-full border border-[#E5EFF1] bg-[#F4FAFB] px-4 py-2 text-sm font-semibold text-navy-900 dark:border-white/10 dark:bg-white/5 dark:text-white">
              {s}
            </span>
          ))}
        </div>
      )}
      {activeId === 'experience' && (
        <div className="space-y-5 border-l-2 border-[#E5EFF1] pl-6 dark:border-white/10">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-aqua-400" />
              <div className={`${bar} h-3.5 ${i === 0 ? 'w-2/5' : i === 1 ? 'w-1/2' : 'w-1/3'}`} />
              <div className={`${bar} mt-2 h-3 w-3/5 opacity-70`} />
            </div>
          ))}
        </div>
      )}
      {activeId === 'projects' && (
        <div className="grid grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-[#E5EFF1] dark:border-white/10">
              <div className="flex aspect-[16/10] items-center justify-center bg-[#EAF7F7] text-sm font-bold text-aqua-600 dark:bg-aqua-400/10 dark:text-aqua-300">
                {t('প্রজেক্ট', 'Project')} {i + 1}
              </div>
              <div className="space-y-2 p-3">
                <div className={`${bar} h-3 w-3/4`} />
                <div className={`${bar} h-3 w-1/2 opacity-70`} />
              </div>
            </div>
          ))}
        </div>
      )}
      {activeId === 'achievements' && (
        <ul className="space-y-3">
          {[0, 1, 2].map((i) => (
            <li key={i} className="flex items-center gap-3 rounded-xl border border-[#E5EFF1] bg-[#F4FAFB] px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <Award size={19} className="shrink-0 text-aqua-600 dark:text-aqua-300" />
              <span className={`${bar} h-3.5 ${i === 0 ? 'w-1/2' : i === 1 ? 'w-2/5' : 'w-3/5'}`} />
            </li>
          ))}
        </ul>
      )}
      {activeId === 'contact' && (
        <div className="space-y-3">
          <span className="flex items-center gap-3 rounded-xl bg-aqua-400 px-5 py-3.5 font-bold text-navy-950">
            <MessageCircle size={19} /> WhatsApp
          </span>
          <span className="flex items-center gap-3 rounded-xl border border-[#E5EFF1] px-5 py-3.5 font-bold text-navy-900 dark:border-white/10 dark:text-white">
            <Mail size={19} className="text-aqua-600 dark:text-aqua-300" /> {t('ইমেইল করুন', 'Send an email')}
          </span>
        </div>
      )}
    </div>
  );
}

function WebsiteExplorer() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const item = EXPLORER[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    let next = active;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % EXPLORER.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active - 1 + EXPLORER.length) % EXPLORER.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = EXPLORER.length - 1;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionHead
          eyebrowBn="ওয়েবসাইটের অংশ"
          eyebrowEn="WEBSITE SECTIONS"
          titleBn="আপনার ওয়েবসাইটে কী কী থাকতে পারে?"
          titleEn="What Could Your Website Include?"
          subBn="আপনার প্রয়োজন অনুযায়ী একটি ওয়েবসাইটে কী কী অংশ থাকতে পারে, দেখে নিন।"
          subEn="Explore the different sections that can make your website useful, informative, and personal to your goals."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="order-1 min-w-0 lg:col-span-5">
            <div
              role="tablist"
              aria-label={t('ওয়েবসাইটের অংশসমূহ', 'Website sections')}
              onKeyDown={onKeyDown}
              className="-mx-6 flex max-w-[100vw] snap-x gap-2 overflow-x-auto px-6 pb-2 lg:mx-0 lg:max-w-none lg:grid lg:grid-cols-1 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {EXPLORER.map((s, i) => {
                const selected = i === active;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`explorer-tab-${s.id}`}
                    aria-selected={selected}
                    aria-controls="explorer-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`flex min-h-[52px] shrink-0 snap-start items-center gap-3 whitespace-nowrap rounded-full lg:whitespace-normal border px-4 py-3 text-left font-bold transition active:scale-[0.98] ${
                      selected
                        ? 'border-aqua-400 bg-[#EAF7F7] text-navy-900 dark:bg-aqua-400/15 dark:text-white'
                        : 'border-[#E5EFF1] bg-white text-navy-900/70 hover:border-aqua-300 hover:text-navy-900 dark:border-white/10 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <span className={`font-display hidden text-sm font-bold tabular-nums lg:inline ${selected ? 'text-aqua-600 dark:text-aqua-300' : 'text-[#475D65]'}`} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <s.icon size={19} aria-hidden="true" className={selected ? 'text-aqua-600 dark:text-aqua-300' : 'text-[#475D65]'} />
                    {t(s.bn, s.en)}
                  </button>
                );
              })}
            </div>
          </Reveal>
          <div className="order-3 min-w-0 border-l-2 border-aqua-400 pl-4 lg:col-span-5 lg:col-start-1" aria-live="polite">
            <p className="text-lg font-semibold leading-relaxed text-navy-900 dark:text-white">{t(item.descBn, item.descEn)}</p>
            <p className="mt-1.5 leading-relaxed text-[#475D65] dark:text-slate-300">{t(item.exBn, item.exEn)}</p>
          </div>

          <Reveal delay={120} className="order-2 min-w-0 lg:col-span-7 lg:row-span-2">
            <div className="h-full overflow-hidden rounded-[30px] border border-[#E5EFF1] bg-white shadow-card dark:border-white/10 dark:bg-navy-900">
              <div className="flex items-center gap-3 border-b border-[#E5EFF1] bg-[#F4FAFB] px-4 py-2.5 dark:border-white/10 dark:bg-navy-950/60">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-white/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
                </span>
                <span className="truncate rounded-md bg-white px-3 py-1 text-xs font-medium text-[#475D65] dark:bg-white/10 dark:text-slate-300">
                  {t('আপনার-নাম.com', 'your-name.com')}
                </span>
              </div>
              <div
                role="tabpanel"
                id="explorer-panel"
                aria-labelledby={`explorer-tab-${item.id}`}
                className="flex min-h-[260px] items-center bg-white dark:bg-navy-900 md:min-h-[320px] lg:min-h-[360px]"
              >
                <ExplorerPreview activeId={item.id} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= WHY SHAFOL ================= */

const PRINCIPLES = [
  {
    icon: Compass,
    bn: 'Purpose-led Design',
    en: 'Purpose-led Design',
    descBn: 'আপনার প্রয়োজন ও লক্ষ্য অনুযায়ী ডিজাইন।',
    descEn: 'Designed around your actual requirements and objectives.',
  },
  {
    icon: MonitorSmartphone,
    bn: 'Responsive Experience',
    en: 'Responsive Experience',
    descBn: 'মোবাইল, ট্যাবলেট ও কম্পিউটারে ব্যবহার উপযোগী অভিজ্ঞতা।',
    descEn: 'Designed to work across mobile, tablet, and desktop.',
  },
  {
    icon: MessagesSquare,
    bn: 'Clear Communication',
    en: 'Clear Communication',
    descBn: 'প্রজেক্টের প্রতিটি ধাপে পরিষ্কার যোগাযোগ।',
    descEn: 'Clear discussions and updates throughout the project.',
  },
  {
    icon: FileCheck2,
    bn: 'Transparent Scope',
    en: 'Transparent Scope',
    descBn: 'কাজ শুরুর আগেই কাজের পরিধি, সময়সীমা ও মূল্য নির্ধারণ।',
    descEn: 'Defined deliverables, timelines, and costs before development begins.',
  },
] as const;

function WhyShafol() {
  const { t } = useLanguage();
  return (
    <section className="bg-[#F7FAFC] py-14 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto grid grid-cols-1 max-w-[1200px] gap-8 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">{t('কেন Shafol', 'WHY SHAFOL')}</p>
            <h2 className="text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
              {t('পরিকল্পিত কাজ, পরিষ্কার সমঝোতা।', 'Thoughtful Work. Clear Expectations.')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-[#475D65] dark:text-slate-300">
              {t(
                'আমরা বিশ্বাস করি, ভালো একটি ওয়েবসাইট তৈরির শুরু হয় তার উদ্দেশ্য বোঝার মাধ্যমে। তাই আমাদের গুরুত্ব থাকে পরিষ্কার যোগাযোগ, পরিকল্পিত ডিজাইন ও যত্নসহকারে ডেভেলপমেন্টের ওপর।',
                'We believe a good website starts with understanding the purpose behind it. Our focus is on clear communication, thoughtful design, and carefully executed development.',
              )}
            </p>
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.en} delay={i * 80}>
              <div className="flex gap-5 border-t border-[#E5EFF1] py-6 lg:py-7 first:border-t-0 first:pt-0 dark:border-white/10 lg:first:border-t lg:first:pt-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#EAF7F7] text-aqua-600 dark:bg-aqua-400/15 dark:text-aqua-300">
                  <p.icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white md:text-xl">{t(p.bn, p.en)}</h3>
                  <p className="mt-1.5 leading-relaxed text-[#475D65] dark:text-slate-300">{t(p.descBn, p.descEn)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= ELS FEATURED CASE STUDY (REAL SITE) ================= */

function ElsCaseStudy() {
  const { t } = useLanguage();
  return (
    <section id="els-case-study" className="bg-[#F7FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionHeading
          align="left"
          eyebrow={t('কেস স্টাডি', 'CASE STUDY')}
          title={t('English Language Society of MBSTU', 'English Language Society of MBSTU')}
          subtitle={t(
            'এটি ডেমো নয়। MBSTU-এর English Language Society-এর আসল ওয়েবসাইট, Shafol তৈরি করেছে এবং এখন লাইভ আছে।',
            'This is not a demo. It is the real website of the English Language Society of MBSTU, built by Shafol and live now.',
          )}
        />
        <Reveal delay={120}>
          <article className="mt-10 grid grid-cols-1 items-stretch gap-8 rounded-[30px] border border-[#E5EFF1] bg-white p-5 shadow-card sm:p-7 md:mt-12 md:rounded-[37px] md:p-10 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 flex flex-col lg:order-1 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-white">
                <BadgeCheck size={15} aria-hidden="true" />
                {t('আসল ওয়েবসাইট', 'REAL SITE')}
              </span>
              <div className="mb-9 mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-xl font-bold text-navy-900">{t('সমস্যা', 'The problem')}</h3>
                  <p className="mt-2 leading-relaxed text-[#475D65]">
                    {t(
                      'সংগঠনের কাজ ও তথ্য ছড়িয়ে ছিল। শিক্ষার্থীদের জন্য অনলাইনে একটি নির্দিষ্ট ঠিকানা ছিল না, যেখানে সবকিছু একসাথে পাওয়া যায়।',
                      'The society work and information were scattered. Students had no single home online where everything could be found together.',
                    )}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900">{t('যা তৈরি করা হয়েছে', 'What was built')}</h3>
                  <p className="mt-2 leading-relaxed text-[#475D65]">
                    {t(
                      'সংগঠনের জন্য একটি ওয়েবসাইট, যেখানে পরিচিতি, কার্যক্রম ও শিক্ষার্থীদের রিসোর্স এক জায়গায় আছে।',
                      'One website for the society, with its identity, activities, and student resources in one place.',
                    )}
                  </p>
                </div>
              </div>
              <a
                href="https://elsmbstu.qzz.io/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-aqua mt-auto flex w-full items-center justify-center gap-2 self-start rounded-full px-6 py-3.5 font-bold sm:inline-flex sm:w-auto"
              >
                {t('লাইভ ওয়েবসাইট দেখুন', 'Visit the live website')}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="overflow-hidden rounded-[30px] border border-[#E5EFF1] bg-white shadow-card">
                <div className="flex items-center gap-2 border-b border-[#E5EFF1] bg-[#F7FAFC] px-5 py-3.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
                  </span>
                  <span className="ml-2 truncate rounded-full bg-white px-3 py-1 font-mono text-xs font-medium text-[#475D65]">elsmbstu.qzz.io</span>
                </div>
                <picture>
                  <source srcSet="/els-homepage.webp" type="image/webp" />
                  <img
                    src="/els-homepage.webp" srcSet="/els-homepage-mobile.webp 480w, /els-homepage.webp 1400w" sizes="(max-width: 640px) 100vw, 800px"
                    alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                    width={1400}
                    height={990}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[4/3] w-full object-cover object-top"
                  />
                </picture>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= INCLUDED IN EVERY WEBSITE ================= */

function IncludedInEveryWebsite() {
  const { t, num } = useLanguage();
  const items = [
    {
      icon: MonitorSmartphone,
      titleBn: 'সব স্ক্রিনে ঠিকঠাক',
      titleEn: 'Works on every screen',
      descBn: 'মোবাইল, ট্যাবলেট ও কম্পিউটারের উপযোগী Responsive ডিজাইন।',
      descEn: 'Responsive design for mobile, tablet, and desktop screens.',
    },
    {
      icon: MessageCircle,
      titleBn: 'যোগাযোগের সহজ পথ',
      titleEn: 'Easy ways to contact you',
      descBn: 'যোগাযোগের লিংক ও WhatsApp যোগাযোগের পথ। প্যাকেজ অনুযায়ী জিজ্ঞাসার ফর্ম ও যোগাযোগের ব্যবস্থা।',
      descEn: 'Contact links, WhatsApp route, and enquiry options by package.',
    },
    {
      icon: Compass,
      titleBn: 'সার্চে খুঁজে পাওয়ার ভিত্তি',
      titleEn: 'Basic search setup',
      descBn: 'প্রতিটি পেজের শিরোনাম ও বর্ণনা ঠিকভাবে সেট করা, যাতে সার্চে আপনার পরিচয় পরিষ্কার থাকে।',
      descEn: 'Page titles and descriptions set properly, so your identity is clear in search results.',
    },
    {
      icon: BadgeCheck,
      titleBn: 'নিরাপদ সেটআপে সাহায্য',
      titleEn: 'Secure setup help',
      descBn: 'আপনার আলাদাভাবে কেনা হোস্টিং সংযোগে সাহায্য করি। আপনার হোস্টিং পরিকল্পনায় SSL থাকলে সেটআপেও সাহায্য করি।',
      descEn: 'We help connect the hosting you pay for separately, including SSL setup where your hosting plan supports it.',
    },
    {
      icon: FileCheck2,
      titleBn: 'ডোমেইন ও হোস্টিং আপনার নিজের নামে',
      titleEn: 'Domain and hosting in your own name',
      descBn: 'ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে।',
      descEn: 'Domain and hosting are not included in the package price. You pay for them separately, in your own name.',
    },
    {
      icon: Layers,
      titleBn: 'চালুর পরেও পাশে আছি',
      titleEn: 'Support after launch',
      descBn: 'আপনার প্রয়োজন ও সমঝোতা অনুযায়ী ওয়েবসাইট আপডেট ও রক্ষণাবেক্ষণের ব্যবস্থা করা যায়।',
      descEn: 'Updates and maintenance can be arranged by agreement, according to your requirements.',
    },
  ];
  return (
    <section id="included" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionHeading
          align="left"
          eyebrow={t('যা যা থাকছে', 'INCLUDED')}
          title={t('প্রতিটি ওয়েবসাইটে যা থাকছে', 'Included in Every Website')}
          subtitle={t(
            'প্যাকেজ যেটাই হোক, এই ভিত্তিগুলো প্রতিটি ওয়েবসাইটের সাথেই থাকে।',
            'Whichever package you choose, these foundations come with every website.',
          )}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.titleEn} delay={i * 80} className="h-full">
              <article className="flex h-full gap-4 rounded-[30px] border border-[#E5EFF1] bg-white p-5 shadow-card sm:block sm:p-7 md:p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#EAF7F7] text-aqua-600">
                  <item.icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy-900 sm:mt-5 md:text-xl">{t(item.titleBn, item.titleEn)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#475D65] md:text-base">{t(item.descBn, item.descEn)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= OUR PROMISE ================= */

function OurPromise() {
  const { t, num } = useLanguage();
  const promises = [
    {
      bn: 'ডোমেইন আপনার নিজের নামেই থাকবে। আপনার পরিচয়ের মালিক আপনি নিজে।',
      en: 'The domain stays in your own name. Your identity belongs to you.',
    },
    {
      bn: 'কাজ শুরুর আগেই কাজের পরিধি, সময়সীমা ও মূল্য নির্ধারণ করা হবে।',
      en: 'Scope, timeline, and cost are defined before development begins.',
    },
    {
      bn: 'কোনো লুকানো খরচ নেই। ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই, আলাদাভাবে আপনার নিজের নামে কিনতে হবে।',
      en: 'No hidden cost. Domain and hosting are not included in the package price. You pay for them separately, in your own name.',
    },
    {
      bn: 'প্রজেক্টের প্রতিটি ধাপে পরিষ্কার যোগাযোগ থাকবে।',
      en: 'Clear communication at every step of the project.',
    },
    {
      bn: 'ওয়েবসাইট চালু হওয়ার পর আপডেট ও রক্ষণাবেক্ষণ সমঝোতা অনুযায়ী করা যাবে।',
      en: 'After launch, updates and maintenance can be arranged by agreement.',
    },
  ];
  return (
    <section id="promise" className="bg-[#F7FAFC] py-14 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[30px] border border-[#E5EFF1] bg-white p-5 shadow-card sm:p-6 md:rounded-[37px] md:p-8">
            <SectionHeading
              align="left"
              eyebrow={t('আমাদের অঙ্গীকার', 'OUR PROMISE')}
              title={t('যে কথাগুলো আমরা রাখি', 'The promises we keep')}
            />
            <ul className="mt-6 grid gap-x-10 gap-y-4 md:mt-8 lg:grid-cols-2">
              {promises.map((promise) => (
                <li key={promise.en} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF7F7] text-aqua-600">
                    <Check size={17} aria-hidden="true" />
                  </span>
                  <p className="text-[15px] leading-relaxed text-navy-900/85 md:text-base">{t(promise.bn, promise.en)}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 07 · PRICING PREVIEW ================= */

const PACKAGES = [
  {
    name: 'Essential Website',
    price: 3999,
    descBn: 'Personal Portfolio ও সাধারণ ওয়েবসাইটের জন্য।',
    descEn: 'For personal portfolios and simple websites with clearly defined requirements.',
    pointsBn: ['পরিচয়, দক্ষতা ও কাজের অংশ', 'মোবাইল উপযোগী ডিজাইন', 'যোগাযোগের লিংক'],
    pointsEn: ['Introduction, skills and work sections', 'Mobile friendly design', 'Contact links'],
    featured: false,
  },
  {
    name: 'Professional Website',
    price: 6999,
    descBn: 'বহু পেজের Personal, Professional ও Business Website-এর জন্য।',
    descEn: 'For multi-page personal, professional, and business websites.',
    pointsBn: ['একাধিক পেজ ও বিস্তারিত অংশ', 'সেবা, প্রজেক্ট ও অভিজ্ঞতার জায়গা', 'জিজ্ঞাসার ফর্ম ও যোগাযোগ'],
    pointsEn: ['Multiple pages and detailed sections', 'Room for services, projects and experience', 'Enquiry form and contact'],
    featured: true,
  },
  {
    name: 'Custom Website',
    price: 14999,
    descBn: 'Advanced Features, E-commerce ও বিশেষ প্রয়োজনের ওয়েবসাইটের জন্য।',
    descEn: 'For projects requiring advanced functionality, e-commerce, or tailored solutions.',
    pointsBn: ['বিশেষ ফিচার ও কাঠামো', 'E-commerce ও ক্যাটালগ', 'প্রয়োজন অনুযায়ী পরিকল্পনা'],
    pointsEn: ['Special features and structure', 'E-commerce and catalogue', 'Planned around your requirements'],
    featured: false,
  },
] as const;

function PricingPreview() {
  const { t, price, num } = useLanguage();
  return (
    <section id="pricing-preview" className="bg-white py-16 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <SectionHead
          eyebrowBn="প্যাকেজ"
          eyebrowEn="PRICING"
          titleBn="কাজের পরিধি অনুযায়ী স্পষ্ট মূল্য।"
          titleEn="Clear Pricing. Defined Scope."
          subBn="প্রতিটি ওয়েবসাইটের প্রয়োজন আলাদা। পেজের সংখ্যা, ডিজাইনের জটিলতা ও প্রয়োজনীয় ফিচার অনুযায়ী প্রজেক্টের মূল্য নির্ধারণ করা হয়।"
          subEn="Every website has different requirements. Pricing depends on the number of pages, design complexity, and functionality needed for your project."
        />

        <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-3">
          {PACKAGES.map((p, i) => (
            <Reveal key={p.name} delay={i * 120} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-[30px] border p-6 md:p-8 ${
                  p.featured
                    ? 'border-aqua-400 bg-white shadow-lift ring-2 ring-aqua-400/60 dark:bg-navy-900 lg:-translate-y-2'
                    : 'border-[#E5EFF1] bg-white dark:border-white/10 dark:bg-navy-900'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-aqua-400 px-4 py-1 text-xs font-bold text-navy-950">
                    {t('বেশিরভাগ প্রজেক্টের জন্য', 'For most projects')}
                  </span>
                )}
                <h3 className="text-xl font-bold text-navy-900 dark:text-white">{p.name}</h3>
                <p className={`font-display mt-4 text-5xl font-bold tabular-nums ${p.featured ? 'text-aqua-600 dark:text-aqua-300' : 'text-navy-900 dark:text-white'}`}>{price(p.price)}</p>
                <p className="mt-1 text-sm font-semibold text-[#475D65] dark:text-slate-400">
                  {t('এই প্যাকেজের নির্দিষ্ট দাম, পরিধি লিখিতভাবে ঠিক করা হয়', 'Exact package price, scope agreed in writing')}
                </p>
                <p className="mt-4 leading-relaxed text-[#475D65] dark:text-slate-300">{t(p.descBn, p.descEn)}</p>
                <ul className="mb-7 mt-5 space-y-2.5">
                  {(t('bn', 'en') === 'bn' ? p.pointsBn : p.pointsEn).map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-navy-900/85 dark:text-slate-200">
                      <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600 dark:text-aqua-300" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/pricing"
                  aria-label={t(`${p.name} প্যাকেজের বিস্তারিত ও দাম দেখুন`, `See ${p.name} package details and pricing`)}
                  className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold ${
                    p.featured ? 'btn-aqua' : 'btn-outline'
                  }`}
                >
                  {t('বিস্তারিত দেখুন', 'See Details')}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <p className="mt-10 max-w-3xl leading-relaxed text-[#475D65] dark:text-slate-300">
            {t(
              'ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে, কোনো লুকানো খরচ নেই। আপডেট ও রক্ষণাবেক্ষণ প্রয়োজন অনুযায়ী আলোচনা করে ঠিক করা যায়।',
              'Domain and hosting are not included in the package price. You pay for them separately, in your own name, with no hidden cost. Updates and maintenance can be arranged by agreement.',
            )}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 08 · FAQ ================= */

const FAQS = [
  {
    qBn: 'Shafol কী ধরনের ওয়েবসাইট তৈরি করে?',
    qEn: 'What types of websites does Shafol create?',
    aBn: 'আমরা Personal Portfolio, Professional, Business, Brand, Organization, E-commerce এবং Custom Website তৈরি করি।',
    aEn: 'We create personal portfolio, professional, business, brand, organization, e-commerce, and custom websites.',
  },
  {
    qBn: 'ওয়েবসাইট তৈরি করতে আমার কাছ থেকে কী কী তথ্য লাগবে?',
    qEn: 'What information do you need to build my website?',
    aBn: 'প্রথমে আপনার প্রয়োজন নিয়ে আলোচনা করি। প্রজেক্ট অনুযায়ী আপনার পরিচিতি, কনটেন্ট, ছবি, কাজের নমুনা, সার্ভিস ও যোগাযোগের তথ্য প্রয়োজন হতে পারে।',
    aEn: 'We first discuss your requirements. Depending on your project, we may need your introduction, content, images, projects, services, and contact information.',
  },
  {
    qBn: 'আমি কি ওয়েবসাইটে আমার CV ও প্রজেক্ট যুক্ত করতে পারব?',
    qEn: 'Can I include my CV and project portfolio?',
    aBn: 'হ্যাঁ। আপনার CV, অভিজ্ঞতা, দক্ষতা, নির্বাচিত প্রজেক্ট, অর্জন ও অন্যান্য প্রয়োজনীয় তথ্য যুক্ত করা যাবে।',
    aEn: 'Yes. A personal website can include your CV, experience, skills, selected projects, achievements, and other relevant information.',
  },
  {
    qBn: 'আমার ওয়েবসাইট কি মোবাইলে ভালোভাবে দেখা যাবে?',
    qEn: 'Will my website work on mobile devices?',
    aBn: 'আমরা মোবাইল, ট্যাবলেট ও কম্পিউটারের উপযোগী Responsive Website তৈরি করি।',
    aEn: 'We design responsive websites for mobile, tablet, and desktop screens.',
  },
  {
    qBn: 'একটি ওয়েবসাইট তৈরি করতে কত খরচ হয়?',
    qEn: 'How much does a website cost?',
    aBn: 'ওয়েবসাইটের ধরন, পেজের সংখ্যা, ডিজাইনের প্রয়োজন ও অতিরিক্ত ফিচারের ওপর খরচ নির্ভর করে। প্যাকেজ শুরু ৩,৯৯৯ টাকা থেকে, বিস্তারিত মূল্যের পেজে আছে।',
    aEn: 'The cost depends on the project type, number of pages, design requirements, and additional functionality. Packages start at Tk 3,999, with details on the Pricing page.',
  },
  {
    qBn: 'ওয়েবসাইট তৈরি করতে কত দিন সময় লাগে?',
    qEn: 'How long does website development take?',
    aBn: 'প্রজেক্টের কাজের পরিধি, প্রয়োজনীয় ফিচার ও কনটেন্টের প্রস্তুতির ওপর সময় নির্ভর করে। কাজ শুরুর আগেই সময়সীমা আলোচনা করে ঠিক করা হয়।',
    aEn: 'The timeline depends on the project scope, functionality, and availability of the required content. The timeline is agreed before work begins.',
  },
  {
    qBn: 'ওয়েবসাইট চালু হওয়ার পর কি পরিবর্তন করা যাবে?',
    qEn: 'Can my website be updated after launch?',
    aBn: 'হ্যাঁ। আপনার প্রয়োজন ও সার্ভিস চুক্তি অনুযায়ী ওয়েবসাইট আপডেট ও রক্ষণাবেক্ষণের ব্যবস্থা করা যাবে।',
    aEn: 'Yes. Updates and maintenance can be arranged according to your requirements and service agreement.',
  },
] as const;

function FaqSection() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="scroll-mt-24 bg-[#F7FAFC] py-16 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto grid grid-cols-1 max-w-[1200px] gap-8 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">{t('প্রশ্নোত্তর', 'FAQ')}</p>
            <h2 className="text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
              {t('কাজ শুরুর আগে কিছু প্রয়োজনীয় তথ্য।', 'Things Worth Knowing Before You Start.')}
            </h2>
            <Link to="/faq" className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-bold text-aqua-600 dark:text-aqua-300">
              {t('সব প্রশ্নোত্তর দেখুন', 'See all questions')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <p className="mt-6 leading-relaxed text-navy-900/70 dark:text-slate-300">{t('নতুন হলে আগে সেবাগুলো দেখুন, সফলের পেছনের মানুষদের চিনুন, অথবা সিদ্ধান্তের আগে ব্লগের গাইডগুলো পড়ুন।', 'New here? Browse our services, meet the people behind Shafol, or read the blog guides before you decide.')} <Link className="font-bold text-aqua-600 underline dark:text-aqua-300" to="/services">{t('সেবাগুলো দেখুন', 'Browse our services')}</Link> · <Link className="font-bold text-aqua-600 underline dark:text-aqua-300" to="/about">{t('আমাদের সম্পর্কে জানুন', 'Meet the people behind Shafol')}</Link> · <Link className="font-bold text-aqua-600 underline dark:text-aqua-300" to="/blog">{t('ব্লগ গাইড পড়ুন', 'Read the blog guides')}</Link></p>
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-8">
          <div className="divide-y divide-[#E5EFF1] rounded-[30px] border border-[#E5EFF1] bg-white shadow-card dark:divide-white/10 dark:border-white/10 dark:bg-navy-900">
            {FAQS.map((f, i) => {
              const expanded = open === i;
              return (
                <div key={f.qEn}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={expanded}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(expanded ? -1 : i)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-lg font-bold text-navy-900 transition-colors hover:text-aqua-600 dark:text-white dark:hover:text-aqua-300"
                    >
                      {t(f.qBn, f.qEn)}
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                          expanded
                            ? 'border-navy-900 bg-navy-900 text-white'
                            : 'border-[#E5EFF1] text-aqua-600 dark:border-white/15 dark:text-aqua-300'
                        }`}
                        aria-hidden="true"
                      >
                        {expanded ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    hidden={!expanded}
                    className="px-6 pb-6 leading-relaxed text-[#475D65] dark:text-slate-300"
                  >
                    {t(f.aBn, f.aEn)}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 09 · START A PROJECT ================= */

const SITE_TYPES = [
  { bn: 'Personal Portfolio', en: 'Personal Portfolio' },
  { bn: 'Professional Website', en: 'Professional Website' },
  { bn: 'Business & Brand', en: 'Business & Brand' },
  { bn: 'E-commerce', en: 'E-commerce' },
  { bn: 'Organization', en: 'Organization' },
  { bn: 'Landing Page', en: 'Landing Page' },
  { bn: 'অন্য কিছু', en: 'Other' },
] as const;

const BUDGETS = [
  { bn: '৫,০০০ টাকার মধ্যে', en: 'Under Tk 5,000' },
  { bn: '৫,০০০ থেকে ১০,০০০ টাকা', en: 'Tk 5,000 to 10,000' },
  { bn: '১০,০০০ টাকার বেশি', en: 'Above Tk 10,000' },
  { bn: 'এখনো ঠিক করিনি', en: 'Not sure yet' },
] as const;

function ProjectStarter() {
  const { t, lang } = useLanguage();
  const [step, setStep] = useState(0);
  const [typeIdx, setTypeIdx] = useState<number | null>(null);
  const [requirements, setRequirements] = useState('');
  const [budgetIdx, setBudgetIdx] = useState<number | null>(null);
  const [error, setError] = useState('');

  const typeLabel = typeIdx === null ? '' : lang === 'bn' ? SITE_TYPES[typeIdx].bn : SITE_TYPES[typeIdx].en;
  const budgetLabel =
    budgetIdx === null
      ? t('জানানো হয়নি', 'Not specified')
      : lang === 'bn'
        ? BUDGETS[budgetIdx].bn
        : BUDGETS[budgetIdx].en;

  const summary = t(
    `আসসালামু আলাইকুম, আমি একটি ওয়েবসাইট বানাতে চাই।\nওয়েবসাইটের ধরন: ${typeLabel}\nপ্রয়োজন: ${requirements.trim() || 'আলোচনা করে ঠিক করতে চাই'}\nআনুমানিক বাজেট: ${budgetLabel}`,
    `Hello, I would like a website built.\nWebsite type: ${typeLabel}\nRequirements: ${requirements.trim() || 'To be discussed'}\nEstimated budget: ${budgetLabel}`,
  );

  const next = () => {
    if (step === 0 && typeIdx === null) {
      setError(t('আগে ওয়েবসাইটের ধরন বেছে নিন।', 'Please choose a website type first.'));
      return;
    }
    setError('');
    setStep((s) => Math.min(s + 1, 3));
  };

  const chipClass = (selected: boolean) =>
    `min-h-[48px] rounded-full border px-5 py-2.5 font-semibold transition active:scale-[0.97] ${
      selected
        ? 'border-navy-900 bg-navy-900 text-white'
        : 'border-[#E5EFF1] bg-white text-navy-900/80 hover:border-aqua-300 hover:text-navy-900 dark:border-white/15 dark:bg-navy-900 dark:text-slate-200'
    }`;

  const stepLabels = [
    t('ওয়েবসাইটের ধরন', 'Website Type'),
    t('আপনার প্রয়োজন', 'Project Requirements'),
    t('আনুমানিক বাজেট', 'Estimated Budget'),
    t('সারসংক্ষেপ', 'Summary'),
  ];

  return (
    <section id="start-project" className="bg-white py-16 transition-colors dark:bg-navy-950 md:py-24">
      <div className="mx-auto grid grid-cols-1 max-w-[1200px] gap-8 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">{t('প্রজেক্ট শুরু', 'START A PROJECT')}</p>
          <h2 className="text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
            {t('ওয়েবসাইট তৈরির পরিকল্পনা করছেন?', 'Have a Website in Mind?')}
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-[#475D65] dark:text-slate-300">
            {t(
              'আপনার ওয়েবসাইটের ধারণা ও প্রয়োজন সম্পর্কে আমাদের জানান। সম্ভাব্য সমাধান, কাজের পরিধি ও পরবর্তী ধাপ নিয়ে আলোচনা করি।',
              'Tell us a little about your idea and requirements. We will discuss the possible approach, project scope, and next steps.',
            )}
          </p>
          <a
            href={waLink(t('আসসালামু আলাইকুম, আমি ওয়েবসাইট নিয়ে কথা বলতে চাই।', 'Hello, I would like to talk about a website.'))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-7 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold sm:inline-flex sm:w-auto"
          >
            <MessageCircle size={19} aria-hidden="true" />
            {t('WhatsApp-এ কথা বলুন', 'Talk on WhatsApp')}
          </a>
          <ul className="mt-8 space-y-3 text-base text-[#475D65] dark:text-slate-300">
            {[t('ডোমেইন আপনার নিজের নামে থাকবে', 'The domain stays in your own name'), t('দাম আগেই জানিয়ে দেওয়া হয়, লুকানো খরচ নেই', 'The price is told upfront, with no hidden cost'), t('কাজ শুরুর আগেই পরিধি ও সময় ঠিক করা হয়', 'Scope and timeline are agreed before work begins')].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-aqua-600 dark:text-aqua-300" />
                {line}
              </li>
            ))}
          </ul>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-[30px] border border-[#E5EFF1] bg-white p-6 shadow-card dark:border-white/10 dark:bg-navy-900 md:p-8">
            <ol className="flex flex-wrap gap-2" aria-label={t('প্রজেক্ট শুরুর ধাপ', 'Project starter steps')}>
              {stepLabels.map((label, i) => (
                <li key={label}>
                  <button
                    type="button"
                    disabled={i > step && !(i === 1 && typeIdx !== null)}
                    onClick={() => {
                      if (i < step) setStep(i);
                    }}
                    aria-current={i === step ? 'step' : undefined}
                    className={`min-h-[44px] rounded-full px-3.5 py-1.5 text-sm font-bold transition ${
                      i === step
                        ? 'bg-aqua-400 text-navy-950'
                        : i < step
                          ? 'bg-[#EAF7F7] text-aqua-600 hover:bg-aqua-100 dark:bg-aqua-400/15 dark:text-aqua-300'
                          : 'bg-[#F4FAFB] text-[#475D65] dark:bg-white/5 dark:text-slate-400'
                    }`}
                  >
                    {i + 1}<span className="hidden sm:inline">. {label}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="mt-7 min-h-[190px]">
              {step === 0 && (
                <fieldset>
                  <legend className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('কী ধরনের ওয়েবসাইট চান?', 'What type of website do you need?')}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {SITE_TYPES.map((s, i) => (
                      <button
                        key={s.en}
                        type="button"
                        aria-pressed={typeIdx === i}
                        onClick={() => {
                          setTypeIdx(i);
                          setError('');
                        }}
                        className={chipClass(typeIdx === i)}
                      >
                        {t(s.bn, s.en)}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}

              {step === 1 && (
                <div>
                  <label htmlFor="starter-requirements" className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('আপনার প্রয়োজন সংক্ষেপে লিখুন', 'Briefly describe your requirements')}
                  </label>
                  <textarea
                    id="starter-requirements"
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    rows={4}
                    placeholder={t(
                      'যেমন: আমার পোর্টফোলিওর জন্য ওয়েবসাইট, কাজের নমুনা আর CV থাকবে।',
                      'For example: a portfolio website with my work samples and CV.',
                    )}
                    className="mt-4 w-full rounded-2xl border border-[#E5EFF1] bg-[#F4FAFB] px-4 py-3.5 text-base leading-relaxed text-navy-900 placeholder:text-[#475D65] focus:border-aqua-400 focus:outline-none dark:border-white/10 dark:bg-navy-950/60 dark:text-white"
                  />
                  <p className="mt-2 text-sm text-[#475D65] dark:text-slate-400">
                    {t('না লিখলেও চলবে, আলোচনায় ঠিক করা যাবে।', 'You can leave this blank and discuss it with us.')}
                  </p>
                </div>
              )}

              {step === 2 && (
                <fieldset>
                  <legend className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('আনুমানিক বাজেট কত? (ঐচ্ছিক)', 'Estimated budget (optional)')}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {BUDGETS.map((b, i) => (
                      <button
                        key={b.en}
                        type="button"
                        aria-pressed={budgetIdx === i}
                        onClick={() => setBudgetIdx(budgetIdx === i ? null : i)}
                        className={chipClass(budgetIdx === i)}
                      >
                        {t(b.bn, b.en)}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-[#475D65] dark:text-slate-400">
                    {t('বাজেট না জানালেও চলবে, পরের ধাপে যান।', 'You may skip this and continue.')}
                  </p>
                </fieldset>
              )}

              {step === 3 && (
                <div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                    {t('আপনার প্রজেক্টের সারসংক্ষেপ', 'Your project summary')}
                  </h3>
                  <dl className="mt-4 space-y-3 rounded-2xl bg-[#F4FAFB] p-5 dark:bg-navy-950/60">
                    <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-2">
                      <dt className="font-semibold text-[#475D65] dark:text-slate-400">{t('ওয়েবসাইটের ধরন', 'Website type')}</dt>
                      <dd className="font-bold text-navy-900 dark:text-white">{typeLabel}</dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-2">
                      <dt className="font-semibold text-[#475D65] dark:text-slate-400">{t('প্রয়োজন', 'Requirements')}</dt>
                      <dd className="max-w-sm text-left font-bold sm:text-right text-navy-900 dark:text-white">
                        {requirements.trim() || t('আলোচনা করে ঠিক করতে চাই', 'To be discussed')}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-2">
                      <dt className="font-semibold text-[#475D65] dark:text-slate-400">{t('আনুমানিক বাজেট', 'Estimated budget')}</dt>
                      <dd className="font-bold text-navy-900 dark:text-white">{budgetLabel}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-sm text-[#475D65] dark:text-slate-400">
                    {t('কিছু বদলাতে চাইলে উপরের ধাপে ক্লিক করে সম্পাদনা করুন।', 'To change anything, click a step above and edit.')}
                  </p>
                </div>
              )}
            </div>

            {error && (
              <p role="alert" className="mt-3 font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5EFF1] pt-6 dark:border-white/10">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="btn-outline rounded-full px-6 py-3.5 font-bold"
                >
                  {t('পেছনে', 'Back')}
                </button>
              )}
              {step < 3 ? (
                <button type="button" onClick={next} className="btn-aqua inline-flex flex-1 items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold sm:flex-none">
                  {step === 2 && budgetIdx === null ? t('এড়িয়ে যান', 'Skip') : t('পরের ধাপ', 'Continue')}
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              ) : (
                <a
                  href={waLink(summary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-aqua inline-flex flex-1 items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-bold sm:flex-none"
                >
                  <MessageCircle size={19} aria-hidden="true" />
                  {t('প্রজেক্ট শুরু করুন', 'Start Your Project')}
                </a>
              )}
            </div>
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
      <section className="relative overflow-hidden bg-[#F7FAFC] pb-12 pt-24 md:pb-20 md:pt-36">
        <div
          aria-hidden="true"
          className="hero-mesh pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 85% 0%, rgba(0,180,216,0.14), transparent 65%), radial-gradient(ellipse 45% 40% at 0% 20%, rgba(0,119,182,0.08), transparent 65%)',
          }}
        />
        <div className="relative mx-auto grid grid-cols-1 max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600">
              {t('ওয়েবসাইট ডিজাইন স্টুডিও', 'WEBSITE DESIGN STUDIO')}
            </p>
            <h1 className="font-hero mt-5 text-[clamp(40px,11vw,72px)] font-semibold leading-[1.08] tracking-tight">
              <span className="sr-only">
                {t(
                  'সফল Shafol: বাংলাদেশে Personal Portfolio ও Professional Website Design Studio। ',
                  'Shafol: Personal Portfolio & Professional Website Design Studio in Bangladesh. ',
                )}
              </span>
              <span className="block text-navy-900">{t('তুমি সফল হলে,', 'If you succeed,')}</span>
              <span className="block text-aqua-600">{t('সফল হবে বাংলাদেশ', 'Bangladesh will succeed')}</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475D65] sm:mt-6 sm:text-lg">
              {t(
                'শিক্ষার্থী, পেশাজীবী, ফ্রিল্যান্সার ও উদ্যোক্তাদের জন্য Personal Portfolio এবং Professional Website তৈরি করি। পাশাপাশি Business, Brand ও Organization Website নিয়েও কাজ করি।',
                'Shafol is a website design and development studio in Bangladesh. We build personal portfolio websites and professional websites for students, professionals, freelancers and entrepreneurs, alongside business and organization websites.',
              )}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                to="/work"
                className="btn-aqua flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                {t('আমাদের কাজ দেখুন', 'See Our Work')}
                <ArrowRight size={19} aria-hidden="true" />
              </Link>
              <a
                href={waLink(t('আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my brand.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 font-semibold text-navy-900 underline decoration-aqua-400 decoration-2 underline-offset-4 transition hover:text-aqua-600"
              >
                <MessageCircle size={19} aria-hidden="true" className="text-aqua-600" />
                {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
              </a>
            </div>
            <div className="mt-8">
              <StudioStatus />
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#D7E6EC] pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {[
                { valueBn: '২৭', valueEn: '27', labelBn: 'লেবেল করা ডেমো', labelEn: 'labelled demos', to: '/work', ariaBn: 'সফলের ২৭টি লেবেল করা ডেমো ওয়েবসাইট দেখুন', ariaEn: 'See the 27 labelled Shafol demo websites' },
                { valueBn: '১', valueEn: '1', labelBn: 'আসল লাইভ প্রজেক্ট', labelEn: 'real live project', to: '/work', ariaBn: 'সফলের আসল লাইভ প্রজেক্ট English Language Society of MBSTU দেখুন', ariaEn: 'See the real live Shafol project, English Language Society of MBSTU' },
                { valueBn: '৳৩,৯৯৯', valueEn: 'Tk 3,999', labelBn: 'থেকে প্যাকেজ', labelEn: 'packages from', to: '/pricing', ariaBn: 'সফলের ওয়েবসাইট প্যাকেজের দাম দেখুন, ৩,৯৯৯ টাকা থেকে', ariaEn: 'See Shafol website package pricing from Tk 3,999' },
                { valueBn: '৭ দিন', valueEn: '7 days', labelBn: 'পরিধি, কনটেন্ট ও অগ্রিম ঠিক হলে প্রথম ড্রাফট', labelEn: 'first draft after scope, content and advance are final', to: '/pricing', ariaBn: 'সফলের ড্রাফট ও প্যাকেজের শর্ত দেখুন', ariaEn: 'See Shafol draft timeline and package terms' },
              ].map((item) => (
                <div key={item.labelEn}>
                  <dt className="sr-only">{t(item.labelBn, item.labelEn)}</dt>
                  <dd>
                    <Link to={item.to} aria-label={t(item.ariaBn, item.ariaEn)} className="group block min-h-[44px]">
                      <span className="font-display block whitespace-nowrap text-[clamp(22px,2.6vw,30px)] font-semibold leading-none tabular-nums tracking-tight text-navy-900 group-hover:text-aqua-700">{t(item.valueBn, item.valueEn)}</span>
                      <span className="mt-1.5 block text-[13px] font-medium leading-snug text-[#475D65]">{t(item.labelBn, item.labelEn)}</span>
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
            <a href="#portfolio" className="mt-6 hidden min-h-[44px] items-center gap-2 text-sm font-semibold text-aqua-700 hover:text-aqua-600 md:inline-flex">
              {t('নিচে লাইভ কাজ দেখুন', 'Scroll to live work')}
              <ArrowRight size={16} aria-hidden="true" className="rotate-90" />
            </a>
          </div>
          <Reveal immediate className="lg:col-span-6">
            <div className="rounded-[30px] border border-[#E5EFF1] bg-white p-2 shadow-card sm:p-3 md:rounded-[37px]">
              <div className="overflow-hidden rounded-[24px] border border-[#E5EFF1] bg-white md:rounded-[30px]">
                <div className="flex items-center gap-2 border-b border-[#E5EFF1] bg-[#F7FAFC] px-4 py-3 md:px-5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-aqua-400" />
                  </span>
                  <span className="ml-2 truncate rounded-full bg-white px-3 py-1 font-mono text-xs font-medium text-[#475D65]">
                    elsmbstu.qzz.io
                  </span>
                  <span className="ml-auto shrink-0 rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                    {t('আসল সাইট', 'REAL SITE')}
                  </span>
                </div>
                <picture>
                  <source media="(max-width: 640px)" srcSet="/els-homepage-mobile.webp" type="image/webp" />
                  <source srcSet="/els-homepage.webp" type="image/webp" />
                  <img
                    src="/els-homepage.webp" srcSet="/els-homepage-mobile.webp 480w, /els-homepage.webp 1400w" sizes="(max-width: 640px) 100vw, 800px"
                    alt={t('English Language Society-র ওয়েবসাইটের হোমপেজ', 'Homepage of the English Language Society website')}
                    width={1400}
                    height={990}
                    loading="eager"
                    decoding="async"
                    className="block aspect-[4/3] w-full object-cover object-top"
                  />
                </picture>
              </div>
              <p className="px-2 pb-2 pt-4 text-[13px] font-semibold text-navy-900 md:px-3 md:text-sm">
                English Language Society of MBSTU
                <span className="font-normal text-[#475D65]"> · {t('আসল লাইভ প্রজেক্ট', 'Real live project')}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= LIVE DEMOS STRIP ================= */}
      <RealSitesStrip />

      {/* ================= THE PROBLEM: DATA FIELD ================= */}
      <section className="bg-[#F7FAFC] py-14 transition-colors dark:bg-navy-950 md:py-24">
        <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
                {t('টাঙ্গাইল, হাতে যাচাই করা গবেষণা', 'TANGAIL, HAND-VERIFIED RESEARCH')}
              </p>
              <div className="font-display mt-4 text-[clamp(72px,10vw,112px)] font-semibold leading-none tabular-nums tracking-tight text-navy-900 dark:text-white">
                <CountUp end={1316} />
              </div>
              <h2 className="mt-4 max-w-md text-[clamp(28px,3.5vw,40px)] font-semibold leading-[1.12] tracking-tight text-navy-900 dark:text-white">
                {t('ভালো কাজ, কিন্তু অনলাইনে অদৃশ্য।', 'Good work, invisible online.')}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#475D65] dark:text-slate-300">
                {t(
                  'টাঙ্গাইল সদরের ব্যবসাগুলো একে একে হাতে যাচাই করেছি। ভালো কাজ থাকলেও অনেক ব্র্যান্ডকে অনলাইনে খুঁজে পাওয়া কঠিন। কাস্টমার আগে অনলাইনে দেখে, তারপর সিদ্ধান্ত নেয়।',
                  'We verified Tangail Sadar businesses one by one, by hand. Even with good work, many brands are hard to find online. Customers look online first, then decide.',
                )}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#475D65] dark:text-slate-400">
                {t('টাঙ্গাইল সদরে ব্যবসা একে একে যাচাই করা', 'Tangail Sadar businesses verified one by one')}
              </p>
              <p className="mt-6">
                <Link to="/work" className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-aqua-700 underline decoration-aqua-400 decoration-2 underline-offset-4 hover:text-aqua-600 dark:text-aqua-300">
                  {t('২৭টি ডেমো আর ১টি আসল সাইট দেখুন', 'See the 27 demos and 1 real site')}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </p>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-7">
              <figure className="rounded-[30px] border border-[#E5EFF1] bg-white p-5 shadow-card dark:border-white/10 dark:bg-navy-900 md:rounded-[37px] md:p-9">
                <DataField />
                <figcaption className="mt-6 text-[13px] font-medium text-[#475D65] dark:text-slate-300 md:text-sm md:font-semibold">
                  {t(
                    'প্রতিটি ঘর একটি ওয়েবসাইট: ২৭টি লেবেল করা ডেমো, আর গাঢ় ঘরটি আসল লাইভ প্রজেক্ট, English Language Society of MBSTU।',
                    'Each tile is one website: 27 labelled demos, and the navy tile is the real live project, English Language Society of MBSTU.',
                  )}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= JOURNEY: INVISIBLE TO VISIBLE ================= */}
      <section id="process" className="scroll-mt-24 bg-white py-14 transition-colors dark:bg-navy-950 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow={t('প্রক্রিয়া', 'PROCESS')}
            title={t('অদৃশ্য থেকে দৃশ্যমান, মাত্র ৩টি ধাপে', 'Invisible to visible, in just 3 steps')}
            subtitle={t('কথা থেকে লাইভ ওয়েবসাইট। কোনো টেকনিক্যাল ঝামেলা নেই, আমরা সব কাজ করব, আপনি শুধু দেখে বলবেন।', 'From a conversation to a live website. No technical hassle, we do all the work, you just look and tell us.')}
          />
          <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.bn.title} delay={i * 120} className="h-full">
                <article className="h-full rounded-[30px] border border-[#E5EFF1] bg-[#F7FAFC] p-6 shadow-card dark:border-white/10 dark:bg-navy-900 md:p-8">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#EAF7F7] text-aqua-600 dark:bg-aqua-400/15 dark:text-aqua-300">
                      <s.icon size={22} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-sm font-medium tabular-nums text-aqua-600 dark:text-aqua-300">
                      {t(['০১', '০২', '০৩'][i], ['01', '02', '03'][i])}
                    </span>
                  </div>
                  <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.08em] text-aqua-600 dark:text-aqua-300">
                    {t(
                      ['কথোপকথন', 'ডিজাইনের দিক ঠিক করা', 'লাইভ ওয়েবসাইট'][i],
                      ['CONVERSATION', 'DESIGN DIRECTION', 'LIVE WEBSITE'][i],
                    )}
                  </p>
                  <h3 className="mt-2 text-[22px] font-semibold leading-snug text-navy-900 dark:text-white">{t(s.bn.title, s.en.title)}</h3>
                  <p className="mt-2 leading-relaxed text-[#475D65] dark:text-slate-300">{t(s.bn.desc, s.en.desc)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ElsCaseStudy />
      <WebsiteExplorer />
      <WhyShafol />
      <IncludedInEveryWebsite />
      <OurPromise />
      <PricingPreview />
      <FaqSection />
      <ProjectStarter />

      <BigCTA />
    </>
  );
}
