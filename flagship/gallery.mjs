// The same entry supplies the real link, preview pair and optional brand strip.
// Centre x/y and width/height as percentages of the two approved homepage captures.
const highlights={
  els:['Apply now','Students can apply as soon as they see what the society offers. The button sits beside the introduction.',[43.75,74.78,12.5,6.44],[50,69.79,46.15,6.87]],
  jazura:['Shop Flip-Flops','The button names the footwear in the photo. On a phone, it fills the width below the design.',[10.56,83.17,13.06,5.22],[50,64.81,90.77,5.45]],
  shilpo:['Tangail saree','A sample search pairs a district with its craft. Buyers can explore a local speciality without typing.',[11.39,79.33,8.61,4],[23.33,60.9,30.26,5.21]],
  alpona:['See Services','The salon gives visitors a way to compare services before they commit to a booking.',[33.16,80.44,10.35,5.56],[24.49,75.71,38.21,6.16]],
  calendar:['Search holiday','Search by name sits above the calendar. Students can look up a holiday even when they forget the date.',[38.89,27.78,63.89,5.33],[50,37.2,93.85,5.69]],
  fizzhouse:['Build Your 6-Pack','The demo takes shoppers straight from a featured flavour to building their own mix.',[57.29,75.11,12.22,5.33],[50,73.7,45.13,5.69]],
  wovriko:['Explore Collection','Shoppers can browse the designs before choosing whether to pre-order a hoodie.',[56.53,52.44,14.72,4.44],[50,60.49,54.36,4.86]],
  teaverse:['See the menu','A featured cup of tea leads straight to the full menu. On a phone the action fills one line.',[11.32,72.33,11.53,6.22],[50,41.17,90.77,6.04]],
  japan:['Open the map','The map gives travellers a starting point even if they don’t know a place name yet.',[14.38,91,10.42,5.56],[24.87,83.23,38.46,5.57]]
}
export const gallery = [
  ['els','English Language Society of MBSTU','Community website','elsmbstu.qzz.io',
    'Students can find a session, browse event posters and practise English between classes.'],
  ['jazura','Jazura','Footwear catalogue','jazura.vercel.app',
    'Shoppers can compare footwear made from reused denim and browse designs by category.',1],
  ['shilpo','Shilpo BD','Craft directory','shilpo-bd.vercel.app',
    'Choose a district to discover the work of local makers, from woven textiles to pottery.',3],
  ['alpona','Alpona Beauty Parlour','Salon demo','red-queen-demo-eight.vercel.app',
    'This demo introduces a Tangail salon and keeps its booking options within reach on a phone.'],
  ['calendar','MBSTU Digital Calendar','Student planner','bangladesh-holidays-2027.vercel.app',
    'Pick a date, check the holiday calendar and add a personal event or note.'],
  ['fizzhouse','FizzHouse','Beverage demo','fizzhouse-demo.netlify.app',
    'Explore the Ember flavour and see how a shopper could build a mixed six-pack.'],
  ['wovriko','Wovriko','Apparel collection','wovriko.vercel.app',
    'The winter collection puts the artwork, colour choices and available sizes together.',4],
  ['teaverse','TeaVerse','Tea archive','teaverse-website.vercel.app',
    'Browse the original tea menu, from a clay cup of tandoori cha to creamy malai cha.',2],
  ['japan','Unseen Japan','Travel guide','unseen-japan.vercel.app',
    'Find a place on the map, explore a prefecture or start a day-by-day trip plan.']
].map(([id,name,kind,host,story,logoOrder])=>{
  const [focusLabel,insight,desktop,phone]=highlights[id]||[]
  return {
  id,name,kind,focusLabel,insight,desktop,phone,url:'https://'+host+'/',story,logoOrder,
  detail:story?id+'-detail':'',
  short:id==='els'?'ELS MBSTU':id==='calendar'?'MBSTU Calendar':id==='alpona'?'Alpona':name
}})
