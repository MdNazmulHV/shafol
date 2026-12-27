import {button,closing,link,whatsapp} from './components.mjs'
import {packages,costs,payment,scope} from './packages.mjs'

const profiles=[
  ['Facebook Page',1500,'Cover, profile picture, hours and a contact button.'],
  ['Google Business Profile',3500,'Location or service area, hours and photos. Google decides eligibility and approval.'],
  ['WhatsApp Business',3500,'Greeting, saved replies and up to 10 products. We show you how to add more.'],
  ['Instagram',1500,'Business profile, short introduction and contact details.'],
  ['LinkedIn',2000,'Company page, business description and contact details.']
]
const plans=[
  ['Basic',2999,5,'Monthly checks'],
  ['Growth',5499,10,'Checks twice a month'],
  ['Premium',9999,20,'Weekly checks']
]
const brand=7999, bundle=9999, update=799
const tk=n=>'Tk '+n.toLocaleString('en-US')
const list=items=>`<ul class="sv-checks">${items.map(item=>`<li>${item}</li>`).join('')}</ul>`
const rows=items=>`<dl class="sv-rows">${items.map(([name,price,detail])=>`<div><dt>${name}</dt><dd>${price}</dd><dd>${detail}</dd></div>`).join('')}</dl>`
const more=(title,body)=>`<details><summary>${title}</summary><div>${body}</div></details>`

// One original illustration, reused at different sizes throughout the shop example.
const pottery=`<svg class="sv-defs" width="0" height="0" aria-hidden="true">
  <defs>
    <linearGradient id="glaze"><stop stop-color="#123550"/><stop offset=".33" stop-color="#086785"/><stop offset=".73" stop-color="#074b69"/><stop offset="1" stop-color="#082339"/></linearGradient>
    <linearGradient id="clay"><stop stop-color="#ae4a30"/><stop offset=".4" stop-color="#f5a071"/><stop offset="1" stop-color="#be5534"/></linearGradient>
    <path id="leaf" d="M0 0Q-43-25-18-94Q9-56 0 0"/>
    <g id="sprig" fill="#215c56">
      <path d="M0 0Q0-107-87-211" fill="none" stroke="#285451" stroke-width="3"/>
      <use href="#leaf" transform="translate(-10 -66) rotate(-44)"/><use href="#leaf" transform="translate(-27 -112) rotate(36)"/>
      <use href="#leaf" transform="translate(-44 -145) rotate(-49) scale(.8)"/><use href="#leaf" transform="translate(-69 -183) rotate(-14) scale(.75)"/>
      <use href="#leaf" transform="translate(-4 -41) rotate(43) scale(.78)"/>
    </g>
    <g id="pot-still">
      <path fill="#f1e7d6" d="M0 0h600v410H0z"/>
      <path fill="#cee3d9" d="M64 380V204a177 177 0 0 1 354 0v176"/>
      <circle cx="439" cy="104" r="62" fill="#ffca88"/>
      <path fill="#dfc4a4" d="M0 324Q326 283 600 323v87H0z"/>
      <ellipse cx="332" cy="355" rx="224" ry="22" fill="#795952" opacity=".24"/>
      <use href="#sprig" transform="translate(253 217) scale(.78) rotate(-16)"/>
      <use href="#sprig" transform="translate(249 209) scale(-.77 .77) rotate(-7)"/>
      <path d="M212 144h80c-22 60 58 63 58 134 0 40-25 66-47 77H198q-49-30-49-77c0-71 85-78 63-134" fill="url(#glaze)"/>
      <ellipse cx="252" cy="144" rx="40" ry="5" fill="#082136"/>
      <path d="M216 169q36 6 72 0M215 176q37 6 74 0M162 321q89 16 175 0M170 331q78 14 159 0" stroke="#efc88f" stroke-width="3" fill="none"/>
      <g stroke="#f6ecd2" fill="none" stroke-width="4">
        <path d="M151 260q24-32 48 0t50 0t50 0t49 0M149 275q25-32 50 0t50 0t50 0t51 0M150 290q25-32 49 0t50 0t50 0t50 0"/>
      </g>
      <path d="M372 236h66q-11 21 9 34c42 25 27 78-14 96h-56c-42-18-56-72-14-96q20-13 9-34" fill="url(#clay)"/>
      <ellipse cx="405" cy="236" rx="33" ry="4" fill="#773524"/>
      <path d="M416 255c70-42 95 65 41 73" stroke="#c76740" stroke-width="12" fill="none"/>
      <path d="M341 300q63 12 128 0m-129 10q65 13 130 0m-128 10q62 12 125 0" stroke="#ffe2b4" stroke-width="3" fill="none"/>
    </g>
  </defs>
</svg>`
const pots=`<svg class="sv-pots" viewBox="0 0 600 410" aria-hidden="true"><use href="#pot-still"/></svg>`
const mark=`<svg viewBox="0 0 56 56" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M19 6h18c-6 13 10 12 10 26q0 11-11 17H20Q9 43 9 32C9 18 25 19 19 6Z"/><path d="M10 31q5-6 11 0t12 0t13 0M11 38q5-6 11 0t12 0t11 0"/></svg>`
const labels=[
  ['catalogue','Websites',packages[0][1]+' and up'],['branding','Branding',tk(brand)],
  ['address','Business profiles','From '+tk(1500)],['connect','Orders & bookings','Custom website'],
  ['care','Website care','From '+tk(update)],['guidance','Business advice','By quote']
]

