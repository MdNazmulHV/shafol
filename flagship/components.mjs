import {demos} from './portfolio.mjs'

export const origin='https://shafol.dpdns.org'
const nav={services:'Services',work:'Work',pricing:'Pricing',ventures:'Ventures',about:'About',contact:'Contact'}
const connections={'start-a-business':'Start a business','business-consulting':'Business consulting',community:'Community',tools:'Project planner',demos:'Website demos',partners:'B2B partnerships',faq:'FAQ'}
export const tagline='<p class="brand-line" lang="bn">তুমি সফল হলে, সফল হবে বাংলাদেশ</p>'
export const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')

const calendar=`<svg class="calendar" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4M16.5 3v4M3 10h18M9 15l2 2 4-4"/></svg>`
const chat=`<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12.12 1a10.83 10.83 0 0 0-9.4 16.24L1.2 22.92l5.82-1.53A10.88 10.88 0 1 0 12.12 1Zm0 1.94a8.93 8.93 0 1 1-4.54 16.63l-.34-.2-3.29.86.86-3.23-.22-.36a8.93 8.93 0 0 1 7.53-13.7Z"/><path d="M9 6.95c-.19-.43-.4-.48-.66-.49h-.68c-.24 0-.56.1-.85.42-.3.33-1.11 1.1-1.11 2.67 0 1.58 1.15 3.1 1.31 3.31.16.22 2.24 3.43 5.45 4.8 2.68 1.17 3.32.9 3.94.85.78-.08 2.25-.92 2.56-1.82.33-.88.33-1.65.24-1.81-.1-.16-.36-.25-.75-.45-.39-.19-2.26-1.12-2.61-1.25-.36-.12-.62-.19-.87.21-.25.39-1 1.25-1.22 1.5-.23.27-.44.29-.82.1a9.14 9.14 0 0 1-2.27-1.4 9.5 9.5 0 0 1-1.55-1.93c-.17-.29-.02-.48.13-.65.3-.32.58-.68.79-1.04.12-.25.07-.48-.03-.68Z" transform="translate(1 1) scale(.91)"/></svg>`
export const whatsappURL='https://wa.me/8801521749687?text='+encodeURIComponent('Hello Shafol, I’d like to discuss my business.')
export const whatsapp=(label='WhatsApp')=>`<a href="${whatsappURL}" class="button whatsapp" rel="noreferrer">${chat}${label}</a>`
export const link=(url,label)=>`<a class="link" href="${url}">${label}</a>`
export const button=(topic='',label='Book a meeting')=>`<a class="button" href="/enquiry${topic?'?topic='+topic:''}">${calendar}${label}</a>`

function wordmark(){
  return '<a class="brand" href="/" aria-label="Shafol home"><img src="/logo-mark.png" width="44" height="41" alt="">Shafol</a>'
}
const links=(current,items)=>Object.entries(items).map(([slug,label])=>
  `<a href="/${slug}"${slug===current?' aria-current="page"':''}>${label}</a>`).join('')

