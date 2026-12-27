// All requests stay on loopback. Actual destination clicks are observed and cancelled here.
import {createRequire} from 'node:module'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {application} from '../server.mjs'
import {gallery} from '../gallery.mjs'

const {chromium}=createRequire(new URL('../../.preview/package.json',import.meta.url))('playwright-core')
const browser=await chromium.launch({channel:'msedge',args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const server=application({})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const host='http://127.0.0.1:'+server.address().port+'/'
const errors=[]
async function open(width,height,options={},prepare){
  const page=await browser.newPage({viewport:{width,height},isMobile:width<500,hasTouch:width<500,...options})
  page.setDefaultTimeout(4000)
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/*',route=>{
    if(route.request().url().startsWith(host))return route.continue()
    errors.push('External request '+route.request().url())
    return route.abort()
  })
  if(prepare)await prepare(page)
  await page.goto(host)
  await page.evaluate(async()=>{
    await document.fonts.ready
    window.opened=[]
    document.addEventListener('click',e=>{
      const a=e.target.closest('a[target="_blank"]')
      if(!a||e.defaultPrevented)return
      window.opened.push(a.href)
      e.preventDefault()
    })
  })
  return page
}
const active=p=>p.locator('.spotlight .show').getAttribute('id')
const clicks=p=>p.evaluate(()=>window.opened)
const centre=async locator=>{
  const r=await locator.boundingBox()
  assert.ok(r,'Expected a visible element')
  return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]
}
async function scroll(p,ratio,wait=380){
  await p.evaluate(f=>scrollTo({top:Math.round(document.querySelector('.exhibit').offsetHeight*f),behavior:'instant'}),ratio)
  await p.waitForTimeout(wait)
}
async function reveal(locator){
  await locator.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
}
async function movement(p,locator,delay=205){
  const [x]=await centre(locator)
  await p.waitForTimeout(delay)
  return (await centre(locator))[0]-x
}
async function swipe(p,x,y,dx,dy){
  const session=await p.context().newCDPSession(p)
  const send=(type,t)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:t==null?[]:[{x:x+t*dx,y:y+t*dy}]})
  await send('touchStart',0)
  for(let n=1;n<=9;n++){
    await send('touchMove',n/9)
    await p.waitForTimeout(14)
  }
  await p.waitForTimeout(105)
  await send('touchEnd')
  await session.detach()
  await p.waitForTimeout(430)
}
async function motion(width,height,extra=false){
  const p=await open(width,height,{},extra?async page=>{
    const html=await readFile('dist/index.html','utf8')
    // Use only copies of existing local artwork to emulate 27 distinct entries.
    const body=html.replace(/(<div class="demo-wall">)([\s\S]*?)(<\/div>)/,(_,start,links,end)=>
      start+links+['a','b'].map(prefix=>links.replaceAll('data-project="','data-project="'+prefix+'-')).join('')+end)
    await page.route(host,r=>r.fulfill({contentType:'text/html',body}))
  }:null)
  const L=s=>p.locator(s)
  assert.equal(await L('.demo-wall a').count(),gallery.length*(extra?3:1))
  await p.waitForTimeout(860)
  for(const f of [0,.13,.48,.83,.74,.87,.55,.28,.94,1,.52,0,1]){
    await scroll(p,f,400)
    const frame=await p.evaluate(()=>{
      const hit=a=>{
        const r=a.getBoundingClientRect()
        const x=r.left+r.width/2,y=r.top+r.height/2
        return Number(a.style.opacity)>.2&&document.elementFromPoint(x,y)?.closest('a')===a
      }
      const controls=document.querySelector('.demo-wall a[aria-current] span').getBoundingClientRect()
      return {links:[...document.querySelectorAll('.demo-wall a')].filter(hit).length,
        mark:Number(document.querySelector('.orbit-mark').style.opacity),
        bottom:controls.bottom,width:document.documentElement.scrollWidth}
    })
    assert.equal(frame.width,width)
    if(!extra&&((f>=.28&&f<=.74)||(f===0&&width>=1024)))
      assert.equal(frame.links,gallery.length,'Missing clickable previews at '+width+' / '+f)
    assert.ok(frame.links>=(f>.25&&f<.74?3:1),'Blank at '+width+' / '+f+JSON.stringify(frame))
    if(f===1)assert.ok(frame.bottom<=height-(width<=840?55:0),'Controls clipped '+width+JSON.stringify(frame))
    if(f>.3&&f<.71)assert.ok(frame.mark>.85,'Lost centre at '+f)
    assert.equal(await active(p),'view-els')
  }
  const els=L('[data-project="els"]')
  assert.ok(await movement(p,els)>1,'Expected very slow left to right movement')
  await p.mouse.move(...await centre(els))
  await p.waitForTimeout(540)
  if(width>500){
    assert.equal(await movement(p,els),0,'Hover did not pause the row')
    assert.ok((await centre(els.locator('img')))[1]<(await centre(els))[1]-5,'No lift')
  }
  await p.mouse.move(4,4)
  if(extra){
    await L('.gallery-heading a').focus()
    await p.keyboard.press('Tab')
    await p.keyboard.press('ArrowLeft')
    await L('#view-b-japan').waitFor()
    await p.keyboard.press('ArrowRight')
    await L('#view-els').waitFor()
  }else if(width>500){
    await p.mouse.move(...await centre(els))
    await p.mouse.wheel((await els.boundingBox()).width,0)
    await L('#view-jazura').waitFor()
    await p.waitForTimeout(420)
    const next=L('[data-project="shilpo"]')
    await p.mouse.click(...await centre(next))
    assert.deepEqual(await clicks(p),[gallery[2].url])
    await L('#view-shilpo').waitFor()
    await L('.gallery-heading a').focus()
    await p.keyboard.press('Tab')
    await p.keyboard.press('ArrowLeft')
    await L('#view-japan').waitFor()
    await p.keyboard.press('Enter')
    assert.deepEqual(await clicks(p),[gallery[2].url,gallery.at(-1).url])
    await p.keyboard.press('ArrowRight')
    await L('#view-els').waitFor()
  }else{
    const y=await p.evaluate(()=>scrollY)
    await swipe(p,width*.85,(await centre(els))[1],-width*.72,0)
    assert.equal(await active(p),'view-jazura')
    assert.equal(await p.evaluate(()=>scrollY),y)
    await swipe(p,width*.18,(await centre(els))[1],width*.72,0)
    assert.equal(await active(p),'view-els')
    assert.deepEqual(await clicks(p),[])
    await swipe(p,width/2,(await centre(els))[1],0,-140)
    assert.ok(await p.evaluate(()=>scrollY)>y+50,'Vertical touch trapped')
  }
  if(!extra){
    // Taking over during the turn must preserve the chosen card when the row straightens.
    await scroll(p,.45)
    const y=await p.evaluate(()=>Math.max(...[...document.querySelectorAll('.demo-wall a')].map(a=>{
      const r=a.getBoundingClientRect()
      return Number(a.style.opacity)>.9?r.y+r.height/2:0
    })))
    const before=await clicks(p)
    await p.mouse.move(width/2,y)
    await p.mouse.down()
    await p.mouse.move(width*(width<500?.03:.19),y,{steps:12})
    await p.waitForTimeout(125)
    await p.mouse.up()
    await p.waitForTimeout(440)
    const project=await active(p)
    assert.notEqual(project,'view-els')
    assert.deepEqual(await clicks(p),before)
    await scroll(p,1)
    assert.equal(await active(p),project)
    const chosen=L('[data-project="'+project.slice(5)+'"]')
    assert.ok(Math.abs((await centre(chosen))[0]-width/2)<3,'Drag lost on landing')
    await L('.gallery-heading a').focus()
    await p.keyboard.press('Tab')
    await L('#view-els').waitFor()
  }
  assert.equal(await L('.view-links,.view-nav,.reel-controls').count(),0)
  await L('.gallery-heading a').focus()
  await p.keyboard.press('Tab')
  const ids=await L('.demo-wall a').evaluateAll(links=>links.map(a=>a.dataset.project))
  for(const id of [...ids.slice(1),ids[0]]){
    await p.keyboard.press('ArrowRight')
    await L('#view-'+id+':not([aria-busy])').waitFor()
    assert.equal(await L('.device-link').getAttribute('href'),await L('[data-project="'+id+'"]').getAttribute('href'))
  }
  if(!extra){
    for(const project of gallery){
      await scroll(p,1,90)
      await L('[data-picker]').selectOption(project.id)
      await L('#view-'+project.id+':not([aria-busy])').waitFor()
      assert.equal(await L('.device-link').getAttribute('href'),project.url)
      const action=L('.find-action')
      assert.equal(await action.getAttribute('aria-pressed'),'false')
      await reveal(L('.spotlight'))
      await action.click()
      assert.equal(await L('.show .story-detail').textContent(),project.insight)
      for(const [i,box] of [project.desktop,project.phone].entries()){
        const [x,y]=await L('.inspecting .pin').nth(i).evaluate(el=>['left','top'].map((side,j)=>
          parseFloat(el.style[side])+parseFloat(el.style[j?'height':'width'])/2))
        assert.ok(Math.abs(x-box[0])<.01&&Math.abs(y-box[1])<.01,project.id)
      }
      await action.click()
      assert.equal(await L('.show .story-detail').textContent(),project.story)
    }
  }
  console.log(width,extra?'27 local samples':'Nine projects','scroll reversals, controls, clicks and stable devices passed')
  await p.close()
}

async function logos(width,height){
  const p=await open(width,height)
  const L=s=>p.locator(s),marks=L('.marks'),links=L('.mark-loop a'),first=links.first()
  await reveal(marks)
  await p.waitForTimeout(160)
  const initialY=(await centre(first.locator('img')))[1]
  assert.ok(await movement(p,first)>1,'logos should move to the right')
  if(width>500){
    await p.mouse.move(...await centre(first))
    await p.waitForTimeout(90)
    assert.equal(await movement(p,first),0,'Logo hover did not pause')
  }
  await L('[data-logo-play]').click()
  assert.equal(await movement(p,first),0)
  const [x,y]=await centre(first)
  if(width<500){
    await swipe(p,x,y,148,0)
    assert.ok((await centre(first))[0]-x>125)
    await swipe(p,x+140,y,-148,0)
  }else{
    await p.mouse.move(x,y)
    await p.waitForTimeout(475)
    assert.ok((await centre(first.locator('img')))[1]<initialY-4,'Logo did not lift')
    await p.mouse.down()
    await p.mouse.move(x+200,y,{steps:10})
    await p.waitForTimeout(100)
    await p.mouse.up()
    assert.ok((await centre(first))[0]>x+190)
    await p.mouse.wheel(200,0)
    await p.waitForTimeout(130)
  }
  assert.deepEqual(await clicks(p),[])
  assert.ok(Math.abs((await centre(first))[0]-x)<3,'Logo did not return')
  if(width<500)await p.touchscreen.tap(...await centre(first))
  else await p.mouse.click(...await centre(first))
  assert.deepEqual(await clicks(p),[await first.getAttribute('href')])
  if(width>500){
    const [start,mid]=await centre(first)
    await p.mouse.move(start,mid)
    await p.mouse.down()
    await p.mouse.move(start+60,mid,{steps:6})
    await p.mouse.up()
    const travelled=await movement(p,first)
    assert.ok(travelled>5,'A quick release should coast')
    assert.equal((await clicks(p)).length,1)
  }
  await L('[data-logo-step="1"]').focus()
  await p.keyboard.press('Tab')
  const count=await links.count()
  for(const dir of [-1,1])for(let k=1;k<=count;k++){
    await p.keyboard.press(dir<0?'ArrowLeft':'ArrowRight')
    const link=links.nth((count+dir*k)%count)
    assert.ok(await link.evaluate(e=>e===document.activeElement))
    assert.ok(Math.abs((await centre(link))[0]-width/2)<2)
  }
  await p.emulateMedia({reducedMotion:'reduce'})
  await L('[data-logo-play]').waitFor({state:'hidden'})
  await reveal(marks)
  const start=await centre(first)
  for(const dir of [-1,1]){
    for(let n=0;n<count;n++)await L('[data-logo-step="'+dir+'"]').click()
    assert.deepEqual(await centre(first),start)
  }
  assert.equal(await active(p),'view-els','Logo changed the device choice')
  assert.equal(await movement(p,first),0)
  await reveal(L('.closing'))
  assert.equal(await L('.closing-thread').evaluate(e=>e.getAnimations({subtree:true}).length),0)
  console.log(width,'logos drift, pause, drag, activate and wrap both ways. Reduced motion passed')
  await p.close()
}

async function resilience(){
  const p=await open(1280,800,{},async page=>{
    await page.route(host+'media/els-detail-phone.webp',r=>r.abort())
    await page.route(host+'media/alpona-detail.webp',r=>r.abort())
    await page.route(host+'media/jazura-detail-phone.webp',async r=>{
      await new Promise(resolve=>setTimeout(resolve,530))
      await r.continue()
    })
  })
  await reveal(p.locator('.spotlight'))
  async function fallback(project){
    await p.locator('#view-'+project.id+' .phone-screen[hidden]').waitFor({state:'attached'})
    assert.equal(await p.locator('.desktop-screen img').getAttribute('src'),'/media/gallery/'+project.id+'.webp')
    assert.equal(await p.locator('.device-link').getAttribute('href'),project.url)
  }
  await fallback(gallery[0])
  await p.locator('.gallery-heading a').focus()
  await p.keyboard.press('Tab')
  const next=()=>p.keyboard.press('ArrowRight')
  await next()
  await next()
  await p.locator('#view-shilpo').waitFor()
  await p.waitForTimeout(760)
  assert.equal(await active(p),'view-shilpo')
  assert.ok(await p.locator('.phone-screen').isVisible())
  await next()
  await fallback(gallery[3])
  await next()
  await p.locator('#view-calendar .phone-screen').waitFor()
  await scroll(p,1)
  await p.keyboard.press('Space')
  await p.locator('.gallery-heading a').focus()
  await p.waitForTimeout(400)
  assert.equal(await movement(p,p.locator('[data-project="calendar"]')),0)
  await p.keyboard.press('Tab')
  for(let i=0;i<4;i++)await next()
  await p.keyboard.press('Space')
  await p.locator('.gallery-heading a').focus()
  await p.waitForTimeout(400)
  assert.ok(await movement(p,p.locator('[data-project="calendar"]'))>1)
  await scroll(p,.38)
  await scroll(p,1)
  assert.equal(await active(p),'view-calendar')
  await p.close()
  const plain=await open(390,844,{javaScriptEnabled:false})
  assert.equal(await plain.locator('.demo-wall a').count(),gallery.length)
  assert.equal(await plain.locator('.story-step figure').count(),3)
  assert.equal(await plain.locator('.mark-loop a').count(),gallery.length+2)
  assert.equal(await plain.locator('.reel-controls').isVisible(),false)
  assert.ok(await plain.locator('.closing .button').isVisible())
  await plain.close()
  console.log('Late and missing images, choice persistence, fallback and script-free links passed')
}

try{
  await motion(1440,900)
  await motion(390,844)
  await motion(1280,800,true)
  await logos(1440,900)
  await logos(390,844)
  await resilience()
  assert.deepEqual(errors,[])
}finally{server.close();await browser.close()}