function opening(){
  return `<section class="wrap sv-pair sv-intro">
    <div><h1>Services</h1>
    <p class="lead">Choose what your business needs. See what you’ll get, what it costs and how it works for your customers.</p>
    <nav aria-label="Services and prices">${labels.map(([id,name,fee])=>`<a href="#${id}"><strong>${name}</strong><span>${fee}</span></a>`).join('')}</nav>
    <a class="button" href="#digital">Estimate my setup cost <span aria-hidden="true">↓</span></a></div>
    <figure class="sv-scene">
      <div class="sv-store">
        <div class="sv-mast">${mark}River Clay<span aria-hidden="true">☰</span></div>
        ${pots}
        <div class="sv-product"><span>Blue wave vase</span><span>Handmade pottery</span></div>
      </div>
      <div class="sv-note">Is the small blue vase available?</div>
      <figcaption>Fictional shop example · Website to WhatsApp</figcaption>
    </figure>
  </section>`
}
function sites(copy){
  return `<section class="wrap sv-pair" id="catalogue" tabindex="-1">
    <div><h2>Websites</h2><p>${copy('catalogue')}</p>
    ${rows(packages.map(([name,price,,text])=>[name,price,text]))}
    <div class="sv-links">${link('/demos#local','See business demos')+link('/tools','Plan your website')}</div></div>
    <div class="sv-paper">
      <h3>Every website includes</h3>
      ${list(['A layout that fits phones, tablets and computers','Design tailored to your business','A WhatsApp link to your number','A phone link customers can tap to call','Google Maps for your public location','Links to your social profiles','Page titles and descriptions for search engines','Help connecting your domain and hosting','Access and instructions at handover'])}
      ${more('Which pages can I choose?',`<p>For a pottery shop, the five pages could be Home, About, Services, Gallery and Contact. Professional and Custom could add Classes and FAQs. Choose the pages that suit your business.</p><p>We can also build a page for a single offer or a portfolio of your work.</p>`)}
      ${more('What costs extra?',`<p>${costs} A standard extra page using your existing design and supplied content costs Tk 1,999. We quote new features separately.</p><p>Essential includes links to your existing accounts. New profile setup, branding and ongoing care are separate.</p>`)}
      ${link('/pricing','Compare website packages')}
    </div>
  </section>`
}
function branding(){
  return `<section id="branding" tabindex="-1" class="wrap sv-pair">
    <div><h2>Business branding</h2><p class="sv-fee">${tk(brand)} once</p>
      <p>Choose from two logo designs. Send up to two rounds of changes to the one you choose.</p>
      ${list(['Your finished logo, colours and fonts','A Facebook cover and matching profile picture','A guide showing how to use everything together'])}
      <p>Buy branding on its own or add it to a website. Setting up your accounts is a separate service.</p>
      ${link('/contact?topic=digital','Discuss my brand')}
    </div>
    <figure class="sv-brand">
      <div class="sv-options"><div>${mark} River Clay</div><div>River <span>Clay</span></div></div>
      <div class="sv-palette" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      <div class="sv-cover">${pots}<div>${mark}<strong>River Clay</strong></div></div>
      <figcaption>Example · Two logo options, colours and a Facebook preview</figcaption>
    </figure>
  </section>`
}
function channels(copy){
  return `<section id="address" tabindex="-1" class="wrap sv-pair">
    <div><h2>Business profiles</h2><p>${copy('address')}</p>
      ${rows(profiles.map(([name,fee,body])=>[name,tk(fee),body]))}
      ${link('/contact?topic=profiles','Discuss my profiles')}
    </div>
    <div class="sv-paper">
      <h3>All five for ${tk(bundle)}</h3>
      <p>Save ${tk(profiles.reduce((sum,p)=>sum+p[1],0)-bundle)} on individual setup fees. Already choosing Professional or Custom? Add the other three for Tk 4,999.</p>
      <figure class="sv-post"><div>${mark}<strong>River Clay</strong></div>
        <p>Which vase fits your shelf? See the two sizes side by side.</p>${pots}
        <figcaption>Example post · Blue wave vase and terracotta jug</figcaption>
      </figure>
      ${more('What do I provide?',`<p>Share your approved images, contact details, hours and product information. We’ll show you how to add more products in WhatsApp.</p><p>Want help planning posts around customer questions? We can quote for content separately.</p>`)}
      ${link('#digital','Choose my platforms')}
    </div>
  </section>`
}
function requests(copy){
  const paths=[
    ['Product','Do you have the small blue vase?','You check stock and reply in the same chat.'],
    ['Order','I’d like two blue vases. Can you confirm delivery to Tangail?','You check stock and delivery costs. Confirm the full price with the buyer before taking payment.'],
    ['Booking','Could I join the pottery class on Friday?','You check your calendar and confirm a time. The request alone does not reserve a place.']
  ]
  return `<section class="wrap sv-pair" id="connect" tabindex="-1">
    <div><h2>Orders and bookings</h2><p class="sv-fee">One task with Custom · ${packages[2][1]}</p>
      <p>${copy('connect')}</p>
      ${list(['Choose a catalogue, order requests or booking requests. We quote a second task separately.','For a catalogue, we upload up to 50 products at launch. Supply photos, names, prices and options.','Choose how to receive requests before we start. WhatsApp ordering is included.'])}
      ${more('How do payment and delivery work?',`<p>You arrange delivery. The customer sees the item subtotal and asks for the delivery fee. Confirm the total before they pay.</p><p>Choose cash on delivery or instructions for manual bKash or Nagad payments. Check that the money arrived before marking an order paid.</p>`)}
      ${more('What can I add for a separate quote?',`<p>A private dashboard can keep requests in one place so you can follow up on WhatsApp. We’ll check whether free email alerts are available.</p><p>Automatic replies and online payments depend on provider access and approval. We check costs with you first. You cover any provider fees.</p>`)}
      <div class="sv-links">${link('/contact?topic=digital','Discuss my customer requests')+whatsapp('Chat with us')}</div>
    </div>
    <div class="sv-example" data-switcher>
      <h3>Try a customer request</h3>
      <p>Fictional shop example. Nothing is sent.</p>
      <div class="switches" role="group" aria-label="Request example" hidden>${paths.map(([name],i)=>`<button type="button" aria-controls="sv-example-${i}">${name}</button>`).join('')}</div>
      ${paths.map(([name,message,action],i)=>`<div class="sv-chat" id="sv-example-${i}">
        <div>${mark}River Clay · ${name}</div><blockquote>${message}</blockquote><p>${action}</p>
      </div>`).join('')}
    </div>
  </section>`
}

