import {link,button,intro,rows,questions,closing,preview,escapeText,siteGroups,whatsapp} from './components.mjs'
import {home,display,model,icon,opener,go,venturePage,firstQuestions} from './features.mjs'
import {servicePage} from './services.mjs'
import {projects,editable} from './directory.mjs'
import {collections} from './portfolio.mjs'
import {comparison,priceSummary,costs,payment,scope,review} from './packages.mjs'
import {contact,planner,enquiry} from './contact.mjs'

const page=(title,description,content)=>({title,description,content})
const questionPath='/contact?topic=other&amp;intent=question'
function article(title,heading,description,image,items,help,action){
  return page(title,description,`<div class="wrap reader">
    <div class="reader-cover"><h1>${heading}</h1>${model(image,true)}<p class="lead">${description}</p></div>
    <div class="reader-body">
      <button class="fold" type="button" hidden>Expand all</button>
      ${questions(items,true)}
      <section><h2>${help[0]}</h2><p>${help[1]}</p>
        <div class="jump">${go(questionPath,action,'primary')}${image==='reading'?whatsapp('Use WhatsApp'):''}</div>
      </section>
    </div></div>`)
}

const offer=`<fieldset class="offer" id="offer">
  <legend>Try your own idea</legend>
  <label>What will you sell?<input type="text" autocomplete="off"></label>
  <label>Who will buy it?<input type="text" autocomplete="off"></label>
  <label class="wide">How will you make or source it?<input type="text" autocomplete="off"></label>
  <label>Cost per order<input type="number" inputmode="decimal" id="cost" min="0" step="0.01" autocomplete="off"></label>
  <label>Selling price<input type="number" inputmode="decimal" id="price" min="0" step="0.01" autocomplete="off"></label>
  <output class="wide" for="cost price">Compare your price with your cost in the same currency.</output>
  <p class="wide">This is a practice sheet. We don’t save or send these details.</p>
</fieldset>`

const practice=`<ol>
  <li><strong>Answer the buyer.</strong> We ask, “Does the teal hoodie come in medium?” Check stock before you reply.</li>
  <li><strong>Record the order.</strong> Note the size and colour. Confirm the total and agree on delivery with the buyer.</li>
  <li><strong>Handle a change.</strong> We ask for a large instead. Check availability, update the order and confirm the change before packing.</li>
</ol>`

const checklist=(label,tasks)=>`<fieldset class="launch" aria-label="${label}">
  ${tasks.map(task=>`<label><input type="checkbox"><span>${task}</span></label>`).join('')}
</fieldset>`

const launch=checklist('Launch checklist',[
  'Choose a name and a photo that shows the product.',
  'Write a short description with the price and delivery terms.',
  'Test the phone number or chat link customers will use.',
  'Decide who replies, packs the order and arranges delivery.'
])

const start=opener('Start a business','Bring the idea you have, even if you haven’t chosen a name yet. We’ll agree on what you want to learn and practise taking your first order together.',
  model('start',true),button('start','Talk about my idea')+link('/ventures#founders','Looking for a co-founder?'))+
  '<div class="wrap startup training">'+rows([
    ['Who will buy it?','Imagine you want to make hoodies for students on campus. Ask a few students about the fit, fabric and size of their favourite hoodie. Before buying stock, show them a sample and ask who would like to try it on.'],
    ['Shape the first offer',{
      intro:'Start with one product or service. Add up what it costs to make, pack and deliver one order. Try a price and see what’s left to cover your other expenses.',
      exercise:offer
    }],
    ['Practise running the business',{
      intro:'You run the shop. We play the customer, then review your reply and order notes with you to catch anything you missed.',
      exercise:practice
    }],
    ['Prepare for launch',{intro:'Check each step before inviting customers to order.',exercise:launch},'/services#digital','Set up your digital channels'],
    ['Review the first enquiries','Compare the questions people asked with the information you shared. If customers keep asking about sleeve length, show the measurement beside each size. Check whether the next buyers still need to ask.','/business-consulting','Investigate a recurring problem']
  ])+'</div>'+closing('Discuss my starting point','start',`<p>Tell us your idea, who might buy it and what you’re most unsure about.</p>${button('start')}`)

