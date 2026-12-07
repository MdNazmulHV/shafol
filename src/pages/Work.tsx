import { MessageCircle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import PhoneMockup from '@/components/PhoneMockup';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import ElsShowcase from '@/components/ElsShowcase';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink } from '@/constants';
import { ScreenId } from '@/components/PhoneMockup';

type WorkItem = {
  shop: 'fashion' | 'pharmacy' | 'bakery' | 'electronics';
  screen: ScreenId;
  bn: { title: string; frontPrice: string; items: { name: string; price: string }[]; detail: string; pages: string };
  en: { title: string; frontPrice: string; items: { name: string; price: string }[]; detail: string; pages: string };
};

const WORKS: WorkItem[] = [
  {
    shop: 'fashion',
    screen: 'home',
    bn: {
      title: 'রূপসা ফ্যাশন হাউস',
      frontPrice: 'পাঞ্জাবি ৳১,২৫০ থেকে',
      items: [
        { name: 'কটন পাঞ্জাবি', price: '৳১,২৫০' },
        { name: 'রেশমি শাড়ি', price: '৳২,৪০০' },
        { name: 'থ্রি-পিস সেট', price: '৳৩,৮০০' },
      ],
      detail: 'নতুন পোশাক আসলেই ছবি আপডেট হয়। কাস্টমার আগে অনলাইনে দেখে, তারপর দোকানে এসে কেনে। WhatsApp-এ সাইজ জিজ্ঞেস করার লোক দিনদিন বেড়েছে।',
      pages: '৫ পেজ — হোম, পণ্য, নতুন আসা, আমাদের কথা, যোগাযোগ',
    },
    en: {
      title: 'Rupsha Fashion House',
      frontPrice: 'Panjabi from Tk 1,250',
      items: [
        { name: 'Cotton Panjabi', price: 'Tk 1,250' },
        { name: 'Silk Saree', price: 'Tk 2,400' },
        { name: 'Three-piece Set', price: 'Tk 3,800' },
      ],
      detail: 'New clothes get their photos updated as soon as they arrive. Customers look online first, then come to the shop to buy. More and more people ask about sizes on WhatsApp every day.',
      pages: '5 pages — Home, Products, New Arrivals, About Us, Contact',
    },
  },
  {
    shop: 'pharmacy',
    screen: 'map',
    bn: {
      title: 'জীবনদায়ী ফার্মেসি',
      frontPrice: 'ভিটামিন ৳৮০ থেকে',
      items: [
        { name: 'ভিটামিন-সি ট্যাবলেট', price: '৳৮০' },
        { name: 'বেবি ডায়াপার (প্যাক)', price: '৳৪৫০' },
        { name: 'গ্লুকোমিটার কিট', price: '৳১,৬০০' },
      ],
      detail: 'রাত ১১টায় জরুরি ওষুধ দরকার? ম্যাপে দোকান দেখে কাস্টমার সোজা চলে আসে। জরুরি যোগাযোগ নম্বর ওয়েবসাইটের সব পেজে।',
      pages: '৪ পেজ — হোম, পণ্য, লোকেশন, যোগাযোগ',
    },
    en: {
      title: 'Jibondayi Pharmacy',
      frontPrice: 'Vitamins from Tk 80',
      items: [
        { name: 'Vitamin-C Tablets', price: 'Tk 80' },
        { name: 'Baby Diapers (Pack)', price: 'Tk 450' },
        { name: 'Glucometer Kit', price: 'Tk 1,600' },
      ],
      detail: 'Need emergency medicine at 11pm? Customers see the shop on the map and come straight over. The emergency contact number is on every page of the website.',
      pages: '4 pages — Home, Products, Location, Contact',
    },
  },
  {
    shop: 'bakery',
    screen: 'payment',
    bn: {
      title: 'মিষ্টি ঘর বেকারি',
      frontPrice: 'কেক ৳৬৫০ থেকে',
      items: [
        { name: 'চকলেট কেক (১ পাউন্ড)', price: '৳৬৫০' },
        { name: 'চিনির পিঠা (৪টি)', price: '৳১২০' },
        { name: 'বাটার কুকিজ (প্যাকেট)', price: '৳১৮০' },
      ],
      detail: 'জন্মদিনের কেক এখন আগে থেকে বুক করা যায়। বিকাশ-নগদ পেমেন্ট আগে করে ডেলিভারি নেওয়ার ব্যবস্থা — দূরের কাস্টমারও এখন কেনে।',
      pages: '৫ পেজ — হোম, আজকের তালিকা, বড় অর্ডার, পেমেন্ট, যোগাযোগ',
    },
    en: {
      title: 'Mishti Ghor Bakery',
      frontPrice: 'Cakes from Tk 650',
      items: [
        { name: 'Chocolate Cake (1 pound)', price: 'Tk 650' },
        { name: 'Sugar Pitha (4 pcs)', price: 'Tk 120' },
        { name: 'Butter Cookies (packet)', price: 'Tk 180' },
      ],
      detail: 'Birthday cakes can now be booked in advance. Pay first with bKash or Nagad and take delivery — customers from far away buy now too.',
      pages: "5 pages — Home, Today's List, Big Orders, Payment, Contact",
    },
  },
  {
    shop: 'electronics',
    screen: 'whatsapp',
    bn: {
      title: 'ডিজিটাল ওয়ার্ল্ড',
      frontPrice: 'ইয়ারবাডস ৳১,৮০০ থেকে',
      items: [
        { name: 'ওয়্যারলেস ইয়ারবাডস', price: '৳১,৮০০' },
        { name: 'ফাস্ট চার্জার ৩৩W', price: '৳৯৫০' },
        { name: 'পাওয়ার ব্যাংক ১০০০০mAh', price: '৳১,৫০০' },
      ],
      detail: 'প্রতিটি পণ্যের ওয়ারেন্টি তথ্য লেখা আছে — তাই "আসল নাকি নকল" প্রশ্ন কমেছে। কাস্টমার দাম দেখে আসে, দরদাম সহজ হয়।',
      pages: '৫ পেজ — হোম, পণ্য, ওয়ারেন্টি, লোকেশন, যোগাযোগ',
    },
    en: {
      title: 'Digital World',
      frontPrice: 'Earbuds from Tk 1,800',
      items: [
        { name: 'Wireless Earbuds', price: 'Tk 1,800' },
        { name: 'Fast Charger 33W', price: 'Tk 950' },
        { name: 'Power Bank 10000mAh', price: 'Tk 1,500' },
      ],
      detail: 'Every product has its warranty written down — so the "real or fake" question has dropped. Customers come after seeing the price, so bargaining is easier.',
      pages: '5 pages — Home, Products, Warranty, Location, Contact',
    },
  },
];

