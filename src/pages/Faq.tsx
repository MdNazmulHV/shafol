import { useState, useRef, type KeyboardEvent } from 'react';
import { ChevronDown, MessageCircle, Search } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

type FaqGroup = 'website' | 'money' | 'trust';

const GROUPS: { key: FaqGroup; bn: string; en: string }[] = [
  { key: 'website', bn: 'ওয়েবসাইট', en: 'The website' },
  { key: 'money', bn: 'টাকা', en: 'Money' },
  { key: 'trust', bn: 'আস্থা', en: 'Trust' },
];

const FAQS: { group: FaqGroup; bn: { q: string; a: string }; en: { q: string; a: string } }[] = [
  {
    group: 'website',
    bn: { q: 'ওয়েবসাইট বানাতে কী করতে হবে?', a: 'WhatsApp-এ মেসেজ করুন বা এই সাইটের ফর্মটি পূরণ করুন, ব্র্যান্ডের নাম আর কী বিক্রি করেন জানালেই হবে। আমরা কথা বলে দাম আর ডিজাইন ঠিক করব, তারপর কাজ শুরু করব।' },
    en: { q: 'What do I need to do to get a website?', a: 'Message us on WhatsApp or fill in the form on this site, just tell us your brand name and what you sell. We will talk through the price and design, then start the work.' },
  },
  {
    group: 'website',
    bn: { q: 'কত দিনে ওয়েবসাইট পাব?', a: 'প্যাকেজ অনুযায়ী, জনপ্রিয় প্যাকেজ ৩ দিনে, শুরু ও প্রিমিয়াম ৫ দিনে সম্পূর্ণ ওয়েবসাইট হাতে পাবেন।' },
    en: { q: 'How many days until I get my website?', a: 'By package, the Popular package in 3 days, Starter and Premium in 5 days, and you get the complete website.' },
  },
  {
    group: 'website',
    bn: { q: 'ডোমেইন কী? আমার কি দরকার?', a: 'ডোমেইন মানে আপনার ব্র্যান্ডের নিজের ওয়েব ঠিকানা, যেমন apnarbrand.com। এতে কাস্টমার সহজে খুঁজে পায় এবং বিশ্বাস বাড়ে। আমরাই সব সেটআপ করে দেব, আপনাকে কিছু করতে হবে না।' },
    en: { q: 'What is a domain? Do I need one?', a: "A domain is your brand's own web address, like apnarbrand.com. It helps customers find you easily and builds trust. We set everything up, you do nothing." },
  },
  {
    group: 'website',
    bn: { q: 'পণ্যের ছবি আমার কাছে না থাকলে কী হবে?', a: 'সমস্যা নেই। আপনার মোবাইলে তোলা ছবি দিলেই আমরা পরিষ্কার করে সাজিয়ে দেব। প্রিমিয়াম প্যাকেজে আমরা আপনার ব্যবসার ঠিকানায় এসে পণ্যের প্রফেশনাল ছবি তুলে দেই। ছবি ছাড়াও শুধু নাম-দাম দিয়ে শুরু করা যায়, পরে ছবি যোগ করা যাবে।' },
    en: { q: 'What if I do not have product photos?', a: 'No problem. Send us photos taken on your phone and we will clean them up and arrange them. In the Premium package we come to your business and take professional photos. You can also start with just names and prices, and add photos later.' },
  },
  {
    group: 'website',
    bn: { q: 'WhatsApp-এ অর্ডার মানে কী? কীভাবে কাজ করে?', a: 'কাস্টমার আপনার ওয়েবসাইটে পণ্য দেখে "অর্ডার করুন" বাটনে চাপলে আপনার WhatsApp-এ সরাসরি মেসেজ আসবে, কোন পণ্য চায় তা লেখা অবস্থায়। আপনি মেসেজে উত্তর দেবেন। কোনো মাঝখানের অ্যাপ বা কমিশন নেই।' },
    en: { q: 'What does WhatsApp order mean? How does it work?', a: 'When a customer sees a product on your website and taps the "Order" button, a message comes straight to your WhatsApp, with which product they want. You reply to the message. There is no middleman app and no commission.' },
  },
  {
    group: 'money',
    bn: { q: 'দাম কত? পরে কোনো লুকানো খরচ আছে?', a: 'প্যাকেজ অনুযায়ী ৳৩,৯৯৯, ৳৬,৯৯৯ ও ৳৯,৯৯৯, একবারের খরচ। প্যাকেজ পেজে সব স্পষ্ট লেখা আছে। পরে কোনো লুকানো বিল আসবে না। ডোমেইন-হোস্টিং দ্বিতীয় বছর থেকে বছরে ৳১,২০০ থেকে রিনিউ হয়।' },
    en: { q: 'How much does it cost? Any hidden cost later?', a: 'By package: Tk 3,999, Tk 6,999 and Tk 9,999, a one-time cost. Everything is written clearly on the Pricing page. No hidden bill will come later. Domain and hosting renew from the second year at Tk 1,200 a year.' },
  },
  {
    group: 'money',
    bn: { q: 'টাকা কীভাবে দেব? বিকাশ বা নগদ চলবে?', a: 'জি চলবে। বিকাশ, নগদ অথবা হাতে হাতে ক্যাশ, যেটা আপনার সুবিধা। কাজ শুরুর আগে ৫০%, কাজ শেষে বাকি ৫০%।' },
    en: { q: 'How do I pay? Does bKash or Nagad work?', a: 'Yes, they do. bKash, Nagad or cash in hand, whichever suits you. 50% before work starts, the remaining 50% after.' },
  },
  {
    group: 'trust',
    bn: { q: 'এক মাস পরে কী হবে? ওয়েবসাইট বন্ধ হয়ে যাবে?', a: 'না। ওয়েবসাইট আপনারই থাকবে, বন্ধ হবে না। মাসিক যত্ন (৳৫০০/মাস থেকে) নিলে আমরা নতুন পণ্য, দাম, ছবি নিয়মিত আপডেট করে রাখব। না নিলেও ওয়েবসাইট চলবে, শুধু আপডেট আপনাকে বলতে হবে।' },
    en: { q: 'What happens after one month? Will the website stop?', a: 'No. The website stays yours, it will not stop. If you take monthly care (from Tk 500/month), we keep new products, prices and photos updated regularly. Even without it the website keeps running, you just have to tell us the updates.' },
  },
  {
    group: 'trust',
    bn: { q: 'পছন্দ না হলে পরিবর্তন করা যাবে? কতবার?', a: 'জি যাবে। ওয়েবসাইট দেখে রং, সাজানো, লেখা, যা বদলাতে চান বলবেন। প্যাকেজ অনুযায়ী ১ থেকে ৬ বার ফ্রি পরিবর্তন আছে। এরপরেও ছোটখাটো পরিবর্তন নিয়ে আমরা কথা বলব, অন্যায্য কিছু চার্জ করব না।' },
    en: { q: 'Can I change it if I do not like it? How many times?', a: 'Yes, you can. Tell us what you want changed, colours, layout, text. Each package includes 1 to 6 free changes. Even after that, we will talk about small changes, we will not charge anything unfair.' },
  },
  {
    group: 'trust',
    bn: { q: 'স্মার্টফোন বা কম্পিউটার না থাকলে কি করব?', a: 'স্মার্টফোন থাকলেই যথেষ্ট, বেশিরভাগ কাজ আমরাই করব। ওয়েবসাইট কাস্টমার মোবাইলেই দেখবে। কম্পিউটার লাগবেই না। আপনাকে শুধু WhatsApp-এ ছবি-তথ্য পাঠাতে হবে, বাকি সব আমরা সামলাব।' },
    en: { q: 'What if I have no smartphone or computer?', a: 'A smartphone is enough, we do most of the work. Customers will see the website on their phones. You do not need a computer at all. You just send us photos and information on WhatsApp, and we handle the rest.' },
  },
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
                              <span className="flex items-start gap-3 text-[17px] font-semibold text-navy-900 dark:text-white">
                                <span className={`mt-0.5 font-inter text-sm font-bold ${isOpen ? 'text-aqua-700 dark:text-aqua-300' : 'text-navy-900/70 dark:text-slate-400'}`}>
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                {t(f.bn.q, f.en.q)}
                              </span>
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
