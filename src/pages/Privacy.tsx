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
    bn: { title: 'ভূমিকা', body: [
      'সফল ("আমরা", "আমাদের") টাঙ্গাইলের ব্র্যান্ড ও ব্যবসার ওয়েবসাইট তৈরির সেবা দেয়। আপনার ব্যক্তিগত তথ্যের গোপনীয়তা আমাদের কাছে গুরুত্বপূর্ণ। এই পলিসিতে বলা হয়েছে আমরা কী তথ্য নিই, কীভাবে ব্যবহার করি এবং কীভাবে সুরক্ষা দিই।',
      'এই ওয়েবসাইট ব্যবহার করলে বা ফর্ম পূরণ করলে আপনি এই পলিসিতে সম্মতি দিচ্ছেন।',
    ] },
    en: { title: 'Introduction', body: [
      'Shafol ("we", "us") makes websites for brands and businesses in Tangail. Your personal information matters to us. This policy says what information we take, how we use it and how we protect it.',
      'If you use this website or fill in a form, you agree to this policy.',
    ] },
    link: { to: '/terms', bn: 'শর্তাবলি পড়ুন', en: 'Read the terms and conditions' },
  },
  {
    bn: { title: 'আমরা কী তথ্য নিই', body: [
      'ওয়েবসাইট বানানোর ফর্মে: ব্র্যান্ডের নাম, আপনার নাম, ফোন/WhatsApp নম্বর, ব্যবসার ধরন এবং আপনি কী বিক্রি করেন, এগুলো লিখলে তা সংরক্ষিত হয়।',
      'যোগাযোগ ফর্মে: আপনার নাম, ফোন নম্বর এবং মেসেজ।',
      'আমরা কোনো পাসওয়ার্ড, ব্যাংক কার্ডের নম্বর বা জাতীয় পরিচয়পত্রের তথ্য চাই না ও রাখি না।',
    ] },
    en: { title: 'What information we take', body: [
      'In the website form: brand name, your name, phone/WhatsApp number, business type and what you sell, if you write these, they are saved.',
      'In the contact form: your name, phone number and message.',
      'We do not ask for and do not keep any password, bank card number or national ID information.',
    ] },
    link: { to: '/enquiry', bn: 'ওয়েবসাইট বানানোর ফর্মটি দেখুন', en: 'See the website form' },
  },
  {
    bn: { title: 'তথ্য কীভাবে ব্যবহার করি', body: [
      'আপনার তথ্য শুধু এই কাজগুলোর জন্য ব্যবহার হয়: (১) আপনার সাথে WhatsApp-এ কথা বলা, (২) আপনার মেসেজের উত্তর দেওয়া, (৩) ওয়েবসাইট বানানোর সময় ব্র্যান্ডের নাম, ঠিকানা ও পণ্যের তথ্য সাজানো।',
      'আমরা আপনার ফোন নম্বর কাউকে বিক্রি করি না, ভাড়া দিই না, বিজ্ঞাপনদাতাকে দিই না।',
    ] },
    en: { title: 'How we use information', body: [
      'Your information is used only for these: (1) talking to you on WhatsApp, (2) replying to your message, (3) arranging the brand name, address and product information while building the website.',
      'We do not sell your phone number to anyone, do not rent it out, do not give it to advertisers.',
    ] },
  },
  {
    bn: { title: 'তথ্য কোথায় ও কতদিন থাকে', body: [
      'ফর্মের তথ্য একটি নিরাপদ ডেটাবেজে সংরক্ষিত থাকে, যেখানে প্রবেশাধিকার শুধু সফলের দায়িত্বে থাকা ব্যক্তিদের।',
      'আপনি চাইলে আমরা আপনার তথ্য যেকোনো সময় মুছে দেব। ফোন বা WhatsApp-এ বললেই ৭ দিনের মধ্যে মুছে ফেলা হবে।',
    ] },
    en: { title: 'Where information stays and for how long', body: [
      'Form information stays in a secure database, where only the people responsible at Shafol can enter.',
      'If you ask, we will delete your information at any time. Tell us on the phone or WhatsApp and it will be deleted within 7 days.',
    ] },
  },
  {
    bn: { title: 'কোন তথ্য প্রকাশ্যে থাকে', body: [
      'ওয়েবসাইট বানানোর পর আপনার ব্র্যান্ডের নাম, ঠিকানা, ফোন নম্বর ও পণ্যের তথ্য ওয়েবসাইটে প্রকাশ্যে থাকবে, কারণ এটাই ওয়েবসাইটের উদ্দেশ্য: কাস্টমার যেন আপনাকে খুঁজে পায়।',
      'কোনো তথ্য প্রকাশ না করতে চাইলে ওয়েবসাইট বানানোর আগেই আমাদের বলবেন, আমরা সেভাবেই সাজাব।',
    ] },
    en: { title: 'What information is public', body: [
      'After the website is built, your brand name, address, phone number and product information will be public on the website, because that is the purpose of a website: so customers can find you.',
      'If you do not want any information to be public, tell us before we build the website, we will arrange it that way.',
    ] },
  },
  {
    bn: { title: 'কুকি ও বিশ্লেষণ', body: [
      'এই ওয়েবসাইটে ব্যবহারকারীকে চিনতে পারে এমন কোনো বিজ্ঞাপনী কুকি ব্যবহার করা হয় না। ওয়েবসাইট কতবার দেখা হয় তার সাধারণ পরিসংখ্যান (যেমন: কতজন ভিজিটর এলো) দেখা হতে পারে, তবে তাতে কোনো ব্যক্তির নাম বা নম্বর থাকে না।',
    ] },
    en: { title: 'Cookies and analytics', body: [
      'This website does not use any advertising cookies that can identify you. General statistics on how many times the website is seen (for example: how many visitors came) may be looked at, but they contain no person\'s name or number.',
    ] },
  },
  {
    bn: { title: 'বাচ্চাদের তথ্য', body: [
      'আমাদের সেবা প্রাপ্তবয়স্ক ব্যবসার মালিকদের জন্য। আমরা ইচ্ছাকৃতভাবে ১৮ বছরের কম বয়সীদের থেকে কোনো তথ্য সংগ্রহ করি না।',
    ] },
    en: { title: "Children's information", body: [
      'Our service is for adult business owners. We do not knowingly collect any information from anyone under 18.',
    ] },
  },
  {
    bn: { title: 'পলিসি পরিবর্তন', body: [
      'প্রয়োজনে এই পলিসি হালনাগাদ করা হতে পারে। বড় কোনো পরিবর্তন হলে এই পেজে তা লেখা হবে। পরিবর্তনের পরেও ওয়েবসাইট ব্যবহার করলে নতুন পলিসিতে সম্মতি ধরা হবে।',
    ] },
    en: { title: 'Policy changes', body: [
      'This policy may be updated if needed. If there is a big change, it will be written on this page. If you keep using the website after a change, you agree to the new policy.',
    ] },
  },
  {
    bn: { title: 'যোগাযোগ', body: [
      `প্রাইভেসি সম্পর্কিত যেকোনো প্রশ্ন বা অনুরোধের জন্য WhatsApp করুন: ${WHATSAPP_DISPLAY}, মনোযোগ দেবেন ${FOUNDER_NAME} (প্রতিষ্ঠাতা)। ঠিকানা: টাঙ্গাইল সদর, টাঙ্গাইল, বাংলাদেশ। সময়: সোমবার থেকে শুক্রবার সকাল ৯টা থেকে বিকাল ৫টা, শনি ও রবিবার বন্ধ।`,
    ] },
    en: { title: 'Contact', body: [
      `For any question or request about privacy, WhatsApp: ${WHATSAPP_DISPLAY}, ${FOUNDER_NAME_EN} (Founder) will attend to it. Address: Tangail Sadar, Tangail, Bangladesh. Hours: every day 9 AM to 5 PM.`,
    ] },
  },
];

