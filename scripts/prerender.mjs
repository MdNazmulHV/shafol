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
import { render, getRouteMeta, PRERENDER_ROUTES, FAQS } from '../dist-ssr/entry-server.js';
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
  const meta = getRouteMeta(route, 'en');
  let html = template;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeText(meta.title)}</title>`);
  html = setMeta(html, 'name', 'description', meta.desc);
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.desc);
  html = setMeta(html, 'property', 'og:url', meta.url);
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
  if(route.startsWith('/blog/')){const blogDates={'/blog/ai-website-builder-bangladesh-vs-website-designer':'2026-12-15','/blog/google-trends-category-keyword-research':'2026-12-15','/blog/appear-in-chatgpt-gemini-answers-bangladesh-business':'2026-12-18','/blog/student-portfolio-website-jobs-internships-bangladesh':'2026-12-18','/blog/portfolio-template-vs-custom-website-bangladesh':'2026-12-18','/blog/ai-chat-whatsapp-inquiry-business-website-bangladesh':'2026-12-18'};const blogDate=blogDates[route]||'2026-12-14';const schema={'@context':'https://schema.org','@type':'Article',headline:meta.title,datePublished:blogDate,dateModified:blogDate,author:{'@type':'Person',name:'Md. Nazmul Hasan Bhuiyan'},publisher:{'@id':'https://shafol.dpdns.org/#organization'}};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);
  const blogFaqs={'/blog/appear-in-chatgpt-gemini-answers-bangladesh-business':[['Can I pay to appear in ChatGPT or Gemini answers?','No seller can guarantee placement in these answers. Spend on clear pages, correct profiles and genuine service instead, and be careful with any guaranteed ranking promise.'],['Do I need a website if I already have a Facebook Page?','A Page helps, but a website gives your stable facts a permanent, ordered home that search and AI tools can read easily. Use both, with matching details.'],['How long before my business may be mentioned?','There is no fixed timeline. Tools update at different speeds and answers change by question. Focus on accuracy and usefulness, then check periodically with real customer questions.'],['Should I write in Bengali or English?','Use the language your customers use. For many Bangladesh businesses, clear English with short simple Bengali for key points works well. Keep names, prices and phone numbers identical in both.'],['What is the single most important fix?','Consistency. One business name, one phone number, one clear service list and one service area, identical on your website and every profile.']],'/blog/student-portfolio-website-jobs-internships-bangladesh':[['I have no job experience. Can I still make a portfolio?','Yes. Use class projects, club work, volunteer work and clearly labelled practice pieces. Show your role, what you made and what you learned.'],['How many projects should a student show?','Three to six strong pieces is a good start. Depth and honest proof matter more than volume.'],['Should my portfolio be in English or Bengali?','Use the language of the jobs you want. Clear English is common for applications, with short simple Bengali where it helps local readers. Keep names, dates and titles identical.'],['Do I still need a CV?','Yes. The CV is the summary employers file and forward. The portfolio is the proof behind it. Keep both current and consistent.'],['What does a Shafol portfolio website cost?','Shafol packages are Essential Tk 3,999, Professional Tk 6,999 and Custom Tk 14,999, paid 50% before and 50% after, with a draft within 7 days. Call 01521-749687 to discuss which fits.']],'/blog/portfolio-template-vs-custom-website-bangladesh':[["Is a template bad for a portfolio?", "No. A template is fine for a simple profile. It becomes a problem only when your content, pages or contact flow do not fit the ready structure."], ["When should I move from a template to a custom website?", "Move when you need separate project or service pages, a clearer personal brand, a blog, or an inquiry flow that the template cannot handle cleanly."], ["How much does a Shafol portfolio website cost?", "Shafol packages are Essential Tk 3,999, Professional Tk 6,999 and Custom Tk 14,999, with 50% before and 50% after. The right package depends on pages, content and scope. Domain and hosting are paid by the client in the client name."], ["How long does the first draft take?", "At Shafol, the first draft is shared within 7 days after content and scope are confirmed."], ["Can I show demo work on my portfolio?", "Yes, if you label it clearly as demo or practice work. Do not present demo work as real client work."], ["Do I need a blog on my portfolio?", "Only if you will publish useful writing. A blog can help a visitor understand your thinking, but an empty blog does not help trust."]],'/blog/ai-chat-whatsapp-inquiry-business-website-bangladesh':[["Should a small business use AI chat or WhatsApp first?", "Start with WhatsApp inquiry and clear website information. Add AI chat after you know your repeated questions and can approve and review its answers."], ["Can AI chat confirm price or booking?", "It should not confirm final price, booking, order or payment without human review. It can explain the process and collect the topic, then hand over to a person."], ["What should a WhatsApp button message say?", "It should name the service, the visitor area or need, and the next step requested. Example: Hello, I saw your website. I want to know about [service]. My area is [area]. Please tell me the next step."], ["Is AI chat included in every Shafol package?", "Scope must be confirmed before build. Shafol packages are Essential Tk 3,999, Professional Tk 6,999 and Custom Tk 14,999, with 50% before and 50% after. Third-party tools and accounts remain under client control."], ["What information should visitors never share in chat?", "Passwords, one-time codes and full payment card details should never be shared in AI chat or WhatsApp inquiry."], ["How often should AI chat answers be reviewed?", "Review before launch, after every service, hour or location change, and on a regular monthly check."]]};
  if(blogFaqs[route]){const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:blogFaqs[route].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(faqSchema)}</script></head>`);}}
  if(route==='/work'){const schema={'@context':'https://schema.org','@type':'ItemList',name:'Shafol work and labelled demos',numberOfItems:28};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
  if(route==='/'){const schema={'@context':'https://schema.org','@type':'VideoObject',name:'Shafol website design Tangail Bangladesh',description:'Shafol portfolio and business website design in Tangail, Bangladesh.',thumbnailUrl:'https://shafol.dpdns.org/hero-video-poster.jpg',contentUrl:'https://shafol.dpdns.org/hero-video.mp4',uploadDate:'2026-12-14'};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
  const pairs={'/':'/bn','/services':'/bn/services','/pricing':'/bn/pricing','/work':'/bn/work','/about':'/bn/about','/faq':'/bn/faq','/contact':'/bn/contact'};
  const enRoute=route.startsWith('/bn')?(route==='/bn'?'/':route.slice(3)):route;
  const bnRoute=pairs[enRoute];
  if(bnRoute){html=html.replace('</head>',`<link rel="alternate" hreflang="en" href="https://shafol.dpdns.org${enRoute==='/'?'/':enRoute}" /><link rel="alternate" hreflang="bn" href="https://shafol.dpdns.org${bnRoute}" /><link rel="alternate" hreflang="x-default" href="https://shafol.dpdns.org${enRoute==='/'?'/':enRoute}" /></head>`);}
  if(route.startsWith('/bn'))html=html.replace('<html lang="en">','<html lang="bn">');
  const appHtml = render(route);
  if(meta.known&&(!html.includes('<title>')||!html.includes('rel="canonical"')))throw new Error('prerender gate title canonical '+route);
  if (!appHtml.includes('<h1')) {
    throw new Error(`prerender: route ${route} rendered without an <h1>`);
  }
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
