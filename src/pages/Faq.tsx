import { useState, useRef, type KeyboardEvent } from 'react';
import { ChevronDown, MessageCircle, Search } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

import { FAQS, type FaqGroup } from '@/data/faqs';

const GROUPS: { key: FaqGroup; bn: string; en: string }[] = [
  { key: 'website', bn: 'ওয়েবসাইট', en: 'The website' },
  { key: 'money', bn: 'টাকা', en: 'Money' },
  { key: 'trust', bn: 'আস্থা', en: 'Trust' },
];


export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState('');
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { t } = useLanguage();

  // Search (B110): match the question or the answer in the current language.
  const q = query.trim().toLowerCase();
  const matches = (i: number) => {
    if (!q) return true;
    const f = FAQS[i];
    return (
      t(f.bn.q, f.en.q).toLowerCase().includes(q) || t(f.bn.a, f.en.a).toLowerCase().includes(q)
    );
  };
  // Flat indices in display order (group order), for keyboard navigation.
  const visible = GROUPS.flatMap((g) =>
    FAQS.map((f, i) => ({ f, i })).filter(({ f, i }) => f.group === g.key && matches(i)).map(({ i }) => i),
  );

  const onFaqKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const pos = visible.indexOf(i);
    let next: number | null = null;
    if (e.key === 'ArrowDown') next = visible[(pos + 1) % visible.length];
    else if (e.key === 'ArrowUp') next = visible[(pos - 1 + visible.length) % visible.length];
    else if (e.key === 'Home') next = visible[0];
    else if (e.key === 'End') next = visible[visible.length - 1];
    if (next !== null && next !== undefined) {
      e.preventDefault();
      btnRefs.current[next]?.focus();
    }
  };

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
          <SectionHeading
          as="h1"
            title={t('ব্যবসায়ীদের সাধারণ প্রশ্নগুলোর উত্তর', 'Answers to the questions business owners ask most')}
            subtitle={t('যে প্রশ্নগুলো আমাদের কাছে সবচেয়ে বেশি আসে, সহজ উত্তরসহ। আপনার প্রশ্ন এখানে না থাকলে WhatsApp-এ জিজ্ঞেস করুন।', 'The questions that come to us most, with simple answers. If your question is not here, ask us on WhatsApp.')}
          />

          {/* Search (B110) */}
          <div className="relative mt-10">
            <label htmlFor="faq-search" className="sr-only">
              {t('প্রশ্ন খুঁজুন', 'Search questions')}
            </label>
            <Search size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/50 dark:text-slate-400" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('প্রশ্ন খুঁজুন...', 'Search questions...')}
              className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-base text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-900 dark:text-white dark:placeholder:text-slate-500"
            />
          </div>

          {visible.length === 0 ? (
            <div className="card-hover mt-10 rounded-3xl border border-slate-200 bg-white p-8 text-center dark:border-white/10 dark:bg-navy-900">
              <p className="text-lg font-semibold text-navy-900 dark:text-white">
                {t(`"${query.trim()}" নিয়ে কোনো প্রশ্ন পাওয়া যায়নি`, `No question matches "${query.trim()}"`)}
              </p>
              <p className="mt-2 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t('সরাসরি মেসেজ করুন, একজন মানুষ উত্তর দেবে।', 'Message us directly, a person will reply.')}
              </p>
              <a
                href={waLink(t('আসসালামু আলাইকুম, আমার কিছু প্রশ্ন আছে।', 'Hello, I have some questions.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-lg font-bold text-navy-950 transition-transform hover:scale-[1.03] active:scale-[0.97]"
              >
                <MessageCircle size={20} />
                {t('WhatsApp-এ প্রশ্ন করুন', 'Ask on WhatsApp')}
              </a>
            </div>
          ) : (
            GROUPS.map((g) => {
              const items = FAQS.map((f, i) => ({ f, i })).filter(
                ({ f, i }) => f.group === g.key && matches(i),
              );
              if (items.length === 0) return null;
              return (
                <div key={g.key} className="mt-10">
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                    {t(g.bn, g.en)}
                  </h2>
                  <div className="mt-4 space-y-3.5">
                    {items.map(({ f, i }) => {
                      const isOpen = open === i;
                      return (
                        <Reveal key={i} delay={0}>
                          <div
                            className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                              isOpen
                                ? 'border-aqua-400 bg-aqua-50 shadow-card dark:border-aqua-400/40 dark:bg-aqua-400/10'
                                : 'border-slate-200 bg-white hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900 dark:hover:border-aqua-400/50'
                            }`}
                          >
                            <button
                              id={`faq-button-${i}`}
                              ref={(el) => {
                                btnRefs.current[i] = el;
                              }}
                              onClick={() => setOpen(isOpen ? null : i)}
                              onKeyDown={(e) => onFaqKeyDown(e, i)}
                              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                              aria-expanded={isOpen}
                              aria-controls={`faq-panel-${i}`}
                            >
                              <h3 className="flex items-start gap-3 text-[17px] font-semibold text-navy-900 dark:text-white">
                                <span className={`mt-0.5 font-inter text-sm font-bold ${isOpen ? 'text-aqua-700 dark:text-aqua-300' : 'text-navy-900/70 dark:text-slate-400'}`}>
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                {t(f.bn.q, f.en.q)}
                              </h3>
                              <ChevronDown
                                size={22}
                                className={`shrink-0 text-aqua-600 transition-transform duration-300 dark:text-aqua-300 ${isOpen ? 'rotate-180' : ''}`}
                              />
                            </button>
                            <div
                              id={`faq-panel-${i}`}
                              role="region"
                              aria-labelledby={`faq-button-${i}`}
                              aria-hidden={!isOpen}
                              className="grid transition-all duration-300 ease-out"
                              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                            >
                              <div className="overflow-hidden">
                                <p className="px-6 pb-6 pl-6 text-base leading-relaxed text-navy-900/70 dark:text-slate-300 sm:pl-[3.25rem]">
                                  {t(f.bn.a, f.en.a)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}

          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
            <h2 className="text-xl font-bold dark:text-white">{t('Sources', 'Sources')}</h2>
            <ul className="mt-4 space-y-2 text-navy-900/70 dark:text-slate-300">
              <li><a className="underline" href="https://developers.google.com/search/docs/essentials" target="_blank" rel="noopener noreferrer">Google Search Essentials</a></li>
              <li><a className="underline" href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" target="_blank" rel="noopener noreferrer">Google structured data introduction</a></li>
              <li><a className="underline" href="https://www.w3.org/TR/wcag/" target="_blank" rel="noopener noreferrer">W3C Web Content Accessibility Guidelines</a></li>
              <li><a className="underline" href="https://www.schema.org/FAQPage" target="_blank" rel="noopener noreferrer">Schema.org FAQPage</a></li>
            </ul>
          </div>

          <Reveal delay={200}>
            <div className="card-hover mt-12 rounded-3xl border border-[#25D366]/30 bg-[#25D366]/10 p-8 text-center dark:border-[#25D366]/40 dark:bg-[#25D366]/15">
              <p className="text-lg font-semibold dark:text-white">{t('আরও প্রশ্ন আছে?', 'More questions?')}</p>
              <p className="mt-2 text-navy-900/70 dark:text-slate-300">{t('সরাসরি মেসেজ করুন, একজন মানুষ উত্তর দেবে।', 'Message us directly, a person will reply.')}</p>
              <a
                href={waLink(t('আসসালামু আলাইকুম, আমার কিছু প্রশ্ন আছে।', 'Hello, I have some questions.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-lg font-bold text-navy-950 transition-transform hover:scale-[1.03] active:scale-[0.97]"
              >
                <MessageCircle size={20} />
                {t('WhatsApp-এ প্রশ্ন করুন', 'Ask on WhatsApp')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <BigCTA />
    </>
  );
}
