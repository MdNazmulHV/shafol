import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {application} from '../server.mjs'
import {demos,collections} from '../portfolio.mjs'

const routes=['/','/about','/accessibility','/business-consulting','/community','/contact','/demos','/enquiry','/faq','/partners','/pricing','/privacy','/services','/sitemap','/start-a-business','/terms','/tools','/ventures','/work']
const config=JSON.parse(await readFile('vercel.json','utf8'))
const server=application({})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
test.after(()=>server.close())
const root='http://127.0.0.1:'+server.address().port

test('all pages have real HTML, unique titles and headings, reachable assets and anchors',async()=>{
  assert.equal(config.cleanUrls,true)
  assert.equal(config.outputDirectory,'dist')
  const hrefs=new Set(),titles=new Set(),pages=new Map()
  for (const path of routes){
    const res=await fetch(root+path,{redirect:'error'})
    assert.equal(res.status,200,path)
    assert.match(res.headers.get('content-security-policy'),/form-action 'self'/)
    const body=await res.text()
    pages.set(path,body)
    assert.equal((body.match(/<h1>/g)||[]).length,1,path)
    assert.doesNotMatch(body,/undefined|NaN|1,316|৳|\u2014|\bMNC\b/)
    titles.add(body.match(/<title>(.+?)<\/title>/)[1])
    assert.doesNotMatch(body,/<(?:i|em)\b|\beyebrow\b/i)
    assert.match(body,/href="https:\/\/wa\.me\/8801521749687\?text=/,path)
    for(const [,link] of body.matchAll(/(?:href|src|srcset)="(.*?)"/g)){
      const url=new URL(link,root+path)
      if (url.origin===root) hrefs.add(url.pathname+url.hash)
      else assert.equal(url.protocol,'https:')
    }
  }
  assert.equal(titles.size,routes.length)
  for (const path of routes) assert.ok(hrefs.has(path),path)
  for (const href of hrefs){
    const [path,hash]=href.split('#')
    if (hash) assert.ok(pages.get(path).includes('id="'+hash+'"'),href)
    if (!pages.has(path)) assert.equal((await fetch(root+path,{method:'HEAD'})).status,200,href)
  }
  for(const asset of ['media/sea.webp','media/tide.webp','media/bay.webp','media/horizon.webp','scene.js','cove.js']){
    const response=await fetch(root+'/'+asset)
    assert.equal(response.status,200,asset)
    assert.match(response.headers.get('content-type'),asset.endsWith('.js')?/javascript/:/image\/webp/)
  }
  assert.equal((await fetch(root+'/robots.txt')).status,200)
  const map=await (await fetch(root+'/sitemap.xml')).text()
  assert.deepEqual([...map.matchAll(/<loc>https:\/\/shafol\.dpdns\.org(.*?)<\/loc>/g)].map(m=>m[1]).sort(),routes)
})

test('Contact offers direct WhatsApp without a form when intake is unavailable',async()=>{
  const published=await readFile('dist/contact.html','utf8')
  assert.equal(await (await fetch(root+'/contact')).text(),published)
  assert.match(published,/temporarily unavailable/)
  assert.match(published,/<main[^>]*>[\s\S]*?href="https:\/\/wa\.me\/[^"]+"[\s\S]*?<\/main>/)
  assert.doesNotMatch(published,/<form|type="submit"|Local preview/)
})

test('normalises direct, old and trailing slash URLs, preserving enquiry topics',async()=>{
  for(const path of ['/book','/free-demo']){
    const target=path==='/book'?'/enquiry':'/contact'
    assert.ok(config.redirects.some(entry=>entry.source===path && entry.destination===target))
    const res=await fetch(root+path+'?topic=venture',{redirect:'manual'})
    assert.equal(res.status,308)
    assert.equal(res.headers.get('location'),target+'?topic=venture')
  }
  for(const path of routes.slice(1)){
    for(const suffix of ['/','.html']) {
      const res=await fetch(root+path+suffix)
      assert.equal(res.url,root+path)
      assert.equal(res.status,200)
    }
  }
  const res=await fetch(root+'/not-a-page')
  assert.equal(res.status,404)
  assert.match(await res.text(),/Page not found/)
  for(const path of ['/.env','/.local-data/preview.sqlite','/package.json','/flagship/intake.mjs','/api/admin'])
    assert.equal((await fetch(root+path)).status,404)
})

test('site map covers the same public inventory and keeps recovery separate',async()=>{
  const main=async path=>(await (await fetch(root+path)).text()).split('<main')[1].split('</main>')[0]
  const index=await main('/sitemap')
  assert.deepEqual([...index.matchAll(/href="(.*?)"/g)].map(m=>m[1]).sort(),routes.filter(r=>r!=='/sitemap'))
  assert.match(index,/aria-current="page">Site map/)
  assert.match(await main('/terms'),/href="\/pricing"/)
  assert.match(await main('/accessibility'),/href="https:\/\/wa.me\//)
  assert.doesNotMatch(await main('/privacy'),/on this computer/)
  for(const path of ['/old.address','/moved%20page','/404']){
    const res=await fetch(root+path)
    assert.equal(res.status,404)
    assert.match(await res.text(),/Back to Shafol[\s\S]*View site map/)
  }
})

test('legacy language and service URLs land on equivalent pages and sections',async()=>{
  const targets={'/bn':'/','/website-designer-tangail':'/about','/whatsapp-order':'/services#connect'}
  for(const page of ['services','pricing','work','about','faq','contact']) targets['/bn/'+page]='/'+page
  for(const page of ['business-website','portfolio-website','landing-page']) targets['/'+page]='/services#catalogue'
  for(const [from,to] of Object.entries(targets)){
    const res=await fetch(root+from,{redirect:'manual'})
    assert.equal(res.status,308)
    assert.equal(res.headers.get('location'),to)
    const [page,fragment]=to.split('#')
    const body=await (await fetch(root+page)).text()
    if(fragment) assert.ok(body.includes('id="'+fragment+'"'))
  }
  const res=await fetch(root+'/bn/contact?intent=question&goal=1&goal=5&name=sample',{redirect:'manual'})
  assert.equal(res.headers.get('location'),'/contact?intent=question&goal=1&goal=5')
})

test('all demos displayed once with their selected URL and all preview files',async()=>{
  const body=await readFile('dist/demos.html','utf8')
  assert.equal(demos.length,27)
  const destinations=demos.map(d=>d[2]).filter(Boolean)
  assert.equal(new Set(destinations).size,destinations.length)
  assert.deepEqual(Object.values(collections).flat().sort(),demos.map(d=>d[3]).sort())
  assert.deepEqual(Object.values(collections).map(ids=>ids.length),[6,7,11,3])
  for (const [name, ,url,id] of demos) {
    if (!url) {
      assert.ok(!body.includes('src="/demo-'+id+'.jpg"'))
      continue
    }
    assert.equal(body.split('href="'+url+'"').length,2)
    assert.ok(body.includes('aria-label="View '+name+' demo"'))
    assert.ok(body.includes('src="/demo-'+id+'.jpg"'))
  }
})
