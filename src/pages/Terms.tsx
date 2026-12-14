import { Link } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, FOUNDER_NAME, FOUNDER_NAME_EN } from '@/constants';

type SectionLink = { to: string; bn: string; en: string };
type Section = {
  bn: { title: string; body: string[] };
  en: { title: string; body: string[] };
  link?: SectionLink;
};

const SECTIONS: Section[] = [
  {
    bn: { title: 'সেবার পরিচিতি', body: [
      'সফল টাঙ্গাইল, বাংলাদেশের ব্র্যান্ড ও ছোট ব্যবসার জন্য ওয়েবসাইট তৈরি করে। সেবার মধ্যে আছে: ওয়েবসাইট ডিজাইন ও তৈরি, পণ্যের তালিকা সাজানো, গুগল ম্যাপ সেটআপ, ডোমেইন-হোস্টিং ব্যবস্থা এবং মাসিক যত্ন (রক্ষণাবেক্ষণ)।',
      'এই ওয়েবসাইটের মাধ্যমে সেবা নেওয়ার আগে নিচের শর্তগুলো পড়ে নিন। ফর্ম পূরণ বা WhatsApp-এ কথা বললে শর্তগুলোতে সম্মতি ধরা হবে।',
    ] },
    en: { title: 'About the service', body: [
      'Shafol builds websites for brands and small businesses in Tangail, Bangladesh. The service includes: website design and building, arranging the product list, Google Maps setup, domain-hosting arrangement and monthly care (maintenance).',
      'Before taking the service through this website, read the terms below. If you fill in a form or talk on WhatsApp, you agree to the terms.',
    ] },
  },
  {
    bn: { title: 'কাজ শুরুর নিয়ম', body: [
      'কাজ শুরুর আগে দাম, ডিজাইন আর সময় WhatsApp-এ ঠিক করা হয়। যা ঠিক হবে, তাই হবে, পরে কোনো লুকানো শর্ত নেই।',
      'একই ব্যক্তি বা প্রতিষ্ঠান একাধিকবার ভিন্ন ভিন্ন নামে ফর্ম পূরণ করলে আমরা সীমিত করতে পারি।',
    ] },
    en: { title: 'How work starts', body: [
      'Before work starts, the price, design and time are fixed on WhatsApp. What is fixed is what happens, there are no hidden terms later.',
      'If the same person or organisation fills in the form several times under different names, we may limit it.',
    ] },
  },
  {
    bn: { title: 'মূল্য পরিশোধ', body: [
      'প্যাকেজের দাম: Essential ৳৩,৯৯৯, Professional ৳৬,৯৯৯, Custom ৳১৪,৯৯৯ (একবারের খরচ)। দাম সময়ে সময়ে পরিবর্তন হতে পারে, তবে কাজ শুরুর আগে যে দাম বলা হবে, সেটাই চূড়ান্ত।',
      'কাজ শুরুর আগে দাম চূড়ান্ত করা হয়, কাজের মাঝে দাম বাড়ানো হয় না।',
      'কাজ শুরুর আগে ৫০% এবং কাজ শেষে বাকি ৫০% দেওয়া যায়। অথবা ইচ্ছা করলে একবারে পুরোটা।',
      'ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই। এগুলো আলাদাভাবে আপনার নিজের নামে কিনতে হবে। রিনিউ খরচও আপনার আলাদা খরচ।',
    ] },
    en: { title: 'Payment', body: [
      'Package prices: Essential Tk 3,999, Professional Tk 6,999, Custom Tk 14,999 (one-time cost). Prices may change from time to time, but the price told before work starts is final.',
      'The price is fixed before work starts, the price is not raised in the middle of the work.',
      '50% before work starts and the remaining 50% after work ends. Or all of it at once if you wish.',
      'Domain and hosting are not included in the package price. You pay for them separately, in your own name. Renewal is also your separate cost.',
    ] },
    link: { to: '/pricing', bn: 'প্যাকেজের বিস্তারিত দেখুন', en: 'See the packages in detail' },
  },
  {
    bn: { title: 'মন বদলালে কী হবে', body: [
      'পেমেন্ট দেওয়ার পরে ওয়েবসাইট পুরোপুরি হাতে পাওয়ার আগে মন বদলালে আমরা যুক্তিসঙ্গত হিসেবে অগ্রিম ফেরত দেওয়ার চেষ্টা করব (ডোমেইন-হোস্টিং কেনা হয়ে গেলে সেই খরচ কাটে)।',
    ] },
    en: { title: 'If you change your mind', body: [
      'If you change your mind after paying, before the website is fully in your hands, we will try to return the advance on a reasonable calculation (if the domain-hosting has already been bought, that cost is cut).',
    ] },
  },
  {
    bn: { title: 'পরিবর্তন (রিভিশন)', body: [
      'প্যাকেজ অনুযায়ী রিভিশন রাউন্ড: Essential ২ বার, Professional ৩ বার, Custom ৫ বার।',
      'পরিবর্তন মানে: রং, লেখা, ছবির জায়গা, পণ্যের দাম হালনাগাদ ইত্যাদি। সম্পূর্ণ নতুন ডিজাইন বা নতুন ফিচার যোগ করা পরিবর্তনের মধ্যে পড়ে না, সেটার জন্য আলাদা খরচ হতে পারে, আগে বলা হবে।',
      'মাসিক যত্ন (৳৫০০/মাস থেকে) নিলে মাসে নিয়মিত আপডেট ফ্রি, আলাদা করে পরিবর্তন গোনা হয় না।',
    ] },
    en: { title: 'Changes (revisions)', body: [
      'Revision rounds by package: Essential 2 rounds, Professional 3 rounds, Custom 5 rounds.',
      'Change means: colours, text, photo places, product price updates and so on. A completely new design or adding a new feature is not part of a change, that may cost extra, and it will be told first.',
      'If you take monthly care (from Tk 500/month), regular monthly updates are free, changes are not counted separately.',
    ] },
  },
  {
    bn: { title: 'কাজের সময়সীমা', body: [
      'শুরু প্যাকেজ: ৫ দিন। জনপ্রিয় প্যাকেজ: ৩ দিন। প্রিমিয়াম প্যাকেজ: ৫ দিন (পণ্যের ছবি তোলা সহ)।',
      'আপনার পক্ষ থেকে তথ্য বা ছবি দিতে দেরি হলে সময়সীমা পিছিয়ে যেতে পারে, দ্রুত কাজ হতে হলে প্রয়োজনীয় তথ্য আগে পাঠান।',
    ] },
    en: { title: 'Work timeline', body: [
      'Starter package: 5 days. Popular package: 3 days. Premium package: 5 days (including taking product photos).',
      'If you are late giving information or photos from your side, the timeline may move back, send what is needed first for fast work.',
    ] },
  },
  {
    bn: { title: 'মালিকানা ও দায়', body: [
      'পেমেন্ট সম্পূর্ণ হলে ওয়েবসাইটের মালিকানা আপনার, ডোমেইন আপনার নামে থাকবে। পেমেন্ট না হওয়া পর্যন্ত ওয়েবসাইট ও কাজের ফাইল সফলের সম্পত্তি থাকবে।',
      'আপনার দেওয়া ছবি, লেখা ও দামের তথ্যের সঠিকতার দায়িত্ব আপনার। ওয়েবসাইট চালুর পর দাম বা তথ্য বদলালে আমাদের জানালে আমরা আপডেট করে দেব (মাসিক যত্নে ফ্রি)।',
      'আমরা ওয়েবসাইট সুচারুভাবে চালু রাখার চেষ্টা করি, তবে ইন্টারনেট, হোস্টিং বা বাইরের কোনো সেবার কারণে সাময়িক সমস্যা হলে সেজন্য আমরা দায়ী নই, তবে জানলে দ্রুত ঠিক করে দেব।',
    ] },
    en: { title: 'Ownership and responsibility', body: [
      'Once payment is complete, the website is yours, the domain will be in your name. Until payment is made, the website and work files remain Shafol\'s property.',
      'The correctness of the photos, text and price information you give is your responsibility. If prices or information change after the website goes live, tell us and we will update it (free with monthly care).',
      'We try to keep the website running smoothly, but if there is a temporary problem because of the internet, hosting or any outside service, we are not responsible for it, but if we know, we will fix it quickly.',
    ] },
  },
  {
    bn: { title: 'ফুটার ক্রেডিট', body: [
      'সফলের তৈরি প্রতিটি ওয়েবসাইটের হোমপেজের নিচে ছোট একটি ক্রেডিট লাইন থাকে: "Website by Shafol", সফলের ওয়েবসাইটের লিংকসহ। এটি ছোট ও পরিষ্কার, আপনার ডিজাইনের অংশ হিসেবেই থাকে।',
      'ক্রেডিট লাইনটি রাখা প্যাকেজের শর্তের অংশ। Custom প্যাকেজে এটি সরানো যায়, অন্য প্যাকেজে সরাতে চাইলে আলাদা ফি প্রযোজ্য, কাজ শুরুর আগেই জানিয়ে দেওয়া হবে।',
    ] },
    en: { title: 'Footer credit', body: [
      'Every website built by Shafol carries a small credit line at the bottom of the homepage: "Website by Shafol", linking to the Shafol website. It is small and clean, and sits as part of your design.',
      'Keeping the credit line is part of the package terms. It can be removed in the Custom package; in other packages a separate fee applies, told upfront before work starts.',
    ] },
  },
  {
    bn: { title: 'বাতিল বা বন্ধ করা', body: [
      'যেকোনো সময় মাসিক যত্ন বন্ধ করতে চাইলে আগে থেকে জানালেই হবে, কোনো জরিমানা নেই। বন্ধ করলেও আপনার ওয়েবসাইট চলবে, শুধু আপডেট আপনাকে নিজে সামলাতে হবে।',
      'আমরা অশালীন আচরণ, প্রতারণা বা আইনবিরুদ্ধ কাজের জন্য কাউকে সেবা দেওয়া বন্ধ করতে পারি।',
    ] },
    en: { title: 'Cancelling or stopping', body: [
      'If you want to stop monthly care at any time, just tell us beforehand, there is no fine. Even after stopping, your website will keep running, you just have to handle updates yourself.',
      'We may stop serving anyone for indecent behaviour, fraud or unlawful work.',
    ] },
  },
  {
    bn: { title: 'শর্ত পরিবর্তন', body: [
      'এই শর্তাবলি হালনাগাদ করা হতে পারে। বর্তমান সংস্করণ সবসময় এই পেজে পাওয়া যাবে। সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬।',
    ] },
    en: { title: 'Term changes', body: [
      'These terms may be updated. The current version will always be found on this page. Last updated: December 2026.',
    ] },
  },
  {
    bn: { title: 'যোগাযোগ', body: [
      `শর্তাবলি নিয়ে প্রশ্ন থাকলে WhatsApp করুন: ${WHATSAPP_DISPLAY}, মনোযোগ দেবেন ${FOUNDER_NAME} (প্রতিষ্ঠাতা)। ঠিকানা: টাঙ্গাইল সদর, টাঙ্গাইল, বাংলাদেশ। সময়: সোমবার থেকে শুক্রবার সকাল ৯টা থেকে বিকাল ৫টা, শনি ও রবিবার বন্ধ।`,
    ] },
    en: { title: 'Contact', body: [
      `If you have questions about the terms, WhatsApp: ${WHATSAPP_DISPLAY}, ${FOUNDER_NAME_EN} (Founder) will attend to it. Address: Tangail Sadar, Tangail, Bangladesh. Hours: every day 9 AM to 5 PM.`,
    ] },
  },
  { bn:{title:'মালিকানা, রেফারেল ও বিশেষ ছুটি',body:['চূড়ান্ত পরিশোধের পর ক্লায়েন্ট নিজের ডোমেইন ও ওয়েবসাইট কনটেন্টের মালিক। সফল পোর্টফোলিওতে কাজ দেখাতে পারে, ডেমো বিক্রির আগে সফলের নমুনা। রেফারেল ইনসেনটিভ শুধু লিখিতভাবে আগেই ঠিক হলে প্রযোজ্য। বিশেষ ছুটি: ১৬ ডিসেম্বর ২০২৬, ২৫ ডিসেম্বর ২০২৬, ২৩-২৪ জানুয়ারি ২০২৭ বন্ধ।']}, en:{title:'Ownership, referral and special hours',body:['After final payment, the client owns their domain and website content. Shafol may display the work in its portfolio, demos remain Shafol samples until sold. Referral incentive applies only if agreed in writing before introduction. No special hours closure. Online every day 9 AM-5 PM, worldwide service.']} },
];

