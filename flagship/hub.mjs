import {gallery} from './gallery.mjs'

const tools=[
  ['launch','Launch','Plan your first sale'],
  ['domains','Domain','Guided domain lookup'],
  ['pricing-tool','Set price','Set your selling price'],
  ['profit','Profit','How much do you keep?'],
  ['invoice','Invoices','Prepare a quote or invoice']
]
// One line illustration for each tool, sized to stay clear at phone width.
const drawings={
  launch:'<path d="M5 10h22v18H5zM10 10V7a6 6 0 0 1 12 0v3M11 18l4 4 7-8"/>',
  domains:'<circle cx="15" cy="14" r="11"/><ellipse cx="15" cy="14" rx="5" ry="11"/><path d="M4 14h22M23 22l6 7"/>',
  'pricing-tool':'<path d="M3 5h14l13 13-12 12L3 16Z"/><circle cx="10" cy="11" r="2.5"/><path d="m14 21 7-7"/>',
  profit:'<path d="M3 29h26M6 24v-5M15 24V13M24 24V9M3 14l10-9 5 3 9-6"/>',
  invoice:'<path d="M6 3h20v26l-5-3-5 3-5-3-5 3ZM11 9h10m-10 5h10m-10 5h5"/>'
}
const drawing=id=>`<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${drawings[id]}</svg>`
const options=items=>items.map(item=>`<option>${item}</option>`).join('')
const amount=(name,label,value='0',attrs='')=>`<label>${label}<input name="${name}" type="number" inputmode="decimal" min="0" max="${name==='rate'?99999999:name==='price'?9999999999999:999999999}" step="0.01" value="${value}" required ${attrs}></label>`
const text=(name,label,example,more='')=>`<label>${label}<input name="${name}" maxlength="96" placeholder="${example}" ${more}></label>`
const checklist=`
  <div class="launch-summary">
    <div class="task-ring"><svg aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><circle cx="50" cy="50" r="45" pathLength="5"/></svg><output></output></div>
    <div class="hub-next"><strong></strong><a></a></div>
  </div>
  <div class="pair"><label>What do you sell?<select name="offer">${options(['Products','Services'])}</select></label>
  <label>Where do you sell?<select name="channel">${options(['Social media','Website','In person'])}</select></label></div>
  <div class="tasks"><span id="test-order"></span></div>
  <details class="practice">
    <summary>Practise a test order</summary>
    <p>Example message</p>
    <blockquote>“I’d like one blue vase for Tk 1,000 including delivery. Can you confirm the date here on WhatsApp?”</blockquote>
    <p>Check the item, quantity and total. Can you reply in the same chat? Tick the last task when you’re ready.</p>
    <a class="link" href="#profit">See the return cost</a>
  </details>`
const domains=`
  <div class="pair domain-name">${text('brand','Name','bluevase','autocomplete="off" aria-describedby="domain-hint domain-status"')}
  <label>Extension<select name="extension">${options(['.com','.net','.bd','.com.bd','.বাংলা'])}</select></label></div>
  <p id="domain-hint"></p>
  <div class="copy-domain"><input readonly aria-label="Full domain" name="full" placeholder="Full domain name"><button type="button" data-copy>Copy name</button></div>
  <output id="domain-status"></output>
  <div class="portals"><a class="button" href="https://lookup.icann.org/en" target="_blank" rel="noopener noreferrer">Open ICANN</a>
  <a class="link" href="https://bdia.btcl.com.bd/" target="_blank" rel="noopener noreferrer">Open BTCL</a></div>
  <p>Check the record on the external site. An empty result doesn’t guarantee availability or business name approval.</p>`
const example='<p class="tool-example">Blue vase example · Tk 1,000 including delivery</p>'
const pricing=`
  ${example}
  <output class="results"></output>
  <div class="pair">${amount('cost','Product cost (Tk)','600')}
  <label>Gross margin (%)<input name="margin" type="number" min="0" max="99.99" step="0.01" value="40" required inputmode="decimal"></label></div>
  <p>Include materials and labour. Enter packaging, delivery and collection fees separately in Profit.</p>
  <button type="button" data-use-price>Use price and product cost in Profit</button>
  <p>Only those two fields change. You can undo the transfer.</p>`
