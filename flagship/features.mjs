import {button,closing,link,tagline,scene} from './components.mjs'
import {journeys,projects,ventures} from './directory.mjs'

const symbols={
  address:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  catalogue:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M9 9v11M5.5 6.5h.02M8 6.5h.02"/>',
  connect:'<path d="M4 17a9 9 0 1 1 4 3L3 21z"/><path d="M8 11.5h.1m3.9 0h.1m3.9 0h.1" stroke-width="2.7"/>'
}
export const icon=id=>`<svg class="service-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[id]}</svg>`
export const model=(id,eager=false)=>`<img class="model" src="/media/${id}.webp" width="1320" height="1109" alt="" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
export const brandImage=({id,name,logo:[w,h]})=>`<img class="identity ${id}" src="/media/${id}-logo.png" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${name}">`
export const go=(url,label,style='outline')=>`<a class="button ${style}" href="${url}">${label}</a>`

export function devices(project,eager=false){
  const name=project.name
  return `<figure class="devices ${project.id}-devices" aria-label="${name} on desktop and mobile">
    <div class="screen desktop-screen"><img ${eager?'fetchpriority="high"':'loading="lazy"'} src="/media/${project.id}.webp" alt="${name} homepage" width="1440" height="900"></div>
    <div class="screen phone-screen"><img loading="lazy" src="/media/${project.id}-phone.webp" alt="" width="390" height="844"></div>
  </figure>`
}

export const credit=`<p class="photo-credit">Mount Fuji photograph in the preview by <a href="https://commons.wikimedia.org/wiki/File:Chuurei-tou_Fujiyoshida_17025277650_c59733d6ba_o.jpg">reggiepen</a> via Wikimedia Commons, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</p>`

