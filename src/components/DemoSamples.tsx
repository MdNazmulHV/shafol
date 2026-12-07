import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import PhoneMockup from './PhoneMockup';
import { waLink } from '@/constants';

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
    <section className="bg-white py-20 transition-colors dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge="০৩ · ডেমো নমুনা"
          title={heading}
          subtitle="প্রতিটি নমুনা আসল দোকানের মতো করে বানানো।"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLES.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="card-hover flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-navy-900">
                <div className="flex justify-center rounded-[1.5rem] bg-slate-50 px-4 py-5 dark:bg-navy-950">
                  <PhoneMockup screen="home" shop={s.shop} className="w-full" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy-900 dark:text-white">{s.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy-900/60 dark:text-slate-300">{s.detail}</p>
                <p className="mt-3 text-sm font-semibold text-navy-900/55 dark:text-slate-400">শুরু মাত্র {s.price}</p>
                <a
                  href={waLink(`আমি ${s.title} নমুনা দেখে আমার দোকানের জন্য ওয়েবসাইট চাই।`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-bold text-white transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={18} />
                  WhatsApp-এ অর্ডার
                </a>
              </div>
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
