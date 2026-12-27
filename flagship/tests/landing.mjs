import {createRequire} from 'node:module'
import {createServer} from 'node:http'
import {readFile,mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {application} from '../server.mjs'
import {gallery} from '../gallery.mjs'
import {screenshot} from '../refresh.mjs'

const runtime=createRequire(new URL('../../.preview/package.json',import.meta.url))
const {chromium}=runtime('playwright-core')
const sharp=runtime('sharp')

async function checkOwnerPath(p,width){
  const L=s=>p.locator(s)
  for(const [i,part] of ['4,999.50','7,499.50','12,499.50'].entries()){
    await L('.price-sheet label').nth(i).click()
    assert.equal(await L('.payment-split strong').innerText(),'Tk '+part+' each')
  }
  const option=value=>L('.story-step:not([hidden]) [data-answer="'+value+'"]')
  // Try every mix of yes and not yet. The first gap gets the main action.
  for(let mask=0;mask<8;mask++){
    const answers=[1,2,4].map(bit=>mask&bit?'no':'yes')
    for(const answer of answers)await option(answer).click()
    const link=await L('.check-result a').first().getAttribute('href')
    assert.equal(link,mask&1?'/services#digital':mask&2?'#pricing-tool':'#test-order')
    assert.equal(await L('.check-result a:visible').count(),1)
    if(mask===7){
      await L('[data-check="1"]').click()
      assert.equal(await option('no').getAttribute('aria-pressed'),'true')
      assert.equal(await option('yes').getAttribute('aria-pressed'),'false')
      await option('yes').click()
      assert.equal(await L('.check-result .fix').count(),2)
    }
    await L('.check-result button').click()
  }
  await option('yes').click()
  await L('.quantity button').last().click()
  await option('yes').click()
  assert.match(await L('.message-preview').innerText(),/2 blue vases for Tk 2,000/)
  await option('no').click()
  await L('.check-result a').click()
  await L('.practice[open]').waitFor()
  assert.equal(await p.evaluate(()=>document.activeElement.id),'test-order')
  assert.match(await L('.practice blockquote').innerText(),/2 blue vases for Tk 2,000/)
  await L('.practice summary').click()
  await L('.check-result a').click()
  await L('.practice[open]').waitFor()
  assert.match(await L('.invite p').innerText(),/taking orders/)
  assert.doesNotMatch(await L('.invite p').innerText(),/2,000|vase/)
  if(width===390){
    assert.equal(await L('.footer-group[open]').count(),0)
    await L('.footer-group summary').first().click()
    assert.equal(await L('.footer-group[open]').count(),1)
  }
}

async function checkLargeText(p){
  await p.setViewportSize({width:320,height:568})
  await p.goto(new URL('/',p.url()).href)
  await p.evaluate(async()=>{
    await document.fonts.ready
    const sheet=new CSSStyleSheet()
    sheet.replaceSync('*:not(svg,svg *){line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}')
    document.adoptedStyleSheets=[sheet]
  })
  await p.locator('.hero.still').waitFor()
  await p.locator('.hero-copy .button').focus()
  for(const selector of ['.hero-copy .button','.free-tools']){
    const focused=p.locator(selector+':focus')
    await focused.waitFor()
    const rect=await focused.boundingBox()
    assert.ok(rect.y>=0&&rect.y+rect.height<=(await p.locator('.dock').boundingBox()).y,'Focus behind dock')
    await p.keyboard.press('Tab')
  }
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),320)
}