const customerChecks=questions([
  ['Can people find my offer?', 'Ask a customer where they looked first. Try the same search on a phone. Can you find the product and a way to ask about it?'],
  ['Why do buyers ask but never order?', 'Read the last exchange. What was the buyer comparing? Check whether your reply covered availability, the full cost and how to order.'],
  ['Why are replies late?', 'Check when the message arrived and who saw it. If a colleague had to check stock, who was meant to get back to the buyer?'],
  ['Where is the delivery?', 'Follow one confirmed order from packing to the courier. Who recorded the handover? Could the person answering the buyer find the latest update?']
])

const sizeGuidePlan=`<dl class="action-plan">
  <dt>Problem</dt><dd>Buyers keep asking how long the sleeves are.</dd>
  <dt>Evidence</dt><dd>Buyers say they missed the size guide below the photos.</dd>
  <dt>Change</dt><dd>Show sleeve length beside each size.</dd>
  <dt>Who</dt><dd>The person who updates the catalogue.</dd>
  <dt>Review</dt><dd>At the next order review, count how many buyers still ask about sleeve length.</dd>
</dl>`

const consultingMeeting=button('consulting','Request a meeting')
const consulting=opener('Where is your business getting stuck?','Are replies late, orders falling through or deliveries hard to track? We’ll follow one enquiry with you and choose a change to test.',
  model('consulting',true),consultingMeeting)+
  '<div class="wrap startup consulting">'+rows([
    ['Follow one customer',{
      intro:'Think about the last person who tried to buy from you. Where did they stop, and whose turn was it to act? Choose the question closest to your experience.',
      exercise:customerChecks
    }],
    ['Find the cause','Imagine you sell hoodies. Several buyers ask about sizes, then go quiet. Can they find the measurements? Can your team check stock? Who replies once they know what’s available?'],
    ['Choose the first fix',{
      intro:'Suppose the hoodies are in stock and your team replies promptly. Here’s a sample plan for the clothing shop.',
      exercise:sizeGuidePlan
    }],
    ['Put the change into practice','We can practise answering a size question with you. Your team can add a measurement check before listing each hoodie. If the catalogue makes sizes hard to find, we can help you update the layout.','/services#digital','Explore digital setup'],
    ['Review what changed','Use your own records. Compare the same number of hoodie enquiries before and after the update. How many buyers asked about sleeve length in each group? If the question keeps coming up, ask a buyer to show you where they looked.']
  ])+'</div>'+closing('Discuss a business problem','consulting',`<p>Tell us what you expected, what happened and what you’ve tried. Leave out customer details and private business records.</p>${consultingMeeting}`)

function work(copy){
  return intro('Our work','Browse fictional demos, community work and free projects.',
    `<nav class="jump filters" aria-label="Work categories">${link('#all','All')+link('#demo','Demo')+link('#community','Community')+link('#commercial','Commercial')+link('#open','Free projects')}</nav>`)+
    `<div class="wrap portfolio" id="all" tabindex="-1">
      <section class="sample" id="demo" tabindex="-1">
        <div class="section-head"><div><h2>Fictional demos</h2><p>Explore a salon’s services or browse a grocery catalogue.</p></div>${link('/demos','All demos')}</div>
        <div class="projects">${preview('red-queen')}${preview('sadaikhana')}</div>
      </section>
      <div id="community" tabindex="-1">${display(projects[0],copy,{eager:true})}</div>
      <section id="open" tabindex="-1">
        <h2>Free projects</h2>
        ${display(projects[1],copy,{nested:true})}
        ${display(projects[2],copy,{nested:true})}
      </section>
    </div>
    <dialog id="preview" aria-labelledby="preview-name" data-switcher>
      <h2 id="preview-name"></h2>
      <div class="preview-stage">
        <div id="desktop-view"></div>
        <div id="mobile-view"></div>
      </div>
      <div class="switches" role="group" aria-label="Screen size">
        <button type="button" aria-controls="desktop-view">Desktop</button>
        <button type="button" aria-controls="mobile-view">Mobile</button>
        <form method="dialog"><button>Close</button></form>
      </div>
    </dialog>
    <section class="wrap section sample" id="commercial" tabindex="-1">
      <h2>Commercial work</h2><p>We have no paid client work cleared for publication yet.</p>
      <div class="jump">${link('#community','See community work')}${link('#demo','Explore fictional demos')}</div>
    </section>
    <div class="wrap jump">${link('/pricing','Compare packages')}${link('/ventures','Explore ventures')}</div>`+closing('What would your customers need?','new',`<p>Mention one feature in your meeting request, like choosing a delivery date.</p>${button('new')}`)
}