export default function Terms() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-slate-50 pb-20 pt-28 dark:bg-navy-950">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.15), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          title={t('সেবা নেওয়ার শর্তগুলো', 'Terms of taking the service')}
          subtitle={t('সহজ বাংলায় লেখা, সব স্পষ্ট, কোনো লুকানো শর্ত নেই। সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬।', 'Written in simple language, everything clear, nothing hidden. Last updated: December 2026.')}
        />

        {/* One document panel with dividers (B111): Privacy uses separate
            numbered cards, Terms reads as a single document. */}
        <Reveal delay={100}>
          <div className="mt-14 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-navy-900">
            {SECTIONS.map((s, i) => (
              <div key={s.bn.title} className="p-7 md:p-8">
                <h2 className="flex items-baseline gap-3 text-xl font-bold text-navy-900 dark:text-white">
                  <span className="font-inter shrink-0 text-sm font-bold text-aqua-600 dark:text-aqua-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {t(s.bn.title, s.en.title)}
                </h2>
                <div className="mt-4 space-y-3 pl-0 sm:pl-11">
                  {s.bn.body.map((p, pi) => (
                    <p key={pi} className="text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                      {t(p, s.en.body[pi])}
                    </p>
                  ))}
                  {s.link && (
                    <p>
                      <Link to={s.link.to} className="font-semibold text-aqua-600 underline hover:text-aqua-700 dark:text-aqua-300 dark:hover:text-aqua-200">
                        {t(s.link.bn, s.link.en)}
                      </Link>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <p className="mt-10 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">{t('আপনার তথ্য কীভাবে রাখা হয় তা জানতে প্রাইভেসি পলিসি পড়ুন। ওয়েবসাইট ব্যবহারে বাধা পেলে অ্যাক্সেসিবিলিটি বিবৃতিতে যোগাযোগের উপায় দেওয়া আছে।', 'To see how your information is kept, read the privacy policy. If anything on this website is hard to use, the accessibility statement explains how to tell us.')} <Link className="font-semibold text-aqua-600 underline hover:text-aqua-700 dark:text-aqua-300" to="/privacy">{t('প্রাইভেসি পলিসি', 'Privacy policy')}</Link> · <Link className="font-semibold text-aqua-600 underline hover:text-aqua-700 dark:text-aqua-300" to="/accessibility">{t('অ্যাক্সেসিবিলিটি বাধা জানান', 'How to report an accessibility barrier')}</Link></p>
        <Reveal delay={200}>
          <div className="mt-12 rounded-3xl border border-aqua-200 bg-aqua-50 p-8 text-center dark:border-aqua-400/25 dark:bg-aqua-400/10">
            <p className="text-lg font-semibold text-navy-900 dark:text-white">{t('শর্ত নিয়ে প্রশ্ন আছে?', 'Questions about the terms?')}</p>
            <a
              href={waLink(t('আমার শর্তাবলি সম্পর্কে একটি প্রশ্ন আছে।', 'I have a question about the terms.'))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-lg font-bold text-navy-950 transition-transform hover:scale-[1.03]"
            >
              <MessageCircle size={20} />
              {t('WhatsApp-এ জিজ্ঞেস করুন', 'Ask on WhatsApp')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