// Exercise the production capture checks without visiting any external project.
async function checkCapture(browser){
  const image=await readFile('flagship/media/gallery/els.webp')
  const fixture=createServer((req,res)=>{
    res.setHeader('Content-Type','text/html')
    res.end('<body style="background:url(data:image/webp;base64,'+image.toString('base64')+')"><h1>Master Public Speaking</h1><p>Tandoori Cha and other headings for the local test</p>')
  })
  await new Promise(resolve=>fixture.listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+fixture.address().port+'/'
  try{
    for(const id of ['els','teaverse']){
      const page=await browser.newPage({viewport:{width:1440,height:900}})
      const result=await screenshot(page,{id,url},sharp)
      const {width,height,format}=await sharp(result).metadata()
      assert.deepEqual([width,height,format],[960,600,'webp'])
      await page.close()
    }
  }finally{fixture.close()}
  console.log('Local fixture capture passed')
}

const b=await chromium.launch({channel:'msedge',args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const server=application({})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const host='http://127.0.0.1:'+server.address().port
const output=(process.argv[2]||'.preview/landing')+'/'
try{
await mkdir(output,{recursive:true})
await checkCapture(b)

  for(const width of [1440,390,320,360,430,768,1024]){
    const mobile=width<=430
    const h=({320:640,360:800,390:844,430:932,768:1024,1024:768,1440:900})[width]
    const p=await b.newPage({viewport:{width,height:h},isMobile:mobile,hasTouch:mobile})
    p.setDefaultTimeout(4400)
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,80))})
    await p.route('**/*',route=>route.request().url().startsWith(host)?route.continue():route.abort())
    await p.goto(host)
    const L=s=>p.locator(s)
    const click=async s=>{await L(s).click()}
    const wait=ms=>p.waitForTimeout(ms)
    const scroll=async sel=>{await L(sel).evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await wait(150)}
    const dimensions=async sel=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,sel+' overflow '+width)
    await p.evaluate(()=>document.fonts.ready)
    await wait(900)
    const pos=await p.evaluate(()=>[scrollY,document.querySelector('.exhibit').offsetHeight,document.querySelector('.hero').getBoundingClientRect().top])
    const y=async value=>{await p.evaluate(v=>scrollTo(0,v),value);await wait(440)}
    const hits=async()=>p.evaluate(()=>[...document.querySelectorAll('.demo-wall a')].map(a=>{const r=a.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return [a.hostname,Math.round(x),Math.round(y),document.elementFromPoint(x,y)?.closest('a')===a]}))
    const capture=async file=>{if([1440,390].includes(width))await p.screenshot({path:output+width+'-'+file+'.png'})}
    assert((await hits())[0][3],'ELS hit '+width+' '+JSON.stringify(await hits()))
    const card= L('.demo-wall a').first()
    const {x:left,y:top,width:w,height:ch}=await card.boundingBox()
    const x=left+w/2,y0=top+ch/2
    await p.evaluate(()=>{window.attempts=[];document.querySelector('.demo-wall').addEventListener('click',e=>{if(e.defaultPrevented)return; e.preventDefault();window.attempts.push(e.target.closest('a').hostname)})})
    if(mobile)await p.touchscreen.tap(x,y0)
    else await p.mouse.click(x,y0)
    assert.deepEqual(await p.evaluate(()=>window.attempts),[gallery[0].url.split('/')[2]])
    await p.mouse.move(x,y0)
    await p.mouse.down()
    await p.mouse.move(x-w*.92,y0,{steps:10})
    await wait(130)
    await p.mouse.up()
    await wait(130)
    assert.equal(await p.evaluate(()=>attempts.length),1,'drag opens a link')
    const moved=await hits()
    assert(moved[1][3]&&Math.abs(moved[1][1]-width/2)<width*.17,'failed drag '+JSON.stringify(moved))
    await p.mouse.move(1,1)
    await y(.4*pos[1])
    const swirled=await hits()
    assert(swirled.filter(x=>x[3]).length>=3,JSON.stringify(swirled))
    await y(pos[1])
    assert(Math.abs((await hits())[1][1]-width/2)<width*.2,'position lost')
    const steps=[1440,390].includes(width)?9:2
    for(const step of [1,-1]){
      const seen=new Set()
      for(let i=0;i<steps;i++){
        if(i===0&&step===1){
          await L('.gallery-heading a').focus()
          await p.keyboard.press('Tab')
          await L('[data-project="els"]:focus').waitFor()
          await p.keyboard.press('ArrowRight')
          await L('[data-project="jazura"]:focus').waitFor()
        }
        await p.keyboard.press(step===1?'ArrowRight':'ArrowLeft')
        await wait(355)
        const expected=step===1?2+i:steps-i
        const active=gallery[expected%gallery.length]
        const nearest=(await hits())[expected%gallery.length]
        assert(nearest[3]&&Math.abs(nearest[1]-width*.5)<3,nearest.join(' '))
        const view=L('#view-'+active.id)
        await view.waitFor({state:'attached'})
        assert.equal(await view.locator('.device-link').getAttribute('href'),active.url)
        await view.locator('.devices img').evaluateAll(images=>Promise.all(images.map(img=>img.decode())))
        assert.deepEqual(await view.locator('.devices img').evaluateAll(images=>images.map(img=>new URL(img.src).pathname)),['/media/'+active.detail+'.webp','/media/'+active.detail+'-phone.webp'])
        seen.add(nearest[0])
      }
      assert.equal(seen.size,steps)
    }
    await y(0)
    assert((await hits())[1][3],'reverse')
    await click('.free-tools')
    await wait(220)
    assert.equal(new URL(p.url()).hash,'#tools')
    await click('#launch .tasks label:first-child')
    assert.match(await L('#launch output').textContent(),/1 of 5/)
    await click('[data-path="grow"]')
    await scroll('#profit')
    await capture('profit')
    assert.match(await L('#profit output').innerText(),/280.00/)
    assert.match(await L('#profit output').innerText(),/-BDT\s*150.00/)
    await L('#profit input[name=price]').fill('1200')
    assert.match(await L('#profit output').innerText(),/480.00/)
    await L('#profit input[name=pack]').fill('45')
    await L('#profit input[name=delivery]').fill('75')
    assert.match(await L('#profit output').innerText(),/-BDT\s*160.00/)
    await click('.tool-index a[href="#pricing-tool"]')
    assert.match(await L('#pricing-tool output').innerText(),/1,000.00/)
    await L('#pricing-tool input[name=margin]').fill('100')
    assert.equal(await L('#pricing-tool input:invalid').count(),1)
    assert.match(await L('#pricing-tool .field-error').innerText(),/99.99/)
    await L('#pricing-tool input[name=margin]').fill('99.99')
    assert.match(await L('#pricing-tool output').innerText(),/99\.99% left/)
    await L('#pricing-tool input[name=margin]').fill('40')
    await click('[data-use-price]')
    assert.equal(await L('#profit input[name=price]').inputValue(),'1000')
    assert.equal(await L('#profit input[name=pack]').inputValue(),'45')
    assert.match(await L('#profit output').innerText(),/-BDT\s*160.00/)
    await click('[data-undo]')
    assert.equal(await L('#profit input[name=price]').inputValue(),'1200')
    assert.equal(await L('#profit input[name=delivery]').inputValue(),'75')
    await click('.tool-index a[href="#domains"]')
    await L('#domains input[name=brand]').pressSequentially('sample.com.bd')
    await L('#domains input[name=brand]').blur()
    assert.equal(await L('#domains input[name=full]').inputValue(),'sample.com.bd')
    await L('#domains input[name=brand]').fill('sample')
    for(const suffix of ['.bd','.com.bd','.com','.net','.বাংলা']){
     const bangla=suffix==='.বাংলা'
     await L('#domains select').selectOption({label:suffix})
     if(bangla){
       assert.match(await L('#domain-status').innerText(),/Bangla letters/)
       await L('#domains input[name=brand]').fill('নাম')
     }
     assert.equal(await L('#domains input[name=full]').inputValue(),(bangla?'নাম':'sample')+suffix)
     assert.equal(await L('.portals a.button').getAttribute('href'),['.com','.net'].includes(suffix)?'https://lookup.icann.org/en':'https://bdia.btcl.com.bd/')
     await dimensions('domain')
    }
    await click('#domains .link[href="#guide-domains"]')
    await wait(100)
    assert(await L('#guide-domains').evaluate(e=>e.open))
    await click('#guide-domains a')
    assert(await L('#domains').isVisible())
    await click('.tool-index a[href="#invoice"]')
    for(const [key,val] of Object.entries({business:'Sample',customer:'Example',number:'102',item:'Notebook',qty:'2',rate:'19.87'}))
     await L('#invoice input[name='+key+']').fill(val)
    await click('[data-add]')
    await L('#invoice input[name=item]').last().fill('Pen')
    await L('#invoice input[name=rate]').last().fill('10')
    await L('#invoice select').selectOption({label:'Invoice'})
    await dimensions('invoice')
    await scroll('#invoice')
    await capture('invoice')
    await p.evaluate(()=>window.print=()=>{})
    await click('[data-print]')
    await p.emulateMedia({media:'print'})
    assert.match(await L('#paper').innerText(),/49.74/)
    if(width===1440)await p.pdf({path:output+'sample.pdf',format:'A4'})
    await p.emulateMedia({media:'screen'})
    await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))
    await click('[data-clear]')
    await click('[data-cancel]')
    assert.equal(await L('.bill-line').count(),2)
    assert.equal(await L('#invoice input[name=business]').inputValue(),'Sample')
    await click('[data-clear]')
    await click('.bill-clear button[type=reset]')
    assert.equal(await L('.bill-line').count(),1)
    assert.equal(await L('#invoice input[name=business]').inputValue(),'')
    await click('[data-path="start"]')
    assert.match(await L('#launch output').textContent(),/1 of 5/)
    await L('.gallery-heading a').focus()
    await p.keyboard.press('Tab')
    await L('#view-els').waitFor({state:'attached'})
    assert.equal(await L('#view-els .desktop-screen img').getAttribute('src'),'/media/els-detail.webp')
    await L('#view-els .devices img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())))
    await click('[data-logo-play]')
    assert.equal(await L('[data-logo-play]').textContent(),'Play logos')
    if(width===1440||width===390)await checkOwnerPath(p,width)
    if(width===320)await checkLargeText(p)
    await dimensions('end')
    await p.emulateMedia({reducedMotion:'reduce'})
    await y(0)
    assert.equal(await L('.exhibit').evaluate(e=>e.offsetHeight),0)
    assert.equal(await L('[data-play]').isVisible(),false)
    assert.equal(await L('.mark-loop').count(),1)
    await L('.gallery-heading a').focus()
    await p.keyboard.press('Tab')
    await p.keyboard.press('ArrowRight')
    await L('#view-jazura').waitFor({state:'attached'})
    await wait(150)
    await p.goto(host+'/#invoice')
    await wait(320)
    assert(await L('#invoice').isVisible())
    assert.deepEqual(errors,[])
    console.log(width,'passed gallery directions, draggable links, both paths, tools, print, guide, reduced motion, anchors, zero console errors')
    await p.close()
  }
}finally{server.close();await b.close()}
