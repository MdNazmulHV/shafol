import { MessageCircle, Globe, ShoppingBag, Camera, MapPin, Server, HeartHandshake } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { Link } from 'react-router-dom';
import { waLink } from '@/constants';

const SERVICES = [
  {
    icon: Globe,
    bn: { title: 'ওয়েবসাইট', short: 'আপনার ব্র্যান্ডের নিজের পেজ', detail: 'গুগলে খুঁজলেই আপনার ব্র্যান্ড পাওয়া যাবে। ব্র্যান্ডের নাম, ঠিকানা, ফোন নম্বর, পণ্যের তালিকা, সব এক জায়গায়। মোবাইলে সুন্দর দেখায়।', price: '৳৩,৯৯৯ থেকে' },
    en: { title: 'Website', short: "Your brand's own page", detail: 'Google will find your brand. Brand name, address, phone number, product list, all in one place. Looks beautiful on mobile.', price: 'from Tk 3,999' },
  },
  {
    icon: ShoppingBag,
    bn: { title: 'WhatsApp অর্ডার', short: 'কাস্টমার মেসেজ করেই অর্ডার', detail: 'কাস্টমার ওয়েবসাইটে পণ্য দেখে এক ক্লিকে আপনার WhatsApp-এ মেসেজ পাঠাবে। অর্ডার দেওয়া এতটাই সহজ, কোনো অ্যাপ ডাউনলোড লাগবে না।', price: '৳৬,৯৯৯ থেকে' },
    en: { title: 'WhatsApp Order', short: 'Customers order by message', detail: 'Customers see products on the website and message your WhatsApp in one click. Ordering is that easy, no app to download.', price: 'from Tk 6,999' },
  },
  {
    icon: Camera,
    bn: { title: 'ছবি ও পণ্য তালিকা', short: 'পণ্যের সুন্দর ছবি ও দাম', detail: 'আপনার পণ্যের ছবি তুলে পরিষ্কার করে সাজিয়ে দেব, দামসহ। ভালো ছবি দেখলে কাস্টমারের আগ্রহ বাড়ে।', price: '৳১,৫০০ থেকে' },
    en: { title: 'Photos & Product List', short: 'Beautiful photos and prices', detail: 'We will take your product photos, clean them up and arrange them with prices. Good photos make customers more interested.', price: 'from Tk 1,500' },
  },
  {
    icon: MapPin,
    bn: { title: 'গুগল ম্যাপ', short: 'ব্র্যান্ড ম্যাপে খুঁজে পাওয়া যাবে', detail: 'গুগল ম্যাপে আপনার ব্যবসার লোকেশন যোগ করে দেব।', price: '৳৫০০ থেকে' },
    en: { title: 'Google Map', short: 'Your brand found on the map', detail: 'We will add your business location to Google Maps.', price: 'from Tk 500' },
  },
  {
    icon: Server,
    bn: { title: 'ডোমেইন ও হোস্টিং', short: 'আপনার নিজের নামে ঠিকানা', detail: 'যেমন apnarbrand.com, আপনার ব্র্যান্ডের নিজের ওয়েব ঠিকানা। ডোমেইন ও হোস্টিং প্যাকেজের দামের মধ্যে নেই, আলাদাভাবে আপনার নিজের নামে কিনতে হবে। সেটআপে আমরা সাহায্য করব।', price: 'আলাদাভাবে আপনার খরচ' },
    en: { title: 'Domain & Hosting', short: 'An address in your own name', detail: "Like apnarbrand.com, your brand's own web address. Domain and hosting are not included in the package price. You pay for them separately, in your own name. We help with setup.", price: 'Paid separately by you' },
  },
  {
    icon: HeartHandshake,
    bn: { title: 'মাসিক যত্ন', short: 'আমরাই সব আপডেট রাখব', detail: 'নতুন পণ্য, নতুন দাম, ছবি বদলানো, মাসে মাসে সব আপডেট করে দেব। আপনি চিন্তাই করবেন না।', price: '৳৫০০/মাস থেকে' },
    en: { title: 'Monthly Care', short: 'We keep everything updated', detail: 'New products, new prices, photo changes, we update everything month by month. You do not worry at all.', price: 'from Tk 500/month' },
  },
];