export default function Work() {
  const { t } = useLanguage();
  return (
    <>
      <section className="bg-white pb-20 pt-36 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            badge={t('কাজের নমুনা', 'Work Samples')}
            title={t('আমাদের বানানো কাজ আর ডেমো নমুনা', 'Our built work and demo samples')}
            subtitle={t('উপরে আমাদের বানানো আসল ওয়েবসাইট, নিচে দোকানের ডেমো নমুনা।', 'Our real built website above, shop demo samples below.')}
          />

          <div className="mt-14">
            <ElsShowcase />
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            {WORKS.map((w, i) => (
              <Reveal key={w.bn.title} delay={(i % 2) * 150}>
                <div className="card-hover flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-navy-900 md:p-8">
                  <div className="flex justify-center rounded-[1.5rem] bg-slate-50 px-4 py-6 dark:bg-navy-950">
                    <PhoneMockup screen={w.screen} shop={w.shop} className="w-[240px]" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-navy-900 dark:text-white">{t(w.bn.title, w.en.title)}</h3>
                  <p className="mt-1 text-[15px] font-semibold text-aqua-600 dark:text-aqua-300">{t(w.bn.frontPrice, w.en.frontPrice)}</p>
                  <div className="mt-5 space-y-2.5">
                    {w.bn.items.map((it, ii) => (
                      <div
                        key={it.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-navy-950"
                      >
                        <span className="text-[15px] text-navy-900/80 dark:text-slate-200">{t(it.name, w.en.items[ii].name)}</span>
                        <span className="font-bold text-aqua-600 dark:text-aqua-300">{t(it.price, w.en.items[ii].price)}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-[15px] leading-relaxed text-navy-900/65 dark:text-slate-300">{t(w.bn.detail, w.en.detail)}</p>
                  <p className="mt-3 text-sm text-navy-900/50 dark:text-slate-400">{t(w.bn.pages, w.en.pages)}</p>
                  <a
                    href={waLink(t(`আমি "${w.bn.title}" এর মতো ওয়েবসাইট আমার দোকানের জন্য চাই।`, `I want a website like "${w.en.title}" for my shop.`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-lg font-bold text-white transition-transform hover:scale-[1.02]"
                  >
                    <MessageCircle size={20} />
                    {t('WhatsApp-এ অর্ডার করুন', 'Order on WhatsApp')}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <BigCTA
        title={t('আপনার দোকানের ওয়েবসাইট বানাতে চান?', 'Want a website for your shop?')}
        subtitle={t('দোকানের নাম বলুন, আমাদের করা ওয়েবসাইটগুলো দেখুন।', 'Tell us your shop name, and see the websites we have made.')}
      />
    </>
  );
}
