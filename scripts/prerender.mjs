// Build-time static prerendering for the Vite SPA.
//
// `npm run build` runs: vite build (client) -> vite build --ssr
// src/entry-server.tsx (server bundle in dist-ssr/) -> this script.
// For every public route it renders the real React tree to HTML and
// writes a static file (dist/index.html, dist/services.html, ...) with
// that route's title, description, canonical and OG/Twitter tags, so
// crawlers and Seobility see full semantic HTML in the first response
// instead of an empty <div id="root">. Vercel serves these files
// directly (cleanUrls in vercel.json); the client then hydrates them.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, getRouteMeta, PRERENDER_ROUTES, FAQS, DEMOS } from '../dist-ssr/entry-server.js';
import { buildSitemap } from './sitemap-lastmod.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: dist/index.html has no empty #root to inject into');
}

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = (s) => s.replace(/</g, '&lt;'); // & is valid raw in <title> text

function setMeta(html, attr, name, content) {
  const re = new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: meta ${name} missing from template`);
  return html.replace(re, `$1${escapeAttr(content)}$2`);
}

function buildPage(route) {
  const meta = getRouteMeta(route, route.startsWith('/bn') ? 'bn' : 'en');
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeText(meta.title)}</title>`);
  html = setMeta(html, 'name', 'description', meta.desc);
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.desc);
  html = setMeta(html, 'property', 'og:url', meta.url);
  html = setMeta(html, 'property', 'og:locale', route.startsWith('/bn') ? 'bn_BD' : 'en_US');
  html = setMeta(html, 'property', 'og:locale:alternate', route.startsWith('/bn') ? 'en_US' : 'bn_BD');
  if (route !== '/') {
    html = html.replace(/\s*<link rel="preload" as="image" href="\/els-homepage[^>]*>/g, '');
  }
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.desc);
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${meta.url}" />`,
  );
  if (!meta.known) {
    html = html.replace(/<link rel="canonical"[^>]*>\s*/, '');
    html = html.replace(
      '<meta name="theme-color"',
      '<meta name="robots" content="noindex, nofollow" />\n    <meta name="theme-color"',
    );
  }
  if (route === '/faq' || ['/portfolio-website','/business-website','/landing-page','/website-designer-tangail'].includes(route)) {
    const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.en.q, acceptedAnswer: { '@type': 'Answer', text: f.en.a } })) };
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  }
  if(route!=='/'&&meta.known){const parts=route.split('/').filter(Boolean);const schema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:'https://shafol.dpdns.org/'},...parts.map((c,i)=>({'@type':'ListItem',position:i+2,name:c.replace(/-/g,' '),item:'https://shafol.dpdns.org/'+parts.slice(0,i+1).join('/')}))]};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
  if(route.startsWith('/blog/')){const blogDates={'/blog/ai-website-builder-bangladesh-vs-website-designer':'2026-12-15','/blog/google-trends-category-keyword-research':'2026-12-15','/blog/appear-in-chatgpt-gemini-answers-bangladesh-business':'2026-12-18','/blog/student-portfolio-website-jobs-internships-bangladesh':'2026-12-18','/blog/portfolio-template-vs-custom-website-bangladesh':'2026-12-18','/blog/ai-chat-whatsapp-inquiry-business-website-bangladesh':'2026-12-18','/blog/mobile-first-business-website-bangladesh':'2026-12-18','/blog/bangla-voice-search-website-optimization':'2026-12-18','/blog/garment-buying-house-website-bangladesh-trust-checklist':'2026-12-18','/blog/ecommerce-website-bkash-nagad-bangladesh':'2026-12-18'};const blogDate=blogDates[route]||'2026-12-14';const schema={'@context':'https://schema.org','@type':'Article',headline:meta.title,datePublished:blogDate,dateModified:blogDate,author:{'@type':'Person','@id':'https://shafol.dpdns.org/#founder',name:'Md. Nazmul Hasan Bhuiyan'},publisher:{'@id':'https://shafol.dpdns.org/#organization'}};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  const blogFaqs={'/blog/appear-in-chatgpt-gemini-answers-bangladesh-business':[['Can I pay to appear in ChatGPT or Gemini answers?','No seller can guarantee placement in these answers. Spend on clear pages, correct profiles and genuine service instead, and be careful with any guaranteed ranking promise.'],['Do I need a website if I already have a Facebook Page?','A Page helps, but a website gives your stable facts a permanent, ordered home that search and AI tools can read easily. Use both, with matching details.'],['How long before my business may be mentioned?','There is no fixed timeline. Tools update at different speeds and answers change by question. Focus on accuracy and usefulness, then check periodically with real customer questions.'],['Should I write in Bengali or English?','Use the language your customers use. For many Bangladesh businesses, clear English with short simple Bengali for key points works well. Keep names, prices and phone numbers identical in both.'],['What is the single most important fix?','Consistency. One business name, one phone number, one clear service list and one service area, identical on your website and every profile.']],'/blog/student-portfolio-website-jobs-internships-bangladesh':[['I have no job experience. Can I still make a portfolio?','Yes. Use class projects, club work, volunteer work and clearly labelled practice pieces. Show your role, what you made and what you learned.'],['How many projects should a student show?','Three to six strong pieces is a good start. Depth and honest proof matter more than volume.'],['Should my portfolio be in English or Bengali?','Use the language of the jobs you want. Clear English is common for applications, with short simple Bengali where it helps local readers. Keep names, dates and titles identical.'],['Do I still need a CV?','Yes. The CV is the summary employers file and forward. The portfolio is the proof behind it. Keep both current and consistent.'],['What does a Shafol portfolio website cost?','Shafol packages are Essential Tk 9,999, Professional Tk 14,999 and Custom Tk 24,999, paid 50% before and 50% after, with a draft within 7 days. Call 01521-749687 to discuss which fits.']],'/blog/portfolio-template-vs-custom-website-bangladesh':[["Is a template bad for a portfolio?", "No. A template is fine for a simple profile. It becomes a problem only when your content, pages or contact flow do not fit the ready structure."], ["When should I move from a template to a custom website?", "Move when you need separate project or service pages, a clearer personal brand, a blog, or an inquiry flow that the template cannot handle cleanly."], ["How much does a Shafol portfolio website cost?", "Shafol packages are Essential Tk 9,999, Professional Tk 14,999 and Custom Tk 24,999, with 50% before and 50% after. The right package depends on pages, content and scope. Domain and hosting are paid by the client in the client name."], ["How long does the first draft take?", "At Shafol, the first draft is shared within 7 days after content and scope are confirmed."], ["Can I show demo work on my portfolio?", "Yes, if you label it clearly as demo or practice work. Do not present demo work as real client work."], ["Do I need a blog on my portfolio?", "Only if you will publish useful writing. A blog can help a visitor understand your thinking, but an empty blog does not help trust."]],'/blog/ai-chat-whatsapp-inquiry-business-website-bangladesh':[["Should a small business use AI chat or WhatsApp first?", "Start with WhatsApp inquiry and clear website information. Add AI chat after you know your repeated questions and can approve and review its answers."], ["Can AI chat confirm price or booking?", "It should not confirm final price, booking, order or payment without human review. It can explain the process and collect the topic, then hand over to a person."], ["What should a WhatsApp button message say?", "It should name the service, the visitor area or need, and the next step requested. Example: Hello, I saw your website. I want to know about [service]. My area is [area]. Please tell me the next step."], ["Is AI chat included in every Shafol package?", "Scope must be confirmed before build. Shafol packages are Essential Tk 9,999, Professional Tk 14,999 and Custom Tk 24,999, with 50% before and 50% after. Third-party tools and accounts remain under client control."], ["What information should visitors never share in chat?", "Passwords, one-time codes and full payment card details should never be shared in AI chat or WhatsApp inquiry."], ["How often should AI chat answers be reviewed?", "Review before launch, after every service, hour or location change, and on a regular monthly check."]] ,"/blog/mobile-first-business-website-bangladesh":[["What is the difference between mobile friendly and mobile first?", "Mobile friendly means a desktop design adjusted to fit a phone. Mobile first means the phone design is made first and the desktop version is built from it. The phone experience is usually clearer with mobile first because content order and buttons are decided for the small screen from the start."], ["How much does a mobile first business website cost at Shafol?", "Essential is Tk 9,999, Professional is Tk 14,999, and Custom is Tk 24,999. Payment is 50% before work starts and 50% after delivery. The right package depends on the number of pages and features you need. Call 01521-749687 and we will tell you plainly which one fits."], ["How long does it take to see the first draft?", "The first draft is ready in 7 days after we receive your business details, photos, and the first 50% payment. You review the draft on your phone and tell us what to change."], ["Do I need a separate mobile website or an app?", "For most small and medium businesses, no. One mobile first website that works well on phone, tablet, and desktop is enough. An app is a separate product with separate cost and maintenance, and customers must install it before they can use it."], ["Should my website be in Bangla, English, or both?", "Both, in the right places. English as the main language keeps the site clear for search and for professional use. Short, simple Bangla for the main service, price notes, and contact lines helps local customers trust and act quickly. Shafol builds this way by default."], ["I only have a Facebook page. Is that enough?", "A Facebook page is useful, but you do not control it fully, and price, location, and service details are hard to organise there. A website gives you one stable link with your price, location, and contact buttons in order, which you can share on Facebook, WhatsApp, visiting cards, and Google Maps."], ["Can you fix my current website for mobile instead of building a new one?", "Sometimes, yes. It depends on how the current site was built. Send us the link on WhatsApp at 01521-749687. We will open it on a phone, check the first screen, speed, and contact buttons, and tell you honestly whether repair or rebuild is the better use of your money."]],"/blog/bangla-voice-search-website-optimization":[["What is Bangla voice search optimization in simple words?", "It means writing your website so spoken Bangla and Banglish questions can be matched to clear answers on your page. Question style headings, direct answers in the first few sentences, correct local details, and a fast mobile page are the main work."], ["Do I need a separate website for voice search?", "No. One well structured mobile first website serves typed search, voice search, and human visitors. There is no separate voice version to build or maintain."], ["Should I write in Bangla script or Banglish?", "Use both, each with a clear job. Bangla script for short trust lines, service summary, location, and contact instructions. Banglish in FAQ questions written the way customers speak. English for main headings and price structure. Do not repeat the full page in all three forms."], ["Can you guarantee my business will be the voice search answer?", "No, and you should be careful with anyone who guarantees that. Search engines decide answers based on many signals. What we can do is the honest work: clear question and answer writing, matching local details, and a fast mobile page, so your site is ready to be chosen."], ["How much does a website with this structure cost at Shafol?", "Essential is Tk 9,999, Professional is Tk 14,999, and Custom is Tk 24,999. Payment is 50% before work starts and 50% after delivery. The first draft is ready in 7 days. Call 01521-749687 to discuss which package fits your business."], ["My price depends on the work. What should I write?", "Write the starting price, what it includes, and what can change the final price. Example: \"Price starts at Tk X. Final price depends on size and materials. Call for an exact quote.\" A starting point with honest conditions is far better than no price at all."], ["I am not in Tangail. Can Shafol still build my site?", "Yes. Shafol is based in Tangail and works with clients across Bangladesh. Details, photos, and review can be handled by phone and WhatsApp at 01521-749687. Visit shafol.dpdns.org to see packages and work."]],"/blog/garment-buying-house-website-bangladesh-trust-checklist":[["What pages does a garment buying house website need first?", "Home, About, Products, Quality and Compliance, Process, and Contact. Add more pages only when you have real content for them."], ["Should we publish our trade licence number on the website?", "Only if you are comfortable publishing it and the details are current. Many businesses share documents privately after a first enquiry instead. Decide once and stay consistent."], ["Can we show buyer logos to build trust?", "Only with written permission from that buyer. Without permission, describe buyer types in general words."], ["Should we name our partner factories?", "Only with each factory's permission. Otherwise describe factory types and your selection and quality process."], ["How fast can Shafol share a first draft?", "Within 7 days. Packages start at Essential Tk 9,999, with 50% before work starts and 50% after delivery. Details are at shafol.dpdns.org or on 01521-749687."]],"/blog/ecommerce-website-bkash-nagad-bangladesh":[["Can my website accept both bKash and Nagad?", "Yes, if your merchant accounts or payment gateway support both and your checkout is built for both routes. Confirm eligibility and current terms with each provider or your gateway first."], ["What are the bKash and Nagad fees for online shops?", "This article does not state fees because provider terms change. Verify the current provider terms directly with bKash, Nagad, or your payment gateway before setting prices."], ["Should I offer cash on delivery as well?", "Many shops do, if delivery and return handling support it. Decide based on your courier arrangement and return cost, and state the option clearly at checkout."], ["What if a customer pays but the order does not confirm?", "Have a written process before launch: check the transaction ID, confirm with the provider record, then either confirm the order or refund through the verified provider process. Publish the support number for exactly this case."], ["How much does Shafol charge for a website?", "Essential Tk 9,999, Professional Tk 14,999, and Custom Tk 24,999, with 50% before work starts and 50% after delivery. The first draft is shared within 7 days. Confirm shop scope at shafol.dpdns.org or on 01521-749687."]]};
  if(blogFaqs[route]){const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:blogFaqs[route].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(faqSchema)}</script></head>`);}}
  if(route==='/work'){const schema={'@context':'https://schema.org','@type':'ItemList',name:'Shafol work and labelled demos',numberOfItems:29,itemListElement:[{'@type':'ListItem',position:1,name:'English Language Society of MBSTU, community project, real live site',url:'https://elsmbstu.qzz.io'},{'@type':'ListItem',position:2,name:'Come For Road Child MBSTU, community project, demo-labelled site',url:'https://come-for-road-child-mbstu-de-md-nazmul-hasan-bhuiyan-s-projects.vercel.app/'},...DEMOS.map((d,i)=>({'@type':'ListItem',position:i+3,name:d.name+' demo website',url:d.url}))]};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
  if(route==='/'){const schema={'@context':'https://schema.org','@type':'VideoObject',name:'Shafol website design Tangail Bangladesh',description:'Shafol portfolio and business website design in Tangail, Bangladesh.',thumbnailUrl:'https://shafol.dpdns.org/hero-video-poster.jpg',contentUrl:'https://shafol.dpdns.org/hero-video.mp4',uploadDate:'2026-12-14'};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
  if (meta.known) {
    const webPage = { '@context': 'https://schema.org', '@type': route.startsWith('/blog/') ? 'WebPage' : 'WebPage', '@id': meta.url + '#webpage', url: meta.url, name: meta.title, description: meta.desc, inLanguage: route.startsWith('/bn') ? 'bn' : 'en', isPartOf: { '@id': 'https://shafol.dpdns.org/#website' }, about: { '@id': 'https://shafol.dpdns.org/#organization' } };
    html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(webPage)}</script></head>`);
    const serviceNames = { '/portfolio-website': 'Personal Portfolio Website Design', '/business-website': 'Business and Organization Website Design', '/landing-page': 'Custom Landing Page Design', '/website-designer-tangail': 'Website Design in Tangail', '/services': 'Website Design and Development Services' };
    if (serviceNames[route]) {
      const service = { '@context': 'https://schema.org', '@type': 'Service', '@id': meta.url + '#service', name: serviceNames[route], description: meta.desc, url: meta.url, provider: { '@id': 'https://shafol.dpdns.org/#organization' }, areaServed: [{ '@type': 'Country', name: 'Bangladesh' }, { '@type': 'Place', name: 'Worldwide (Online)' }], hasOfferCatalog: { '@id': 'https://shafol.dpdns.org/#offer-catalog' } };
      html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(service)}</script></head>`);
    }
  }
  const pairs={'/':'/bn','/services':'/bn/services','/pricing':'/bn/pricing','/work':'/bn/work','/about':'/bn/about','/faq':'/bn/faq','/contact':'/bn/contact'};
  const enRoute=route.startsWith('/bn')?(route==='/bn'?'/':route.slice(3)):route;
  const bnRoute=pairs[enRoute];
  if(bnRoute){html=html.replace('</head>',`<link rel="alternate" hreflang="en" href="https://shafol.dpdns.org${enRoute==='/'?'/':enRoute}" /><link rel="alternate" hreflang="bn" href="https://shafol.dpdns.org${bnRoute}" /><link rel="alternate" hreflang="x-default" href="https://shafol.dpdns.org${enRoute==='/'?'/':enRoute}" /></head>`);}
  if(route.startsWith('/bn'))html=html.replace('<html lang="en">','<html lang="bn">');
  const appHtml = render(route);
  if(meta.known&&(!html.includes('<title>')||!html.includes('rel="canonical"')))throw new Error('prerender gate title canonical '+route);
  const h1Count = (appHtml.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) throw new Error(`prerender: route ${route} rendered ${h1Count} h1 elements`);
  if (/github\.com/i.test(html + appHtml)) throw new Error(`prerender: route ${route} contains a GitHub link`);
  if (/(^|[^0-9])249([^0-9]|$)/.test(appHtml)) throw new Error(`prerender: route ${route} contains the pending 249 figure`);
  if (route.startsWith('/bn') && !html.includes('<html lang="bn">')) throw new Error(`prerender: route ${route} missing bn lang`);
  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

for (const route of PRERENDER_ROUTES) {
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  mkdirSync(dirname(join(dist,file)),{recursive:true});writeFileSync(join(dist, file), buildPage(route));
  console.log(`prerendered ${route} -> dist/${file}`);
}

// Sitemap from the same route list, with lastmod proven by Git
// history per route source (scripts/sitemap-lastmod.mjs). This
// overwrites the public/sitemap.xml copy Vite put in dist/.
writeFileSync(join(dist, 'sitemap.xml'), buildSitemap(PRERENDER_ROUTES));
console.log(`sitemap.xml: ${PRERENDER_ROUTES.length} urls with git-derived lastmod`);

// Touch/manifest icons are generated from the existing logo mark at
// build time so no extra binary assets need to live in the repo.
for (const icon of ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
  copyFileSync(join(dist, 'logo-mark.png'), join(dist, icon));
copyFileSync(join(dist, 'logo-mark.png'), join(dist, 'favicon.ico'));
}

// True 404 page (Vercel serves dist/404.html with a 404 status for
// unmatched paths now that the SPA catch-all rewrite is gone).
writeFileSync(join(dist, '404.html'), buildPage('/404'));
console.log('prerendered /404 -> dist/404.html');
