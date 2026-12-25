import {link,button,tagline,intro,rows,questions,closing,preview,communityFeature} from './components.mjs'
import {collections} from './portfolio.mjs'
import {contact,planner} from './contact.mjs'

const page = (title,description,content) => ({title,description,content})
const standard = (title,heading,description,items,end=closing()) =>
  page(title,description,intro(heading,description)+'<div class="wrap">'+rows(items)+'</div>'+end)

const services = [
  ['Business websites','Give people a clear view of what you do. We plan the pages, write the copy with you and build a site that works on phones and desktops.','/contact?topic=new','Discuss a new website'],
  ['Online catalogues','Show what’s available with product photos, details and an easy way to ask about a specific item.','/demos#local','Explore business demos'],
  ['Search and profiles','Connect your site to your social profiles, location and business listings so visitors can recognise you wherever they start.','/contact?topic=profiles','Discuss your profiles'],
  ['Bookings and enquiries','Let a visitor request a time, send a brief or start a WhatsApp conversation. We work out where each message needs to go.','/tools','Plan a visitor journey'],
  ['Website improvements','If you already have a site, we can review its content, navigation, speed and forms. Then we can agree on which problems to fix first.','/contact?topic=existing','Discuss your existing site']
]

const faq = [
  ['What is a digital home?','It’s the place you send people when they ask what you do. Your website brings your work, contact options, location and other business profiles together under one address.'],
  ['Can we start with just one page?','Yes. If the most important thing is to explain a service and let people call or enquire, a single page can do that. More pages make sense when visitors need to compare options.'],
  ['What should I bring to a first meeting?','Bring a description of your business, a few questions customers often ask and any public links you already use. A rough idea is enough to start.'],
  ['How are price and timing decided?','They depend on the content, features and outside services involved. We discuss scope and responsibilities with you before proposing a price and schedule.'],
  ['Can I approach Shafol as a founder?','Yes. A venture starts with a discussion about the customer, the product and what each party would contribute. A proposal alone creates no partnership.'],
  ['Does the form reserve a meeting?','It sends a request. We still need to agree on the time and how to meet. You can also send a question without asking for a meeting.']
]

const home = `<section class="hero">
  <div class="wrap hero-copy">
    <h1>A digital home <span>for your business.</span></h1>
    ${tagline}
    <p class="lead">We build websites that bring your work, business profiles and enquiries together in one place.</p>
    ${button()}
  </div>
  <div class="scene" aria-hidden="true"></div>
</section>
<section class="wrap section">
  <div class="section-head"><h2>What your website can do</h2>${link('/services','All services')}</div>
  <div class="columns">
    <div><h3>Show what you offer</h3><p>Give people the details they ask for most, from a service description to a product catalogue.</p></div>
    <div><h3>Help people find you</h3><p>Bring your location, opening hours and social profiles together so visitors know where to go.</p></div>
    <div><h3>Start a conversation</h3><p>Make the next step easy with a booking request, a short enquiry or a direct link to WhatsApp.</p></div>
  </div>
</section>
<section class="tint section">
  <div class="wrap"><div class="section-head"><h2>Website demos</h2>${link('/work','Explore our work')}</div>
    <div class="projects">${['kacchi-dine','mamun-motors','orbit'].map(preview).join('')}</div>
  </div>
</section>
<section class="wrap section">
  <div class="section-head"><h2>Other ways to work with us</h2></div>
  <div class="columns">
    <div><h3>For founders</h3><p>Have an idea you want to build with a long-term partner?</p>${link('/ventures','Shafol Ventures')}</div>
    <div><h3>For businesses</h3><p>Looking for a team to contribute to a shared project?</p>${link('/partners','B2B partnerships')}</div>
    <div><h3>For communities</h3><p>Need a home for a society, its members and its events?</p>${link('/community','Community work')}</div>
  </div>
</section>${closing()}`

const work = intro('Our work','Explore a university society’s website, free projects and demos for businesses and digital products.',
  `<nav class="jump" aria-label="Work categories">${link('#community','Community')}${link('#open','Free projects')}${link('/demos','Website demos')}${link('/ventures','Ventures')}</nav>`)+
  `<div class="wrap">${communityFeature}${link('/community','More about community work')}</div>
  <section id="open" class="wrap section">
    <div class="section-head"><h2>Free projects</h2></div>
    ${rows([
      ['Unseen Japan','A travel project for people who enjoy exploring Japan, one place at a time.','https://unseen-japan.vercel.app/','Explore Japan'],
      ['OmniMorph','A free file converter for everyday format changes.','https://omnimorph.vercel.app/','Visit OmniMorph']
    ])}
  </section>
  <section class="tint section"><div class="wrap">
    <div class="section-head"><h2>Website demos</h2>${link('/demos','Browse all demos')}</div>
    <p class="explain">These are fictional businesses and products created to show how their websites could work.</p>
    <div class="projects">${['fizzhouse','sugandha','kinetiq'].map(preview).join('')}</div>
  </div></section>`+closing()

const gallery = Object.entries(collections).map(([name,ids],i)=>({name,ids,id:['local','creative','technology','commerce'][i]}))
const demos = intro('Website demos','Choose a concept to open its live demo. The businesses, products and example figures inside are fictional. Please use sample information only.',
  `<nav class="jump" aria-label="Demo categories">${gallery.map(g=>link('#'+g.id,g.name)).join('')}</nav>`)+
  gallery.map(g=>`<section class="wrap collection" id="${g.id}"><h2>${g.name}</h2><div class="projects">${g.ids.map(preview).join('')}</div></section>`).join('')+
  closing('Which idea fits your business?','new')