function header(slug){
  const mobile=slug==='index'
    ? `${links(slug,{services:nav.services,work:nav.work,pricing:nav.pricing})}<a href="#tools">Free tools</a>${links(slug,{about:nav.about,contact:nav.contact})}
       <details class="more-pages"><summary>More from Shafol</summary>${links(slug,{ventures:nav.ventures,...connections})}</details>`
    : links(slug,nav)+links(slug,connections)
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="wrap header">
    ${wordmark()}
    <nav class="desktop" aria-label="Primary">${links(slug,nav)}</nav>
    ${whatsapp()}
    <details class="menu">
      <summary aria-label="Menu"><span></span><span></span></summary>
      <nav aria-label="Mobile">${mobile}</nav>
    </details>
  </header>`
}
const {demos:demoLabel,partners,community,...support}=connections
export const siteGroups={
  'Business support':{services:nav.services,pricing:nav.pricing,...support},
  'Explore our work':{ventures:nav.ventures,work:nav.work,demos:demoLabel,community:'Community and CSR'},
  'About Shafol':{about:nav.about,partners,contact:nav.contact,enquiry:'Enquiry'},
  'Site information':{privacy:'Privacy',terms:'Terms',accessibility:'Accessibility',sitemap:'Site map'}
}
export const publicPaths=['/',...Object.values(siteGroups).flatMap(group=>Object.keys(group).map(slug=>'/'+slug))]
const footer=slug=>`<footer>
  <div class="wrap">
    <div class="footer-main">
      <div>${wordmark()}<p>Tangail, Bangladesh</p>${whatsapp('Chat on WhatsApp')}</div>
      ${Object.entries(siteGroups).map(([name,items])=>slug==='index'
        ? `<details class="footer-group"><summary>${name}</summary><nav aria-label="${name}">${links(slug,items)}</nav></details>`
        : `<nav aria-label="${name}"><h2>${name}</h2>${links(slug,items)}</nav>`).join('')}
    </div>
    <div class="footer-base"><span>© Shafol</span><a href="#top">Back to top</a></div>
  </div>
</footer>`

export const poster=`<picture>
  <source media="(max-width: 640px)" srcset="/media/tide.webp">
  <source media="(max-width: 900px)" srcset="/media/bay.webp">
  <img src="/media/sea.webp" alt="" fetchpriority="high" width="2880" height="738">
</picture>`
export const scene=`<div class="scene">
  ${poster}
  <canvas aria-hidden="true"></canvas>
  <svg class="birds" viewBox="0 0 1200 325" aria-hidden="true" fill="currentColor">
    <defs>
      <path id="egret" d="M0 4c4 0 6 3 8 4L6 3l5 5c4 1 6 4 8 7l2-1c2-4 4-7 7-9l3-3-1 3 6-3-4 4 7-1-9 3-5 4-3 6-5 1-2-1 2-2c-3-4-7-6-11-8z"/>
      <path id="tern" d="M0 5c8-1 14 0 19 6C21 6 30 1 39 0l-5 3 2 1c-7 0-13 7-15 12l-4 1 1-3C13 8 9 7 2 7l4-1Z"/>
    </defs>
    <use href="#tern" transform="translate(184 85) rotate(-6) scale(.86)"/>
    <use href="#egret" transform="translate(240 52) rotate(7) scale(.55)"/>
    <use href="#tern" transform="translate(284 94) rotate(9) scale(.43)"/>
    <use href="#tern" transform="translate(326 79) rotate(-9) scale(.29)"/>
    <use href="#egret" transform="translate(842 139) rotate(-14) scale(.43)"/>
    <use href="#tern" transform="translate(876 118) rotate(11) scale(.5)"/>
    <use href="#tern" transform="translate(927 128) rotate(16) scale(.24)"/>
  </svg>
  <button type="button" hidden class="motion"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d="M3 2h3v12H3zm7 0h3v12h-3z"/><path d="M3 1l11 7-11 7z"/></svg><span>Pause motion</span></button>
</div>`

export function layout(slug,{title,description,content,schema}){
  const path=slug==='index'?'/':'/'+slug
  const home=slug==='index'
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeText(title)} | Shafol</title>
  <meta name="description" content="${escapeText(description)}">
  ${slug==='404'?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+origin+path+'">'}
  <meta name="theme-color" content="#0A192F">
  <link rel="manifest" href="/app.webmanifest">
  <link rel="apple-touch-icon" href="/media/app-192.png">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${origin+path}">
  <meta property="og:title" content="${escapeText(title)} | Shafol">
  <meta property="og:description" content="${escapeText(description)}">
  <meta property="og:image" content="${origin}/media/share.jpg">
  <meta property="og:image:alt" content="Illustration of a textile seller checking an order">
  <meta name="twitter:card" content="summary_large_image">
  ${schema?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':''}
  <link rel="icon" href="/logo-mark.png">
  <link rel="preload" as="font" href="/fonts/newsreader.woff2" type="font/woff2" crossorigin>
  <link rel="preload" as="font" href="/fonts/manrope.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/site.css">
  ${slug==='services'?'<link rel="stylesheet" href="/services.css"><script defer src="/services.js"></script>':''}
  ${home?'<link rel="stylesheet" href="/landing.css"><link rel="stylesheet" href="/hub.css">':''}
  <link rel="stylesheet" href="/motion.css" media="(prefers-reduced-motion: no-preference)">
  <script defer src="/site.js"></script>
  ${home?'<script type="module" src="/reel.js"></script><script type="module" src="/hub.js"></script>':''}

</head>
<body class="${home?'home':'inside'}">
  ${header(slug)}
  <main id="main" tabindex="-1">${content}</main>
  ${footer(slug)}
  <nav class="dock" aria-label="Quick links">${home?'<a href="#top" aria-current="page">Home</a><a href="#work">Work</a><a href="#tools">Tools</a><a href="#packages">Pricing</a><a href="/enquiry">Enquiry</a>':links(slug,{index:'Home',work:'Work',pricing:'Pricing',enquiry:'Enquiry'}).replace('href="/index"','href="/"')}</nav>
</body>
</html>`
}

export const intro=(heading,lead,extra='')=>`<div class="wrap intro">
  <h1>${heading}</h1><p class="lead">${lead}</p>${extra}</div>`

export const rows=items=>`<div class="rows">${items.map(([heading,detail,url,label])=>{
  const title=`<h2>${heading}</h2>`
  const action=url?link(url,label):''
  if (typeof detail==='string') return `<section>${title}<div><p>${detail}</p>${action}</div></section>`
  return `<section><div>${title}<p>${detail.intro}</p></div><div>${detail.exercise}${action}</div></section>`
}).join('')}</div>`

export const closing=(heading='What are you building?',topic='',action=button(topic))=>
  `<section class="closing"><div class="wrap"><h2>${heading}</h2>${action}</div></section>`

export const questions=(items,openFirst=false)=>`<div class="questions">${items.map(([heading,answer,keywords],i)=>
  `<details${openFirst && i===0?' open':''}${keywords?' data-keywords="'+escapeText(keywords)+'"':''}><summary>${heading}<span aria-hidden="true"></span></summary><p>${answer}</p></details>`).join('')}</div>`

export function preview(id, gallery=false){
  const [name,subject,url]=demos.find(entry=>entry[3]===id)
  if (!url) return ''
  if (gallery) return `<article class="project" data-search="${escapeText(name+' '+subject)}">
    <figure><img loading="lazy" decoding="async" src="/demo-${id}.jpg" alt="" width="1400" height="990"></figure>
    <div><strong>${name}</strong><span>${subject}</span></div>
    <a class="visit" href="${url}" aria-label="View ${escapeText(name)} demo">View demo</a>
  </article>`
  return `<a class="project" data-search="${escapeText(name+' '+subject)}" href="${url}">
    <img loading="lazy" decoding="async" src="/demo-${id}.jpg" alt="" width="1280" height="720">
    <div><strong>${name}</strong><span>${subject} demo</span></div>
    <span class="visit">View demo</span>
  </a>`
}
