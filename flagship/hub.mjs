import {gallery} from './gallery.mjs'

const tools=[
  ['launch','Launch checklist','Plan your first sale'],
  ['domains','Domain checker','Find a name for your site'],
  ['pricing-tool','Pricing calculator','Set your selling price'],
  ['profit','Order profit','How much do you keep?'],
  ['invoice','Quotes & invoices','Make a quote or invoice']
]
// The illustrated controls keep the same identity when the business stage changes.
const drawings={
  launch:'<path d="M9 31 6 18l26-8 19 11-24 12Z" fill="#ffcd82"/><path d="M9 23v20l21 11 22-12V21L30 32Z" fill="#fff"/><path d="m30 32 22-11v21L30 54Z" fill="#50dbe3"/><path d="m9 23 22-12 21 10-22 11Z" fill="#caf8f4"/><path d="m17 19 22 10v9l5-3v-9L23 16Z" fill="#ffc06b"/><path d="m15 35 3 5 7-6"/>',
  domains:'<circle cx="27" cy="26" r="20" fill="#66e3eb"/><ellipse cx="27" cy="26" rx="9" ry="20"/><path d="M7 26h40M11 15q16 7 32 0M11 37q16-7 32 0"/><path d="m33 29 24 10-9 4 7 10-6 4-7-10-5 8Z" fill="#ffc06b"/>',
  'pricing-tool':'<g transform="rotate(-12 32 32)"><rect x="14" y="8" width="39" height="50" rx="6" fill="#15bacc"/><rect x="11" y="5" width="39" height="50" rx="6" fill="white"/><rect x="17" y="11" width="27" height="11" rx="2" fill="#84ecea"/><path d="M18 32h8m-4-4v8m12-4h8M19 42l6 6m0-6-6 6"/><rect x="32" y="40" width="12" height="10" rx="2" fill="#ffc06b"/></g>',
  profit:'<path d="M9 52V37h10v15m6 0V26h10v26m6 0V15h10v37" fill="#4ed8df"/><path d="M6 52h50M9 24l13-12 7 5L41 6m-8 0h8v8"/><circle cx="46" cy="43" r="13" fill="#ffc06b"/><path d="m40 43 4 4 8-9"/>',
  invoice:'<path d="M8 12h37v43H8Z" fill="#4ed8df"/><path d="M15 6h36v45l-6-4-6 4-6-4-6 4-6-4-6 4Z" fill="white"/><path d="M22 16h14m-14 9h21m-21 8h12"/><circle cx="45" cy="43" r="11" fill="#ffc06b"/><path d="m40 43 4 4 7-8"/>'
}
const drawing=id=>`<svg aria-hidden="true" viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#0b3048" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">${drawings[id]}</svg>`
const options=items=>items.map(item=>`<option>${item}</option>`).join('')
const amount=(name,label,value='0',attrs='')=>`<label>${label}<input name="${name}" type="number" inputmode="decimal" min="0" max="${name==='rate'?99999999:name==='price'?9999999999999:999999999}" step="0.01" value="${value}" required ${attrs}></label>`
const text=(name,label,example,more='')=>`<label>${label}<input name="${name}" maxlength="96" placeholder="${example}" ${more}></label>`
const checklist=`
  <div class="pair"><label>What do you sell?<select name="offer">${options(['Products','Services'])}</select></label>
  <label>Where do you sell?<select name="channel">${options(['Social media','Website','In person'])}</select></label></div>
  <div class="tasks"></div>
  <div class="hub-next"></div>`
const domains=`
  <div class="pair domain-name">${text('brand','Your domain name','yourbrand','autocomplete="off"')}
  <label>Extension<select name="extension">${options(['.com','.net','.bd','.com.bd','.বাংলা'])}</select></label></div>
  <div class="copy-domain"><input readonly aria-label="Full domain" name="full" placeholder="Full domain name"><button type="button" data-copy>Copy name</button></div>
  <output></output>
  <div class="portals"><a class="button" href="https://lookup.icann.org/en" target="_blank" rel="noopener noreferrer">Check on ICANN</a>
  <a class="link" href="https://bdia.btcl.com.bd/" target="_blank" rel="noopener noreferrer">Check on BTCL</a></div>
  <p>Paste the name on the lookup page. A missing record doesn’t guarantee availability or business name approval.</p>`
