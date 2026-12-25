import {demos} from './portfolio.mjs'

export const origin = 'https://shafol.dpdns.org'
const nav = {services:'Services',work:'Work',ventures:'Ventures',pricing:'Pricing',about:'About',contact:'Contact'}
const connections = {community:'Community',partners:'B2B partners',demos:'Demos',tools:'Project planner',faq:'FAQ'}
export const tagline = '<p class="brand-line" lang="bn">তুমি সফল হলে, সফল হবে বাংলাদেশ</p>'
export const arrow = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
export const link = (url,label) => `<a class="link${url.startsWith('https:')?' external':''}" href="${url}">${label}${arrow}</a>`
export const button = (topic='',label='Book a meeting') => `<a class="button" href="/contact${topic?'?topic='+topic:''}">${label}${arrow}</a>`

function wordmark() {
  return '<a class="brand" href="/" aria-label="Shafol home"><img src="/logo-mark.png" alt="" width="47" height="47">Shafol</a>'
}

const links = (current,items) => Object.entries(items).map(([slug,label])=>
  `<a href="/${slug}"${slug===current?' aria-current="page"':''}>${label}</a>`).join('')

function header(slug) {
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="wrap header">
    ${wordmark()}
    <nav class="desktop" aria-label="Primary">${links(slug,nav)}</nav>
    ${slug==='contact'?link('/work','Explore work'):button()}
    <details class="menu">
      <summary aria-label="Menu"><span></span><span></span></summary>
      <nav aria-label="Mobile">${links(slug,nav)}${links(slug,connections)}</nav>
    </details>
  </header>`
}

const footer = slug => `<footer><div class="wrap">
  <div class="footer-main"><div>${wordmark()}<p>Tangail, Bangladesh</p></div>
    <nav aria-label="Company">${links(slug,nav)}</nav>
    <nav aria-label="More from Shafol">${links(slug,connections)}</nav>
  </div>
  <div class="footer-base"><span>© Shafol</span>${links(slug,{privacy:'Privacy',terms:'Terms'})}<a href="#top">Back to top ↑</a></div>
  </div></footer>`

export function layout(slug,{title,description,content}) {
  const path=slug==='index'?'/':'/'+slug
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Shafol</title>
  <meta name="description" content="${description}">
  ${slug==='404'?'<meta name="robots" content="noindex">':'<link rel="canonical" href="'+origin+path+'">'}
  <link rel="icon" href="/logo-mark.png">
  <link rel="stylesheet" href="/site.css">
  <script defer src="/site.js"></script>
</head>
<body class="${slug==='index'?'home':'inside'}">
  ${header(slug)}
  <main id="main" tabindex="-1">${content}</main>
  ${footer(slug)}
</body>
</html>`
}

export const intro = (heading,lead,extra='') => `<div class="wrap intro">
  <h1>${heading}</h1><p class="lead">${lead}</p>${extra}</div>`

export const rows = items => `<div class="rows">${items.map(([heading,detail,url,label])=>
  `<section><h2>${heading}</h2><div><p>${detail}</p>${url?link(url,label):''}</div></section>`).join('')}</div>`

export const closing = (heading='What would you like to build?',topic='') =>
  `<section class="closing"><div class="wrap"><h2>${heading}</h2>${button(topic)}</div></section>`

export const questions = items=>`<div class="questions">${items.map(([q,a])=>
  `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`

export function preview(id) {
  const [name,subject,url]=demos.find(entry=>entry[3]===id)
  return `<a class="project" href="${url}">
    <img loading="lazy" decoding="async" src="/demo-${id}.jpg" alt="" width="1280" height="720">
    <div><strong>${name}</strong>${arrow}</div>
    <span>${subject} demo</span>
  </a>`
}

export const communityFeature = `<section class="feature" id="community">
  <div><h2>English Language Society of MBSTU</h2>
  <p>A community website for a university society. Visitors can explore the society’s events and get to know the people behind them.</p>
  ${link('https://elsmbstu.qzz.io/','Visit ELS MBSTU')}</div>
  <img loading="lazy" src="/els-homepage.webp" alt="English Language Society homepage with a view of the university campus" width="1280" height="720">
</section>`