const gallery=Object.entries(collections).map(([name,ids],i)=>({name,ids,id:['local','creative','technology','commerce'][i]}))
const demos=intro('Website demos','Businesses, results and reviews are fictional. Use sample details only.')+
  `<div class="wrap catalogue">
    <div class="filter" role="search" aria-label="Find a demo" hidden>
      <div class="search">
        <label for="demo-search">Search demos</label><span role="status" id="demo-count"></span>
        <input type="search" id="demo-search" autocomplete="off" placeholder="Try restaurant, travel or design">
      </div>
      <label>Category<select id="demo-category" autocomplete="off"><option value="">All categories</option>${gallery.map(g=>`<option value="${g.id}">${g.name}</option>`).join('')}</select></label>
      <button class="button outline" type="button" id="reset-demos">Reset</button>
    </div>
    <div id="no-demos" hidden>
      <h2>No matching demos</h2>
      <p>Try another keyword or category.</p>
      <button class="link" type="button">Reset filters</button>
    </div>
    <noscript><nav class="jump" aria-label="Demo categories">${gallery.map(g=>link('#'+g.id,g.name)).join('')}</nav></noscript>
    ${gallery.map(g=>`<section class="collection" id="${g.id}" tabindex="-1"><h2>${g.name}</h2>
      <div class="projects">${g.ids.map(id=>preview(id,true)).join('')}</div>
      <a class="link" href="#demo-search" hidden>Back to search</a></section>`).join('')}
    <dialog id="preview" class="demo-view" aria-labelledby="preview-name">
      <h2 id="preview-name"></h2>
      <div class="demo-stage" tabindex="0" role="region" aria-label="Screenshot"></div>
      <div class="switches">
        <button type="button" class="zoom">Zoom in</button>
        <a class="button">View demo</a>
        <form method="dialog"><button>Close</button></form>
      </div>
    </dialog>
  </div>`+closing('Which idea fits your business?','new',`<p>Tell us the demo name and one feature you’d like.</p>${button('new')}`)

function pricing(copy){
  const quote=button()
  return `<section class="wrap pricing price-intro">
      <div>
        <h1>Website packages</h1>
        <p class="lead">${copy('scope')}</p>
        <div class="jump">${quote+link('#packages','Compare packages')+link('#examples','Website examples')}</div>
      </div>
    </section>
    <div class="wrap" id="packages" tabindex="-1">${comparison}
      <div class="conditions"><p>${costs}</p><p>${payment}</p><p>${scope}</p></div>
    </div>
    <div class="wrap opener pricing">
      <div>
        <section>
          <h2>What support do you need?</h2>
          ${questions([
            ['Founder training','Training depends on your stage and what you want to practise, like pricing a product or taking orders.'+link('/start-a-business','Explore founder training')],
            ['Business consulting','The cost depends on the problem. We might review one missed enquiry or your entire order process.'+link('/business-consulting','Explore consulting')],
            ['Digital setup','We look at your channels, the content you have, which tools need to connect and who can grant account access.'+link('/services#digital','Explore digital setup')]
          ])}
        </section>
      </div>
      ${model('plan')}
    </div>
    <section class="wrap scope" id="examples" tabindex="-1">
      <div class="section-head"><h2>Website examples</h2></div>
      <div class="scope-examples" data-switcher>
        <div class="switches" role="group" aria-label="Project type" hidden>
          <button type="button" aria-pressed="true" aria-controls="service-site">Service website</button>
          <button type="button" aria-pressed="false" aria-controls="catalogue-site">Product catalogue</button>
          <button type="button" aria-pressed="false" aria-controls="improve-site">Existing website</button>
        </div>
        <article id="service-site">
          <div><h3>How do customers request a quote?</h3>
            <p>Each service may need its own examples and different questions on the quote form.</p>
            ${link('/tools?goal=0&amp;goal=2','Plan a service website')}</div>
          ${model('address')}
        </article>
        <article id="catalogue-site">
          <div><h3>What can a buyer choose?</h3>
            <p>Sizes, colours and product photos shape the catalogue. Who will update it when stock changes?</p>
            ${link('/tools?goal=1&amp;goal=5','Plan a catalogue')}</div>
          ${model('catalogue')}
        </article>
        <article id="improve-site">
          <div><h3>Where did a customer get stuck?</h3>
            <p>Share the affected page and what the customer tried to do, such as sending a booking request.</p>
            ${link('/contact?topic=existing','Discuss an improvement')}</div>
          ${model('connect')}
        </article>
      </div>
    </section>
    <div class="wrap">${rows([
      ['Your materials','Tell us which photos, descriptions and brand files are ready. When we talk, let us know who approves changes.','/tools','Try the website planner'],
      ['Domain and hosting','Register both in your name and pay the providers directly. These costs are separate from building your website.'],
      ['After launch','Choose individual updates or monthly support.'+link('/services#care','Compare website care')]
    ])}</div>`+closing('What goes in writing?','',`
      <p>${review}</p>
      ${quote}<div class="jump">${link('/terms','Terms')+link('/faq','FAQ')}</div>`)
}

