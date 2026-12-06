import { MessageCircle } from 'lucide-react';import SectionHeading from '@/components/SectionHeading';
import PhoneMockup from '@/components/PhoneMockup';
import FlipCard from '@/components/FlipCard';
import TiltCard from '@/components/TiltCard';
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
      <section className="relative overflow-hidden pb-20 pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge="কাজের নমুনা"
            title="টাঙ্গাইলের দোকানের জন্য বানানো ডেমোগুলো"
            subtitle="প্রতিটি কার্ড ক্লিক করলে ঘুরে গিয়ে পেছনের বিস্তারিত দেখাবে। প্রতিটির মধ্যে আসল দাম আর WhatsApp অর্ডার বাটন আছে।"
          />

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {WORKS.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 150} clip={i % 2 === 0}>
                <FlipCard
                  className="h-[600px]"
                  front={
                    <TiltCard className="h-full rounded-[2rem]" maxTilt={9}>
                      <div className="relative flex h-full flex-col items-center justify-center rounded-[2rem] border border-aqua-400/20 bg-gradient-to-b from-navy-800 to-navy-950 p-6">
                        <PhoneMockup screen={w.screen} shop={w.shop} className="w-[240px]" />
                        <div className="mt-4 text-center">
                          <p className="text-xl font-bold text-white">{w.title}</p>
                          <p className="mt-1 text-[15px] font-semibold text-aqua-300">{w.frontPrice}</p>
                          <p className="mt-2 text-xs text-white/40">বিস্তারিত দেখতে ক্লিক করুন ↻</p>
                        </div>
                      </div>
                    </TiltCard>
                  }
                  back={
                    <div className="flex h-full flex-col rounded-[2rem] border border-aqua-400/40 bg-gradient-to-b from-aqua-900/70 to-navy-950 p-8">
                      <h3 className="text-2xl font-bold text-aqua-300">{w.title}</h3>
                      <div className="mt-5 space-y-2.5">
                        {w.items.map((it) => (
                          <div
                            key={it.name}
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5"
                          >
                            <span className="text-[15px] text-white/80">{it.name}</span>
                            <span className="font-bold text-aqua-300">{it.price}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-5 flex-1 text-[15px] leading-relaxed text-white/75">{w.detail}</p>
                      <p className="mt-3 text-sm text-white/50">{w.pages}</p>
                      <a
                        href={waLink(`আমি "${w.title}" এর মতো ওয়েবসাইট আমার দোকানের জন্য চাই।`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-lg font-bold text-white transition-transform hover:scale-[1.03]"
                      >
                        <MessageCircle size={20} />
                        WhatsApp-এ অর্ডার করুন
                      </a>
                    </div>
                  }
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BigCTA
        title="আপনার দোকানের ডেমো দেখতে চান?"
        subtitle="দোকানের নাম বলুন — ৪৮ ঘণ্টায় আপনার নিজের ডেমো বানিয়ে পাঠাব। ফ্রি।"
      />
    </>
  );
}
