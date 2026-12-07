import { MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import PhoneMockup from '@/components/PhoneMockup';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { waLink } from '@/constants';
import { ScreenId } from '@/components/PhoneMockup';

type WorkItem = {
  shop: 'fashion' | 'pharmacy' | 'bakery' | 'electronics';
  title: string;
  screen: ScreenId;
  frontPrice: string;
  items: { name: string; price: string }[];
  detail: string;
  pages: string;
};

const WORKS: WorkItem[] = [
  {
    shop: 'fashion',
    title: 'রূপসা ফ্যাশন হাউস',
    screen: 'home',
    frontPrice: 'পাঞ্জাবি ৳১,২৫০ থেকে',
    items: [
      { name: 'কটন পাঞ্জাবি', price: '৳১,২৫০' },
      { name: 'রেশমি শাড়ি', price: '৳২,৪০০' },
      { name: 'থ্রি-পিস সেট', price: '৳৩,৮০০' },
    ],
    detail: 'নতুন পোশাক আসলেই ছবি আপডেট হয়। কাস্টমার আগে অনলাইনে দেখে, তারপর দোকানে এসে কেনে। WhatsApp-এ সাইজ জিজ্ঞেস করার লোক দিনদিন বেড়েছে।',
    pages: '৫ পেজ — হোম, পণ্য, নতুন আসা, আমাদের কথা, যোগাযোগ',
  },
  {
    shop: 'pharmacy',
    title: 'জীবনদায়ী ফার্মেসি',
    screen: 'map',
    frontPrice: 'ভিটামিন ৳৮০ থেকে',
    items: [
      { name: 'ভিটামিন-সি ট্যাবলেট', price: '৳৮০' },
      { name: 'বেবি ডায়াপার (প্যাক)', price: '৳৪৫০' },
      { name: 'গ্লুকোমিটার কিট', price: '৳১,৬০০' },
    ],
    detail: 'রাত ১১টায় জরুরি ওষুধ দরকার? ম্যাপে দোকান দেখে কাস্টমার সোজা চলে আসে। জরুরি যোগাযোগ নম্বর ওয়েবসাইটের সব পেজে।',
    pages: '৪ পেজ — হোম, পণ্য, লোকেশন, যোগাযোগ',
  },
  {
    shop: 'bakery',
    title: 'মিষ্টি ঘর বেকারি',
    screen: 'payment',
    frontPrice: 'কেক ৳৬৫০ থেকে',
    items: [
      { name: 'চকলেট কেক (১ পাউন্ড)', price: '৳৬৫০' },
      { name: 'চিনির পিঠা (৪টি)', price: '৳১২০' },
      { name: 'বাটার কুকিজ (প্যাকেট)', price: '৳১৮০' },
    ],
    detail: 'জন্মদিনের কেক এখন আগে থেকে বুক করা যায়। বিকাশ-নগদ পেমেন্ট আগে করে ডেলিভারি নেওয়ার ব্যবস্থা — দূরের কাস্টমারও এখন কেনে।',
    pages: '৫ পেজ — হোম, আজকের তালিকা, বড় অর্ডার, পেমেন্ট, যোগাযোগ',
  },
  {
    shop: 'electronics',
    title: 'ডিজিটাল ওয়ার্ল্ড',
    screen: 'whatsapp',
    frontPrice: 'ইয়ারবাডস ৳১,৮০০ থেকে',
    items: [
      { name: 'ওয়্যারলেস ইয়ারবাডস', price: '৳১,৮০০' },
      { name: 'ফাস্ট চার্জার ৩৩W', price: '৳৯৫০' },
      { name: 'পাওয়ার ব্যাংক ১০০০০mAh', price: '৳১,৫০০' },
    ],
    detail: 'প্রতিটি পণ্যের ওয়ারেন্টি তথ্য লেখা আছে — তাই "আসল নাকি নকল" প্রশ্ন কমেছে। কাস্টমার দাম দেখে আসে, দরদাম সহজ হয়।',
    pages: '৫ পেজ — হোম, পণ্য, ওয়ারেন্টি, লোকেশন, যোগাযোগ',
  },
];

export default function Work() {
  return (
    <>
      <section className="bg-white pb-20 pt-36 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge="কাজের নমুনা"
            title="টাঙ্গাইলের দোকানের জন্য বানানো ডেমোগুলো"
            subtitle="প্রতিটির মধ্যে আসল দাম আর WhatsApp অর্ডার বাটন আছে।"
          />

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {WORKS.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 150}>
                <div className="card-hover flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-navy-900 md:p-8">
                  <div className="flex justify-center rounded-[1.5rem] bg-slate-50 px-4 py-6 dark:bg-navy-950">
                    <PhoneMockup screen={w.screen} shop={w.shop} className="w-[240px]" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-navy-900 dark:text-white">{w.title}</h3>
                  <p className="mt-1 text-[15px] font-semibold text-aqua-600 dark:text-aqua-300">{w.frontPrice}</p>
                  <div className="mt-5 space-y-2.5">
                    {w.items.map((it) => (
                      <div
                        key={it.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-navy-950"
                      >
                        <span className="text-[15px] text-navy-900/80 dark:text-slate-200">{it.name}</span>
                        <span className="font-bold text-aqua-600 dark:text-aqua-300">{it.price}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-[15px] leading-relaxed text-navy-900/65 dark:text-slate-300">{w.detail}</p>
                  <p className="mt-3 text-sm text-navy-900/50 dark:text-slate-400">{w.pages}</p>
                  <a
                    href={waLink(`আমি "${w.title}" এর মতো ওয়েবসাইট আমার দোকানের জন্য চাই।`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-lg font-bold text-white transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle size={20} />
                    WhatsApp-এ অর্ডার করুন
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BigCTA
        title="আপনার দোকানের ওয়েবসাইট বানাতে চান?"
        subtitle="দোকানের নাম বলুন, আমাদের করা ওয়েবসাইটগুলো দেখুন।"
      />
    </>
  );
}