function partners(copy){
  return `<div class="wrap partnership">
    <section class="duet"><h1>Partner with Shafol</h1>
      <div><p class="lead">${copy('team')}</p>
      </div>
    </section>
    <form class="split" action="/contact" hidden>
      <input type="hidden" name="topic" value="partner">
      <div class="split-head"><h2>Who leads each task?</h2><button type="reset">Reset</button></div>
      <div class="routing">
        <div class="sources" aria-hidden="true"><span>Your team<b></b></span><span>Shafol<b></b></span></div>
        <svg viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true"></svg>
        <div>${['Visual design','Website build','Enquiry form','Customer replies'].map((task,i)=>`
          <div class="assignment" role="group" aria-label="${task}"><strong>${task}</strong>
            <div>${['Your team','Shafol'].map((name,j)=>`<label><input type="radio" name="role${i}" value="${j}" ${Number(i===1||i===2)===j?'checked':''}><span>${name}</span></label>`).join('')}</div>
          </div>`).join('')}</div>
      </div>
      <div class="split-foot"><p aria-live="polite" aria-atomic="true"><span></span><span></span></p>
        <button class="button">Review draft</button></div>
    </form>
    <div class="jump">${link('/services','Need a service?')}${link('/work','See our work')}</div>
    <section class="terms-duet"><h2>Working together</h2>${questions([
      ['How could it work?', 'Imagine a walking tour. Your designers choose the layout and photos. Shafol builds the website and connects the form so visitors can ask your guides about dates without searching for a phone number.'],
      ['What should I share?', 'Tell us what your team does best, share a non-confidential example of your work and name a contact person.'],
      ['Who takes the lead?', 'Before work starts, both teams agree on responsibilities, approvals, fees and confidentiality. We also agree on files, access and support after handover.'],
      ['Who answers the customer?', 'We name one contact for questions and tell customers which business handles each part. Before they decide, we explain how either team’s involvement affects their options and who will see their information.']
    ])}</section>
    </div>
    <section class="closing partner-meeting"><div class="wrap">
      <div><h2>Discuss a partnership</h2>${link('/ventures#founders','Looking for a co-founder?')}</div>
      ${model('bridge')}${button('partner')}
    </div></section>`
}

function community(copy){
  const society=projects[0]
  const meeting=button('community','Request a meeting')
  const preview=`<a class="society-view" href="/work#${society.id}">
    <img src="/media/${society.id}.webp" width="1440" height="900" alt="${society.name} homepage" fetchpriority="high">
    <span class="link">View ${society.name} in our work</span>
  </a>`
  return opener('Community and social responsibility',copy('community'),preview,meeting)+
    `<div class="wrap startup community">${rows([
      [society.title,`Shafol built the website. A student committee runs the society. ${copy(society.id)}`,society.url,society.action],
      ['How a community project works',{
        intro:'Which steps has your group taken?<span class="step-count" hidden><progress aria-hidden="true"></progress><output></output></span>',
        exercise:checklist('Community project checklist',[
          'Ask members what they need.',
          'Approve the content as a group.',
          'Agree on support with Shafol.',
          'Choose a site editor.'
        ])
      }],
      ['Continuity and costs',{
        intro:'Plan for a change of committee.',
        exercise:questions([
          ['Who posts updates?','Your editor keeps events and resources current. We discuss ongoing support with each group based on our capacity.'],
          ['Who owns the accounts?','Keep domain and hosting accounts in your organisation’s name. Pass access and renewal dates to the next committee.'],
          ['What might it cost?','We review domain and hosting costs with each group and agree who pays for setup and renewals.']
        ])
      }]
    ])}</div>`+closing('Discuss a community project','community',`<p>Tell us about your group, who it serves and where you need help. We review each request.</p>${meeting}`)
}

