import { useState } from 'react';
import { Search, MapPin, Lightbulb, MessageCircle, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

/**
 * Free Tools page (B106, B107). Two tools, both client-side, no data is
 * stored or sent anywhere. The Google checker does not check anything
 * itself: it opens a real Google search and teaches the visitor how to
 * read the result. The name tool only suggests Bengali name ideas.
 */

const SHOP_TYPES = [
  { key: 'fashion', bn: 'ফ্যাশন হাউস', en: 'Fashion House', words: ['ফ্যাশন', 'স্টাইল', 'পোশাক'] },
  { key: 'pharmacy', bn: 'ফার্মেসি', en: 'Pharmacy', words: ['ফার্মেসি', 'ঔষধ', 'সেবা'] },
  { key: 'bakery', bn: 'বেকারি', en: 'Bakery', words: ['বেকারি', 'মিষ্টি', 'স্বাদ'] },
  { key: 'electronics', bn: 'ইলেকট্রনিক্স', en: 'Electronics', words: ['ইলেকট্রনিক্স', 'টেক', 'গ্যাজেট'] },
  { key: 'grocery', bn: 'মুদি দোকান', en: 'Grocery Store', words: ['বাজার', 'স্টোর', 'দোকান'] },
  { key: 'other', bn: 'অন্যান্য', en: 'Other', words: ['স্টোর', 'দোকান', 'সেবা'] },
];

const POSITIVE = ['সেরা', 'নতুন', 'আলো', 'প্রিয়', 'সুন্দর', 'আপন'];

function nameIdeas(typeKey: string, area: string): string[] {
  const type = SHOP_TYPES.find((ty) => ty.key === typeKey) ?? SHOP_TYPES[0];
  const [w1, w2] = type.words;
  const p1 = POSITIVE[0];
  const p2 = POSITIVE[1];
  const a = area.trim();
  const ideas: string[] = [];
  if (a) ideas.push(`${a} ${w1}`);
  ideas.push(`${p1} ${w1}`);
  if (a) ideas.push(`${w1} ${a}`);
  ideas.push(`${p2} ${w2}`);
  if (a) ideas.push(`${a} ${p1} ${w1}`);
  ideas.push(`${w2} ${p1}`);
  return ideas.slice(0, 6);
}

export default function Tools() {
  const { t } = useLanguage();
  const [shopName, setShopName] = useState('');
  const [area, setArea] = useState('');
  const [nameType, setNameType] = useState('fashion');
  const [nameArea, setNameArea] = useState('');
  const [ideas, setIdeas] = useState<string[]>([]);

  const query = [shopName.trim(), area.trim()].filter(Boolean).join(' ');
  const searchUrl = query ? `https://www.google.com/search?q=${encodeURIComponent(query)}` : '';
  const mapsUrl = query ? `https://www.google.com/maps/search/${encodeURIComponent(query)}` : '';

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
            title={t('ফ্রি টুলস', 'Free tools')}
            subtitle={t('ব্র্যান্ডের জন্য দুটি ছোট টুল, কোনো তথ্য কোথাও পাঠানো হয় না।', 'Two small tools for your brand, no information is sent anywhere.')}
          />

          {/* Google checker (B106) */}
          <Reveal delay={100}>
            <div className="card-hover mt-14 rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-navy-900 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                  <Search size={24} />
                </span>
                <h2 className="text-xl font-bold text-navy-900 dark:text-white md:text-2xl">
                  {t('আপনার ব্যবসা কি গুগলে আছে?', 'Is your business on Google?')}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t(
                  'এই টুল নিজে কিছু যাচাই করে না। আপনার ব্র্যান্ডের নাম লিখুন, গুগল খুলবে, আর নিচের ধাপগুলো দেখে নিজেই বুঝবেন আপনার ব্র্যান্ড গুগলে আছে কিনা।',
                  'This tool does not check anything itself. Type your brand name, Google will open, and the steps below will show you how to tell whether your brand is on Google.',
                )}
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                    {t('ব্র্যান্ডের নাম', 'Brand name')}
                  </span>
                  <input
                    type="text"
                    maxLength={100}
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder={t('যেমন: তাজাহাট', 'e.g. TazaHaat')}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                    {t('এলাকা (ঐচ্ছিক)', 'Area (optional)')}
                  </span>
                  <input
                    type="text"
                    maxLength={100}
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={t('যেমন: টাঙ্গাইল', 'e.g. Tangail')}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </label>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={searchUrl || undefined}
                  aria-disabled={!query}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!query) e.preventDefault();
                  }}
                  className={`btn-aqua flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-lg font-bold ${!query ? 'cursor-not-allowed opacity-60' : ''}`}
                >
                  <Search size={20} />
                  {t('গুগলে খুঁজুন', 'Search on Google')}
                  <ArrowUpRight size={18} />
                </a>
                <a
                  href={mapsUrl || undefined}
                  aria-disabled={!query}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!query) e.preventDefault();
                  }}
                  className={`btn-outline flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-lg font-bold ${!query ? 'cursor-not-allowed opacity-60' : ''}`}
                >
                  <MapPin size={20} />
                  {t('গুগল ম্যাপে খুঁজুন', 'Search on Google Maps')}
                  <ArrowUpRight size={18} />
                </a>
              </div>
              <ol className="mt-8 space-y-3 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                <li className="flex gap-3">
                  <span className="font-inter shrink-0 font-bold text-aqua-600 dark:text-aqua-300">1.</span>
                  {t('ব্র্যান্ডের নাম লিখে উপরের বাটনে চাপুন, গুগল নতুন ট্যাবে খুলবে।', 'Type the brand name and press the button above, Google will open in a new tab.')}
                </li>
                <li className="flex gap-3">
                  <span className="font-inter shrink-0 font-bold text-aqua-600 dark:text-aqua-300">2.</span>
                  {t('আপনার ব্র্যান্ডের নাম, ঠিকানা বা ফোন নম্বর দেখা গেলে আপনার ব্র্যান্ড গুগলে আছে।', 'If your brand name, address or phone number shows up, your brand is on Google.')}
                </li>
                <li className="flex gap-3">
                  <span className="font-inter shrink-0 font-bold text-aqua-600 dark:text-aqua-300">3.</span>
                  {t('কিছু না পাওয়া গেলে, বা শুধু অন্য ব্যবসা দেখা গেলে, আপনার ব্র্যান্ড এখনো গুগলে নেই।', 'If nothing shows up, or only other businesses show up, your brand is not on Google yet.')}
                </li>
                <li className="flex gap-3">
                  <span className="font-inter shrink-0 font-bold text-aqua-600 dark:text-aqua-300">4.</span>
                  {t('গুগলে না থাকলে WhatsApp-এ মেসেজ করুন, আমরা আপনার ব্র্যান্ডকে গুগলে তুলে দেব।', 'If you are not on Google, message us on WhatsApp and we will put your brand on Google.')}
                </li>
              </ol>
            </div>
          </Reveal>

          {/* Business-name idea tool (B107) */}
          <Reveal delay={150}>
            <div className="card-hover mt-8 rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-navy-900 md:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                  <Lightbulb size={24} />
                </span>
                <h2 className="text-xl font-bold text-navy-900 dark:text-white md:text-2xl">
                  {t('ব্র্যান্ডের নামের আইডিয়া', 'Business name ideas')}
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                {t(
                  'ব্যবসার ধরন আর এলাকা লিখুন, বাংলা নামের আইডিয়া পাবেন। এগুলো শুধু আইডিয়া, কোনো নামই নিশ্চিত নয়, ব্যবহার করার আগে দেখে নিন নামটি আর কেউ ব্যবহার করছে কিনা।',
                  'Type the business type and area, and get Bengali name ideas. These are only ideas, no name is guaranteed, check before using one that nobody else is already using it.',
                )}
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                    {t('ব্যবসার ধরন', 'Business type')}
                  </span>
                  <select
                    value={nameType}
                    onChange={(e) => setNameType(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white"
                  >
                    {SHOP_TYPES.map((ty) => (
                      <option key={ty.key} value={ty.key} className="bg-white">
                        {t(ty.bn, ty.en)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                    {t('এলাকা (ঐচ্ছিক)', 'Area (optional)')}
                  </span>
                  <input
                    type="text"
                    maxLength={100}
                    value={nameArea}
                    onChange={(e) => setNameArea(e.target.value)}
                    placeholder={t('যেমন: টাঙ্গাইল', 'e.g. Tangail')}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={() => setIdeas(nameIdeas(nameType, nameArea))}
                className="btn-aqua mt-6 flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-lg font-bold"
              >
                <Lightbulb size={20} />
                {t('নামের আইডিয়া দেখুন', 'See name ideas')}
              </button>
              {ideas.length > 0 && (
                <ul className="mt-6 space-y-2">
                  {ideas.map((idea) => (
                    <li
                      key={idea}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-lg font-bold text-navy-900 transition-colors hover:border-aqua-300 dark:border-white/10 dark:bg-navy-950 dark:text-white"
                    >
                      {idea}
                      <a
                        href={`https://www.google.com/search?q=${encodeURIComponent(idea)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-sm font-semibold text-aqua-600 hover:text-aqua-700 dark:text-aqua-300"
                      >
                        {t('গুগলে দেখুন', 'Check on Google')}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-12 rounded-3xl border border-[#25D366]/30 bg-[#25D366]/10 p-8 text-center dark:border-[#25D366]/40 dark:bg-[#25D366]/15">
              <p className="text-lg font-semibold text-navy-900 dark:text-white">
                {t('ব্র্যান্ডের ওয়েবসাইট বানাতে চান?', 'Want a website for your brand?')}
              </p>
              <a
                href={waLink(t('আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।', 'Hello, I want a website for my brand.'))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-lg font-bold text-navy-950 transition-transform hover:scale-[1.03] active:scale-[0.97]"
              >
                <MessageCircle size={20} />
                {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 pb-16 lg:px-8"><h2 className="text-2xl font-bold dark:text-white">Website cost estimator and demo previewer</h2><p className="mt-3 text-lg">Essential Portfolio Website 3,999 BDT for a simple portfolio. Professional Portfolio Website 6,999 BDT for multiple pages and enquiry. Custom Website 14,999 BDT for special structure. Domain and hosting are separate in the client name. Preview Shafol demos on desktop and mobile from the Work page, every demo is labelled Demo, ELS MBSTU is the verified real project.</p><p className="mt-4"><a className="font-bold text-aqua-700 underline" href="/work">Open demo previewer</a> · <a className="font-bold text-aqua-700 underline" href="/pricing">Compare packages</a> · <a className="font-bold text-aqua-700 underline" href="https://wa.me/8801521749687">WhatsApp Shafol</a></p></section><BigCTA />
    </>
  );
}
