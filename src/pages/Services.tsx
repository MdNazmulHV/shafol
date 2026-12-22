import { MessageCircle, UserRound, BriefcaseBusiness, Building2, MousePointerClick, Globe, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import BigCTA from '@/components/BigCTA';
import { useLanguage } from '@/hooks/useLanguage';
import { Link } from 'react-router-dom';
import { waLink } from '@/constants';

const SERVICES = [
  { icon: Globe, to: '/ventures', featured: true,
    bn: { title: 'Complete Digital Solution', short: 'শুরু থেকে পুরো online ব্যবসা, এক bundle এ', chips: ['Facebook + Google + LinkedIn', 'Website', 'এক মাসের content', 'WhatsApp বিক্রির system'] },
    en: { title: 'Complete Digital Solution', short: 'Your whole business online from zero, one bundle', chips: ['Facebook + Google + LinkedIn', 'Website', 'Content month', 'WhatsApp sales system'] } },
  { icon: UserRound, to: '/portfolio-website', featured: true,
    bn: { title: 'পোর্টফোলিও ওয়েবসাইট', short: 'ছাত্র, ফ্রিল্যান্সার, পেশাজীবীর নিজের পরিচয়', chips: ['পরিচয় ও দক্ষতা', 'নির্বাচিত কাজ', 'CV ও অর্জন', 'যোগাযোগ'] },
    en: { title: 'Portfolio Website', short: 'Your own identity for students, freelancers, professionals', chips: ['Introduction and skills', 'Selected work', 'CV and achievements', 'Contact routes'] } },
  { icon: BriefcaseBusiness, to: '/portfolio-website', featured: true,
    bn: { title: 'প্রফেশনাল ওয়েবসাইট', short: 'সেবা, প্রমাণ আর জিজ্ঞাসার ফর্মসহ', chips: ['একাধিক পেজ', 'সেবার বিস্তারিত', 'প্রজেক্ট প্রমাণ', 'Enquiry ফর্ম'] },
    en: { title: 'Professional Website', short: 'Services, proof and an enquiry form', chips: ['Multiple pages', 'Detailed services', 'Project proof', 'Enquiry form'] } },
  { icon: Building2, to: '/business-website', featured: false,
    bn: { title: 'ব্যবসা ও সংগঠন', short: 'ব্র্যান্ড, ক্লাব ও প্রতিষ্ঠানের ওয়েবসাইট', chips: ['পরিচিতি', 'টিম ও প্রোগ্রাম', 'নোটিশ ও ইভেন্ট', 'গ্যালারি'] },
    en: { title: 'Business and Organisation', short: 'Websites for brands, clubs and institutions', chips: ['Introduction', 'Team and programmes', 'Notices and events', 'Gallery'] } },
  { icon: MousePointerClick, to: '/landing-page', featured: false,
    bn: { title: 'ল্যান্ডিং পেজ', short: 'একটি অফার, একটি সিদ্ধান্ত', chips: ['একটি অফার', 'সুবিধা ও প্রমাণ', 'দাম স্পষ্ট', 'WhatsApp অ্যাকশন'] },
    en: { title: 'Landing Page', short: 'One offer, one decision', chips: ['One clear offer', 'Benefits and proof', 'Clear price', 'WhatsApp action'] } },
];

export default function Services() {
  const { t, lang } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden bg-white pb-20 pt-28"><div aria-hidden="true" className="mnc-disc absolute -right-36 -top-40 h-[420px] w-[420px] rounded-full bg-[#00B4D8]/90" />
        <div aria-hidden="true" className="hero-pattern hero-pattern-dots" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading as="h1"
            title={t('অনলাইনে ব্যবসার যা যা লাগে, সব।', 'Everything your business needs online.')}
            subtitle={t('Complete Digital Solution শুরু থেকে: Facebook, Google, LinkedIn, website, content ও WhatsApp বিক্রির system। প্যাকেজ 9,999, 14,999 ও 24,999 BDT, add-on scope অনুযায়ী quote।', 'Complete Digital Solution from zero: Facebook, Google, LinkedIn, website, content and WhatsApp sales system. Packages Tk 9,999, 14,999 and 24,999, add-ons quoted after scope.')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.en.title} delay={(i % 2) * 120}>
                <article className={`card-hover flex h-full flex-col rounded-3xl border p-8 ${i === 0 ? 'field-aqua border-transparent' : i === 1 ? 'field-navy border-transparent' : 'border-[#D7E6EC] bg-white'}`}>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.featured ? 'bg-white text-aqua-700' : 'bg-aqua-400 text-navy-950'}`}><s.icon size={28} /></div>
                    {s.featured && <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy-900">{t('মূল সেবা', 'Core service')}</span>}
                  </div>
                  <h2 className={`mt-6 text-[clamp(26px,3vw,34px)] font-bold leading-tight ${s.featured ? 'text-white' : 'text-navy-900'}`}>{t(s.bn.title, s.en.title)}</h2>
                  <p className={`mt-2 ${s.featured ? 'text-white/90' : 'text-navy-900/65'}`}>{t(s.bn.short, s.en.short)}</p>
                  <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                    {(lang === 'bn' ? s.bn.chips : s.en.chips).map((c) => (
                      <li key={c} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${s.featured ? 'bg-white/20 text-white' : 'border border-[#D7E6EC] bg-[#F7FAFC] text-navy-900/80'}`}>{c}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to={s.to} className={`inline-flex min-h-[48px] items-center gap-2 rounded-2xl px-4 py-3 font-bold transition ${s.featured ? 'bg-white text-navy-900 hover:bg-[#EEF6F9]' : 'border border-aqua-300 text-aqua-700 hover:bg-aqua-50'}`}>
                      {t('বিস্তারিত দেখুন', 'See details')} <ArrowRight size={18} />
                    </Link>
                    <a href={waLink(t(`আমি "${s.bn.title}" সম্পর্কে জানতে চাই।`, `I want to know about "${s.en.title}".`))} target="_blank" rel="noopener noreferrer" aria-label={t(`${s.bn.title} সম্পর্কে WhatsApp-এ জিজ্ঞেস করুন`, `Ask on WhatsApp about ${s.en.title}`)} className="inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 font-bold text-navy-950 transition-transform hover:scale-[1.02] active:scale-[0.97]">
                      <MessageCircle size={18} /> WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div className="field-navy mt-10 grid gap-4 rounded-3xl p-6 sm:grid-cols-3 sm:p-8">
              {[
                { bn: 'প্যাকেজ', en: 'Packages', value: 'Tk 9,999 · 14,999 · 24,999', to: '/pricing' },
                { bn: 'কাজ দেখুন', en: 'See the work', value: t('কমিউনিটি ২ · ডেমো ২৭ · কমার্শিয়াল ০', 'Community 2 · Demos 27 · Commercial 0'), to: '/work' },
                { bn: 'টাঙ্গাইলে ডিজাইনার', en: 'Designer in Tangail', value: t('প্রতিদিন সকাল ৯টা থেকে বিকেল ৫টা, অনলাইনে সারা বিশ্বে', 'Every day 9 AM to 5 PM, online worldwide'), to: '/website-designer-tangail' },
              ].map((x) => (
                <Link key={x.en} to={x.to} className="rounded-2xl bg-white p-5 transition hover:shadow-card">
                  <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-aqua-700"><Globe size={16} />{t(x.bn, x.en)}</span>
                  <span className="mt-2 block font-semibold text-navy-900">{x.value}</span>
                </Link>
              ))}
              <p className="text-sm text-white/85 sm:col-span-3">
                {t('ডোমেইন ও হোস্টিং প্যাকেজের বাইরে, আপনার নিজের নামে। সেটআপে সাহায্য সফলের। বিস্তারিত গাইড পড়ুন ', 'Domain and hosting stay separate, in your own name. Shafol helps with setup. Read the detailed guides on the ')}
                <Link className="font-semibold text-aqua-300 underline" to="/blog">{t('ব্লগে', 'blog')}</Link>{t('।', '.')}
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="mx-auto mt-14 max-w-3xl">
              <h2 className="text-center text-2xl font-bold text-navy-900 md:text-3xl">{t('সেবা নিয়ে সাধারণ প্রশ্ন','Service questions, answered')}</h2>
              <div className="mt-6 space-y-3">
                {[
                  [t('কোন প্যাকেজ আমার জন্য?','Which package fits me?'),t('সহজ পোর্টফোলিও Essential Tk 9,999। একাধিক পেজ ও ফর্ম Professional Tk 14,999। বিশেষ কাঠামো Custom Tk 24,999।','Simple portfolio: Essential Tk 9,999. Multiple pages and enquiry: Professional Tk 14,999. Special structure: Custom Tk 24,999.')],
                  [t('ডোমেইন ও হোস্টিং কি প্যাকেজে আছে?','Are domain and hosting included?'),t('না। আপনার নিজের নামে আলাদা কিনতে হবে, সেটআপে সফল সাহায্য করবে। এতে মালিকানা আপনার কাছেই থাকে।','No. You buy them separately in your own name and Shafol helps with setup, so ownership stays with you.')],
                  [t('কত দিনে ড্রাফট পাব?','How fast is the first draft?'),t('পরিধি, লেখা ও অগ্রিম ঠিক হলে ৭ দিনে। জরুরি হলে লিখিত সম্মতিতে ৩ দিনে।','Within 7 days after scope, content and advance are final. Three days if urgent, with written confirmation.')],
                  [t('সফলের প্রমাণ কী?','What proof does Shafol show?'),t('কমিউনিটি প্রজেক্ট ELS ও CRC, ২৭টি লেবেল করা ডেমো, কমার্শিয়াল প্রজেক্ট এখনো ০।','Community projects ELS and CRC, 27 labelled demos, and 0 commercial projects yet.')],
                ].map(([q,a])=>(
                  <details key={q} className="rounded-2xl border border-slate-200 bg-white px-5 py-4">
                    <summary className="cursor-pointer list-none font-bold text-navy-900 marker:hidden">{q}</summary>
                    <p className="mt-2 leading-relaxed text-navy-900/70">{a}</p>
                  </details>))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <BigCTA title={t('কোন সেবা আপনার দরকার বুঝতে পারছেন না?', 'Not sure which service you need?')}
        subtitle={t('WhatsApp-এ আপনার কাজের কথা বলুন, আমরা বুঝিয়ে বলব কোনটা আপনার জন্য ভালো।', 'Tell us about your work on WhatsApp and we will explain which one fits you.')} />
    </>
  );
}