function about(copy){
  const street=[
    ['address','Where’s the shop?','A map pin and opening hours help shoppers plan a visit.','Business profiles'],
    ['catalogue','What do they sell?','Product photos let shoppers compare items before a trip.','Product pages'],
    ['connect','Can I order ahead?','A WhatsApp link lets shoppers ask the seller directly.','Customer enquiries']
  ]
  const paths=[
    ['Business','start','Start or improve a business','Test a new idea or solve a problem in a business you run.','/start-a-business','Founder training','/business-consulting','Business consulting'],
    ['Digital','catalogue','Reach customers online','Connect your website, business profiles and WhatsApp.','/services#digital','Digital services','/work','Explore our work'],
    ['Partnerships','bridge','Build a venture or team up','Start a business together or bring Shafol into a client project.','/ventures#founders','Build a venture','/partners','B2B partnerships'],
    ['Community','connect','Support a community','Give members one place to find events and learning resources.','/community','Community work','/contact?topic=community','Discuss a project']
  ]
  return intro('About Shafol',copy('about'))+
    `<div class="wrap market" data-switcher>
     <figure>
      <div class="street">
        <img src="/media/tangail.webp" width="1920" height="820" alt="Illustration of a shop opening beside a busy street in Tangail, Bangladesh" fetchpriority="high">
        <div class="switches" role="group" aria-label="Explore a shopper’s questions" hidden>
          ${street.map(([id,q])=>`<button type="button" aria-label="${q}" aria-controls="shop-${id}">${icon(id==='catalogue'?'products':id)}<span>${q}</span></button>`).join('')}
        </div>
      </div>
      <figcaption>Illustration of a morning in Tangail, Bangladesh.</figcaption>
     </figure>
      <div class="street-answer" aria-live="polite" aria-atomic="true">
        ${street.map(([id,q,text,label])=>`<div id="shop-${id}"><p><strong>${q}</strong> ${text}</p>${link('/services#'+id,label)}</div>`).join('')}
      </div>
    </div>
    <section class="wrap today"><h2>Shafol today</h2><div>
      <p>We bring websites, business profiles, content and WhatsApp together. We also train founders, advise business owners and list businesses by sector.</p>
      <div class="jump">${link('/services','Services')}${link('/ventures','Business directory')}${link('/work','Our work')}</div></div>
    </section>
    <section class="wrap founder">
      <img loading="lazy" src="/media/founder.webp" alt="Md. Nazmul Hasan Bhuiyan" width="660" height="660">
      <div><h2>Md. Nazmul Hasan Bhuiyan</h2>
        <p class="kind">Founder of Shafol</p>
        <p>Nazmul started Shafol in Tangail to help local businesses show customers what they offer and how to reach them online.</p>
      </div>
    </section>
    <section class="wrap ways" data-switcher>
      <h2>Work with us</h2>
      <div class="switches" role="group" aria-label="Ways to work with Shafol" hidden>
        ${paths.map(([label,id])=>`<button type="button" aria-controls="way-${id}">${label}</button>`).join('')}
      </div>
      <div aria-live="polite" aria-atomic="true">${paths.map(([,id,title,text,url,label,other,action])=>`
        <article id="way-${id}">${model(id)}<div><h3>${title}</h3><p>${text}</p><div class="jump">${link(url,label)}${link(other,action)}</div></div></article>`).join('')}</div>
    </section>`+closing()
}

