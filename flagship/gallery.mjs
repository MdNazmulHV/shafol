// The same entry supplies the real link, preview pair and optional brand strip.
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
].map(([id,name,kind,host,story,logoOrder])=>({
  id,name,kind,url:'https://'+host+'/',story,logoOrder,
  detail:story?(id==='els'?'els-events':id+'-detail'):'',
  short:id==='els'?'ELS MBSTU':id==='calendar'?'MBSTU Calendar':id==='alpona'?'Alpona':name
}))