export default function Privacy() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden pb-20 pt-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.15), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <SectionHeading
          as="h1"
          title={t('আপনার তথ্যের গোপনীয়তা', 'Your information stays private')}
          subtitle={t('সহজ বাংলায় লেখা, আইনি জটিল শব্দ যত কম সম্ভব। সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬।', 'Written in simple language, as few complicated legal words as possible. Last updated: December 2026.')}
        />

        <div className="mt-14 space-y-4">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.bn.title} delay={i * 50}>
              <div className="rounded-3xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-navy-900">
                <h2 className="flex items-center gap-3 text-xl font-bold text-navy-900 dark:text-white">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-aqua-100 text-sm font-bold text-aqua-700 dark:bg-aqua-400/15 dark:text-aqua-300">
                    {i + 1}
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
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 rounded-3xl border border-[#25D366]/30 bg-[#25D366]/10 p-8 text-center dark:bg-[#25D366]/15">
            <p className="text-lg font-semibold text-navy-900 dark:text-white">{t('প্রাইভেসি নিয়ে প্রশ্ন আছে?', 'Questions about privacy?')}</p>
            <a
              href={waLink(t('আমার প্রাইভেসি সম্পর্কে একটি প্রশ্ন আছে।', 'I have a question about privacy.'))}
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