const profit=`
  ${example}
  <output class="results"></output>
  <div class="transfer" hidden><span role="status">Price and product cost updated. Your other costs stayed the same.</span><button type="button" data-undo>Undo</button></div>
  <div class="pair">${amount('price','Total paid (Tk)','1000')}${amount('purchase','Product cost','600')}
  ${amount('pack','Packaging','30')}${amount('delivery','Delivery you pay','80')}
  ${amount('payment','Collection fee','10')}${amount('back','Return shipping','40')}</div>
  <p>All amounts in Tk. If the order comes back, you can resell the item and the collection fee is waived. Fixed costs and taxes are excluded.</p>`
const invoice=`
  <div class="pair"><label>Document<select name="doc">${options(['Quotation','Invoice'])}</select></label>
  ${text('number','Reference','e.g. 001','required')}
  ${text('business','Your business','Business name','required')}${text('customer','Prepared for','Customer name','required')}
  <label>Date<input type="date" name="issued" required></label>${text('note','Note (optional)','Payment or delivery terms')}</div>
  <div class="lines"><div class="bill-line">${text('item','Item','Product or service','required')}
  <label>Qty<input name="qty" type="number" min="1" max="9999" value="1" step="1" required></label>
  ${amount('rate','Rate (BDT)','')}<button type="button" aria-label="Remove item" data-remove>×</button></div></div>
  <button type="button" data-add>Add item</button>
  <output></output>
  <div class="bill-actions"><button type="button" data-print>Print or save PDF</button>
    <p>Choose Save as PDF in the print window. Your draft stays in this tab.</p>
  </div>
  <div class="bill-clear">
    <button type="button" data-clear>Clear draft</button>
    <div hidden><p>Clear this draft and all its items?</p>
      <button type="button" data-cancel>Keep editing</button>
      <button type="reset">Yes, clear draft</button>
    </div>
  </div>`
