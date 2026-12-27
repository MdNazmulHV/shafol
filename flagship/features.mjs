import {gallery} from './gallery.mjs'
import {hub,learning,brands} from './hub.mjs'
import {button,closing,link,questions,tagline,whatsapp} from './components.mjs'
import {packages,priceSummary,priceLine,costs,payment,scope,review} from './packages.mjs'
import {journeys,projects,ventures} from './directory.mjs'

const symbols={
  idea:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4M12 17v-6l-2-2m2 2 2-2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  key:'<path d="M10 11a6 6 0 1 1 4 4l-2 2h-2v2H8v2H3v-4z"/><circle cx="16" cy="8" r="1"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5"/>',
  people:'<circle cx="9" cy="8" r="4"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 4a4 4 0 0 1 0 8m2 3q4 1 4 5"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  products:'<path d="M4 7h16l1 14H3L4 7Zm4 3V6a4 4 0 1 1 8 0v4"/>',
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

const ownerChoices=(onSolutions=false)=>`<div class="owner-choices">
  <a href="/start-a-business"><span>I want to start a business</span><p>Test your idea and learn how to take your first order.</p></a>
  <a href="/business-consulting"><span>My business is stuck</span><p>Find where enquiries, orders or deliveries break down.</p></a>
  <a href="${onSolutions?'#digital':'/services#digital'}"><span>${onSolutions?'Set up my digital channels':'I need a digital setup'}</span><p>Connect your website, profiles and WhatsApp to the way you work.</p></a>
</div>`

export const firstQuestions=[
  ['Can I start with just an idea?','Yes. Tell us what you want to offer and who you think would buy it. We’ll help you test the idea and practise taking an order. <a href="/start-a-business">See how to start a business</a>.'],
  ['How do you prepare a quote?',''+priceLine+'. '+scope+' <a href="/pricing">See how pricing works</a>.','website fees budget price cost']
]

function path(){
  const checks=[
    ['address','Find you','Can customers find you by name?',
      'Search for your business and area. Check that your hours, address and phone number match.',
      'Use the same business name and phone number on your website, Google and Facebook.','Connect your profiles','/services#digital'],
    ['catalogue','Price','Is the full price clear?',
      'Open one product on your phone. Can you see what it costs, including delivery?',
      'Show what the customer pays, including delivery. Start by checking the price of one item.','Set a selling price','#pricing-tool'],
    ['connect','Order','Can they order from a phone?',
      'Try the order link. Check the item, quantity, total and where you can reply.',
      'Put an order link beside the price. Try it on a phone with a sample message.','Plan a test order','#test-order']
  ]
  const examples=[
    `<div class="lookup"><svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>Blue vase in Tangail</div>`,
    `<div class="sample-total"><strong>Blue vase</strong> <span>Delivery included</span><b aria-live="polite">Tk 1,000</b>
      <div class="quantity" role="group" aria-label="Example quantity" hidden>
        <button type="button" aria-label="Remove a vase" disabled>−</button><output aria-label="Quantity">1</output><button type="button" aria-label="Add a vase">+</button>
      </div></div>`,
    `<div class="message-preview">I’d like one blue vase for <b>Tk 1,000</b> including delivery. Can you confirm the date here on WhatsApp?</div>`
  ]
  return `<section class="pottery" id="check" aria-labelledby="story-title">
    <div class="wrap">
      <h2 id="story-title">How easy is it to buy from you?</h2>
      <div class="customer-story">
        <nav aria-label="Customer journey" hidden>${checks.map(([,title],i)=>`<button type="button" data-check="${i}"><span>${i+1}</span>${title}<small></small></button>`).join('')}</nav>
        <ol>${checks.map(([id,title,question,test,tip,action,url],i)=>`<li class="story-step">
          <figure>${model(id)}<figcaption>${examples[i]}<span>Example order</span></figcaption></figure>
          <div class="diagnosis"><h3 tabindex="-1">${question}</h3><p>${test}</p>
            <div class="answers" hidden><button type="button" data-answer="yes">Yes</button><button type="button" data-answer="no">Not yet</button></div>
            <div class="fix"><p>${tip}</p>${link(url,action)}</div>
          </div>
        </li>`).join('')}</ol>
        <div class="check-result" hidden><h3 tabindex="-1"></h3><div></div><button type="button">Start again</button></div>
      </div>
    </div>
  </section>`
}

function offer(){
  const jobs=[
    'Introduce your services and give customers a way to contact you.',
    'Add Facebook Page and Google Business Profile setup to Essential.',
    'Build a specific feature, such as a product catalogue or booking request.'
  ]
  return `<section class="wrap shop-story" id="packages">
    <div class="story-copy"><h2>What a website costs</h2>${link('/pricing','Compare packages')}</div>
    <div class="price-sheet">
      <dl aria-label="Website packages">${packages.map(([name,price],i)=>`<div>
        <dt><label><input hidden type="radio" name="package" value="${name}" data-fee="${Number(price.replace(/\D/g,''))}" aria-describedby="package-${i}"${i===1?' checked':''}>${name}</label></dt>
        <dd>${price}</dd><dd id="package-${i}">${jobs[i]}</dd>
      </div>`).join('')}</dl>
    </div>
    <div class="payment-split" hidden>
      <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" stroke-width="12" stroke-linecap="round">
        <path d="M39 10a41.5 41.5 0 0 0 0 80" stroke="currentColor"/><path d="M61 90a41.5 41.5 0 0 0 0-80" stroke="var(--aqua)"/>
      </svg>
      <output aria-live="polite"><strong></strong><span></span></output>
    </div>
    <div class="payment-terms"><p>${payment}</p><p>${costs}</p></div>
  </section>`
}

// Three variations of one thread, from the full stop to the invitation.
function thread(place){
  const closing=place==='closing'
  const lines=Array.from({length:closing?43:20},(_,i)=>{
    const path=closing
      ? `M-80 ${8+i*5.4} C224 ${44+i*2} 57 ${492+i} 572 ${388+i*2.5} S935 ${48+i*6} 1280 ${56-i*3}`
      : `M-76 ${138+6*i} C190 ${373+6*i} 320 ${337+3*i} 490 ${269+2*i} S926 ${85+i*8} 1280 ${287+i*3}`
    return `<path d="${path}"${closing&&i===0?' pathLength="1"':''} opacity="${(i===0?.94:.64-i*(closing?.012:.025)).toFixed(3)}"/>`
  })
  return `<svg class="thread ${place}-thread" viewBox="0 0 1200 430" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">${lines.join('')}</svg>`
}

function spotlight(copy,selection){
  // The draft editor can still show an older featured project outside the public nine.
  const project=gallery.find(p=>p.id===selection)||projects.find(p=>p.id===selection)||gallery[0]
  const {name,id,url,detail,kind,short,story}=project
  const label=short||name
  const stem=detail||id
  return `<section class="spotlight" id="selected-work" tabindex="-1" aria-label="A closer look">
    ${thread('device')}
    <div class="wrap">
      <article class="show" id="view-${id}">
        <a class="device-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${name} in a new tab">
          <figure class="devices">
            <div class="screen desktop-screen"><img src="/media/${stem}.webp" width="1280" height="800" loading="lazy" alt="${name} on a laptop"></div>
            <div class="screen phone-screen"><img src="/media/${stem}-phone.webp" width="390" height="844" loading="lazy" alt="${name} on a phone"></div>
          </figure>
        </a>
        <div class="show-text">
          <div aria-live="polite" aria-atomic="true">
            <h2>${label}</h2>
            <p class="kind">${kind}</p><p class="story-detail">${story||copy(id)}</p>
          </div>
          <button type="button" class="find-action" hidden aria-pressed="false">
            <svg aria-hidden="true" viewBox="0 0 22 22" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="9" r="6.5"/><path d="m14 14 6 6M6 9h6M9 6v6"/></svg>
            <span>Show the detail</span>
          </button>
        </div>
        ${credit}
      </article>
    </div>
  </section>`
}

export function home(copy,featured){
  return `<section class="hero">
    <div class="stage">
      <div class="hero-copy">
        <h1><span>Websites for</span> <span>small businesses<span class="stop">.</span></span></h1>
        ${tagline}
        <p class="lead">${copy('intro')}</p>
        <div class="hero-actions">${button()}<a class="free-tools" href="#tools">Free tools</a></div>
      </div>
      <div class="orbit-art" aria-hidden="true">
        ${thread('orbit')}<span class="orbit-dot"></span>
        <div class="orbit-mark"><img src="/logo-mark.png" alt="" width="144" height="134"><span></span></div>
      </div>
      <div class="reel" role="region" aria-label="Selected websites" aria-roledescription="carousel">
        <div class="gallery-heading wrap" id="work">
          <h2>Explore our work</h2>
          <div class="preview-tools" hidden>
            <label><select data-picker aria-label="Choose a website to preview">${gallery.map(({id,short})=>`<option value="${id}">${short}</option>`).join('')}</select></label>
            <button type="button" data-play aria-label="Pause gallery" title="Pause gallery"><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><path d="M4 3h4v14H4zm8 0h4v14h-4z"/><path d="M5 2 18 10 5 18Z"/></svg></button>
          </div>
          <p class="instructions" hidden>Drag to preview. Tap to visit.</p>
          ${link('/demos','See more examples')}
        </div>
        <div class="demo-wall">
          ${gallery.map(({id,name,kind,url,short,detail,story,focusLabel,insight,desktop,phone},i)=>`<a href="${url}" target="_blank" rel="noopener noreferrer" draggable="false" aria-label="${name}, ${kind} (opens in a new tab)"
            data-project="${id}" data-short="${short}" data-detail="${detail}" data-story="${story||''}"
            data-label="${focusLabel||''}" data-insight="${insight||''}" data-desktop="${desktop||''}" data-phone="${phone||''}">
            <img src="/media/gallery/${id}.webp" width="960" height="600" alt="" draggable="false" decoding="async" fetchpriority="${i===0?'high':i>2&&i<gallery.length-2?'low':'auto'}">
            <span>${name}<small>${kind}</small></span></a>`).join('')}
        </div>
        <p class="reel-hint" hidden>Drag to preview · Scroll to spin</p>
      </div>
    </div>
    <div class="exhibit" aria-hidden="true"></div>
  </section>
  ${spotlight(copy,featured)}
  ${brands()}
  ${offer()}
  ${path()}
  ${hub()}
  ${learning()}
  <section class="wrap section support before-talk">
    <h2>Before we talk</h2>
    ${questions([firstQuestions[0],['How do you prepare a quote?',scope+' <a href="/pricing">Compare website packages</a>.'],['What happens after we agree?',review]])}
    ${link('/faq','All questions')}
  </section>
  <section class="closing">
    ${thread('closing')}
    <div class="wrap"><h2><strong>What are you</strong> building<span>?</span></h2>
      <div class="invite">${button()}<p>Request a meeting. We’ll confirm a time with you.</p></div>
    </div>
  </section>`
}
export function display(project,copy,{eager=false,nested=false}={}){
  const heading=nested?'h3':'h2'
  return `<section class="show case" id="${project.id}" tabindex="-1">
    ${devices(project,eager)}
    <div class="show-text"><${heading}>${project.title||project.name}</${heading}>
      <p class="kind">${project.kind||project.status}</p>
      ${project.fact?`<p>${project.fact}</p>`:''}
      <p>${copy(project.id)}</p>
      ${go(project.url,project.action)}
      ${project.id==='japan'?credit:''}
      ${project.id==='els'?link('/community','Community and CSR'):''}
    </div>
  </section>`
}

export function opener(heading,lead,media,actions='',tag='h1'){
  return `<section class="wrap opener">
    <div><${tag}>${heading}</${tag}>
      <p class="lead">${lead}</p>
      ${actions?`<div class="jump">${actions}</div>`:''}
    </div>
    ${media}
  </section>`
}

export function venturePage(copy){
  const [jazura,shilpo,teaverse]=ventures
  const past=[teaverse,shilpo]
  const index=`<nav class="venture-index" aria-label="Venture profiles">
    ${[jazura,...past].map(v=>`<a href="#${v.id}">
      <span aria-hidden="true">${brandImage(v)}</span>
      <span><strong>${v.name}</strong>${v.sector}<span>${v.status}</span></span>
    </a>`).join('')}
  </nav>`
  return opener('Businesses and ventures',copy('venture'),index,go('#founders','Build a venture together',''))+`
  <div class="wrap portfolio">
    ${display(jazura,copy,{eager:true})}
    <section class="upcoming" id="haate-gora"><h2>Haate Gora</h2>
      <div><p>Shafol Ventures is preparing a Bangladeshi marketplace for independent artists and craftspeople. Artist profiles, a catalogue and a gallery inspired by museums are in development.</p>
      <p>The plan is to pair paintings, calligraphy, textiles, jewellery and home décor with each artist’s name, portrait and story. Orders haven’t opened.</p></div>
    </section>
    <section class="upcoming" id="wovriko"><h2>Wovriko</h2><p>Upcoming venture</p></section>
    ${past.map(v=>`<section id="${v.id}" class="past" tabindex="-1">
      <div aria-hidden="true">${brandImage(v)}</div>
      <div class="show-text"><h2>${v.name}</h2><p class="kind">${v.status}</p><p>${v.fact}</p><p>${copy(v.id)}</p></div>
    </section>`).join('')}
  </div>
  <section class="wrap section founders" id="founders" tabindex="-1">
    <div><h2>Build a venture together</h2>
      <p>What would each co-founder bring to the business? You might make the product while Shafol builds the website customers use to order it.</p>
      <p>We’d agree in writing on roles, decision-making, costs and ownership before anyone commits.</p>
      ${link('/contact?topic=venture','Tell us about your venture')}
    </div>
    <div><h3>Running the business yourself?</h3>
      <p>Practise taking your first order with training or work through a problem with a consultant. For paid services like a website, choose Services.</p>
      <div class="jump">${link('/start-a-business','I need help starting')}${link('/business-consulting','Business consulting')}${link('/services','Explore services')}</div>
    </div>
  </section>
  ${closing('Tell us about your venture','venture',button('venture'))}`
}

export function servicePage(copy){
  const serviceHeading=id=>`<h2>${icon(id)}${journeys.find(j=>j.id===id).title}</h2>`
  const example=`A customer spots a blue vase in your <a href="#address">Facebook post</a> and opens the <a href="#catalogue">product page</a>. On <a href="#connect">WhatsApp</a> they ask, “Do you have a smaller one?” Your team checks the shelf and replies with the sizes available.`
  const topics={
    address:`<p>We can set up your pages with a short description, approved photos and a website link. Keep your name, hours and contact details consistent.</p>
      <p>Plan posts around customer questions. Show both vase sizes side by side and link directly to the item.</p>
      ${link('/contact?topic=profiles','Discuss your profiles')}`,
    connect:`<p>With automation, a size enquiry could trigger a reply you approve in advance.</p>
      <blockquote>“Thanks for asking. We’ll check which sizes we have and reply here.”</blockquote>
      <p>Your shop assistant checks stock and answers in the same chat. If automation fails, the assistant handles the enquiry manually.</p>
      <p>Before recommending automation, we check platform access, what’s possible and any provider fees with you.</p>
      <div class="jump">${link('/contact?topic=digital','Discuss WhatsApp automation')}${whatsapp('Try WhatsApp')}</div>`
  }
  return `<section class="wrap section support solutions">
    <div><h1>Services</h1><p class="lead">From branding to your website, Facebook Page and Google Business Profile, we help customers find you and get in touch.</p>
    <div class="jump">${link('/work#demo','Explore examples')}${link('/pricing','Compare packages')}</div></div>
    ${ownerChoices(true)}
  </section>
  <div id="digital" class="tint" tabindex="-1">${opener('Your digital setup',example,model('catalogue'),button('digital','Discuss your digital setup')+link('/tools','Plan your website'),'h2')}</div>
  <div class="wrap service-list">
    <section id="catalogue" tabindex="-1">
      <div>${serviceHeading('catalogue')}<p>${copy('catalogue')}</p></div>
      <div>
        <dl>
          <dt>Landing page</dt><dd>Present one offer and give visitors one clear way to respond.</dd>
          <dt>Portfolio</dt><dd>Show past work so people can judge whether your style fits their project.</dd>
          <dt>Service website</dt><dd>Help people compare services, see what each includes and request a quote.</dd>
          <dt>Product catalogue</dt><dd>Let a buyer browse pottery, choose a vase and ask about that item directly from its page.</dd>
        </dl>
        ${link('/demos#local','See business demos')}
      </div>
    </section>
    ${Object.entries(topics).map(([id,detail])=>`<section id="${id}" tabindex="-1">
      <div>${serviceHeading(id)}${model(id)}</div>
      <div><p>${copy(id)}</p>${detail}</div>
    </section>`).join('')}
  </div>
  <section class="tint section"><div class="wrap improvement">
    <h2>Already have a website?</h2>
    <div><p>Share a public page and tell us what a customer tried to do and where they got stuck. We can review the writing, navigation, loading speed and enquiry forms.</p>
    ${link('/contact?topic=existing','Discuss an existing website')}</div>
  </div></section>
  <section class="wrap section founders training">
    <h2>Run it yourself</h2>
    <div><p>Decide who maintains each account, publishes posts and answers customers. Then practise with a sample order.</p>
    <ol>
      <li>Change an item’s size or availability and check the page on your phone.</li>
      <li>Send a test enquiry and find it in the right inbox.</li>
      <li>Assign the reply to a teammate and check that the customer gets an answer.</li>
    </ol>
    <p>Unsure whether you need a website? <a href="/contact?topic=digital&amp;intent=question">Ask for advice</a> and describe your channels in one message.</p>
    <div class="jump">${link('/work','See our work')}${link('/pricing','Website pricing')}${link('/tools','Project planner')}</div></div>
  </section>
  <section class="wrap section support"><h2>Planning your budget</h2><p>${priceSummary}</p><p>${costs} ${payment}</p>${link('/pricing','See what each package includes')}</section>
  ${closing('Discuss your digital setup','digital')}`
}
