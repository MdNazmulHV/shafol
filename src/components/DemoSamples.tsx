import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import PhoneMockup from './PhoneMockup';
import TiltCard from './TiltCard';
import FlipCard from './FlipCard';
import { waLink } from '@/constants';
import { ReactNode } from 'react';

const SAMPLES = [
  {
    shop: 'fashion' as const,
    title: 'ফ্যাশন হাউস',
    detail: 'পাঞ্জাবি, শাড়ি, থ্রি-পিস — সব পোশাক ছবিসহ দাম দেখানো হয়। কাস্টমার WhatsApp-এ অর্ডার করে।',
    price: '৳১,২৫০ থেকে শুরু',
  },
  {
    shop: 'pharmacy' as const,
    title: 'ফার্মেসি',
    detail: 'ওষুধ ও স্বাস্থ্যপণ্যের তালিকা, জরুরি যোগাযোগ নম্বর এবং দোকানের লোকেশন ম্যাপে।',
    price: '৳৮০ থেকে শুরু',
  },
  {
    shop: 'bakery' as const,
    title: 'বেকারি',
    detail: 'টাটকা কেক, পিঠা, রুটির আজকের তালিকা। বড় অর্ডার (জন্মদিনের কেক) আগে থেকে বুক করা যায়।',
    price: '৳৬৫০ থেকে শুরু',
  },
  {
    shop: 'electronics' as const,
    title: 'ইলেকট্রনিক্স',
    detail: 'মোবাইল, চার্জার, ইয়ারফোন — ওয়ারেন্টি তথ্যসহ। কাস্টমার আসার আগেই দাম দেখে নেয়।',
    price: '৳১,৮০০ থেকে শুরু',
  },
];

export default function DemoSamples({ heading = 'আমাদের ডেমো দেখুন', showAllLink = true }: { heading?: string; showAllLink?: boolean }) {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="ডেমো নমুনা"
          title={heading}
          subtitle="প্রতিটি নমুনা আসল দোকানের মতো করে বানানো। ছবিতে ক্লিক করলে পেছনের বিস্তারিত দেখা যায়।"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLES.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} clip={i % 2 === 0}>
              <FlipCard
                className="h-[440px]"
                front={
                  <TiltCard className="h-full rounded-[2rem]" maxTilt={10}>
                    <div className="flex h-full flex-col items-center justify-center rounded-[2rem] border border-aqua-400/20 bg-gradient-to-b from-navy-800 to-navy-950 p-5">
                      <PhoneMockup screen="home" shop={s.shop} className="w-full" />
                    </div>
                    <div className="pointer-events-none absolute bottom-4 left-0 right-0 text-center">
                      <p className="text-lg font-bold text-white">{s.title}</p>
                      <p className="mt-0.5 text-sm text-aqua-300">বিস্তারিত দেখতে ক্লিক করুন</p>
                    </div>
                  </TiltCard>
                }
                back={
                  <div className="flex h-full flex-col rounded-[2rem] border border-aqua-400/30 bg-gradient-to-b from-aqua-900/60 to-navy-950 p-6">
                    <p className="text-2xl font-bold text-aqua-300">{s.title}</p>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-white/75">{s.detail}</p>
                    <p className="text-sm font-semibold text-white/60">শুরু মাত্র {s.price}</p>
                    <a
                      href={waLink(`আমি ${s.title} ডেমো দেখে আমার দোকানের জন্য ওয়েবসাইট চাই।`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-bold text-white transition-transform hover:scale-[1.03]"
                    >
                      <MessageCircle size={18} />
                      WhatsApp-এ অর্ডার
                    </a>
                  </div>
                }
              />
            </Reveal>
          ))}
        </div>
        {showAllLink && (
          <Reveal delay={200}>
            <div className="mt-10 text-center">
              <Link
                to="/work"
                className="btn-outline inline-block rounded-2xl px-8 py-3.5 text-lg font-semibold"
              >
                সব কাজের নমুনা দেখুন →
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
