import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { useLanguage } from '@/hooks/useLanguage';

type Block = { h: string; bn: string; points: string[]; pointsBn: string[] };
type SpokeData = {
  h1: string; h1Bn: string; service: string; pattern: string; layout: 'checklist' | 'org' | 'funnel' | 'local';
  intro: string; introBn: string; blocks: Block[]; faqs: [string, string][];
};

const DATA: Record<string, SpokeData> = {
  portfolio: {
    h1: 'Personal Portfolio Website Design in Bangladesh', h1Bn: 'বাংলাদেশে পার্সোনাল পোর্টফোলিও ওয়েবসাইট ডিজাইন',
    service: 'personal portfolio website design', pattern: 'hero-pattern-dots', layout: 'checklist',
    intro: 'Shafol personal portfolio website design in Tangail, Bangladesh gives students, freelancers and professionals one stable link for introduction, skills, selected work, CV and contact. Packages: Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999. Domain and hosting stay separate, in your own name.',
    introBn: 'ছাত্র, ফ্রিল্যান্সার ও পেশাজীবীর পরিচয়, দক্ষতা, কাজ, CV আর যোগাযোগ, সব এক স্থায়ী লিংকে। প্যাকেজ Tk 9,999, Tk 14,999, Tk 24,999। ডোমেইন ও হোস্টিং আলাদা, আপনার নামে।',
    blocks: [
      { h: 'Introduction and positioning', bn: 'পরিচয় ও অবস্থান', points: ['Who you are, in one clear line', 'What work you want next', 'Photo and location, Tangail or online'], pointsBn: ['আপনি কে, এক লাইনে স্পষ্ট', 'কোন কাজ চান সামনে', 'ছবি ও এলাকা, টাঙ্গাইল বা অনলাইন'] },
      { h: 'Skills and selected work', bn: 'দক্ষতা ও নির্বাচিত কাজ', points: ['Three to six strong pieces beat thirty weak ones', 'Your role in each project, stated honestly', 'Demo work labelled as demo, always'], pointsBn: ['তিন থেকে ছয়টি শক্ত কাজই যথেষ্ট', 'প্রতিটি প্রজেক্টে আপনার ভূমিকা সৎভাবে', 'ডেমো কাজে ডেমো লেবেল, সবসময়'] },
      { h: 'CV, achievements and enquiry', bn: 'CV, অর্জন ও জিজ্ঞাসা', points: ['Downloadable CV that matches the page', 'Certificates and club roles with dates', 'WhatsApp and enquiry form, one tap away'], pointsBn: ['পেজের সঙ্গে মিলিয়ে CV ডাউনলোড', 'সার্টিফিকেট ও ক্লাবের ভূমিকা তারিখসহ', 'WhatsApp আর ফর্ম, এক ট্যাপ দূরে'] },
    ],
    faqs: [
      ['How much does personal portfolio website design cost with Shafol?', 'Essential Tk 9,999 for a simple portfolio, Professional Tk 14,999 for multiple pages and enquiry, Custom Tk 24,999 for special structure. Payment is 50% before and 50% after. Domain and hosting are separate, in your name.'],
      ['I have no job experience. Can I still make a portfolio?', 'Yes. Class projects, club work, volunteer work and clearly labelled practice pieces all count. Show your role, what you made and what you learned.'],
      ['What proof does Shafol show?', 'Community projects English Language Society of MBSTU and Come For Road Child MBSTU, plus 27 labelled demos. Commercial projects: 0 yet, and Shafol says so plainly.'],
      ['How do I start?', 'Message Shafol on WhatsApp at +8801521749687, every day 9 AM to 5 PM, online worldwide. Scope and price are confirmed before work starts.'],
    ],
  },
  business: {
    h1: 'Business and Organization Website Design in Bangladesh', h1Bn: 'বাংলাদেশে ব্যবসা ও সংগঠনের ওয়েবসাইট ডিজাইন',
    service: 'business and organization website design', pattern: 'hero-pattern-grid', layout: 'org',
    intro: 'Shafol business and organization website design in Tangail, Bangladesh covers brands, societies, clubs and institutions: introduction, services, team, programmes, notices, gallery and enquiry. Packages: Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999.',
    introBn: 'ব্র্যান্ড, সমিতি, ক্লাব ও প্রতিষ্ঠানের পরিচিতি, সেবা, টিম, প্রোগ্রাম, নোটিশ, গ্যালারি আর জিজ্ঞাসা। প্যাকেজ Tk 9,999, Tk 14,999, Tk 24,999।',
    blocks: [
      { h: 'Organisation introduction', bn: 'সংগঠনের পরিচিতি', points: ['Name, purpose and founding facts', 'Location and service area, stated plainly', 'One stable link for Facebook, cards and Google'], pointsBn: ['নাম, উদ্দেশ্য আর প্রতিষ্ঠার তথ্য', 'এলাকা ও সেবার পরিধি স্পষ্টভাবে', 'ফেসবুক, কার্ড আর গুগলের জন্য এক লিংক'] },
      { h: 'Services, programmes and team', bn: 'সেবা, প্রোগ্রাম ও টিম', points: ['Each service on its own clear section', 'Real team names, roles and photos', 'Programme archive people can browse'], pointsBn: ['প্রতিটি সেবা আলাদা অংশে', 'টিমের আসল নাম, ভূমিকা ও ছবি', 'প্রোগ্রামের আর্কাইভ, ঘেঁটে দেখা যায়'] },
      { h: 'Notices, events and enquiry', bn: 'নোটিশ, ইভেন্ট ও জিজ্ঞাসা', points: ['Dated notices, newest first', 'Event gallery with real photos', 'Enquiry form plus WhatsApp route'], pointsBn: ['তারিখসহ নোটিশ, নতুনটা আগে', 'আসল ছবিসহ ইভেন্ট গ্যালারি', 'ফর্ম আর WhatsApp, দুই পথই'] },
    ],
    faqs: [
      ['How much does business website design cost with Shafol?', 'Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999, with 50% before and 50% after. Domain and hosting are separate, in the client name, with setup help from Shafol.'],
      ['Can a student club get a community website?', 'Nonprofit field-work clubs can apply through the Shafol community website program. English Language Society of MBSTU and Come For Road Child MBSTU are the two community projects shown today.'],
      ['What proof does Shafol show?', 'Two community projects, 27 labelled demos, and 0 commercial projects yet. Nothing is dressed up as client work.'],
      ['How do we start?', 'WhatsApp +8801521749687, every day 9 AM to 5 PM, online worldwide. Package, scope and content needs are confirmed first.'],
    ],
  },
  landing: {
    h1: 'Custom Landing Page Design in Bangladesh', h1Bn: 'বাংলাদেশে কাস্টম ল্যান্ডিং পেজ ডিজাইন',
    service: 'custom landing page design', pattern: 'hero-pattern-diagonal', layout: 'funnel',
    intro: 'Shafol custom landing page design in Tangail, Bangladesh is built for one offer and one audience: campaign, course, service or product launch, ending in one WhatsApp action. Packages: Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999.',
    introBn: 'একটি অফার, একটি দর্শক। ক্যাম্পেইন, কোর্স, সেবা বা পণ্য, শেষে একটি WhatsApp অ্যাকশন। প্যাকেজ Tk 9,999, Tk 14,999, Tk 24,999।',
    blocks: [
      { h: 'One clear offer', bn: 'একটি স্পষ্ট অফার', points: ['Headline says the offer, not a slogan', 'Who it is for, named in the first screen', 'Price visible before the scroll ends'], pointsBn: ['হেডলাইনে অফার, স্লোগান না', 'কার জন্য, প্রথম স্ক্রিনেই', 'স্ক্রল শেষের আগেই দাম'] },
      { h: 'Benefits and honest proof', bn: 'সুবিধা ও সৎ প্রমাণ', points: ['Benefits in the visitor language', 'Real proof only, no invented results', 'Questions answered before they block action'], pointsBn: ['দর্শকের ভাষায় সুবিধা', 'আসল প্রমাণই, বানানো ফলাফল না', 'প্রশ্নের উত্তর অ্যাকশনের আগেই'] },
      { h: 'WhatsApp conversion path', bn: 'WhatsApp-এ পৌঁছানোর পথ', points: ['One primary button, repeated calmly', 'Prefilled message names the offer', 'Mobile sticky bar hides while reading down'], pointsBn: ['একটি প্রধান বোতাম, শান্তভাবে বারবার', 'আগে লেখা মেসেজে অফারের নাম', 'নিচে স্ক্রলে মোবাইল বার লুকিয়ে যায়'] },
    ],
    faqs: [
      ['How much does landing page design cost with Shafol?', 'Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999 depending on scope. Payment 50% before, 50% after. Domain and hosting separate, in your name.'],
      ['Landing page or full website?', 'One offer with one action: landing page. Several services, team and archive: full website. Shafol will tell you plainly which fits.'],
      ['What proof does Shafol show?', 'Community projects ELS MBSTU and Come For Road Child MBSTU, 27 labelled demos, 0 commercial projects yet.'],
      ['How do I start?', 'WhatsApp +8801521749687, every day 9 AM to 5 PM, online worldwide.'],
    ],
  },
  tangail: {
    h1: 'Website Designer in Tangail, Bangladesh', h1Bn: 'টাঙ্গাইলে ওয়েবসাইট ডিজাইনার, বাংলাদেশ',
    service: 'website design in Tangail', pattern: 'hero-pattern-rings', layout: 'local',
    intro: 'Shafol is a website designer in Tangail, Bangladesh, building portfolio websites first, then business, organisation and landing pages for Tangail and online clients worldwide. Packages: Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999.',
    introBn: 'সফল টাঙ্গাইলের ওয়েবসাইট ডিজাইনার। আগে পোর্টফোলিও, তারপর ব্যবসা, সংগঠন ও ল্যান্ডিং পেজ। প্যাকেজ Tk 9,999, Tk 14,999, Tk 24,999।',
    blocks: [
      { h: 'Local Tangail base', bn: 'টাঙ্গাইলেই ঘাঁটি', points: ['1,316 Tangail Sadar businesses hand-verified', 'Bangla and English, simple words both ways', 'Every day 9 AM to 5 PM, online worldwide'], pointsBn: ['টাঙ্গাইল সদরের ১,৩১৬ ব্যবসা হাতে যাচাই', 'বাংলা ও English, দুটোই সহজ ভাষায়', 'প্রতিদিন সকাল ৯টা থেকে বিকেল ৫টা'] },
      { h: 'Portfolio and professional first', bn: 'আগে পোর্টফোলিও ও প্রফেশনাল', points: ['Students, freelancers and professionals first', 'Business and organisation work second', 'Community projects ELS and CRC shown openly'], pointsBn: ['ছাত্র, ফ্রিল্যান্সার, পেশাজীবী আগে', 'ব্যবসা ও সংগঠন দ্বিতীয়', 'কমিউনিটি প্রজেক্ট ELS ও CRC খোলাখুলি'] },
      { h: 'Online across Bangladesh', bn: 'সারা বাংলাদেশে অনলাইনে', points: ['Details and photos by WhatsApp', 'Preview review before launch', 'Domain in your name, setup help included'], pointsBn: ['তথ্য ও ছবি WhatsApp-এ', 'লঞ্চের আগে প্রিভিউ দেখা', 'ডোমেইন আপনার নামে, সেটআপে সাহায্য'] },
    ],
    faqs: [
      ['How much does a website cost in Tangail with Shafol?', 'Essential Tk 9,999, Professional Tk 14,999, Custom Tk 24,999. Payment 50% before and 50% after, draft within 7 days after scope, content and advance are final.'],
      ['I am not in Tangail. Can Shafol still build my site?', 'Yes. Shafol is based in Tangail and works online across Bangladesh and worldwide, every day 9 AM to 5 PM.'],
      ['What proof does Shafol show?', '1,316 hand-verified Tangail businesses, community projects ELS MBSTU and Come For Road Child MBSTU, 27 labelled demos, 0 commercial projects yet.'],
      ['How do I start?', 'WhatsApp +8801521749687 or the enquiry form. Package and scope are confirmed before any work starts.'],
    ],
  },
};

