// Business facts, ownership labels and approved destinations stay separate from editable copy.
export const ventures=[
  {id:'jazura',name:'Jazura',sector:'Custom footwear',state:'Shafol is a founding partner',
    url:'https://jazura.vercel.app/',action:'Visit Jazura',logo:[1536,1024],
    status:'Catalogue online',fact:'Shafol is a founding partner alongside Jazura’s seven individual founders.',
    text:'Jazura turns denim from old jeans into custom flip-flop straps. Explore the different colours and finishes in its design catalogue.'},
  {id:'shilpo',name:'Shilpo BD',sector:'Handmade crafts',state:'Nazmul and two friends · Paused',logo:[1544,976],
    status:'Paused',fact:'Nazmul started Shilpo BD with two friends. A transfer to Shafol remains unconfirmed.',
    text:'Their aim was to connect craftspeople in Tangail with customers and share the stories behind their work.'},
  {id:'teaverse',name:'TeaVerse',sector:'Tea and food',state:'Nazmul and partners · Inactive',logo:[960,560],
    status:'Inactive since 2023',fact:'Shafol’s founder, Nazmul, ran TeaVerse with partners.',
    text:'TeaVerse opened in Cumilla in 2022 as a place to meet over tea and food. There is no confirmed reopening date.'}
]
export const projects=[
  {id:'els',name:'ELS MBSTU',title:'English Language Society of MBSTU',kind:'Community website',
    url:'https://elsmbstu.qzz.io/',action:'Visit ELS MBSTU',
    text:'A home for a university society. Students can find the next event, meet their committee and practise English between sessions.'},
  {id:'japan',name:'Unseen Japan',kind:'Free travel project',
    url:'https://unseen-japan.vercel.app/',action:'Explore Unseen Japan',
    text:'A travel project born out of curiosity. Start with a prefecture, explore places on the map and put together a trip through Japan.'},
  {id:'omni',name:'OmniMorph',kind:'Free image tool',
    url:'https://omnimorph.vercel.app/',action:'Open OmniMorph',
    text:'Convert PNG, JPEG and WebP images in your browser. The conversion runs on your device, so your files stay with you.'}
]

export const journeys=[
  {id:'address',label:'Help people find you',title:'Business profiles and content',
    example:'Someone searches Google for handmade pottery in Tangail. Your shop profile leads them to your website.',
    text:'Choose the channels your customers use. That could be a Facebook page, a LinkedIn page or a Google Business Profile.'},
  {id:'catalogue',label:'Show what you offer',title:'Websites and catalogues',
    example:'They open the page for a blue vase, check its height and compare it with the other colours.',
    text:'Turn the questions you hear every day into useful pages. Let visitors compare services or look through products on their phones.'},
  {id:'connect',label:'Make it easy to get in touch',title:'WhatsApp, bookings and automation',
    example:'They tap WhatsApp on the product page and ask, “Can I pick up the blue vase on Friday?”',
    text:'Our WhatsApp link opens a draft you can edit before sending. For bookings, a form can send preferred times to your team for confirmation.'}
]

const edit=(key,label,text,path,max=240)=>({key,label,text,path,max})
export const fields={
  pages:[
    edit('intro','Homepage introduction','We help you start a business, solve problems as you grow and reach customers online.','/',128),
    edit('about','About Shafol','Shafol began in Tangail, Bangladesh. We build websites and connect the places where customers find, compare and contact a business.','/about'),
    edit('scope','Pricing introduction','We quote for the work your business needs. Start with what visitors should be able to do and what you already have.','/pricing'),
    edit('team','B2B introduction','Bring Shafol into a client project when your team needs help planning a website, building it or connecting its enquiry forms.','/partners'),
    edit('community','Community introduction','Give people a place to find your next event, meet the organisers and see what your group has done.','/community'),
    edit('venture','Businesses introduction','Shafol helped start Jazura, a custom footwear brand. Our founder, Nazmul, also worked with partners in food and handmade crafts.','/ventures')
  ],
  services:journeys.map(j=>edit(j.id,j.title,j.text,'/services#'+j.id)),
  ventures:ventures.map(v=>edit(v.id,v.name,v.text,'/ventures#'+v.id)),
  projects:projects.map(p=>edit(p.id,p.name,p.text,'/work#'+p.id))
}
export const editable=Object.fromEntries(Object.values(fields).flat().map(f=>[f.key,f]))
