import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import PhoneMockup from './PhoneMockup';
import ElsShowcase from './ElsShowcase';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';

const SAMPLES = [
  {
    shop: 'fashion' as const,
    bn: { title: 'ফ্যাশন হাউস', detail: 'পাঞ্জাবি, শাড়ি, থ্রি-পিস — সব পোশাক ছবিসহ দাম দেখানো হয়। কাস্টমার WhatsApp-এ অর্ডার করে।', price: '৳১,২৫০ থেকে শুরু' },
    en: { title: 'Fashion House', detail: 'Panjabi, saree, three-piece — every dress shown with photo and price. Customers order on WhatsApp.', price: 'from Tk 1,250' },
  },
  {
    shop: 'pharmacy' as const,
    bn: { title: 'ফার্মেসি', detail: 'ওষুধ ও স্বাস্থ্যপণ্যের তালিকা, জরুরি যোগাযোগ নম্বর এবং দোকানের লোকেশন ম্যাপে।', price: '৳৮০ থেকে শুরু' },
    en: { title: 'Pharmacy', detail: 'Medicine and health product list, emergency contact number, and the shop location on the map.', price: 'from Tk 80' },
  },
  {
    shop: 'bakery' as const,
    bn: { title: 'বেকারি', detail: 'টাটকা কেক, পিঠা, রুটির আজকের তালিকা। বড় অর্ডার (জন্মদিনের কেক) আগে থেকে বুক করা যায়।', price: '৳৬৫০ থেকে শুরু' },
    en: { title: 'Bakery', detail: "Today's list of fresh cakes, pitha and bread. Big orders (birthday cakes) can be booked in advance.", price: 'from Tk 650' },
  },
  {
    shop: 'electronics' as const,
    bn: { title: 'ইলেকট্রনিক্স', detail: 'মোবাইল, চার্জার, ইয়ারফোন — ওয়ারেন্টি তথ্যসহ। কাস্টমার আসার আগেই দাম দেখে নেয়।', price: '৳১,৮০০ থেকে শুরু' },
    en: { title: 'Electronics', detail: 'Mobile, charger, earphones — with warranty details. Customers check the price before they visit.', price: 'from Tk 1,800' },
  },
];

export default function DemoSamples({ heading, showAllLink = true }: { heading?: string; showAllLink?: boolean }) {
  const { t } = useLanguage();
  const shownHeading = heading ?? t('আমাদের ডেমো দেখুন', 'See Our Demos');
  return (
    <section className="bg-white py-20 transition-colors dark:bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          badge={t('০৩ · ডেমো নমুনা', '03 · Demo Samples')}
          title={shownHeading}
          subtitle={t('প্রতিটি নমুনা আসল দোকানের মতো করে বানানো।', 'Each sample is built like a real shop.')}
        />
        <div className="mt-12">
          <ElsShowcase />
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SAMPLES.map((s, i) => (
            <Reveal key={s.bn.title} delay={i * 100}>
              <div className="card-hover flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-navy-900">
                <div className="flex justify-center rounded-[1.5rem] bg-slate-50 px-4 py-5 dark:bg-navy-950">
                  <PhoneMockup screen="home" shop={s.shop} className="w-full" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy-900 dark:text-white">{t(s.bn.title, s.en.title)}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy-900/60 dark:text-slate-300">{t(s.bn.detail, s.en.detail)}</p>
                <p className="mt-3 text-sm font-semibold text-navy-900/55 dark:text-slate-400">{t(`শুরু মাত্র ${s.bn.price}`, `Starting from ${s.en.price}`)}</p>
                <a
                  href={waLink(t(`আমি ${s.bn.title} নমুনা দেখে আমার দোকানের জন্য ওয়েবসাইট চাই।`, `I saw the ${s.en.title} sample and want a website for my shop.`))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-bold text-white transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={18} />
                  {t('WhatsApp-এ অর্ডার', 'Order on WhatsApp')}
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
                {t('সব কাজের নমুনা দেখুন →', 'See all work samples →')}
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