const panels=[checklist,domains,pricing,profit,invoice]
export function hub(){
  return `<section class="toolkit" id="tools" aria-labelledby="hub-title">
    <div class="wrap">
      <div class="tool-intro"><h2 id="hub-title">Free business tools</h2>
        <div class="tool-paths" role="group" aria-label="Business stage">
          <button type="button" data-path="start" aria-pressed="true">Starting out</button>
          <button type="button" data-path="grow" aria-pressed="false">Growing a business</button>
        </div>
      </div>
      <noscript>Enable JavaScript to use the tools. You can read the <a href="#guides">worked examples below</a>.</noscript>
      <div class="toolbench">
        <div class="tool-index"><nav aria-label="Choose a free tool">
          ${tools.map(([id,label])=>`<a href="#${id}">${drawing(id)}${label}</a>`).join('')}
        </nav>
          <a class="tool-help" href="/start-a-business">Get help starting out</a>
        </div>
        <div class="tool-content">${tools.map(([id,label,title],i)=>`<article id="${id}" class="tool" aria-label="${label}">
          <h3 tabindex="-1">${title}</h3>
          <form autocomplete="off">${panels[i]}</form>
          <a class="link" href="#guide-${id}">See a worked example</a>
        </article>`).join('')}</div>
      </div>
    </div>
    <div id="paper" hidden></div>
  </section>`
}
const guides=[
  ['launch','From a photo to a first order','Show the blue vase beside a familiar object for scale. Give its height, colour and total price including delivery.','Ask a friend to place a test order from their phone. Check whether their message includes the item, quantity and a way to reply.','Try the order message','#test-order'],
  ['domains','Find a name people can spell','Try saying “blue vase” aloud. Ask someone to type it, then check bluevase.com on ICANN or bluevase.com.bd on BTCL. Both are examples.','Choose the Bangla extension for a name written in Bangla. Confirm availability with a registrar before printing a name on packaging.','Try a guided lookup','#domains'],
  ['pricing-tool','Margin versus markup','A blue vase costs Tk 600. Adding 40% of the cost gives Tk 840. That’s a 40% markup and about a 28.57% gross margin.','For a 40% gross margin, divide Tk 600 by 0.60. Sell for Tk 1,000 and Tk 400 remains before packaging, delivery and fees.','Set a price','#pricing-tool'],
  ['profit','What a return costs','A customer pays Tk 1,000 for a blue vase, delivery included. Subtract Tk 600 for the vase, Tk 30 for packaging, Tk 80 for delivery and Tk 10 for collection. You keep Tk 280 before overheads and tax.','If you can resell the vase and the collection fee is waived, you lose Tk 30 for packaging and Tk 80 for delivery. Add Tk 40 for the return trip and the loss reaches Tk 150.','Try your own costs','#profit'],
  ['invoice','From quote to invoice','Quote one blue vase at Tk 1,000. Put “Delivery included” and an expiry date in the note. Save the quotation as a PDF.','Once the buyer agrees, switch to Invoice, add a new reference and replace the expiry date with a payment deadline. Avoid charging for delivery twice.','Prepare a quote','#invoice'],
  ['website','What belongs on a first website?','Put the blue vase, its size and the full delivered price together. Give the visitor one clear way to order.','On a phone, try finding the total and asking a question without leaving the product page. Record where you get stuck.','Plan your website','/tools'],
  ['ai','Write a product description with AI','Try this prompt. “Write two sentences about a blue vase selling for Tk 1,000 including delivery. Use only those facts. List missing details separately.”','Check every claim. Add the measured height yourself. Keep customer names, order records and private supplier details out of the prompt.','Plan your first sale','#launch']
]
export function learning(){
  return `<section class="wrap library" id="guides" aria-labelledby="learn-title">
    <div><h2 id="learn-title">Learn as you build</h2>
      <p>One blue vase, seven business decisions.</p>
      <button type="button" data-browse aria-expanded="false" aria-controls="guide-list" hidden>Browse all guides</button>
      <template id="book-draft"><div class="book-slot" data-preview-only><img src="/media/reading.webp" width="320" height="269" loading="lazy" alt=""><h3>Shafol books</h3></div></template>
    </div>
    <div class="guide-list" id="guide-list">${guides.map(([id,title,a,b,action,url],i)=>`<details id="guide-${id}"${i===0?' open':''}><summary>${title}</summary><p>${a}</p><p>${b}</p><a class="link" href="${url}">${action}</a></details>`).join('')}</div>
  </section>`
}
export function brands(){
  const roles={
    els:'Community project',jazura:'Founding partner',shilpo:'Paused project',teaverse:'Past venture',
    japan:'Travel project',calendar:'Student project',wovriko:'Upcoming venture',haate:'Upcoming venture',
    alpona:'Salon demo',fizzhouse:'Beverage demo',bemantech:'Proposed partnership'
  }
  const brands=[...gallery.filter(p=>p.logoOrder).sort((a,b)=>a.logoOrder-b.logoOrder),
    {id:'bemantech',name:'BemanTech Ltd',url:'/partners'},
    ...gallery.filter(p=>!p.logoOrder),{id:'haate',name:'Haate Gora',url:'/ventures#haate-gora'}]
  return `<section class="partners-strip" aria-labelledby="partners-title">
  <div class="wrap"><h2 id="partners-title">Projects &amp; collaborations</h2>
    <div class="logo-controls" hidden>
      <button type="button" data-logo-step="-1" aria-label="Previous logo"></button>
      <button type="button" data-logo-play>Pause logos</button>
      <button type="button" data-logo-step="1" aria-label="Next logo"></button>
    </div>
  </div>
  <div class="marks"><div class="mark-loop">${brands.map(({id,url,name,kind})=>{
    const mark=id==='wovriko'?'<span>WOVRIKO</span>':
      `<img loading="lazy" decoding="async" src="/media/${id}-mark.webp" alt="" width="172" height="88">`
    const role=roles[id]||kind
    return `<a data-brand="${id}" aria-label="${name}, ${role}" href="${url}" ${url.startsWith('/')?'':'target="_blank" rel="noopener noreferrer"'} draggable="false">${mark}<small>${role}</small></a>`
  }).join('')}</div></div></section>`
}