function path(copy){
  return `<section class="wrap section journey">
    <div class="journey-copy"><h2>From search to enquiry</h2>
      <div class="choices" role="radiogroup" aria-label="What your website can do">
      ${journeys.map(({id,label},i)=>`<div class="choice">
        <input id="show-${id}" type="radio" name="step" value="${id}" aria-describedby="explain-${id}"${i===0?' checked':''}>
        <label for="show-${id}">${icon(id)}${label}</label>
        <p id="explain-${id}">${copy(id)}</p>
      </div>`).join('')}
      </div>
      ${go('/services','Explore services')}
    </div>
    <div class="models" aria-hidden="true">${journeys.map(j=>model(j.id)).join('')}</div>
  </section>`
}
function spotlight(copy,selection){
  const ordered=[...projects].sort((a,b)=>Number(b.id===selection)-Number(a.id===selection))
  return `<section class="spotlight" aria-labelledby="selected-work">
    <div class="wrap section">
      <div class="section-head"><h2 id="selected-work">Selected work</h2>${link('/work','Explore all work')}</div>
      <div class="showcase" data-switcher>
        <div class="switches" hidden role="group" aria-label="Choose a project">
          ${ordered.map((project,i)=>`<button type="button" aria-pressed="${i===0}" aria-controls="view-${project.id}">${project.name}</button>`).join('')}
        </div>
        ${ordered.map(project=>`<article class="show" id="view-${project.id}">
          ${devices(project)}
          <div class="show-text"><h3>${project.title||project.name}</h3>
            <p class="kind">${project.kind}</p><p>${copy(project.id)}</p>
            ${go(project.url,project.action,'light')}
            ${project.id==='japan'?credit:''}
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>`
}
function brands(){
  return `<section class="wrap section brands" aria-labelledby="our-ventures">
    <div class="section-head">
      <div><h2 id="our-ventures">Shafol Ventures</h2>
      <p>We work with founders to build businesses together. Each venture has its own owners and story.</p></div>
      ${go('/ventures','Explore Ventures')}
    </div>
    <ul class="marks">
      ${ventures.map(v=>`<li>
        <a href="${v.url||'/ventures#'+v.id}">
          <span>${brandImage(v)}</span>
          <p>${v.sector}${v.url?'':' · '+v.state}</p>
          <span class="link">${v.action||'Read the '+v.name+' story'}</span>
        </a>
      </li>`).join('')}
    </ul>
  </section>`
}
export function home(copy,featured){
  return `<section class="hero">
    <div class="wrap hero-copy">
      <h1>Your Digital <span>Business Solution.</span></h1>
      ${tagline}
      <p class="lead">${copy('intro')}</p>
      ${button()}
    </div>
    ${scene}
  </section>
  ${path(copy)}
  ${spotlight(copy,featured)}
  ${brands()}
  <section class="wrap routes" aria-label="Other ways to work with Shafol">
    <div><h2>For businesses</h2><p>Bring us into a project with your team.</p>${link('/partners','Explore B2B partnerships')}</div>
    <div><h2>For communities</h2><p>Give your members a home for news and events.</p>${link('/community','Explore community work')}</div>
  </section>
  ${closing()}`
}
export function display(project,copy,{eager=false,short=false}={}){
  return `<section class="show case" id="${project.id}">
    ${devices(project,eager)}
    <div class="show-text"><h2>${project.title||project.name}</h2>
      <p class="kind">${project.kind||project.state}</p>
      <p>${copy(project.id)}</p>
      ${project.fact?`<p>${project.fact}</p>`:''}
      ${go(project.url,project.action)}
      ${project.id==='japan'?credit:''}
      ${short&&project.id==='els'?link('/community','Community projects'):''}
    </div>
  </section>`
}

export function opener(heading,lead,media,actions=''){
  return `<section class="wrap opener">
    <div><h1>${heading}</h1>
      <p class="lead">${lead}</p>
      ${actions?`<div class="jump">${actions}</div>`:''}
    </div>
    ${media}
  </section>`
}

export function venturePage(copy){
  const [jazura,...past]=ventures
  return `<div class="wrap intro">
    <h1>Shafol Ventures</h1><p class="lead">${copy('venture')}</p>
    <nav class="jump" aria-label="Venture profiles">
      ${ventures.map(v=>link('#'+v.id,v.name)).join('')}
      ${link('#founders','For founders')}
    </nav>
  </div>
  <div class="wrap portfolio">
    ${display(jazura,copy,{eager:true})}
    ${past.map(v=>`<section id="${v.id}" class="past">
      <div>${brandImage(v)}</div>
      <div><h2>${v.name}</h2><p>${copy(v.id)}</p><p>${v.fact}</p></div>
    </section>`).join('')}
  </div>
  <section class="wrap section founders" id="founders">
    <h2>For founders</h2>
    <div><p>Tell us who needs your product, what you’ve tried and what you can contribute. We’ll discuss where Shafol’s digital work could help.</p>
    <p>Each founding team agrees in writing on roles, decisions, ownership and costs before making a commitment.</p>
    ${link('/contact?topic=venture','Tell us about your venture')}</div>
  </section>
  ${closing('What are you building?','venture')}`
}

export function servicePage(copy){
  const steps=[journeys[1],journeys[0],journeys[2]]
  const topics={
    catalogue:['/demos#local','See business demos','We can start with a single service page or organise a catalogue by category, with a page for each product.'],
    address:['/contact?topic=profiles','Discuss your profiles','We review the links and descriptions on your profiles and plan the photos and copy you need.'],
    connect:['/tools','Plan the next step','We agree on what to collect, who should receive each request and what customers see after they send it.']
  }
  return opener('Websites and digital services','Start with what people ask about your business. We turn those questions into pages, product information and ways to reach you.',model('catalogue',true),button('new')+link('/tools','Plan your website'))+
  `<div class="wrap service-list">${steps.map(j=>{
    const [path,label,more]=topics[j.id]
    return `<section id="${j.id}">
        <h2>${icon(j.id)}${j.title}</h2><div><p>${copy(j.id)}</p><p>${more}</p>${link(path,label)}</div>
      </section>`
  }).join('')}</div>
  <section class="tint section"><div class="wrap improvement">
    <h2>Already have a website?</h2>
    <div><p>Send us the page and tell us what’s getting in the way. We can look at the writing, navigation, loading speed and enquiry forms.</p>
    ${link('/contact?topic=existing','Discuss an existing website')}</div>
  </div></section>
  ${closing('What should your website do?','new')}`
}
