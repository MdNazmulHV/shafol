import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {publicPaths,origin} from '../components.mjs'
import {validate} from '../intake.mjs'
import {payment,costs} from '../packages.mjs'
const read=path=>readFile('dist'+(path==='/'?'/index':path)+'.html','utf8')
const prices=['Tk 9,999','Tk 14,999','Tk 24,999']
const servicePrices=[...prices,'Tk 799','Tk 1,500','Tk 1,999','Tk 2,000','Tk 2,001','Tk 2,999','Tk 3,500','Tk 4,999','Tk 5,499','Tk 7,999']
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()

test('English pages, original domain, sharing images and approved terms',async()=>{
  assert.equal(publicPaths.length,19)
  assert.equal(origin,'https://shafol.dpdns.org')
  for(const path of [...publicPaths,'/404']){
    const body=await read(path)
    assert.match(body,/<html lang="en"/)
    assert.doesNotMatch(body.replaceAll('তুমি সফল হলে, সফল হবে বাংলাদেশ','').replace('<option>.বাংলা</option>',''),/[\u0980-\u09ff]/)
    assert.doesNotMatch(body,/(?:three|five|3|5)[ -]+days?|\bfree demo\b|vercel\.app\/sitemap|shafolbd\.vercel/i)
    if(path!=='/404')assert.ok(body.includes('<link rel="canonical" href="'+origin+path+'">'))
    assert.ok(body.includes('property="og:url" content="'+origin+path+'"'))
    for(const [key,regexp] of [['title',/<title>(.*?)<\/title>/],['description',/<meta name="description" content="(.*?)">/]]){
      const val=body.match(regexp)[1]
      assert.ok(val.length>10 && body.includes('property="og:'+key+'" content="'+val+'"'))
    }
    assert.ok(body.includes('property="og:image" content="'+origin+'/media/share.jpg"'))
    // The labelled blue vase examples use their own amounts, separate from service fees.
    const publishedFees=path==='/'?body.replace(/<section class="(?:pottery|toolkit|wrap library)"[\s\S]*?<\/section>/g,''):body
    const shown=new Set(publishedFees.match(/Tk [\d,]+/g)||[])
    if(path==='/services')assert.deepEqual(shown,new Set(servicePrices))
    else for(const price of shown)assert.ok(prices.includes(price),path+' '+price)
    if(['/','/pricing','/terms'].includes(path)){
      for(const term of [...prices,payment,costs])assert.ok(body.includes(term),path+' '+term)
    }
  }
  assert.ok((await readFile('dist/media/share.jpg')).length>1000)
  const manifest=JSON.parse(await readFile('dist/app.webmanifest'))
  assert.equal(manifest.start_url,'/')
  assert.deepEqual(manifest.icons.map(i=>i.sizes),['192x192','512x512'])
  for(const icon of manifest.icons){
    const img=await readFile('dist'+icon.src)
    assert.equal(img.readUInt32BE(16)+'x'+img.readUInt32BE(20),icon.sizes)
  }
})

test('package details precede optional support and demos link to pricing',async()=>{
  const page=await read('/pricing')
  assert.ok(page.indexOf('Tk 9,999')<page.indexOf('What support do you need?'))
  assert.match(await read('/work'),/href="\/pricing">Compare packages/)
})

test('structured questions mirror all visible FAQ answers',async()=>{
  const body=await read('/faq')
  const data=JSON.parse(body.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.equal(data['@type'],'FAQPage')
  const rendered=[...body.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/gs)].map(m=>[plain(m[1]),plain(m[2])])
  assert.equal(rendered.length,15)
  assert.deepEqual(data.mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),rendered)
})

test('hidden meeting time is discarded after switching to a question without scripts',()=>{
  const q={name:'Test',contact:'sample@example.invalid',intent:'question',need:'Something else',message:'Test only',preferred:'Tuesday'}
  const {record,errors}=validate(q)
  assert.deepEqual(errors,{})
  assert.equal(record.preferred,'')
  assert.ok(validate({...q,whatsapp:'yes'}).errors.whatsapp)
})
test('the landing reel leads with ELS and links directly to the nine chosen websites',async()=>{
  const body=await read('/')
  const hero=body.split('<section class="hero">')[1].split('</section>')[0]
  assert.doesNotMatch(hero,/View pricing|\/demo-/)
  assert.deepEqual([...hero.matchAll(/href="https:\/\/([^/]+)\/"/g)].map(m=>m[1]),
    ['elsmbstu.qzz.io','jazura.vercel.app','shilpo-bd.vercel.app','red-queen-demo-eight.vercel.app',
    'bangladesh-holidays-2027.vercel.app','fizzhouse-demo.netlify.app','wovriko.vercel.app',
    'teaverse-website.vercel.app','unseen-japan.vercel.app'])
  assert.equal([...hero.matchAll(/src="\/media\/gallery\//g)].length,9)
  assert.match(hero,/Alpona Beauty Parlour, Salon demo/)
  assert.ok(body.includes('src="/reel.js"'))
  assert.ok(!(await read('/enquiry')).includes('src="/reel.js"'))
})

test('direct booking, demo gallery and public venture facts',async()=>{
  assert.match(await read('/'),/href="\/enquiry"[^>]*>.*Book a meeting/)
  assert.match(await read('/'),/href="\/demos">See more examples/)
  const ventures=await read('/ventures')
  for(const name of ['Jazura','TeaVerse','Shilpo BD','Wovriko','Haate Gora'])assert.ok(ventures.includes(name))
  assert.doesNotMatch(plain(ventures),/80%|20%|15%|10%/)
  assert.match(ventures,/Wovriko<\/h2><p>Upcoming venture<\/p>/)
})