const faqTopics=[
  ['getting-started','Getting started','idea',[
    firstQuestions[0],
    ['What if I already have a business?','Bring a problem you see often, like missed enquiries or late deliveries. <a href="/business-consulting">Business consulting</a> can help you trace where it starts.']
  ]],
  ['digital-setup','Digital setup','catalogue',[
    ['Can we start with one page?','Yes. One page can explain your offer, answer common questions and collect enquiries. <a href="/tools">Plan your website</a>.'],
    ['What should I bring to a first meeting?','Bring a short description of your business, common customer questions and any website or profile links. A rough idea is enough.']
  ]],
  ['cost-and-timing','Cost and timing','clock',[
    firstQuestions[1],
    ['When do I pay?',payment+' '+costs],
    ['How do I review the work?',review],
    ['How long will it take?','The schedule depends on the scope, when your material is ready and who approves it. We agree on timing before work starts.']
  ]],
  ['ownership','Ownership and updates','key',[
    ['Who owns the domain?','You do. Keep the domain and hosting accounts in your name and pay the providers directly. We can help you choose a setup.'],
    ['Who updates the site?','We agree on access and instructions at handover. Your team can handle updates, or we can discuss ongoing support separately.']
  ]],
  ['collaboration','Working together','people',[
    ['Can I approach Shafol as a founder?','Yes. Tell us about the product, who needs it and what you can contribute. <a href="/ventures#founders">Explore co-founding</a>.'],
    ['Can our teams work on a client project?','Yes. Share your expertise and the part you want Shafol to handle. <a href="/partners">Plan a B2B partnership</a>.'],
    ['Where should a community organiser start?','Tell us who your group serves and what members need to find online. <a href="/community">Explore community work</a>.']
  ]],
  ['meetings','Meetings','connect',[
    ['Does requesting a meeting confirm my booking?','No. The form sends a request. Your meeting is booked once we agree on a time and how to meet.'],
    ['Can I ask a question without a meeting?','Yes. Choose “Ask a question” on the Contact page. You can skip the meeting details.']
  ]]
]
const plain=text=>text.replace(/<[^>]+>/g,'')
const schema={'@context':'https://schema.org','@type':'FAQPage',
  mainEntity:faqTopics.flatMap(group=>group[3].map(([name,text])=>({
    '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:plain(text)}
  })))}
const faq=`<div class="wrap faq">
  <div class="faq-hero">
    <h1>Frequently asked questions</h1>${model('answers',true)}
    <div class="find-answer" role="search" hidden>
      ${icon('search')}
      <input type="search" id="faq-search" aria-label="Search questions and answers" placeholder="Search questions and answers" autocomplete="off">
      <button type="button" hidden>Clear</button>
    </div>
  </div>
  <div class="faq-body">
    <nav aria-label="Question topics" id="topics">${faqTopics.map(([id,name,symbol])=>
      `<a href="#${id}">${icon(symbol)}${name}</a>`).join('')}
      <a href="#all-questions" hidden>${icon('list')}All questions</a>
    </nav>
    <div class="answers" id="all-questions" tabindex="-1">
      <div role="status"></div>
      ${faqTopics.map(([id,name,,items])=>
        `<section id="${id}" tabindex="-1"><h2>${name}</h2>${questions(items)}</section>`).join('')}
      <p id="faq-empty" hidden>Try “website”, “quote” or “meeting”.</p>
    </div>
  </div>
</div>`+closing('Still have a question?','',go('/contact?topic=other&amp;intent=question','Ask a question','primary'))

export const publicNotice='When the form is unavailable, you can edit a draft here. WhatsApp opens with a greeting. You choose what to copy and send.'
export const previewNotice='This test form saves your name, phone or email, optional business name, topic, request type, preferred time, WhatsApp permission, message and submission time on this computer. Use sample details only. No one receives a notification.'
const privacy=article('Privacy','How we use your details','What happens when you ask a question or request a meeting.','letter',[
  ['What you share',publicNotice],
  ['How requests are handled','We use your message to answer you or arrange a meeting. The test form stores a duplicate check based on the request and date. It counts attempts using a code derived from the network address and records when the limit resets.'],
  ['Who can see a request?','Only Nazmul can review requests in the private dashboard. Closed requests stay on file indefinitely unless he expressly approves removal. There is no automatic deletion or scheduled review.'],
  ['Contact permission','Submitting lets us respond to your question or arrange a meeting. WhatsApp permission is optional. A web form does not start a chat.'],
  ['WhatsApp and other sites','Form entries stay out of WhatsApp unless you copy them. WhatsApp and linked projects have their own privacy practices. Shafol’s public pages use no analytics scripts or tracking cookies.']
],['Questions and corrections','Ask about a message or tell us what needs correcting. Leave private documents out.'],'Ask about your details')
const terms=article('Terms','Using this website','How to use the examples, project work and contact options on Shafol.','agreement',[
  ['Packages and payment',priceSummary+'. '+costs+' '+payment],
  ['Written scope and handover',scope+' '+review+' Ongoing maintenance needs a separate agreement.'],
  ['Demos and examples','The businesses, orders, figures and reviews in our demos are fictional. Use sample details only.'],
  ['Projects and credit','Project links take you to other websites. Ask the relevant owner before reusing designs, photos, code or writing.'],
  ['Enquiries and agreements','A request starts a conversation. We agree on scope, fees, timing, ownership and support in a separate proposal. <a href="/pricing">See how pricing works</a>.']
],['Questions about these terms','Tell us which example, project or proposal you mean.'],'Ask a question')
const accessibility=article('Accessibility','Using Shafol comfortably','Move around with your keyboard, enlarge the text or pause motion.','reading',[
  ['Keyboard navigation','Press Tab to reach “Skip to content” and Enter to follow it. Tab moves forward and Shift + Tab goes back. Use Escape to close the mobile menu, or press its Menu button again.'],
  ['Reading and zoom','Use your browser’s zoom controls or pinch to enlarge the page. On a computer, press Ctrl and + to zoom in, or Command and + on a Mac.'],
  ['Reduce motion','Turn on reduced motion on your device to limit transitions and smooth scrolling.']
],['Report an issue','Tell us the page and what you tried to do. Your device or browser is optional. If the form gets in the way, use WhatsApp.'],'Report an issue')
const sitemap=`<div class="wrap map-list">
  <div class="faq-hero">
    <h1>Site map</h1>${model('atlas',true)}
    <div class="find-answer" role="search" hidden>
      ${icon('search')}<input type="search" id="page-search" aria-label="Find a page" placeholder="Find a page" autocomplete="off">
      <button type="button" hidden>Clear</button>
    </div>
  </div>
  <p role="status"></p>
  ${link('/','Home')}
  ${Object.entries(siteGroups).map(([name,items])=>
    `<section><h2>${name}</h2><nav aria-label="Site map, ${name}">${Object.entries(items).map(([slug,label])=>
      slug==='sitemap'?'<span aria-current="page">Site map (current page)</span>':link('/'+slug,label)).join('')}</nav></section>`).join('')}
</div>`