export default function Spoke({ kind }: { kind: string }) {
  const d = DATA[kind];
  const { t, lang } = useLanguage();
  return (
    <main className="relative overflow-hidden bg-white pb-20 pt-28">
      <div aria-hidden="true" className={`hero-pattern ${d.pattern}`} />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-aqua-700">
          <MapPin size={16} /> {t('টাঙ্গাইল, বাংলাদেশ · অনলাইনে সারা বিশ্বে', 'Tangail, Bangladesh · Online worldwide')}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-navy-900 md:text-5xl">{t(d.h1Bn, d.h1)}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-900/70">{t(d.introBn, d.intro)}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="https://wa.me/8801521749687" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3.5 font-bold text-navy-950 transition-transform hover:scale-[1.02] active:scale-[0.97]">
            <MessageCircle size={20} /> {t('WhatsApp-এ শুরু করুন', 'Start on WhatsApp')}
          </a>
          <Link to="/pricing" className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-aqua-300 px-6 py-3.5 font-bold text-aqua-700 transition hover:bg-aqua-50">
            {t('প্যাকেজ দেখুন', 'See packages')} <ArrowRight size={18} />
          </Link>
        </div>

        <div className={`mt-14 grid gap-5 ${d.layout === 'funnel' ? 'mx-auto max-w-2xl' : 'md:grid-cols-3'}`}>
          {d.blocks.map((b, i) => (
            <Reveal key={b.h} delay={i * 120} className={d.layout === 'funnel' ? `w-full ${i === 1 ? 'sm:mx-auto sm:w-[92%]' : i === 2 ? 'sm:mx-auto sm:w-[84%]' : ''}` : ''}>
              <section className="card-hover h-full rounded-3xl border border-slate-200 bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-aqua-50 text-lg font-bold text-aqua-700">{i + 1}</span>
                <h2 className="mt-4 text-xl font-bold text-navy-900">{t(b.bn, b.h)}</h2>
                <ul className="mt-4 space-y-2.5">
                  {(lang === 'bn' ? b.pointsBn : b.points).map((pt) => (
                    <li key={pt} className="flex gap-2.5 leading-relaxed text-navy-900/70">
                      <Check size={18} className="mt-1 shrink-0 text-aqua-600" /> {pt}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <section className="mt-14 rounded-3xl border border-[#D7E6EC] bg-[#F7FAFC] p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-navy-900">{t('প্যাকেজ তুলনা', 'Shafol package comparison')}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {[
              { n: 'Essential', p: 'Tk 9,999', d: t('পোর্টফোলিও ও সহজ ওয়েবসাইট', 'Portfolio and simple websites') },
              { n: 'Professional', p: 'Tk 14,999', d: t('একাধিক পেজ ও জিজ্ঞাসার ফর্ম', 'Multiple pages and enquiry form') },
              { n: 'Custom', p: 'Tk 24,999', d: t('বিশেষ কাঠামো ও বাড়তি প্রয়োজন', 'Special structure and advanced needs') },
            ].map((x) => (
              <Link key={x.n} to="/pricing" className="rounded-2xl bg-white p-5 transition hover:shadow-card">
                <p className="font-bold text-navy-900">{x.n}</p>
                <p className="mt-1 text-2xl font-bold text-aqua-700">{x.p}</p>
                <p className="mt-1 text-navy-900/65">{x.d}</p>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-navy-900/60">{t('ডোমেইন ও হোস্টিং আলাদা, আপনার নামে। সেটআপে সাহায্য সফলের।', 'Domain and hosting are separate, in your name, with setup help from Shafol.')}</p>
        </section>

        <section className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-7">
            <h2 className="text-2xl font-bold text-navy-900">{t('কীভাবে তৈরি হয়','How Shafol builds it')}</h2>
            <ol className="mt-5 space-y-4">
              {[
                t('প্যাকেজ ও পরিধি লিখিতভাবে ঠিক, ৫০% অগ্রিম','Package and scope agreed in writing, 50% deposit'),
                t('লেখা, ছবি ও যোগাযোগের তথ্য সংগ্রহ','Content, photos and contact details collected'),
                t('ডিজাইন ও বিল্ড, মোবাইলে আগে পরীক্ষা','Design and build, tested on mobile first'),
                t('প্রিভিউ দেখে রিভিশন, তারপর লঞ্চ','Preview, revisions, then launch'),
                t('ডোমেইন সংযোগ ও হস্তান্তর, বাকি ৫০%','Domain connection, handover, final 50%'),
              ].map((step,i)=>(
                <li key={step} className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aqua-50 font-bold text-aqua-700">{i+1}</span><span className="pt-1.5 leading-relaxed text-navy-900/75">{step}</span></li>))}
            </ol>
            <p className="mt-5 text-sm text-navy-900/60">{t('ড্রাফট ৭ দিনে, জরুরি হলে ৩ দিনে। লঞ্চের পর ১৪ দিন ফ্রি বাগ ফিক্স।','Draft within 7 days, 3 days if urgent. Free bug fixes for 14 days after launch.')}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-7">
            <h2 className="text-2xl font-bold text-navy-900">{t('যা যা থাকে','What is included')}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {[t('মোবাইল-ফার্স্ট ডিজাইন','Mobile-first design'),t('বাংলা ও English','Bangla and English'),t('সার্চ-রেডি কাঠামো','Search-ready structure'),t('WhatsApp বোতাম','WhatsApp button'),t('জিজ্ঞাসার ফর্ম','Enquiry form'),t('ছবির alt লেখা','Image alt text'),t('দ্রুত লোড','Fast loading'),t('সেটআপ সাহায্য','Setup help')].map(c=>(
                <li key={c} className="rounded-full border border-[#D7E6EC] bg-[#F7FAFC] px-3.5 py-2 text-sm font-medium text-navy-900/80">{c}</li>))}
            </ul>
            <h3 className="mt-7 text-lg font-bold text-navy-900">{t('আরও পড়ুন','Read the guides')}</h3>
            <ul className="mt-3 space-y-2">
              <li><Link className="font-semibold text-aqua-700 underline" to="/blog/portfolio-website-checklist">{t('পোর্টফোলিও ওয়েবসাইট চেকলিস্ট','Portfolio website checklist')}</Link></li>
              <li><Link className="font-semibold text-aqua-700 underline" to="/blog/domain-hosting-ownership">{t('ডোমেইন ও হোস্টিং কার নামে থাকবে','Domain and hosting ownership')}</Link></li>
              <li><Link className="font-semibold text-aqua-700 underline" to="/blog/mobile-first-business-website-bangladesh">{t('মোবাইল-ফার্স্ট ওয়েবসাইট গাইড','Mobile-first website guide')}</Link></li>
              <li><Link className="font-semibold text-aqua-700 underline" to="/tools">{t('ফ্রি ওয়েবসাইট টুলস','Free website tools')}</Link></li>
            </ul>
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-2xl font-bold text-navy-900">{t('সাধারণ প্রশ্ন', 'Frequently asked questions')}</h2>
          <div className="mt-5 space-y-3">
            {d.faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4">
                <summary className="cursor-pointer list-none font-bold text-navy-900 marker:hidden">{q}</summary>
                <p className="mt-2 leading-relaxed text-navy-900/70">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-navy-900/65">
            {t('কাজ দেখুন ', 'See the ')}
            <Link className="font-semibold text-aqua-700 underline" to="/work">{t('কমিউনিটি ও ডেমো', 'community projects and demos')}</Link>
            {t(', পড়ুন ', ', read the ')}
            <Link className="font-semibold text-aqua-700 underline" to="/blog">{t('গাইড', 'guides')}</Link>
            {t(', অথবা ', ', or ')}
            <Link className="font-semibold text-aqua-700 underline" to="/contact">{t('যোগাযোগ করুন', 'contact Shafol')}</Link>
            {t('।', '.')}
          </p>
        </section>
      </div>
    </main>
  );
}
