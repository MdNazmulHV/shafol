// Display order starts at the front, then runs along the right side of the ring.
export const gallery = [
  ['els','English Language Society of MBSTU','Community website','elsmbstu.qzz.io'],
  ['jazura','Jazura','Footwear catalogue','jazura.vercel.app'],
  ['shilpo','Shilpo BD','Craft directory','shilpo-bd.vercel.app'],
  ['alpona','Alpona Beauty Parlour','Salon demo','red-queen-demo-eight.vercel.app'],
  ['calendar','MBSTU Digital Calendar','Student planner','bangladesh-holidays-2027.vercel.app'],
  ['fizzhouse','FizzHouse','Beverage demo','fizzhouse-demo.netlify.app'],
  ['wovriko','Wovriko','Apparel collection','wovriko.vercel.app'],
  ['teaverse','TeaVerse','Food and tea','teaverse-website.vercel.app'],
  ['japan','Unseen Japan','Travel guide','unseen-japan.vercel.app']
].map(([id,name,kind,host])=>({id,name,kind,url:'https://'+host+'/'}))