export function pagesFor({copy:changes={},featured='els'}={}){
  const copy=key=>escapeText(changes[key]??editable[key].text)
  return {
    index:page('Your Digital Business Solution','Start a business, solve problems with orders and enquiries, or connect your website, business profiles and WhatsApp with Shafol.',home(copy,featured)),
    services:page('Services','Compare Shafol websites, branding, business profiles, online ordering and website care. See examples and estimate your setup cost.',servicePage(copy)),
    'start-a-business':page('Start a business','Learn to test a business idea, plan your first offer and practise fulfilling an order with Shafol.',start),
    'business-consulting':page('Business consulting','Trace missed enquiries, delayed replies and delivery problems with Shafol. Choose one change and check what improves.',consulting),
    work:page('Our work','Explore the ELS MBSTU community website, Unseen Japan travel project, OmniMorph image converter and website demos.',work(copy)),
    demos:page('Website demos','Explore fictional websites for local businesses, creative tools, technology, commerce and travel.',demos),
    pricing:page('Pricing and quotes','Compare Essential, Professional and Custom website packages, payment terms and separate domain and hosting costs.',pricing(copy)),
    ventures:page('Businesses and ventures','Meet Jazura, TeaVerse, Shilpo BD, Haate Gora and Wovriko. Learn how Shafol works with founders to build a business together.',venturePage(copy)),
    partners:page('B2B partnerships','Work with Shafol on a client website, a product page or an enquiry process for a shared project.',partners(copy)),
    community:page('Community and CSR','See how Shafol supported the English Language Society of MBSTU and plan a community project for your group.',community(copy)),
    about:page('About Shafol','Meet founder Md. Nazmul Hasan Bhuiyan and explore Shafol’s digital services, ventures and community work in Tangail, Bangladesh.',about(copy)),
    faq:{schema,...page('Frequently asked questions','Answers about starting a website, pricing, domain names, hosting, ventures and meetings.',faq)},
    tools:page('Project planner','Choose the tasks your website needs to support and prepare an editable enquiry.',planner),
    enquiry:page('Book a meeting','Request a meeting with Shafol and suggest a time. We agree on the time with you before booking.',enquiry),
    contact:page('Contact Shafol','Ask a question or request a meeting about your business, website, partnership or community project.',contact),
    privacy,terms,accessibility,sitemap:page('Site map','Find all Shafol pages, including services, ventures, community projects, demos and ways to get in touch.',sitemap),
    404:page('Page unavailable','This address could not be found.',opener('Page not found','The address may have changed. Visit the homepage or choose a page from the site map.',model('address',true),go('/','Back to Shafol','primary')+link('/sitemap','View site map')))
  }
}
export const pages=pagesFor()
