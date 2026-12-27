// Run from website-flagship after the build. No screenshots or live requests.
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {application,localStore} from '../server.mjs'
const runtime=createRequire(new URL('../../.preview/package.json',import.meta.url))
const {chromium}=runtime('playwright-core')
const server=application(localStore(':memory:'))
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port
const browser=await chromium.launch({channel:'msedge',args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const failures=[]
try {
  for(const width of [1440,1024,820,761,768,390,360,320]){
    const p=await browser.newPage({viewport:{width,height:850},reducedMotion:width===1440?'no-preference':'reduce'})
    p.on('pageerror',e=>failures.push(String(e)))
    p.on('console',m=>{if(m.type()==='error')failures.push(m.text().slice(0,100))})
    p.on('response',r=>{if(r.status()>=400)failures.push(r.url())})
    await p.goto(base+'/services')
    const L=s=>p.locator(s)
    await p.evaluate(()=>document.fonts.ready)
    const checkLayout=async()=>{
      const overflow=await p.evaluate(()=>[...document.querySelectorAll('.sv,.sv *')].filter(el=>el.clientWidth&&el.scrollWidth>el.clientWidth+2&&el.getBoundingClientRect().width>10).map(el=>el.tagName+'.'+el.className+' '+el.scrollWidth+'/'+el.clientWidth))
      if(overflow.length)failures.push([width,overflow.slice(0,6)])
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
    }
    await checkLayout()
    assert.equal(await L('main section').count(),9)
    assert.equal(await L('#catalogue li').count(),9)
    await p.evaluate(()=>document.querySelectorAll('.sv details').forEach(el=>el.open=true))
    await checkLayout()
    if([1440,390,320].includes(width)){
      await p.evaluate(runtime('axe-core').source)
      const axe=await p.evaluate(async()=> (await window.axe.run({runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa']})).violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target)]))
      if(axe.length)failures.push([width,axe])
      for(const id of ['digital','catalogue','branding','address','connect','care','guidance']){
        await L('.sv-intro a[href="#'+id+'"]').click()
        await p.waitForURL('**/services#'+id)
        assert.equal(await p.evaluate(()=>document.activeElement.id),id)
      }
      await L('[aria-controls="sv-example-2"]').focus()
      await p.keyboard.press('Enter')
      assert.equal(await L('#sv-example-2').isVisible(),true)
      await L('#sv-usage select').selectOption('10')
      await L('#sv-usage input').fill('6')
      assert.match(await L('#sv-usage output').textContent(),/4 remaining/)
      await L('#sv-usage input').fill('12')
      assert.match(await L('#sv-usage output').textContent(),/1,598/)
      const total=()=>L('#sv-total strong').innerText()
      await L('.sv-picker button').click()
      assert.equal(await total(),'Tk 19,998')
      await L('#sv-site').selectOption('14999')
      assert.equal(await total(),'Tk 19,998')
      assert.equal(await L('.sv-picker input:disabled').count(),2)
      await L('#sv-site').selectOption('24999')
      await L('#sv-brand').check()
      assert.equal(await total(),'Tk 37,997')
      await checkLayout()
      // All possible setups, including switching back to pay-as-you-go profiles.
      const bad=await p.evaluate(()=>{
        const priceErrors=[]
        const boxes=[...document.querySelectorAll('.sv-picker fieldset input')]
        const select=document.querySelector('#sv-site')
        for(const fee of [0,9999,14999,24999]){
          select.value=String(fee)
          select.dispatchEvent(new Event('change',{bubbles:true}))
          for(let mask=0;mask<32;mask++){
            boxes.forEach((box,i)=>{if(!box.disabled)box.checked=!!(mask&(1<<i))})
            select.dispatchEvent(new Event('change',{bubbles:true}))
            const combo=fee>9999?mask|3:mask
            const charge=combo===31?9999:[1500,3500,3500,1500,2000].reduce((sum,x,i)=>sum+(combo&(1<<i)?x:0),0)
            const shown=Number(document.querySelector('#sv-total strong').textContent.replace(/\D/g,''))
            if(shown!==fee+7999+charge-(fee>9999?5000:0))priceErrors.push([fee,mask,shown])
          }
        }
        return priceErrors
      })
      assert.deepEqual(bad,[])
      if(width===390){
        for(const [selector,topic] of [['#address a','profiles'],['#connect a','digital'],['.improvement a','existing'],['.training p a','digital'],['.closing a','digital']]){
          await p.goto(base+'/services')
          await L(selector).first().click()
          await p.waitForURL(url=>url.pathname===(selector==='.closing a'?'/enquiry':'/contact'))
          assert.equal(await L('#need option:checked').getAttribute('data-topic'),topic)
        }
      }
    }
    await p.close()
  }
  const off=await browser.newPage({javaScriptEnabled:false,viewport:{width:360,height:780}})
  await off.goto(base+'/services')
  assert.equal(await off.locator('.sv-chat:visible').count(),3)
  assert.equal(await off.locator('.sv-picker:visible').count(),0)
  assert.equal(await off.locator('#address dt').count(),5)
  assert.deepEqual(failures,[])
  console.log('Services passed at 8 widths, 3 axe scans, 128 combinations per tested width, keyboard, care, routes and script-free examples.')
} finally {
  await browser.close()
  server.close()
}
