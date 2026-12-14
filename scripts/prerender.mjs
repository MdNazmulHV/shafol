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
  if(route.startsWith('/blog/')){const schema={'@context':'https://schema.org','@type':'Article',headline:meta.title,datePublished:'2026-12-14',dateModified:'2026-12-14',author:{'@type':'Person',name:'Md. Nazmul Hasan Bhuiyan'},publisher:{'@id':'https://shafol.dpdns.org/#organization'}};html=html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema)}</script></head>`);}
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
