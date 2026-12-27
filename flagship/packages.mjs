// Shared with the local service sheet. Prices are in taka.
export const packages = [
  ['Essential', 'Tk 9,999', 'Introduce your business', 'Choose up to 5 pages to show your work, explain your services and help people contact you.'],
  ['Professional', 'Tk 14,999', 'Help people find you', 'All Essential features, up to 7 pages and setup of your Facebook Page and Google Business Profile.'],
  ['Custom', 'Tk 24,999', 'Handle a specific task', 'Everything in Professional plus one task, such as taking orders or booking requests. For a catalogue, we add up to 50 products at launch.']
]
export const costs='You pay for the domain and hosting separately in your own name. Setup help is included.'
export const payment='Pay 50% before work starts and 50% after you review and approve the completed work, before publication and handover.'
export const scope='We agree in writing on the pages, products, revisions, exclusions and schedule before work starts.'
export const review='You provide approved photos, business details and an authorised reviewer. Check the preview on your phone, try the agreed tasks and send changes together. We record final approval, issue a receipt for each payment and hand over access and instructions after payment.'
export const priceLine=packages.map(([name,price])=>name+' '+price).join(' · ')
export const priceSummary=packages.map(([name,price])=>name==='Professional'?'<strong>'+name+' '+price+'</strong>':name+' '+price).join(' · ')
export const comparison='<div class="packages">'+packages.map(([name,price,title,detail])=>
  '<section class="'+(name==='Professional'?'featured':'standard')+'"><h2>'+name+'</h2><div><strong>'+title+'</strong><p>'+detail+'</p></div><b>'+price+'</b></section>'
).join('')+'</div>'
