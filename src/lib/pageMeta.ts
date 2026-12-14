import type { Lang } from '@/hooks/useLanguage';

export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://shafol.dpdns.org'
).replace(/\/$/, '');

export type PageMeta = { title: string; desc: string };

const META: Record<string, { bn: PageMeta; en: PageMeta }> = {
  '/': {
    bn: {
      title: 'সফল Shafol | Personal Portfolio ও Professional Website, বাংলাদেশ',
      desc: 'সফল Shafol একটি Website Design ও Development Studio। বাংলাদেশে Personal Portfolio, Professional Website, Business ও Organization Website তৈরি করি। তুমি সফল হলে, সফল হবে বাংলাদেশ।',
    },
    en: {
      title: 'Portfolio Website Design in Bangladesh | Shafol Studio',
      desc: 'Shafol is a web design and development studio in Bangladesh building fast personal portfolios, professional, business, and organization websites.',
    },
  },
  '/services': {
    bn: {
      title: 'সেবা | সফল Shafol',
      desc: 'প্রতিটি সেবার বিস্তারিত নিচেই লেখা আছে। পছন্দ হলে WhatsApp-এ মেসেজ করুন।',
    },
    en: {
      title: 'Website Design Services in Bangladesh | Shafol Studio',
      desc: 'Personal portfolio, professional, business and organization website design services in Bangladesh, with WhatsApp ordering, Google Maps setup and care.',
    },
  },
  '/pricing': {
    bn: {
      title: 'প্যাকেজ | সফল Shafol',
      desc: 'একবারের খরচ, মাসে মাসে বড় কোনো বিল নেই।',
    },
    en: {
      title: 'Portfolio Website Price in Bangladesh | Shafol Studio',
      desc: 'Website packages from Tk 3,999: Essential, Professional at Tk 6,999 and Custom at Tk 14,999. One-time cost for portfolio and business websites in Bangladesh.',
    },
  },
  '/enquiry': {
    bn: {
      title: 'ওয়েবসাইট বানাতে চান? | সফল Shafol',
      desc: 'আপনার ব্র্যান্ডের কথা লিখুন, আমরা WhatsApp-এ কথা বলবো।',
    },
    en: {
      title: 'Project Enquiry & Website Order Form | Shafol Studio',
      desc: 'Tell Shafol about your brand, portfolio or organization and get a website plan on WhatsApp. Packages from Tk 3,999, built in Tangail, Bangladesh.',
    },
  },
  '/work': {
    bn: {
      title: 'আমাদের কাজ | সফল Shafol',
      desc: 'একটি আসল সাইট আর পাঁচটি লাইভ ডেমো। সবই আমাদের কাজের নমুনা।',
    },
    en: {
      title: 'Portfolio Website Examples & Live Work | Shafol Studio',
      desc: 'See real websites and live demos by Shafol, a website design studio in Bangladesh: the English Language Society site plus portfolio and business demos.',
    },
  },
  '/about': {
    bn: {
      title: 'আমাদের কথা | সফল Shafol',
      desc: 'টাঙ্গাইলের প্রতিটি ব্র্যান্ড অনলাইনে পাওয়া যাক, এটাই আমাদের স্বপ্ন।',
    },
    en: {
      title: 'About Shafol Studio | Web Design in Tangail Bangladesh',
      desc: 'Shafol is a website design and development studio in Tangail, Bangladesh, founded by Md. Nazmul Hasan Bhuiyan. If you succeed, Bangladesh will succeed.',
    },
  },
  '/faq': {
    bn: {
      title: 'প্রশ্নোত্তর | সফল Shafol',
      desc: 'যে প্রশ্নগুলো আমাদের কাছে সবচেয়ে বেশি আসে, সহজ উত্তরসহ। আপনার প্রশ্ন এখানে না থাকলে WhatsApp-এ জিজ্ঞেস করুন।',
    },
    en: {
      title: 'Website Design FAQ & Pricing in Bangladesh | Shafol',
      desc: 'Answers on portfolio website pricing in Bangladesh, domain and hosting ownership, delivery process, Bengali support, and international ordering.',
    },
  },
  '/contact': {
    bn: {
      title: 'যোগাযোগ | সফল Shafol',
      desc: 'সবচেয়ে দ্রুত উত্তর পেতে WhatsApp-এ মেসেজ করুন। অথবা নিচের ফর্মটি পূরণ করুন, আমরাই আপনাকে খুঁজে নেব।',
    },
    en: {
      title: 'Contact Website Designer in Tangail | Shafol Studio',
      desc: 'Contact Shafol in Tangail, Bangladesh for a personal portfolio, professional or business website. WhatsApp 01521-749687, Monday to Friday 9 AM to 5 PM.',
    },
  },
  '/privacy': {
    bn: {
      title: 'গোপনীয়তা নীতি | সফল Shafol',
      desc: 'সহজ বাংলায় লেখা, আইনি জটিল শব্দ যত কম সম্ভব। সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬।',
    },
    en: {
      title: 'Privacy Policy & Data Disclosure | Shafol Bangladesh',
      desc: 'Read how Shafol collects, protects, and processes enquiry form details, WhatsApp contacts, and Google Analytics data on shafol.dpdns.org.',
    },
  },
  '/terms': {
    bn: {
      title: 'সেবার শর্তাবলি | সফল Shafol',
      desc: 'সহজ বাংলায় লেখা, সব স্পষ্ট, কোনো লুকানো শর্ত নেই। সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬।',
    },
    en: {
      title: 'Terms of Service & Website Scope | Shafol Bangladesh',
      desc: 'Review Shafol website design service terms, package scope boundaries, revision rules, domain ownership policy, and payment conditions in BDT.',
    },
  },
  '/tools': {
    bn: {
      title: 'ফ্রি টুলস | সফল Shafol',
      desc: 'ব্র্যান্ডের জন্য দুটি ছোট টুল, কোনো তথ্য কোথাও পাঠানো হয় না।',
    },
    en: {
      title: 'Free Website Planning & Portfolio Tools | Shafol Studio',
      desc: 'Free tools from Shafol for Bangladeshi brands: check if your business is on Google and get Bengali business name ideas. Nothing you type is sent anywhere.',
    },
  },
  '/community': {
    bn: {
      title: 'কমিউনিটি ওয়েবসাইট প্রোগ্রাম | সফল Shafol',
      desc: 'অলাভজনক সংগঠন, ক্লাব ও কমিউনিটি গ্রুপের জন্য আবেদনের মাধ্যমে বিনামূল্যে ওয়েবসাইট। সফল Shafol, টাঙ্গাইল, বাংলাদেশ।',
    },
    en: {
      title: 'Community Website Program | Shafol',
      desc: 'Free website by application for nonprofit organisations, clubs and community groups doing field work in Bangladesh. Apply, meet, provide your assets. Domain and hosting paid by the organisation.',
    },
  },
  '/portfolio-website': { bn: { title: 'Personal Portfolio Website Design Bangladesh | Shafol', desc: 'Shafol personal portfolio website design in Tangail, Bangladesh for students, freelancers, and professionals. Packages 3,999 BDT, 6,999 BDT, and 14,999 BDT with clear scope.' }, en: { title: 'Personal Portfolio Website Design Bangladesh | Shafol', desc: 'Shafol personal portfolio website design in Tangail, Bangladesh for students, freelancers, and professionals. Packages 3,999 BDT, 6,999 BDT, and 14,999 BDT with clear scope.' } },
  '/business-website': { bn: { title: 'Business & Organization Website Bangladesh | Shafol', desc: 'Shafol business and organization website design in Tangail, Bangladesh with services, proof, enquiry, and WhatsApp contact. Packages from 6,999 BDT, scope confirmed first.' }, en: { title: 'Business & Organization Website Bangladesh | Shafol', desc: 'Shafol business and organization website design in Tangail, Bangladesh with services, proof, enquiry, and WhatsApp contact. Packages from 6,999 BDT, scope confirmed first.' } },
  '/landing-page': { bn: { title: 'Custom Landing Page Design Bangladesh | Shafol Studio', desc: 'Shafol custom landing page design in Tangail, Bangladesh for one offer, one audience, clear proof, pricing, and WhatsApp action. Fast mobile pages, scope confirmed first.' }, en: { title: 'Custom Landing Page Design Bangladesh | Shafol Studio', desc: 'Shafol custom landing page design in Tangail, Bangladesh for one offer, one audience, clear proof, pricing, and WhatsApp action. Fast mobile pages, scope confirmed first.' } },
  '/website-designer-tangail': { bn: { title: 'Website Designer in Tangail Bangladesh | Shafol Studio', desc: 'Shafol is a website designer in Tangail, Bangladesh building portfolio, professional, business, and landing page websites from 3,999 BDT for Bangladesh and online clients.' }, en: { title: 'Website Designer in Tangail Bangladesh | Shafol Studio', desc: 'Shafol is a website designer in Tangail, Bangladesh building portfolio, professional, business, and landing page websites from 3,999 BDT for Bangladesh and online clients.' } },
  '/blog/portfolio-website-price-bangladesh': { bn: { title: 'Portfolio Website Price in Bangladesh | Shafol', desc: 'Shafol guide to portfolio website price in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Portfolio Website Price in Bangladesh | Shafol', desc: 'Shafol guide to portfolio website price in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/student-portfolio-website': { bn: { title: 'Student Portfolio Website Guide Bangladesh | Shafol', desc: 'Shafol guide to student portfolio website in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Student Portfolio Website Guide Bangladesh | Shafol', desc: 'Shafol guide to student portfolio website in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/freelancer-portfolio-website': { bn: { title: 'Freelancer Portfolio Website Guide Bangladesh | Shafol', desc: 'Shafol guide to freelancer portfolio website in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Freelancer Portfolio Website Guide Bangladesh | Shafol', desc: 'Shafol guide to freelancer portfolio website in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/business-website-bangladesh': { bn: { title: 'Business Website Guide for Bangladesh Owners | Shafol', desc: 'Shafol guide to business website Bangladesh in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Business Website Guide for Bangladesh Owners | Shafol', desc: 'Shafol guide to business website Bangladesh in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/landing-page-vs-website': { bn: { title: 'Landing Page vs Website for Bangladesh Offers | Shafol', desc: 'Shafol guide to landing page Bangladesh in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Landing Page vs Website for Bangladesh Offers | Shafol', desc: 'Shafol guide to landing page Bangladesh in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/website-designer-tangail-guide': { bn: { title: 'Website Designer in Tangail Selection Guide | Shafol', desc: 'Shafol guide to website designer Tangail in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Website Designer in Tangail Selection Guide | Shafol', desc: 'Shafol guide to website designer Tangail in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/domain-hosting-ownership': { bn: { title: 'Domain and Hosting Ownership in Bangladesh | Shafol', desc: 'Shafol guide to domain hosting ownership in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Domain and Hosting Ownership in Bangladesh | Shafol', desc: 'Shafol guide to domain hosting ownership in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog/portfolio-website-checklist': { bn: { title: 'Portfolio Website Checklist Before You Order | Shafol', desc: 'Shafol guide to portfolio website checklist in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Portfolio Website Checklist Before You Order | Shafol', desc: 'Shafol guide to portfolio website checklist in Tangail, Bangladesh. Packages 3,999 BDT, 6,999 BDT, 14,999 BDT, domain hosting separate, ELS real work and labelled demos.' } },
  '/blog': { bn: { title: 'Shafol Blog Portfolio Website Design Bangladesh', desc: 'Shafol blog portfolio website design Bangladesh guides, pricing, checklist, domain ownership, Tangail studio, packages from 3,999 BDT.' }, en: { title: 'Shafol Blog Portfolio Website Design Bangladesh', desc: 'Shafol blog portfolio website design Bangladesh guides, pricing, checklist, domain ownership, Tangail studio, packages from 3,999 BDT.' } },
  '/accessibility': { bn: { title: 'Accessibility Statement Shafol Website Bangladesh', desc: 'Shafol accessibility statement Tangail Bangladesh, WCAG aims, keyboard focus, contrast, labels, contact Every day 9 AM-5 PM.' }, en: { title: 'Accessibility Statement Shafol Website Bangladesh', desc: 'Shafol accessibility statement Tangail Bangladesh, WCAG aims, keyboard focus, contrast, labels, contact Every day 9 AM-5 PM.' } },
  '/whatsapp-order': { bn: { title: 'Order Website on WhatsApp Bangladesh | Shafol Studio', desc: 'Order a Shafol portfolio or business website on WhatsApp from Tangail, Bangladesh. Essential 3,999 BDT, Professional 6,999 BDT, Custom 14,999 BDT, prefilled order message.' }, en: { title: 'Order Website on WhatsApp Bangladesh | Shafol Studio', desc: 'Order a Shafol portfolio or business website on WhatsApp from Tangail, Bangladesh. Essential 3,999 BDT, Professional 6,999 BDT, Custom 14,999 BDT, prefilled order message.' } },
  '/bn': { bn: { title: 'সফল Shafol পোর্টফোলিও ওয়েবসাইট ডিজাইন বাংলাদেশ', desc: 'সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন স্টুডিও। পোর্টফোলিও ও বিজনেস ওয়েবসাইট প্যাকেজ 3,999 BDT থেকে, সারা বিশ্বে সেবা, প্রতিদিন সকাল 9টা বিকাল 5টা।' }, en: { title: 'সফল Shafol পোর্টফোলিও ওয়েবসাইট ডিজাইন বাংলাদেশ', desc: 'সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন স্টুডিও। পোর্টফোলিও ও বিজনেস ওয়েবসাইট প্যাকেজ 3,999 BDT থেকে, সারা বিশ্বে সেবা, প্রতিদিন সকাল 9টা বিকাল 5টা।' } },
  '/bn/services': { bn: { title: 'সফল Shafol ওয়েবসাইট ডিজাইন সেবা বাংলাদেশ', desc: 'সফল Shafol পোর্টফোলিও, বিজনেস ও ল্যান্ডিং পেজ ওয়েবসাইট সেবা টাঙ্গাইল বাংলাদেশ। প্যাকেজ 3,999, 6,999, 14,999 BDT, WhatsApp order সুবিধা।' }, en: { title: 'সফল Shafol ওয়েবসাইট ডিজাইন সেবা বাংলাদেশ', desc: 'সফল Shafol পোর্টফোলিও, বিজনেস ও ল্যান্ডিং পেজ ওয়েবসাইট সেবা টাঙ্গাইল বাংলাদেশ। প্যাকেজ 3,999, 6,999, 14,999 BDT, WhatsApp order সুবিধা।' } },
  '/bn/pricing': { bn: { title: 'বাংলাদেশে ওয়েবসাইটের দাম সফল Shafol প্যাকেজ', desc: 'ওয়েবসাইট প্যাকেজ Essential 3,999 BDT, Professional 6,999 BDT, Custom 14,999 BDT। Payment 50% advance, referral discount 10%, সফল Shafol টাঙ্গাইল।' }, en: { title: 'বাংলাদেশে ওয়েবসাইটের দাম সফল Shafol প্যাকেজ', desc: 'ওয়েবসাইট প্যাকেজ Essential 3,999 BDT, Professional 6,999 BDT, Custom 14,999 BDT। Payment 50% advance, referral discount 10%, সফল Shafol টাঙ্গাইল।' } },
  '/bn/work': { bn: { title: 'সফল Shafol কাজ ও Demo ওয়েবসাইট বাংলাদেশ', desc: 'ELS MBSTU যাচাই করা আসল কাজ, 27টি Demo নমুনা। সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 3,999 BDT।' }, en: { title: 'সফল Shafol কাজ ও Demo ওয়েবসাইট বাংলাদেশ', desc: 'ELS MBSTU যাচাই করা আসল কাজ, 27টি Demo নমুনা। সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 3,999 BDT।' } },
  '/bn/about': { bn: { title: 'সফল Shafol সম্পর্কে টাঙ্গাইল বাংলাদেশ স্টুডিও', desc: 'Md. Nazmul Hasan Bhuiyan প্রতিষ্ঠিত সফল Shafol, 1 December 2026, টাঙ্গাইল বাংলাদেশ। সারা বিশ্বে পোর্টফোলিও ও বিজনেস ওয়েবসাইট ডিজাইন।' }, en: { title: 'সফল Shafol সম্পর্কে টাঙ্গাইল বাংলাদেশ স্টুডিও', desc: 'Md. Nazmul Hasan Bhuiyan প্রতিষ্ঠিত সফল Shafol, 1 December 2026, টাঙ্গাইল বাংলাদেশ। সারা বিশ্বে পোর্টফোলিও ও বিজনেস ওয়েবসাইট ডিজাইন।' } },
  '/bn/faq': { bn: { title: 'ওয়েবসাইট ডিজাইন প্রশ্ন উত্তর সফল Shafol বাংলাদেশ', desc: 'ওয়েবসাইট দাম, payment 50/50, draft 7 দিনে, revision 2 3 5 rounds। সফল Shafol টাঙ্গাইল বাংলাদেশ, প্যাকেজ 3,999 BDT থেকে।' }, en: { title: 'ওয়েবসাইট ডিজাইন প্রশ্ন উত্তর সফল Shafol বাংলাদেশ', desc: 'ওয়েবসাইট দাম, payment 50/50, draft 7 দিনে, revision 2 3 5 rounds। সফল Shafol টাঙ্গাইল বাংলাদেশ, প্যাকেজ 3,999 BDT থেকে।' } },
  '/bn/contact': { bn: { title: 'সফল Shafol যোগাযোগ WhatsApp টাঙ্গাইল বাংলাদেশ', desc: 'WhatsApp +8801521749687 প্রতিদিন সকাল 9টা বিকাল 5টা। সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 3,999 BDT।' }, en: { title: 'সফল Shafol যোগাযোগ WhatsApp টাঙ্গাইল বাংলাদেশ', desc: 'WhatsApp +8801521749687 প্রতিদিন সকাল 9টা বিকাল 5টা। সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 3,999 BDT।' } },
};

const NOT_FOUND_META: { bn: PageMeta; en: PageMeta } = {
  bn: {
    title: 'পেজটি পাওয়া যায়নি | সফল Shafol',
    desc: 'ঠিকানাটা হয়তো ভুল টাইপ হয়েছে, অথবা পাতাটা সরিয়ে নেওয়া হয়েছে।',
  },
  en: {
    title: 'Page not found | Shafol',
    desc: 'The address may have been typed wrong, or the page may have been moved.',
  },
};

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

/** Title, description and canonical URL for one route (used by the
 *  build-time prerenderer and by applyPageMeta on the client). */
export function getRouteMeta(pathname: string, lang: Lang) {
  const entry = META[pathname] ?? NOT_FOUND_META;
  return {
    ...entry[lang],
    url: SITE_URL + (pathname === '/' ? '/' : pathname),
    known: Boolean(META[pathname]),
  };
}

/** Set the title, description, OG/Twitter tags and canonical for one route. */
export function applyPageMeta(pathname: string, lang: Lang) {
  const meta = getRouteMeta(pathname, lang);
  const url = meta.url;
  document.title = meta.title;
  setMeta('robots', meta.known ? 'index, follow' : 'noindex');
  setMeta('description', meta.desc);
  setMeta('og:title', meta.title, 'property');
  setMeta('og:description', meta.desc, 'property');
  setMeta('og:url', url, 'property');
  setMeta('twitter:title', meta.title);
  setMeta('twitter:description', meta.desc);
  setCanonical(url);
}