export default function Services() {
  const { t } = useLanguage();
  return (
    <>
      <section className="bg-white pb-20 pt-28 dark:bg-navy-950">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
          as="h1"
            title={t('যা যা পাবেন, সব সহজ ভাষায়', 'Everything you get, in simple words')}
            subtitle={t('প্রতিটি সেবার বিস্তারিত নিচেই লেখা আছে। পছন্দ হলে WhatsApp-এ মেসেজ করুন।', 'Every service is explained below. If you like one, message us on WhatsApp.')}
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.bn.title} delay={(i % 3) * 120}>
                <div className="card-hover flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 dark:border-white/10 dark:bg-navy-900">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-600 dark:bg-aqua-400/10 dark:text-aqua-300">
                    <s.icon size={28} />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-navy-900 dark:text-white">{t(s.bn.title, s.en.title)}</h2>
                  <p className="mt-2 text-navy-900/60 dark:text-slate-300">{t(s.bn.short, s.en.short)}</p>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">{t(s.bn.detail, s.en.detail)}</p>
                  <p className="mt-5 text-sm font-semibold text-aqua-600 dark:text-aqua-300">{t(s.bn.price, s.en.price)}</p>
                  <a
                    href={waLink(t(`আমি "${s.bn.title}" সেবা সম্পর্কে জানতে চাই।`, `I want to know about the "${s.en.title}" service.`))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t(`${s.bn.title} সেবা সম্পর্কে WhatsApp-এ জিজ্ঞেস করুন`, `Ask on WhatsApp about the ${s.en.title} service`)}
                    className="mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 font-bold text-navy-950 transition-transform hover:scale-[1.02] active:scale-[0.97]"
                  >
                    <MessageCircle size={18} />
                    {t('WhatsApp-এ জিজ্ঞেস করুন', 'Ask on WhatsApp')}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16"><div className="mx-auto max-w-4xl px-5 lg:px-8"><h2 className="text-3xl font-bold dark:text-white">Shafol website design services in Tangail, Bangladesh</h2><p className="mt-4 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">Shafol <Link className="text-aqua-700 underline dark:text-aqua-300" to="/portfolio-website">portfolio website design</Link> helps students, freelancers, and professionals in Bangladesh present introduction, skills, selected work, achievements, CV links, and contact routes in one stable website. Shafol professional website design adds multiple pages, detailed services, project sections, enquiry forms, and clearer proof for clients who compare options before messaging on WhatsApp.</p><p className="mt-4 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">Shafol <Link className="text-aqua-700 underline dark:text-aqua-300" to="/business-website">business and organisation website design</Link> covers company introduction, services, programmes, team, notices, events, gallery, location, and enquiry sections for Tangail, Bangladesh and international online audiences. Shafol <Link className="text-aqua-700 underline dark:text-aqua-300" to="/landing-page">landing page design</Link> focuses on one offer, one audience, clear benefits, verified proof, package price, and one WhatsApp action, without invented delivery timelines or monthly care claims.</p><p className="mt-4 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">Shafol packages are Essential 3,999 BDT, Professional 6,999 BDT, and Custom 14,999 BDT, with domain and hosting separate in the client name. Shafol confirms scope, content, language, images, and contact routes before building, then, after agreement and 50% deposit, provides preview review, domain connection help, and handover during Every day 9 AM-5 PM, online worldwide.</p><p className="mt-4 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">Comparing local help first? See what working with a <Link className="text-aqua-700 underline dark:text-aqua-300" to="/website-designer-tangail">website designer in Tangail</Link> includes, or try our <Link className="text-aqua-700 underline dark:text-aqua-300" to="/tools">free website tools</Link> before you order.</p></div></section><BigCTA
        title={t('কোন সেবা আপনার দরকার বুঝতে পারছেন না?', 'Not sure which service you need?')}
        subtitle={t('কোনো সমস্যা নেই। WhatsApp-এ আপনার ব্র্যান্ডের নাম বলুন, আমরা বুঝিয়ে বলব কোনটা আপনার জন্য ভালো।', 'No problem. Tell us your brand name on WhatsApp and we will explain which one is best for you.')}
      />
    </>
  );
}
