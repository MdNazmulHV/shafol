import type { Lang } from '@/hooks/useLanguage';

export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://shafol.dpdns.org'
).replace(/\/$/, '');

export type PageMeta = { title: string; desc: string };

const META: Record<string, { bn: PageMeta; en: PageMeta }> = {
  '/': {
    bn: {
      title: 'আপনার Digital Business Solution, বাংলাদেশ | সফল Shafol',
      desc: 'সফল Shafol আপনার ব্যবসা অনলাইনে তুলে দেয় শুরু থেকে: Facebook, Google, LinkedIn, website, content ও WhatsApp বিক্রির system। প্যাকেজ 9,999 BDT থেকে। তুমি সফল হলে, সফল হবে বাংলাদেশ।',
    },
    en: {
      title: 'Your Digital Business Solution in Bangladesh | Shafol',
      desc: 'Shafol builds your business online from zero: Facebook, Google, LinkedIn, website, content and WhatsApp sales system. Packages from Tk 9,999. তুমি সফল হলে, সফল হবে বাংলাদেশ।',
    },
  },
  '/services': {
    bn: {
      title: 'Digital Business সেবা, বাংলাদেশ | সফল Shafol',
      desc: 'Complete digital solution: Facebook, Google, LinkedIn, website, content ও WhatsApp বিক্রির system। প্যাকেজ 9,999, 14,999 ও 24,999 BDT।',
    },
    en: {
      title: 'Digital Business Services in Bangladesh | Shafol',
      desc: 'Complete digital solution: Facebook, Google, LinkedIn, website, content and WhatsApp sales system. Packages Tk 9,999, 14,999 and 24,999.',
    },
  },
  '/ventures': {
    bn: { title: 'Shafol Ventures | Startup Partner, বাংলাদেশ', desc: 'নির্বাচিত startup এর পুরো digital build ও growth support, লিখিত চুক্তিতে 10-15% share। Founder চালায় operations, Shafol বানায় online system।' },
    en: { title: 'Shafol Ventures | Startup Partner in Bangladesh', desc: 'Selected startups get full digital build and growth support for 10-15% share by written agreement. Founders run operations, Shafol builds the online system.' },
  },
  '/pricing': {
    bn: {
      title: 'ওয়েবসাইট ডিজাইন প্যাকেজ ও দাম | সফল Shafol',
      desc: 'ওয়েবসাইট প্যাকেজ মাত্র 9,999 BDT থেকে: Essential, Professional 14,999 BDT, Custom 24,999 BDT। একবারের খরচ, মাসে মাসে বড় বিল নেই।',
    },
    en: {
      title: 'Website Packages and Pricing in Bangladesh | Shafol Studio',
      desc: 'Website packages from Tk 9,999: Essential, Professional at Tk 14,999 and Custom at Tk 24,999. One-time cost for portfolio and business websites in Bangladesh.',
    },
  },
  '/enquiry': {
    bn: {
      title: 'নিজের ওয়েবসাইট বানাতে চান? জিজ্ঞেস করুন | সফল Shafol',
      desc: 'আপনার ব্র্যান্ড, পোর্টফোলিও বা অর্গানাইজেশনের কথা সফল Shafol-কে লিখুন, WhatsApp-এ ওয়েবসাইটের প্ল্যান পান। প্যাকেজ শুরু 9,999 BDT থেকে।',
    },
    en: {
      title: 'Project Enquiry & Website Order Form | Shafol Studio',
      desc: 'Tell Shafol about your brand, portfolio or organization and get a website plan on WhatsApp. Packages from Tk 9,999, built in Tangail, Bangladesh.',
    },
  },
  '/work': {
    bn: {
      title: 'ওয়েবসাইট পোর্টফোলিও ও লাইভ ডেমো | সফল Shafol',
      desc: 'সফল Shafol-এর আসল ওয়েবসাইট ও 27টি লাইভ ডেমো দেখুন। English Language Society-এর সাইটসহ পোর্টফোলিও ও বিজনেস ওয়েবসাইটের নমুনা।',
    },
    en: {
      title: 'Portfolio Website Examples & Live Work | Shafol Studio',
      desc: 'See real websites and live demos by Shafol, a website design studio in Bangladesh: the English Language Society site plus portfolio and business demos.',
    },
  },
  '/about': {
    bn: {
      title: 'টাঙ্গাইল ভিত্তিক ওয়েবসাইট স্টুডিও | সফল Shafol',
      desc: 'সফল Shafol টাঙ্গাইল, বাংলাদেশের ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট স্টুডিও, প্রতিষ্ঠাতা Md. Nazmul Hasan Bhuiyan। তুমি সফল হলে, সফল হবে বাংলাদেশ।',
    },
    en: {
      title: 'About Our Web Design Studio in Tangail | Shafol Studio',
      desc: 'Shafol is a website design and development studio in Tangail, Bangladesh, founded by Md. Nazmul Hasan Bhuiyan. If you succeed, Bangladesh will succeed.',
    },
  },
  '/faq': {
    bn: {
      title: 'ওয়েবসাইট ডেভেলপমেন্ট প্রশ্নোত্তর | সফল Shafol',
      desc: 'যে প্রশ্নগুলো আমাদের কাছে সবচেয়ে বেশি আসে, সহজ উত্তরসহ। আপনার প্রশ্ন এখানে না থাকলে WhatsApp-এ জিজ্ঞেস করুন।',
    },
    en: {
      title: 'Website Design FAQ & Pricing in Bangladesh | Shafol Studio',
      desc: 'Answers on portfolio website pricing in Bangladesh, domain and hosting ownership, delivery process, Bengali support, and international ordering.',
    },
  },
  '/contact': {
    bn: {
      title: 'ওয়েবসাইটের জন্য সফল Shafol-এ WhatsApp-এ যোগাযোগ করুন',
      desc: 'সবচেয়ে দ্রুত উত্তর পেতে WhatsApp-এ মেসেজ করুন। অথবা নিচের ফর্মটি পূরণ করুন, আমরাই আপনাকে খুঁজে নেব।',
    },
    en: {
      title: 'Contact Website Designer in Tangail | Shafol Studio',
      desc: 'Contact Shafol in Tangail, Bangladesh for a personal portfolio, professional or business website. WhatsApp 01521-749687, every day 9 AM to 5 PM.',
    },
  },
  '/privacy': {
    bn: {
      title: 'আমাদের ওয়েবসাইট গোপনীয়তা নীতি | সফল Shafol',
      desc: 'সফল Shafol কীভাবে enquiry form-এর তথ্য, WhatsApp যোগাযোগ ও Google Analytics data সংগ্রহ, সুরক্ষা ও প্রক্রিয়া করে, সহজ বাংলায় পড়ুন। বিস্তারিত আজই দেখুন।',
    },
    en: {
      title: 'Privacy Policy and Data Disclosure | Shafol Studio',
      desc: 'Read how Shafol collects, protects, and processes enquiry form details, WhatsApp contacts, and Google Analytics data on shafol.dpdns.org. Read it today.',
    },
  },
  '/terms': {
    bn: {
      title: 'আমাদের ওয়েবসাইট সেবার শর্তাবলি | সফল Shafol',
      desc: 'সফল Shafol-এর ওয়েবসাইট ডিজাইন সেবার শর্ত, প্যাকেজের সীমা, revision নিয়ম, domain মালিকানা ও BDT-তে payment শর্ত সহজ বাংলায় পড়ুন। বিস্তারিত আজই জানুন।',
    },
    en: {
      title: 'Terms of Service and Website Scope | Shafol Studio',
      desc: 'Review Shafol website design service terms, package scope boundaries, revision rules, domain ownership policy, and payment conditions in BDT.',
    },
  },
  '/tools': {
    bn: {
      title: 'ব্র্যান্ডের জন্য দুটি ফ্রি টুলস | সফল Shafol',
      desc: 'বাংলাদেশি ব্র্যান্ডের জন্য সফল Shafol-এর দুটি ফ্রি টুল: ব্যবসা Google-এ আছে কিনা দেখুন, বাংলায় ব্যবসার নামের আইডিয়া নিন। তথ্য কোথাও পাঠানো হয় না।',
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
      title: 'Community Free Website Program Bangladesh | Shafol Studio',
      desc: 'Shafol free website program for nonprofit clubs in Bangladesh and worldwide. Apply online daily 9 AM-5 PM, provide assets, domain paid by organisation.',
    },
  },
  '/portfolio-website': { bn: { title: 'Personal Portfolio Website Design Bangladesh | Shafol Studio', desc: 'Shafol personal portfolio website design in Tangail, Bangladesh for students, freelancers, and professionals. Packages 9,999 BDT, 14,999 BDT, and 24,999 BDT with clear scope.' }, en: { title: 'Personal Portfolio Website Design Bangladesh | Shafol Studio', desc: 'Shafol portfolio website design in Tangail, Bangladesh for students, freelancers, professionals. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT with clear scope.' } },
  '/business-website': { bn: { title: 'Business & Organization Website Bangladesh | Shafol Studio', desc: 'Shafol business and organization website design in Tangail, Bangladesh with services, proof, enquiry, and WhatsApp contact. Packages from 14,999 BDT, scope confirmed first.' }, en: { title: 'Business & Organization Website Bangladesh | Shafol Studio', desc: 'Shafol business and organization website design in Tangail, Bangladesh with services, proof, enquiry, WhatsApp. Packages from 14,999 BDT, scope confirmed first.' } },
  '/landing-page': { bn: { title: 'Custom Landing Page Design Bangladesh | Shafol Studio', desc: 'Shafol custom landing page design in Tangail, Bangladesh for one offer, one audience, clear proof, pricing, and WhatsApp action. Fast mobile pages, scope confirmed first.' }, en: { title: 'Custom Landing Page Design Bangladesh | Shafol Studio', desc: 'Shafol custom landing page design in Tangail, Bangladesh for one offer, one audience, clear proof, pricing, WhatsApp. Fast mobile pages, scope confirmed first.' } },
  '/website-designer-tangail': { bn: { title: 'Website Designer in Tangail Bangladesh | Shafol Studio', desc: 'Shafol is a website designer in Tangail, Bangladesh building portfolio, professional, business, and landing page websites from 9,999 BDT for Bangladesh and online clients.' }, en: { title: 'Website Designer in Tangail Bangladesh | Shafol Studio', desc: 'Shafol is a website designer in Tangail, Bangladesh building portfolio, professional, business, landing page sites from 9,999 BDT for Bangladesh clients.' } },
  '/blog/portfolio-website-price-bangladesh': { bn: { title: 'Portfolio Website Price in Bangladesh | Shafol Studio', desc: 'Shafol guide to portfolio website price in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Portfolio Website Price in Bangladesh | Shafol Studio', desc: 'Shafol guide to portfolio website price in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS work, labelled demos.' } },
  '/blog/student-portfolio-website': { bn: { title: 'Student Portfolio Website Guide Bangladesh | Shafol Studio', desc: 'Shafol guide to student portfolio website in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Student Portfolio Website Guide Bangladesh | Shafol Studio', desc: 'Shafol guide to student portfolio website in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS work, labelled demos.' } },
  '/blog/freelancer-portfolio-website': { bn: { title: 'Freelancer Portfolio Guide Bangladesh | Shafol Studio', desc: 'Shafol guide to freelancer portfolio website in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Freelancer Portfolio Guide Bangladesh | Shafol Studio', desc: 'Shafol guide to freelancer portfolio website in Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain/hosting separate, ELS work, labelled demos.' } },
  '/blog/business-website-bangladesh': { bn: { title: 'Business Website Guide for Bangladesh Owners | Shafol Studio', desc: 'Shafol guide to business website Bangladesh in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Business Website Guide for Bangladesh Owners | Shafol Studio', desc: 'Shafol guide to business website Bangladesh in Tangail. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain/hosting separate, ELS work, labelled demos.' } },
  '/blog/landing-page-vs-website': { bn: { title: 'Landing Page vs Website in Bangladesh | Shafol Studio', desc: 'Shafol guide to landing page Bangladesh in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Landing Page vs Website in Bangladesh | Shafol Studio', desc: 'Shafol guide to landing page Bangladesh in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS work, labelled demos.' } },
  '/blog/website-designer-tangail-guide': { bn: { title: 'Website Designer in Tangail Selection Guide | Shafol Studio', desc: 'Shafol guide to website designer Tangail in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Website Designer in Tangail Selection Guide | Shafol Studio', desc: 'Shafol guide to website designer Tangail in Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain/hosting separate, ELS real work, labelled demos.' } },
  '/blog/domain-hosting-ownership': { bn: { title: 'Domain and Hosting Ownership in Bangladesh | Shafol Studio', desc: 'Shafol guide to domain hosting ownership in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Domain and Hosting Ownership in Bangladesh | Shafol Studio', desc: 'Shafol guide to domain hosting ownership. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain/hosting separate, ELS real work, labelled demos.' } },
  '/blog/portfolio-website-checklist': { bn: { title: 'Portfolio Website Checklist Before You Order | Shafol Studio', desc: 'Shafol guide to portfolio website checklist in Tangail, Bangladesh. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain hosting separate, ELS real work and labelled demos.' }, en: { title: 'Portfolio Website Checklist Before You Order | Shafol Studio', desc: 'Shafol guide to portfolio website checklist in Tangail. Packages 9,999 BDT, 14,999 BDT, 24,999 BDT, domain/hosting separate, ELS real work, labelled demos.' } },
  '/blog/ai-website-builder-bangladesh-vs-website-designer': { bn: { title: 'AI Website Builder Bangladesh vs Designer | Shafol', desc: 'AI website builder or a website designer in Bangladesh? Compare cost, control, SEO, support and ownership before you choose for your portfolio or business.' }, en: { title: 'AI Website Builder Bangladesh vs Designer | Shafol', desc: 'AI website builder or a website designer in Bangladesh? Compare cost, control, SEO, support and ownership before you choose for your portfolio or business.' } },
  '/blog/google-trends-category-keyword-research': { bn: { title: 'Google Trends Category Keyword Research | Shafol', desc: 'Use Google Trends Category browsing to find rising specific topics before competitors, then turn one topic into a useful page for your business website.' }, en: { title: 'Google Trends Category Keyword Research | Shafol', desc: 'Use Google Trends Category browsing to find rising specific topics before competitors, then turn one topic into a useful page for your business website.' } },
  '/blog/appear-in-chatgpt-gemini-answers-bangladesh-business': { bn: { title: 'Appear in ChatGPT and Gemini Answers Bangladesh | Shafol', desc: 'Learn how a Bangladesh business can be found and cited by ChatGPT and Gemini with clear pages, consistent details, reviews and helpful answers.' }, en: { title: 'Appear in ChatGPT and Gemini Answers Bangladesh | Shafol', desc: 'Learn how a Bangladesh business can be found and cited by ChatGPT and Gemini with clear pages, consistent details, reviews and helpful answers.' } },
  '/blog/student-portfolio-website-jobs-internships-bangladesh': { bn: { title: 'Student Portfolio Website for Jobs Bangladesh | Shafol', desc: 'Build a student portfolio website in Bangladesh that helps employers see your skills, projects and proof fast for jobs and internships. Start here.' }, en: { title: 'Student Portfolio Website for Jobs Bangladesh | Shafol', desc: 'Build a student portfolio website in Bangladesh that helps employers see your skills, projects and proof fast for jobs and internships. Start here.' } },
  '/blog/portfolio-template-vs-custom-website-bangladesh': { bn: { title: 'Portfolio Template vs Custom Website in Bangladesh | Shafol', desc: 'Template or custom portfolio website in Bangladesh? Compare control, design, pages, updates and cost, then use a simple decision checker before you build.' }, en: { title: 'Portfolio Template vs Custom Website in Bangladesh | Shafol', desc: 'Template or custom portfolio website in Bangladesh? Compare control, design, pages, updates and cost, then use a simple decision checker before you build.' } },
  '/blog/ai-chat-whatsapp-inquiry-business-website-bangladesh': { bn: { title: 'AI Chat and WhatsApp Inquiry for Business Websites in Bangladesh | Shafol', desc: 'Should your Bangladesh business website use AI chat, WhatsApp inquiry, or both? Learn setup, human handover, privacy, message templates and common mistakes.' }, en: { title: 'AI Chat and WhatsApp Inquiry for Business Websites in Bangladesh | Shafol', desc: 'Should your Bangladesh business website use AI chat, WhatsApp inquiry, or both? Learn setup, human handover, privacy, message templates and common mistakes.' } },
  '/blog/mobile-first-business-website-bangladesh': { bn: { title: 'Mobile First Business Website Bangladesh | Shafol, Tangail', desc: 'Mobile first business website for Bangladesh in plain words. Check speed, tap targets, WhatsApp, Bangla and English text, and price before you build.' }, en: { title: 'Mobile First Business Website Bangladesh | Shafol, Tangail', desc: 'Mobile first business website for Bangladesh in plain words. Check speed, tap targets, WhatsApp, Bangla and English text, and price before you build.' } },
  '/blog/bangla-voice-search-website-optimization': { bn: { title: 'Bangla Voice Search Website Optimization | Shafol, Tangail', desc: 'Bangla voice search for your business website: prepare for spoken Bangla and Banglish questions with plain steps, FAQ wording and local details.' }, en: { title: 'Bangla Voice Search Website Optimization | Shafol, Tangail', desc: 'Bangla voice search for your business website: prepare for spoken Bangla and Banglish questions with plain steps, FAQ wording and local details.' } },
  '/blog/garment-buying-house-website-bangladesh-trust-checklist': { bn: { title: 'Garment Buying House Website Bangladesh | Trust Checklist | Shafol', desc: 'What should a garment buying house website in Bangladesh show so a foreign buyer can verify the business quickly? A trust checklist from Shafol, Tangail.' }, en: { title: 'Garment Buying House Website Bangladesh | Trust Checklist | Shafol', desc: 'What should a garment buying house website in Bangladesh show so a foreign buyer can verify the business quickly? A trust checklist from Shafol, Tangail.' } },
  '/blog/ecommerce-website-bkash-nagad-bangladesh': { bn: { title: 'Ecommerce Website with bKash and Nagad in Bangladesh | Shafol', desc: 'Planning an ecommerce website in Bangladesh with bKash and Nagad? Plan accounts, checkout, delivery, returns and support first. Shafol, Tangail.' }, en: { title: 'Ecommerce Website with bKash and Nagad in Bangladesh | Shafol', desc: 'Planning an ecommerce website in Bangladesh with bKash and Nagad? Plan accounts, checkout, delivery, returns and support first. Shafol, Tangail.' } },
  '/blog': { bn: { title: 'Portfolio Website Design in Bangladesh Blog | Shafol Studio', desc: 'Shafol blog portfolio website design Bangladesh guides, pricing, checklist, domain ownership, Tangail studio, packages from 9,999 BDT.' }, en: { title: 'Portfolio Website Design in Bangladesh Blog | Shafol Studio', desc: 'Shafol blog portfolio website design Bangladesh guides, pricing, checklist, domain ownership, Tangail studio, packages from 9,999 BDT.' } },
  '/accessibility': { bn: { title: 'Website Accessibility Statement Bangladesh | Shafol Studio', desc: 'Shafol accessibility statement Tangail Bangladesh, WCAG aims, keyboard focus, contrast, labels, contact Every day 9 AM-5 PM.' }, en: { title: 'Website Accessibility Statement Bangladesh | Shafol Studio', desc: 'Shafol accessibility statement Tangail Bangladesh, WCAG aims, keyboard focus, contrast, labels, contact Every day 9 AM-5 PM.' } },
  '/whatsapp-order': { bn: { title: 'Order Website on WhatsApp Bangladesh | Shafol Studio', desc: 'Order a Shafol portfolio or business website on WhatsApp from Tangail, Bangladesh. Essential 9,999 BDT, Professional 14,999 BDT, Custom 24,999 BDT, prefilled order message.' }, en: { title: 'Order Website on WhatsApp Bangladesh | Shafol Studio', desc: 'Order Shafol portfolio or business website on WhatsApp from Bangladesh. Essential 9,999 BDT, Professional 14,999 BDT, Custom 24,999 BDT, prefilled message.' } },
  '/bn': { bn: { title: 'সফল Shafol পোর্টফোলিও ওয়েবসাইট ডিজাইন বাংলাদেশ', desc: 'সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন স্টুডিও। পোর্টফোলিও ও বিজনেস ওয়েবসাইট প্যাকেজ 9,999 BDT থেকে, সারা বিশ্বে সেবা, প্রতিদিন সকাল 9টা বিকাল 5টা।' }, en: { title: 'সফল Shafol পোর্টফোলিও ওয়েবসাইট ডিজাইন বাংলাদেশ', desc: 'সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন স্টুডিও। পোর্টফোলিও ও বিজনেস ওয়েবসাইট প্যাকেজ 9,999 BDT থেকে, সারা বিশ্বে সেবা, প্রতিদিন সকাল 9টা বিকাল 5টা।' } },
  '/bn/services': { bn: { title: 'সফল Shafol ওয়েবসাইট ডিজাইন সেবা বাংলাদেশ', desc: 'সফল Shafol পোর্টফোলিও, বিজনেস ও ল্যান্ডিং পেজ ওয়েবসাইট সেবা টাঙ্গাইল বাংলাদেশ। প্যাকেজ 9,999, 14,999, 24,999 BDT, WhatsApp order সুবিধা।' }, en: { title: 'সফল Shafol ওয়েবসাইট ডিজাইন সেবা বাংলাদেশ', desc: 'সফল Shafol পোর্টফোলিও, বিজনেস ও ল্যান্ডিং পেজ ওয়েবসাইট সেবা টাঙ্গাইল বাংলাদেশ। প্যাকেজ 9,999, 14,999, 24,999 BDT, WhatsApp order সুবিধা।' } },
  '/bn/pricing': { bn: { title: 'বাংলাদেশে ওয়েবসাইটের দাম সফল Shafol প্যাকেজ', desc: 'ওয়েবসাইট প্যাকেজ Essential 9,999 BDT, Professional 14,999 BDT, Custom 24,999 BDT। Payment 50% before, 50% after, referral discount 10%, সফল Shafol টাঙ্গাইল।' }, en: { title: 'বাংলাদেশে ওয়েবসাইটের দাম সফল Shafol প্যাকেজ', desc: 'ওয়েবসাইট প্যাকেজ Essential 9,999 BDT, Professional 14,999 BDT, Custom 24,999 BDT। Payment 50% before, 50% after, referral discount 10%, সফল Shafol টাঙ্গাইল।' } },
  '/bn/work': { bn: { title: 'সফল Shafol কাজ ও Demo ওয়েবসাইট বাংলাদেশ', desc: 'ELS MBSTU যাচাই করা আসল কাজ, 27টি Demo নমুনা। সফল Shafol টাঙ্গাইল থেকে সারা বিশ্বে ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 9,999 BDT।' }, en: { title: 'সফল Shafol কাজ ও Demo ওয়েবসাইট বাংলাদেশ', desc: 'ELS MBSTU যাচাই করা আসল কাজ, 27টি Demo নমুনা। সফল Shafol টাঙ্গাইল থেকে সারা বিশ্বে ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 9,999 BDT।' } },
  '/bn/about': { bn: { title: 'সফল Shafol সম্পর্কে টাঙ্গাইল বাংলাদেশ স্টুডিও', desc: 'Md. Nazmul Hasan Bhuiyan প্রতিষ্ঠিত সফল Shafol, টাঙ্গাইল বাংলাদেশ। সারা বিশ্বে পোর্টফোলিও ও বিজনেস ওয়েবসাইট ডিজাইন।' }, en: { title: 'সফল Shafol সম্পর্কে টাঙ্গাইল বাংলাদেশ স্টুডিও', desc: 'Md. Nazmul Hasan Bhuiyan প্রতিষ্ঠিত সফল Shafol, টাঙ্গাইল বাংলাদেশ। সারা বিশ্বে পোর্টফোলিও ও বিজনেস ওয়েবসাইট ডিজাইন।' } },
  '/bn/faq': { bn: { title: 'ওয়েবসাইট ডিজাইন প্রশ্ন উত্তর সফল Shafol বাংলাদেশ', desc: 'ওয়েবসাইট দাম, payment 50/50, draft 7 দিনে, revision 2 3 5 rounds। সফল Shafol টাঙ্গাইল, সারা বিশ্বে অনলাইন, প্যাকেজ 9,999 BDT থেকে।' }, en: { title: 'ওয়েবসাইট ডিজাইন প্রশ্ন উত্তর সফল Shafol বাংলাদেশ', desc: 'ওয়েবসাইট দাম, payment 50/50, draft 7 দিনে, revision 2 3 5 rounds। সফল Shafol টাঙ্গাইল, সারা বিশ্বে অনলাইন, প্যাকেজ 9,999 BDT থেকে।' } },
  '/bn/contact': { bn: { title: 'সফল Shafol যোগাযোগ WhatsApp টাঙ্গাইল বাংলাদেশ', desc: 'WhatsApp +8801521749687 প্রতিদিন সকাল 9টা বিকাল 5টা। সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 9,999 BDT।' }, en: { title: 'সফল Shafol যোগাযোগ WhatsApp টাঙ্গাইল বাংলাদেশ', desc: 'WhatsApp +8801521749687 প্রতিদিন সকাল 9টা বিকাল 5টা। সফল Shafol টাঙ্গাইল বাংলাদেশ ওয়েবসাইট ডিজাইন, প্যাকেজ শুরু 9,999 BDT।' } },
};

const NOT_FOUND_META: { bn: PageMeta; en: PageMeta } = {
  bn: {
    title: 'পেজটি পাওয়া যায়নি | সফল Shafol',
    desc: 'ঠিকানাটা হয়তো ভুল টাইপ হয়েছে, অথবা পাতাটা সরিয়ে নেওয়া হয়েছে।',
  },
  en: {
    title: 'Page not found | Shafol Studio',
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
  setMeta('og:locale', lang === 'bn' ? 'bn_BD' : 'en_US', 'property');
  setMeta('og:locale:alternate', lang === 'bn' ? 'en_US' : 'bn_BD', 'property');
  setMeta('twitter:title', meta.title);
  setMeta('twitter:description', meta.desc);
  setCanonical(url);
}