function care(){
  return `<section class="wrap sv-pair" id="care" tabindex="-1">
    <div><h2>Website care</h2>
      <p>Pay <strong>${tk(update)}</strong> for one update, or choose ongoing help. Extra updates cost ${tk(update)} each.</p>
      ${rows(plans.map(([name,price,count,checks])=>[name,tk(price)+'/month',`${count} updates. ${checks}.${count>5?' Speed review and monthly report.':''}`]))}
      <p>We check links and test contact forms where present. Routine checks and reports use none of your updates.</p>
      ${more('What counts as one update?',`<p>Change the price, photo and description of one product together for one update. Change five products for five updates.</p><p>Each new product after launch uses one update. Supply the photo, price and description. We agree on repairs and larger changes separately.</p>`)}
      ${link('/contact?topic=existing','Discuss website care')}
    </div>
    <div class="sv-paper">
      <h3>How many updates do I need?</h3>
      <div class="sv-edit">${pots}<div><strong>Blue wave vase</strong><p>New photo, price and description together</p><b>1 update</b></div></div>
      <div id="sv-usage" data-extra="${update}" hidden>
        <label>Monthly plan<select>${plans.map(([name,,count])=>`<option value="${count}">${name} · ${count} updates</option>`).join('')}</select></label>
        <label>Updates this month <input type="range" min="0" max="25" value="1"></label>
        <output aria-live="polite"></output>
      </div>
      <p>For example, if you have one update left and add two products, the second costs ${tk(update)}.</p>
    </div>
  </section>`
}
function guidance(){
  return `<section class="wrap" id="guidance" tabindex="-1">
    <h2>Help with your business</h2><p>We quote for the work you need. Bring one question or a page you want us to review.</p>
    <div class="sv-guides">
      <div class="improvement">${pots}<h3>Website review</h3><p>Show us where a customer got stuck. We check the wording, menus, loading time and forms. Agree on fixes before work begins.</p>${link('/contact?topic=existing','Review my website')}</div>
      <div><img src="/media/start.webp" alt="" width="1320" height="1109" loading="lazy"><h3>Founder training</h3><p>Work out what a vase costs to make, set a price and practise taking a first order. We play the customer.</p>${link('/start-a-business','Try a first order')}</div>
      <div><img src="/media/consulting.webp" alt="" width="1320" height="1109" loading="lazy"><h3>Business consulting</h3><p>Trace a missed order together. Choose one change to try, who will make it and how to check the result.</p>${link('/business-consulting','Find where orders stop')}</div>
    </div>
    <div class="training"><p>Unsure where to start? <a href="/contact?topic=digital&amp;intent=question">Ask for advice</a></p></div>
  </section>`
}
function estimate(){
  return `<section class="wrap sv-pair" id="digital" tabindex="-1">
    <div><h2>Estimate your setup cost</h2>
      <p>Choose a website, branding or just the profiles you need. We count each service once.</p>
      <div class="sv-picker" data-bundle="${bundle}" hidden>
        <label>Website<select id="sv-site"><option value="0">No website</option>${packages.map(([name,price],i)=>`<option value="${price.replace(/\D/g,'')}" ${i===0?'selected':''}>${name} · ${price}</option>`).join('')}</select></label>
        <label><input type="checkbox" id="sv-brand" value="${brand}">Business branding <span>${tk(brand)}</span></label>
        <fieldset><legend>Business profiles</legend>
          ${profiles.map(([name,fee],i)=>`<label><input type="checkbox" value="${fee}" ${i<2?'data-included':''}>${name}<span>${tk(fee)}</span></label>`).join('')}
        </fieldset>
        <button type="button" class="link">Select all five</button>
      </div>
      <noscript><p>See the <a href="#catalogue">website fees</a>, <a href="#branding">branding price</a> and <a href="#address">profile prices</a> above. We can confirm your total in writing.</p></noscript>
    </div>
    <div class="sv-quote">
      <div id="sv-total" data-price hidden aria-live="polite" aria-atomic="true">
        <h3>One-time estimate</h3>
        <dl></dl><strong></strong><p></p>
      </div>
      <p>Monthly care, extra features and third-party costs are separate. ${costs}</p>
      ${more('How does payment work?',`<p>${scope} ${payment}</p>`)}
      ${button('digital','Discuss my setup')}
    </div>
  </section>`
}

export function servicePage(copy){
  return `<div class="sv">${pottery}${opening()}${sites(copy)}${branding()}${channels(copy)}${requests(copy)}${care()}${guidance()}${estimate()}</div>${closing('Ready to talk?','digital')}`
}