export const pages = {
  index:page('Websites for businesses','Shafol builds websites that bring your services, products, business profiles and customer enquiries together.',home),
  work:page('Our work','See Shafol’s community work, free projects and website demos.',work),
  demos:page('Website demos','Explore fictional websites for local businesses, creative tools, technology, commerce and travel.',demos),
  services:standard('Services','Websites and digital services','Start with what your customers need to do. We’ll shape the pages, content and tools around that task.',services,closing('Tell us about your business.')),
  pricing:standard('Pricing','What shapes the price?','A service page with a contact form takes different work from a catalogue with hundreds of products. We’ll discuss your priorities before quoting.',[
    ['Pages and content','Which services or products need their own pages? Tell us what photos, writing and brand materials you have and where you need help.'],
    ['Features','A simple enquiry, a calendar and a checkout each involve different steps. List the ones a visitor needs on day one.','/tools','Make a project brief'],
    ['Running costs','Domain names, hosting, outside tools and ongoing updates can have separate costs. We’ll identify what needs review before you commit.'],
    ['A written scope','The proposal should set out the work, responsibilities, price, payment terms and timing for your review.']
  ],closing('Let’s discuss the scope.')),
  ventures:standard('Ventures','Shafol Ventures','For founders who want to build a business together, including those who cannot pay for a website upfront.',[
    ['Building together','Tell us who the product serves, what you’ve learned and what you can contribute. We’ll explore whether Shafol can contribute digital work as a co-founder.'],
    ['Roles and ownership','A venture requires a separate written agreement on responsibilities, ownership, costs and decisions. An introduction makes no commitment to fund or join a business.'],
    ['Jazura','Jazura is a custom denim footwear venture. Shafol is a founding partner alongside Jazura’s individual founders.','https://jazura.vercel.app/','Visit Jazura']
  ],closing('What are you working on?','venture')),
  partners:standard('B2B partnerships','Working with your team','If you’re looking for a digital team for a shared business project, start by telling us where you need support.',[
    ['Your role','Tell us what you already provide, who the project serves and who manages the customer relationship.'],
    ['Our contribution','We can discuss website planning, design, development or a specific part of the enquiry process.'],
    ['Before work begins','We’ll need agreement on responsibilities, access, handover, confidentiality and commercial terms.']
  ],closing('Discuss a partnership.','partner')),
  community:page('Community','Community websites for societies and organisations, including ELS MBSTU.',
    intro('Community websites','Give members a place to find events, meet the people involved and follow the work of a society or organisation.')+
    `<div class="wrap">${communityFeature}
    ${rows([['Propose a project','Tell us about your group, who can approve the content and who will keep the website up to date. We review each proposal individually.']])}</div>`+
    closing('Tell us about your community.','community')),
  about:standard('About','About Shafol','Founded by Md. Nazmul Hasan Bhuiyan in Tangail, Bangladesh, Shafol builds digital homes for businesses.',[
    ['Why a digital home?','A phone number in one post, product photos in another, opening hours in a message. A website gives customers one dependable address for all of it.','/services','Explore our services'],
    ['How we work','We start with a customer’s question. We organise the answer into pages, build the journey around it and check that people can reach you from a phone or a computer.','/work','Explore our work'],
    ['Beyond client work','We also explore ventures with founders, collaborate with other businesses and build projects for communities.','/ventures','Shafol Ventures']
  ]),
  faq:page('Frequently asked questions','Answers about starting a website, scope, costs, ventures and meetings.',
    intro('Frequently asked questions','Planning a website or considering a partnership? Start here.')+
    `<div class="wrap">${questions(faq)}</div>`+closing('Still have a question?','other')),
  tools:page('Project planner','Choose the tasks your website needs to support and prepare an editable enquiry.',
    intro('Plan your website','Start a short project brief by choosing the tasks that matter to your customers.')+planner),
  contact:page('Book a meeting','Ask Shafol a question or request a meeting about a website, venture, partnership or community project.',contact),
  privacy:standard('Privacy','How we use your details','This page covers the information you share through Shafol’s meeting and enquiry form.',[
    ['What we collect','When you submit the form, we store your name, contact details, topic and message, along with any organisation name you provide and the time of your request.'],
    ['Why we use it','We use your details to respond and arrange a conversation. We check for duplicate requests and limit repeated submissions. The form does not sign you up for marketing.'],
    ['Other sites','Demos and projects may take you to other websites. Their own privacy practices apply when you visit them.'],
    ['Questions and changes','Use the contact form to ask about your details or request a correction or removal. Please avoid including confidential information.','/contact?topic=other','Contact Shafol']
  ],''),
  terms:standard('Terms','Using this website','These notes explain how to interpret the work, demos and project information on this site.',[
    ['Demos and examples','Demo sites illustrate design and functionality. Any sample figures, orders or testimonials within them are fictional. Do not enter real payment or sensitive information.'],
    ['Project agreements','Requests and meetings are exploratory. Any price, delivery schedule, ownership arrangement or partnership needs separate agreement.'],
    ['Projects and credit','Linked work can include contributions from other people and organisations. Contact the relevant owner before reusing their work.','/contact?topic=other','Ask about a project']
  ],''),
  404:page('Page unavailable','This page could not be found.',intro('Page not found','The address may have changed.',link('/','Back to the homepage')))
}