const pricing=`
  <div class="pair">${amount('cost','Unit cost (BDT)','800')}
  <label>Target margin (%)<input name="margin" type="number" min="0" max="99.99" step="0.01" value="20" required inputmode="decimal"></label></div>
  <output></output><p>Margin is the share of the selling price left after your unit cost. Include labour and packaging in your cost.</p>
  <button type="button" data-use-price>Use this price in an order</button>`
const profit=`
  <div class="pair">${amount('price','Selling price','1000')}${amount('purchase','Product cost','600')}
  ${amount('pack','Packaging','30')}${amount('delivery','Delivery you pay','80')}
  ${amount('payment','Payment fee','10')}${amount('back','Return shipping','40')}</div>
  <output></output><p>All values in BDT. On return, we assume the product is resellable and the payment fee is waived. Fixed costs and taxes are excluded.</p>`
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
  <div class="bill-actions"><button type="button" data-print>Print or save PDF</button><button type="reset">Clear document</button></div>
  <p>Choose Save as PDF in the print window. Your details stay in this tab.</p>`
const panels=[checklist,domains,pricing,profit,invoice]
export function hub(){
  return `<section class="toolkit" id="tools" aria-labelledby="hub-title">
    <div class="wrap">
      <h2 id="hub-title">Free business tools</h2>
      <noscript>Enable JavaScript to use the calculators and document maker. All guides are available below.</noscript>
      <div class="tool-paths" role="group" aria-label="Business stage">
        <button type="button" data-path="start" aria-pressed="true">Starting out</button>
        <button type="button" data-path="grow" aria-pressed="false">Growing a business</button>
      </div>
      <div class="toolbench">
        <div class="tool-index"><nav aria-label="Choose a free tool">
          ${tools.map(([id,label],i)=>`<a href="#${id}" aria-label="${label}">${drawing(id)}<span>${label}</span><span>${['Launch','Domain','Pricing','Profit','Invoices'][i]}</span></a>`).join('')}
        </nav><a class="link" data-help href="/start-a-business">Get help starting out</a></div>
        <div class="tool-content">${tools.map(([id,label,title],i)=>`<article id="${id}" class="tool" aria-label="${label}">
          <div class="tool-heading">
            <div><h3 tabindex="-1">${title}</h3>${id==='launch'?'<output></output>':''}</div>
            <div class="tool-art">${drawing(id)}${id==='launch'?'<svg class="task-ring" aria-hidden="true" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" pathLength="5"/></svg>':''}</div>
          </div>
          <form autocomplete="off">${panels[i]}</form>
          <a class="link" href="#guide-${id}">Read the guide</a>
        </article>`).join('')}</div>
      </div>
    </div>
    <div id="paper" hidden></div>
  </section>`
}
const guides=[
  ['launch','Your first week in business','Write one sentence naming your customer, the problem and your offer. Ask a potential buyer to explain what they would receive. If their answer differs from yours, clarify the offer before making a logo or buying ads.','Prepare one real example, set a price and rehearse an order from first message to delivery. Ask a friend to find the price and place a test order without your help. Mark any missing steps on the checklist.'],
  ['domains','How to check a domain name','Try saying the name out loud. Can someone spell it after hearing it once? Test the shorter version first. Choose an extension, copy the full name and open the suggested lookup page.','Use BTCL for Bangladesh names and ICANN Lookup for .com or .net. A registration record means someone already registered the name. Confirm availability with a registrar before printing it on packaging. Check business name rights separately.'],
  ['pricing-tool','Margin and markup explained','Suppose a bag costs BDT 800 to make. Adding 20% of the cost gives BDT 960. That is a 20% markup, but only about 16.7% of the selling price remains.','For a 20% margin, divide 800 by 0.80. Sell at BDT 1,000 and BDT 200 remains. Try changing the margin, then check what delivery and payment fees do to that amount.'],
  ['profit','Count the cost of a returned order','For a BDT 1,000 sale, subtract BDT 600 for the product, 30 for packaging, 80 for delivery and 10 for collection. That leaves BDT 280 before overheads. Only enter the delivery charge you actually absorb.','If the customer returns an undamaged item, you still have the stock. With BDT 40 in return shipping, packaging and both trips cost you BDT 150. Replace the example amounts with the charges on your courier statement.'],
  ['invoice','Turn a quotation into an invoice','Choose Quotation. Give it a reference and add both names, the date, quantities and rates. Put the validity period in the note. Print a copy or save the PDF before sending it to your customer.','After agreement, choose Invoice and give it a new reference. Recheck quantities, include delivery as a separate line if needed, and add the due date in the note. Save a copy before closing this page.'],
  ['website','What belongs on a first website?','Pick one customer action, such as requesting a quote. Put an example of your work next to the action. Explain what is included, how pricing works and what happens after a request.','Test the page on a phone. Ask someone to find a product, check delivery and reach you. If they hesitate, fix that step before adding more pages.'],
  ['ai','Draft product descriptions with AI','Start with verified facts. For a handmade bag, list the fabric, measurements, care instructions and available colours. Leave out customer names, order records and private supplier details.','Try this prompt. “Write a two-sentence description for a first-time buyer using only these facts. List missing details separately.” Compare every claim against the product, remove unsupported promises and read the result aloud.']
]
export function learning(){
  return `<section class="wrap library" id="guides"><div><h2>Learn as you build</h2>
    <p>Short guides for the decisions behind your next sale.</p>
    <div class="book-slot" data-preview-only><img src="/media/reading.webp" width="320" height="269" loading="lazy" alt=""><div><h3>Shafol books</h3><p>Local preview · Cover and reading link pending</p></div></div>
    </div><div class="guide-list">${guides.map(([id,title,a,b],i)=>`<details id="guide-${id}"><summary>${title}</summary><p>${a}</p><p>${b}</p>${i<5?`<a class="link" href="#${id}">Open ${tools[i][1].toLowerCase()}</a>`:i===5?'<a class="link" href="/tools">Try the project planner</a>':''}</details>`).join('')}</div></section>`
}
export function brands(){
  // These four marks are part of the captured site headers.
  const crops={japan:'126 26 199 47',alpona:'113 11 201 46',fizzhouse:'148 30 141 28',calendar:'166 32 179 21'}
  const brands=[...gallery.filter(p=>p.logoOrder).sort((a,b)=>a.logoOrder-b.logoOrder),
    {id:'bemantech',name:'BemanTech Ltd · Partnership enquiries',url:'/partners'},
    ...gallery.filter(p=>!p.logoOrder),{id:'haate',name:'Haate Gora',url:'/ventures#haate-gora'}]
  return `<section class="partners-strip" aria-labelledby="partners-title">
  <div class="wrap"><h2 id="partners-title">Ventures, projects &amp; collaborations</h2>
    <div class="logo-controls" hidden>
      <button type="button" data-logo-step="-1" aria-label="Previous logo"></button>
      <button type="button" data-logo-play>Pause logos</button>
      <button type="button" data-logo-step="1" aria-label="Next logo"></button>
    </div>
  </div>
  <div class="marks"><div class="mark-loop">${brands.map(({id,url,name,kind})=>{
    const mark=id==='wovriko'?'<span>WOVRIKO</span>':crops[id]?
      `<svg viewBox="${crops[id]}" aria-hidden="true"><image href="/media/${id}-detail.webp" width="1440" height="900"/></svg>`:
      `<img loading="lazy" src="/media/${id}-logo.png" alt="" width="172" height="88">`
    return `<a data-brand="${id}" aria-label="${name}${kind?.includes('demo')?', '+kind:''}" href="${url}" ${url.startsWith('/')?'':'target="_blank" rel="noopener noreferrer"'} draggable="false">${mark}</a>`
  }).join('')}</div></div></section>`
}
