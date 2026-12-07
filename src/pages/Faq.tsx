import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink } from '@/constants';

const FAQS = [
  {
    q: 'ফ্রি ডেমো মানে কী? সত্যিই কোনো টাকা লাগবে না?',
    a: 'জি, সত্যিই। আপনার দোকানের নাম আর কী বিক্রি করেন — শুধু এটুকু জানালে আমরা একটি নমুনা ওয়েবসাইট বানিয়ে WhatsApp-এ পাঠাব। ডেমো দেখা পর্যন্ত আপনার এক টাকাও লাগবে না। ডেমো পছন্দ হলে তবেই আমরা দাম নিয়ে কথা বলব।',
  },
  {
    q: 'দাম কত? পরে কোনো লুকানো খরচ আছে?',
    a: 'প্যাকেজ অনুযায়ী ৳৩,৯৯৯, ৳৬,৯৯৯ ও ৳৯,৯৯৯ — একবারের খরচ। প্যাকেজ পেজে সব স্পষ্ট লেখা আছে। পরে কোনো লুকানো বিল আসবে না। ডোমেইন-হোস্টিং দ্বিতীয় বছর থেকে বছরে ৳১,২০০ থেকে রিনিউ হয় (প্রিমিয়াম প্যাকেজে প্রথম বছর ফ্রি)।',
  },
  {
    q: 'টাকা কীভাবে দেব? বিকাশ বা নগদ চলবে?',
    a: 'জি চলবে। বিকাশ, নগদ অথবা হাতে হাতে ক্যাশ — যেটা আপনার সুবিধা। আর মনে রাখবেন: ডেমো পছন্দ হওয়ার আগে কোনো টাকা দিতে হবে না।',
  },
  {
    q: 'কত দিনে ওয়েবসাইট পাব?',
    a: 'ফ্রি ডেমো ৪৮ ঘণ্টার মধ্যে পাঠানো হয়। ডেমো পছন্দ হলে প্যাকেজ অনুযায়ী — জনপ্রিয় প্যাকেজ ৩ দিনে, শুরু ও প্রিমিয়াম ৫ দিনে সম্পূর্ণ ওয়েবসাইট হাতে পাবেন।',
  },
  {
    q: 'ডোমেইন কী? আমার কি দরকার?',
    a: 'ডোমেইন মানে আপনার দোকানের নিজের ওয়েব ঠিকানা — যেমন apnardokan.com। এতে কাস্টমার সহজে খুঁজে পায় এবং বিশ্বাস বাড়ে। জনপ্রিয় ও প্রিমিয়াম প্যাকেজে প্রথম বছরের ডোমেইন ফ্রি — আমরাই সব সেটআপ করে দেব, আপনাকে কিছু করতে হবে না।',
  },
  {
    q: 'এক মাস পরে কী হবে? ওয়েবসাইট বন্ধ হয়ে যাবে?',
    a: 'না। ওয়েবসাইট আপনারই থাকবে, বন্ধ হবে না। মাসিক যত্ন (৳৫০০/মাস থেকে) নিলে আমরা নতুন পণ্য, দাম, ছবি নিয়মিত আপডেট করে রাখব। নিলেও ওয়েবসাইট চলবে — শুধু আপডেট আপনাকে বলতে হবে।',
  },
  {
    q: 'পছন্দ না হলে পরিবর্তন করা যাবে? কতবার?',
    a: 'জি যাবে। ডেমো দেখে রং, সাজানো, লেখা — যা বদলাতে চান বলবেন। প্যাকেজ অনুযায়ী ১ থেকে ৬ বার ফ্রি পরিবর্তন আছে। এরপরেও ছোটখাটো পরিবর্তন নিয়ে আমরা কথা বলব — অন্যায্য কিছু চার্জ করব না।',
  },
  {
    q: 'পণ্যের ছবি আমার কাছে না থাকলে কী হবে?',
    a: 'সমস্যা নেই। আপনার মোবাইলে তোলা ছবি দিলেই আমরা পরিষ্কার করে সাজিয়ে দেব। প্রিমিয়াম প্যাকেজে আমরা দোকানে এসে পণ্যের প্রফেশনাল ছবি তুলে দেই। ছবি ছাড়াও শুধু নাম-দাম দিয়ে শুরু করা যায়, পরে ছবি যোগ করা যাবে।',
  },
  {
    q: 'WhatsApp-এ অর্ডার মানে কী? কীভাবে কাজ করে?',
    a: 'কাস্টমার আপনার ওয়েবসাইটে পণ্য দেখে "অর্ডার করুন" বাটনে চাপলে আপনার WhatsApp-এ সরাসরি মেসেজ আসবে — কোন পণ্য চায় তা লেখা অবস্থায়। আপনি উত্তর দিয়ে অর্ডার কনফার্ম করবেন। কোনো মাঝখানের অ্যাপ বা কমিশন নেই।',
  },
  {
    q: 'স্মার্টফোন বা কম্পিউটার না থাকলে কি করব?',
    a: 'স্মার্টফোন থাকলেই যথেষ্ট — বেশিরভাগ কাজ আমরাই করব। ওয়েবসাইট কাস্টমার মোবাইলেই দেখবে। কম্পিউটার লাগবেই না। আপনাকে শুধু WhatsApp-এ ছবি-তথ্য পাঠাতে হবে, বাকি সব আমরা সামলাব।',
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
          <SectionHeading
            badge="প্রশ্নোত্তর"
            title="দোকানি ভাইদের সাধারণ প্রশ্নগুলোর উত্তর"
            subtitle="যে প্রশ্নগুলো আমাদের কাছে সবচেয়ে বেশি আসে — সহজ উত্তরসহ। আপনার প্রশ্ন এখানে না থাকলে WhatsApp-এ জিজ্ঞেস করুন।"
          />

          <div className="mt-14 space-y-3.5">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={i} delay={i * 60}>
                  <div
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? 'border-aqua-400 bg-aqua-50 shadow-[0_8px_24px_rgba(10,25,47,0.08)] dark:border-aqua-400/40 dark:bg-aqua-400/10'
                        : 'border-slate-200 bg-white hover:border-aqua-300 dark:border-white/10 dark:bg-navy-900 dark:hover:border-aqua-400/50'
                    }`}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="flex items-start gap-3 text-[17px] font-semibold text-navy-900 dark:text-white">
                        <span className={`mt-0.5 font-inter text-sm font-bold ${isOpen ? 'text-aqua-700 dark:text-aqua-300' : 'text-navy-900/35 dark:text-slate-500'}`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {f.q}
                      </span>
                      <ChevronDown
                        size={22}
                        className={`shrink-0 text-aqua-600 transition-transform duration-300 dark:text-aqua-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <div
                      className="grid transition-all duration-300 ease-out"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 pl-[3.75rem] text-[15.5px] leading-relaxed text-navy-900/70 dark:text-slate-300">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={200}>
            <div className="mt-12 rounded-3xl border border-[#25D366]/30 bg-[#25D366]/8 p-8 text-center">
              <p className="text-lg font-semibold dark:text-white">আরও প্রশ্ন আছে?</p>
              <p className="mt-2 text-navy-900/60 dark:text-slate-300">সরাসরি মেসেজ করুন — সাধারণত ৫ মিনিটে উত্তর দিই।</p>
              <a
                href={waLink('আসসালামু আলাইকুম, আমার কিছু প্রশ্ন আছে।')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-3.5 text-lg font-bold text-white transition-transform hover:scale-[1.03]"
              >
                <MessageCircle size={20} />
                WhatsApp-এ প্রশ্ন করুন
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <BigCTA />
    </>
  );
}
