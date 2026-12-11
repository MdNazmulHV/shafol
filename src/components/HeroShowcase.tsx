import { useRef, useState } from 'react';
import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import BrowserMockup from './BrowserMockup';
import { ELS_URL } from './ElsShowcase';
import { DEMOS } from '@/lib/demos';
import { useLanguage } from '@/hooks/useLanguage';

type Category = {
  id: string;
  bn: string;
  en: string;
  demoName: string;
  statusBn: string;
  statusEn: string;
  noteBn: string;
  noteEn: string;
  includesBn: string[];
  includesEn: string[];
};

// Hero showcase categories. Every preview is an existing Shafol concept or
// demo site, labelled as such. None of these is presented as client work.
// The one real live project, ELS, is linked separately below the frame.
const CATEGORIES: Category[] = [
  {
    id: 'personal',
    bn: 'Personal Portfolio',
    en: 'Personal Portfolio',
    demoName: 'Artboard',
    statusBn: 'কনসেপ্ট ডেমো',
    statusEn: 'Concept demo',
    noteBn: 'ডিজাইন স্টুডিও ধাঁচের কনসেপ্ট প্রিভিউ। ব্যক্তিগত পোর্টফোলিওতে নিজের পরিচয় ও কাজ এভাবেই সাজানো যায়।',
    noteEn: 'A design studio style concept preview. A personal portfolio can present identity and work this way.',
    includesBn: ['পরিচয়', 'দক্ষতা', 'নির্বাচিত কাজ', 'যোগাযোগ'],
    includesEn: ['Introduction', 'Skills', 'Selected work', 'Contact'],
  },
  {
    id: 'professional',
    bn: 'Professional Website',
    en: 'Professional Website',
    demoName: 'Codebase',
    statusBn: 'কনসেপ্ট ডেমো',
    statusEn: 'Concept demo',
    noteBn: 'ডেভেলপার প্ল্যাটফর্ম ধাঁচের কনসেপ্ট প্রিভিউ। পেশাজীবীর ওয়েবসাইটে অভিজ্ঞতা ও সেবা পরিষ্কারভাবে থাকে।',
    noteEn: 'A developer platform style concept preview. A professional website keeps experience and services clear.',
    includesBn: ['পেশাগত পরিচয়', 'অভিজ্ঞতা', 'সেবা', 'যোগাযোগ'],
    includesEn: ['Professional profile', 'Experience', 'Services', 'Contact'],
  },
  {
    id: 'business',
    bn: 'Business Website',
    en: 'Business Website',
    demoName: 'Kacchi Adda',
    statusBn: 'ডেমো ওয়েবসাইট',
    statusEn: 'Demo website',
    noteBn: 'বিরিয়ানি হাউসের ডেমো ওয়েবসাইট। ব্যবসার পণ্য, ঠিকানা ও যোগাযোগ এক জায়গায় থাকে।',
    noteEn: 'A demo website for a biryani house. Products, address and contact sit in one place.',
    includesBn: ['ব্যবসার পরিচয়', 'পণ্য ও সেবা', 'ঠিকানা', 'যোগাযোগ'],
    includesEn: ['Business overview', 'Products and services', 'Address', 'Contact'],
  },
  {
    id: 'creative',
    bn: 'Creative Brand',
    en: 'Creative Brand',
    demoName: 'FizzHouse',
    statusBn: 'কনসেপ্ট ডেমো',
    statusEn: 'Concept demo',
    noteBn: 'কাল্পনিক ক্রাফট সোডা ব্র্যান্ডের কনসেপ্ট ডেমো। ব্র্যান্ডের গল্প ও ভিজ্যুয়াল পরিচয় এখানে মূল বিষয়।',
    noteEn: 'Concept demo of a fictional craft soda brand. Brand story and visual identity lead here.',
    includesBn: ['ব্র্যান্ডের গল্প', 'পণ্য', 'ভিজ্যুয়াল পরিচয়', 'যোগাযোগ'],
    includesEn: ['Brand story', 'Products', 'Visual identity', 'Contact'],
  },
];

export default function HeroShowcase() {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const category = CATEGORIES[active];
  const demo = DEMOS.find((d) => d.name === category.demoName) ?? DEMOS[0];
  const host = demo.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const next = (active + dir + CATEGORIES.length) % CATEGORIES.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={t('ওয়েবসাইটের ধরন বেছে নিন', 'Choose a website type')}
        onKeyDown={onKeyDown}
        className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {CATEGORIES.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`hero-tab-${c.id}`}
            aria-selected={i === active}
            aria-controls="hero-showcase-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
              i === active
                ? 'border-navy-900 bg-navy-900 text-white dark:border-aqua-400 dark:bg-aqua-400 dark:text-navy-950'
                : 'border-slate-300 bg-white text-navy-900/70 hover:border-aqua-400 hover:text-navy-900 dark:border-white/15 dark:bg-navy-900 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {t(c.bn, c.en)}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="hero-showcase-panel"
        aria-labelledby={`hero-tab-${category.id}`}
        className="mt-5"
      >
        <div key={category.id} className="hero-showcase-in">
          <BrowserMockup
            url={host}
            href={demo.url}
            siteName={demo.name}
            linkLabel={t(`${demo.name} ডেমো ওয়েবসাইট খুলুন`, `Open the ${demo.name} demo website`)}
          >
            <img
              src={demo.shot}
              alt={t(demo.shotAltBn, demo.shotAltEn)}
              width={1400}
              height={990}
              loading={active === 0 ? 'eager' : 'lazy'}
              fetchPriority={active === 0 ? 'high' : 'auto'}
              className="aspect-[1400/990] w-full object-cover object-top"
            />
          </BrowserMockup>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 font-bold text-navy-900 dark:text-white">
                {demo.name}
                <span className="rounded-full bg-aqua-50 px-2.5 py-0.5 text-xs font-semibold text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                  {t(category.statusBn, category.statusEn)}
                </span>
              </p>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t(category.noteBn, category.noteEn)}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t('যা যা থাকতে পারে', 'What it can include')}>
                {(lang === 'bn' ? category.includesBn : category.includesEn).map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-navy-900/70 dark:border-white/10 dark:text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-aqua-700 transition hover:text-aqua-600 dark:text-aqua-300"
            >
              {t('লাইভ দেখুন', 'View live')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200 pt-4 text-sm text-navy-900/70 dark:border-white/10 dark:text-slate-300">
        <BadgeCheck size={16} className="shrink-0 text-aqua-600 dark:text-aqua-300" aria-hidden="true" />
        <span>
          {t('আসল লাইভ প্রজেক্ট:', 'Real live project:')}{' '}
          <a
            href={ELS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-navy-900 underline decoration-aqua-400 decoration-2 underline-offset-4 transition hover:text-aqua-700 dark:text-white dark:hover:text-aqua-300"
          >
            {t('ইংলিশ ল্যাঙ্গুয়েজ সোসাইটি, MBSTU', 'English Language Society, MBSTU')}
          </a>
        </span>
      </p>
    </div>
  );
}
