// Run after the build. Uses an isolated local Edge/Chromium and an in-memory test database.
import {spawn} from 'node:child_process'
import {mkdir,writeFile,mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import assert from 'node:assert/strict'
import {setTimeout as delay} from 'node:timers/promises'
import {application,localStore} from '../server.mjs'
import {pages} from '../pages.mjs'

const out=process.argv[2] || '.preview'
await mkdir(out,{recursive:true})
const database=localStore(':memory:')
let simulateFailure=false,retryAfter=0
const server=application({...database,limit:(...args)=>retryAfter || database.limit(...args),save(record){
  if(simulateFailure) throw Error('Simulated outage')
  database.save(record)
}})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const base='http://127.0.0.1:'+server.address().port
const profile=await mkdtemp(join(tmpdir(),'shafol-qa-'))
const browser=spawn(process.env.CHROMIUM || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--hide-scrollbars','--no-first-run','--disable-background-networking','--disable-sync','--no-default-browser-check',
  '--disable-extensions','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,
  '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost','about:blank'
],{windowsHide:true,stdio:['ignore','ignore','pipe']})

let ws,call
try {
  const port=await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>reject(Error('Browser startup timed out')),18000)
    browser.on('error',reject)
    browser.stderr.on('data',data=>{
      const m=data.toString().match(/DevTools listening on ws:\/\/127.0.0.1:(\d+)/)
      if(m){clearTimeout(timeout);resolve(m[1])}
    })
  })
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl)
  await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject})
  let serial=0
  const pending=new Map(),errors=[]
  ws.onmessage=({data})=>{
    const {id,result,error,method,params}=JSON.parse(data)
    if (method==='Runtime.exceptionThrown'){
      const {text,exception,url,lineNumber}=params.exceptionDetails
      console.error('Page exception',url,exception?.description)
      errors.push([text,exception?.description,url,lineNumber].filter(Boolean).join(' '))
    }
    if (method==='Log.entryAdded' && params.entry.level==='error' && params.entry.source!=='network') errors.push(params.entry.text)
    if (method==='Network.requestWillBeSent' && !params.request.url.startsWith(base+'/') && params.request.url.startsWith('http')) errors.push('Nonlocal request: '+params.request.url)
    const job=pending.get(id)
    if (job) {
      pending.delete(id)
      clearTimeout(job.timeout)
      if (error) job.reject(Error(error.message))
      else job.resolve(result)
    }
  }
  call=(method,params={})=>new Promise((resolve,reject)=>{
    const id=++serial
    const timeout=setTimeout(()=>reject(Error('Timeout: '+method)),15000)
    pending.set(id,{resolve,reject,timeout})
    ws.send(JSON.stringify({id,method,params}))
  })
  for (const group of ['Page','Log','Network','Runtime']) await call(group+'.enable')
  const evaluate=async expression=>{
    const data=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
    if(data.exceptionDetails)throw Error(expression+' '+data.exceptionDetails.exception?.description)
    return data.result.value
  }
  const until=async expression=>{
    for (let i=0;i<100;i++){
      if (await evaluate(expression)) return
      await delay(35)
    }
    throw Error('Timeout waiting for '+expression+' on '+await evaluate('location.href'))
  }
  // Changing the viewport or motion preference mid-transition aborts Chromium's navigation animation.
  const transitionDone=()=>until('!document.activeViewTransition && (!CSS.supports("selector(:active-view-transition)") || !document.documentElement.matches(":active-view-transition"))')
  const view=async(width,height)=>{
    await transitionDone()
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700})
  }
  let scriptsEnabled=true
  const ready=async (path,fromClick=true)=>{
    await until('location.pathname==='+JSON.stringify(path)+' && document.readyState==="complete" && !!document.querySelector("h1")')
    // A cross-document transition can be pending until the first rendered frame.
    if(scriptsEnabled)await evaluate('document.fonts.ready.then(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))')
    // Edge can report no active transition before the first incoming paint.
    // Let the 320 ms entrance run before a subsequent CDP navigation.
    if(scriptsEnabled&&fromClick)await delay(385)
    await transitionDone()
  }
  const visit=async path=>{
    await transitionDone()
    await call('Page.navigate',{url:base+path})
    await ready(path.split('?')[0],false)
  }
  const shot=async (name,full=false)=>{
    await evaluate('document.fonts.ready.then(()=>true)')
    await delay(100)
    const params={format:'png',captureBeyondViewport:full}
    if(full)params.clip={x:0,y:0,width:await evaluate('innerWidth'),height:await evaluate('document.documentElement.scrollHeight'),scale:1}
    const {data}=await call('Page.captureScreenshot',params)
    await writeFile(join(out,name+'.png'),Buffer.from(data,'base64'))
  }
  const click=async (selector,block='center')=>{
    // A cross-document transition can still be presenting the previous page after load.
    await transitionDone()
    const point=await evaluate('(()=>{const el=document.querySelector('+JSON.stringify(selector)+');el.scrollIntoView({block:'+JSON.stringify(block)+',behavior:"instant"});const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()')
    for(const type of ['mousePressed','mouseReleased']) await call('Input.dispatchMouseEvent',{type,...point,button:'left',clickCount:1})
  }
  const key=async (key,code)=>{
    for (const type of ['keyDown','keyUp']) await call('Input.dispatchKeyEvent',{type,key,code:key,windowsVirtualKeyCode:code,text: key==='Enter'&&type==='keyDown'?'\r':''})
  }
  const screens=[[1440,900],[1024,768],[768,1024],[390,844],[320,640],[360,800],[1280,800]]
  for(const [w,h] of screens){
    await view(w,h)
    const name=w===1440?'desktop':w===390?'mobile':'width-'+w
    for(const slug of ['index',...Object.keys(pages).filter(key=>key!=='index')]){
      const path=slug==='index'?'/':slug==='404'?'/missing':('/'+slug)
      await visit(path)
      const metrics=await evaluate('({width:document.documentElement.scrollWidth,viewport:innerWidth,links:document.links.length,broken:[...document.images].filter(im=>im.complete&&!im.naturalWidth).map(im=>im.src),title:document.title})')
      assert.equal(metrics.width,w,JSON.stringify(metrics))
      if(slug==='pricing')assert.ok(await evaluate('parseFloat(getComputedStyle(document.querySelector("h1")).fontSize)>=36'),'Package heading at '+w)
      assert.ok(metrics.links>8,path+' '+JSON.stringify(metrics))
      assert.deepEqual(metrics.broken,[])
      if (path==='/') {
        await shot(name)
        if (w===1440 || w===390) {
          if(await evaluate('!!document.querySelector(".reel.enhanced")')){
            const midpoint=await evaluate('Math.round(document.querySelector(".exhibit").offsetHeight*.37)')
            await evaluate('scrollTo(0,'+midpoint+')')
            await until('Number(getComputedStyle(document.querySelector(".hero-copy")).opacity)<.05')
            await until('Number(getComputedStyle(document.querySelector(".orbit-mark")).opacity)>.95')
            const scene='getComputedStyle(document.querySelector(".hero-copy")).transform'
            await until('new DOMMatrix('+scene+').a<.29001')
            const turn=await evaluate(scene)
            assert.notEqual(turn,'none')
            assert.ok(await evaluate('Math.abs(document.querySelector(".hero h1").getBoundingClientRect().top-innerHeight*.45)<innerHeight*.2'))
            await evaluate('scrollTo(0,document.querySelector(".exhibit").offsetHeight)')
            await until('document.querySelector(".reel").classList.contains("landed")')
            assert.equal(await evaluate('getComputedStyle(document.querySelector(".demo-wall img")).opacity'),'1')
            await evaluate('scrollTo(0,'+midpoint+')')
            await until('!document.querySelector(".reel").classList.contains("landed")')
            await until('Number(getComputedStyle(document.querySelector(".orbit-mark")).opacity)>.95')
            assert.equal(await evaluate(scene),turn)
            await evaluate('scrollTo(0,0)')
            await until('scrollY===0&&getComputedStyle(document.querySelector(".hero-copy")).transform==="none"&&getComputedStyle(document.querySelector(".hero-copy")).opacity==="1"')
          }
          await evaluate('(async()=>{for(const img of document.images)img.loading="eager"; for(let y=0;y<document.body.scrollHeight;y+=innerHeight*.77){scrollTo(0,y);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))} await Promise.all([...document.images].map(i=>i.decode()))})()')
          await until('[...document.images].every(im=>im.complete&&im.naturalWidth>0)')
          await evaluate('window.scrollTo(0,0)')
          await shot(name+'-full',true)
        }
      } else if ((w===1440 || w===390) && ['work','contact','services','demos','pricing','tools'].includes(slug)) {
        await shot(name+'-'+slug,slug==='contact')
      }
    }
    console.log(w+' x '+h+' passed '+Object.keys(pages).length+' direct routes including 404')
  }
  for(const [w,h] of [screens[0],screens[3]]){
    await view(w,h)
    await visit('/')
    await key('Tab',9)
    assert.equal(await evaluate('document.activeElement.className'),'skip')
    await key('Enter',13)
    await until('document.activeElement.id==="main"')
    if(w<700){
      await evaluate('document.querySelector(".menu summary").focus()')
      assert.equal(await evaluate('document.activeElement.tagName'),'SUMMARY')
      await key('Enter',13)
      await until('document.querySelector(".menu").open')
      assert.equal(await evaluate('document.documentElement.scrollWidth'),w,'Open landing menu stays inside the viewport')
      await shot('mobile-menu')
      await key('Escape',27)
      assert.ok(await evaluate('!document.querySelector(".menu").open && document.activeElement.tagName==="SUMMARY"'))
      await click('.menu summary')
      await click('.menu a[href="/services"]')
    } else {
      await click('.desktop a[href="/services"]')
    }
    await ready('/services')
    await evaluate('document.body.dataset.beforeReload="yes"')
    await transitionDone()
    await call('Page.reload')
    await until('document.body && !document.body.dataset.beforeReload')
    await ready('/services')
    assert.equal(await evaluate('document.querySelectorAll("main section").length'),9)
    for (const id of ['digital','address','catalogue','connect']){
      await click('main a[href="#'+id+'"]')
      await until(`location.hash==="#${id}" && document.activeElement.id==="${id}"`)
    }
    await click('#catalogue a')
    await ready('/demos')
    assert.equal(await evaluate('location.hash'),'#local')
    assert.ok(await evaluate('!!document.querySelector("#local .project:not([hidden])")'))
    const numberOfDemos='document.querySelector("#demo-count").textContent'
    assert.equal(await evaluate(numberOfDemos),'27 demos')
    await evaluate('document.querySelector("#demo-search").value="  RESTAURANT ";document.querySelector("#demo-search").dispatchEvent(new Event("input"))')
    assert.equal(await evaluate(numberOfDemos),'2 demos')
    await click('#local .project:not([hidden]) .enlarge')
    await until('document.querySelector("#preview").open')
    assert.equal(await evaluate('document.querySelector("#preview-name").textContent'),'SwadGhar Restaurant (fictional demo)')
    assert.ok(await evaluate('document.querySelector("#preview a").href===document.querySelector("#local .project:not([hidden]) .visit").href'))
    await click('#preview .zoom')
    assert.ok(await evaluate('!!document.querySelector(".demo-stage.enlarged")'))
    await key('Escape',27)
    await until('!document.querySelector("#preview").open && document.activeElement.matches(".enlarge")')
    await evaluate('document.querySelector("#demo-category").value="creative";document.querySelector("#demo-category").dispatchEvent(new Event("change"))')
    assert.equal(await evaluate(numberOfDemos),'0 demos')
    await click('#no-demos button')
    assert.equal(await evaluate('document.activeElement.id'),'demo-search')
    assert.equal(await evaluate(numberOfDemos),'27 demos')
    await evaluate('document.querySelector("#demo-category").value="technology";document.querySelector("#demo-category").dispatchEvent(new Event("change"))')
    await click('.closing a')
    await ready('/enquiry')
    assert.equal(await evaluate('location.search'),'?topic=new')
    await transitionDone()
    await evaluate('history.back()')
    await ready('/demos')
    assert.equal(await evaluate(numberOfDemos),'11 demos')
    await click('#reset-demos')
    assert.ok(await evaluate('!history.state?.gallery'))
    assert.equal(await evaluate(numberOfDemos),'27 demos')
    console.log(w+' demo search, preview, zoom, no matches, reset and contact passed')
    for (const [selector,topic,intent='meeting'] of [
      ['#address a','profiles'],['#connect a','digital'],['.improvement a','existing'],
      ['.training p a','digital','question'],['.closing a','digital']
    ]){
      await visit('/services')
      await click(selector)
      await ready(selector==='.closing a'?'/enquiry':'/contact')
      assert.equal(await evaluate('document.querySelector("#need option:checked").dataset.topic'),topic)
      assert.equal(await evaluate('document.querySelector("#meeting").elements.intent.value'),intent)
    }
    console.log(w+' Solutions section links, demo gallery and enquiry topics passed')
    await visit('/start-a-business')
    assert.equal(await evaluate('document.querySelectorAll("main section").length'),7)
    assert.equal(await evaluate('document.querySelectorAll(".launch input").length'),4)
    await click('.launch label')
    assert.ok(await evaluate('document.querySelector(".launch input").checked'))
    await evaluate('document.querySelector("#cost").value="7.10"')
    for(const [price,expected] of [['7.11','0.01 above'],['7.10','just covers'],['6.99','0.11 below'],['-1','positive amount'],['7.123','two decimal places'],['','same currency']]){
      await evaluate(`document.querySelector("#price").value="${price}";document.querySelector("#price").dispatchEvent(new Event("input",{bubbles:true}))`)
      assert.ok((await evaluate('document.querySelector("#offer output").value')).includes(expected),price)
    }
    await click('.closing a')
    await ready('/enquiry')
    assert.equal(await evaluate('location.search'),'?topic=start')
    assert.equal(await evaluate('document.querySelector("#message").value'),'')
    assert.match(await evaluate('document.querySelector("#message").labels[0].textContent'),/who might buy it/)
    await evaluate('const needSelect=document.querySelector("#need");needSelect.selectedIndex=0;needSelect.dispatchEvent(new Event("change",{bubbles:true}))')
    assert.equal(await evaluate('document.querySelector("#message").labels[0].textContent'),'Where do you need help?')
    console.log(w+' first offer, launch checklist and founder contact prompt passed')
    await visit('/business-consulting')
    assert.equal(await evaluate('document.querySelectorAll("main section").length'),7)
    assert.equal(await evaluate('document.querySelectorAll(".action-plan dd").length'),5)
    assert.equal(await evaluate('document.querySelectorAll(".consulting summary").length'),4)
    await click('.consulting summary')
    assert.ok(await evaluate('document.querySelector(".consulting details").open'))
    await click('.closing a')
    await ready('/enquiry')
    assert.equal(await evaluate('location.search'),'?topic=consulting')
    const prompt='document.querySelector("#message").labels[0].textContent'
    assert.match(await evaluate(prompt),/What happened.*private business records/)
    await evaluate('document.querySelector("#message").value="Sample enquiry"')
    for(const [topic,label] of [['start',/who might buy it/],['digital',/channels.*enquiries/],['consulting',/What happened/]]){
      await evaluate(`document.querySelector('[data-topic="${topic}"]').selected=true;document.querySelector('#need').dispatchEvent(new Event('change',{bubbles:true}))`)
      assert.match(await evaluate(prompt),label)
      assert.equal(await evaluate('document.querySelector("#message").value'),'Sample enquiry')
    }
    console.log(w+' consulting questions, action plan and topic changes preserve the message')
    await visit('/services')
    await click('main a[href="/tools"]')
    await ready('/tools')
    await click('.planner a[href="/contact"]')
    await ready('/contact')
    assert.equal(await evaluate('location.search'),'')
    await visit('/tools?goal=0&goal=2')
    await click('#planner label:first-of-type')
    await click('[name=goal][value="2"]')
    await click('[name=goal][value="5"]')
    await click('[name=goal][value="1"]')
    assert.equal(await evaluate('document.querySelector("#planner output").value'),'2 selected')
    await click('#planner [type=submit]')
    await ready('/contact')
    assert.equal(await evaluate('location.search'),'?goal=1&goal=5')
    assert.ok(await evaluate('document.querySelector("#message").getBoundingClientRect().bottom <= innerHeight'))
    assert.equal(await evaluate('document.querySelector("#message").value'),'I want visitors to be able to:\n• Browse a catalogue\n• Get in touch on WhatsApp')
    await transitionDone()
    await evaluate('history.back()')
    await ready('/tools')
    assert.deepEqual(await evaluate('[...document.querySelectorAll("#planner input:checked")].map(e=>e.value)'),['1','5'])
    await click('.plan-summary button')
    assert.ok(await evaluate('document.activeElement===document.querySelector("#planner input")'))
    await click('#planner [type=submit]')
    await ready('/contact')
    assert.equal(await evaluate('location.search'),'')
    assert.equal(await evaluate('document.querySelector("#message").value'),'')
    console.log(w+' planner shortcut, edited preset, Back, reset and empty draft passed')
    await visit('/partners')
    await click('.split input[name=role0][value="1"]')
    await until('document.querySelector(".sources b").textContent==="1"')
    await click('.split [type=reset]')
    await until('document.querySelector(".sources b").textContent==="2"')
    await click('.split input[name=role3][value="1"]')
    await click('.split .button')
    await ready('/contact')
    assert.equal(await evaluate('document.querySelector("select").value'),'A B2B partnership')
    assert.match(await evaluate('document.querySelector("#message").value'),/Customer replies by Shafol/)
    await visit('/about')
    for(const group of ['market','ways']){
      const buttons='.'+group+' .switches button'
      for(const id of await evaluate('Array.from(document.querySelectorAll("'+buttons+'"),b=>b.getAttribute("aria-controls"))')){
        await click('button[aria-controls="'+id+'"]')
        assert.ok(await evaluate('document.getElementById("'+id+'").offsetHeight>0'))
        assert.equal(await evaluate('document.querySelector("'+buttons+'[aria-pressed=true]").getAttribute("aria-controls")'),id)
      }
      await key('ArrowRight',39)
      assert.ok(await evaluate('document.activeElement===document.querySelector("'+buttons+'")'))
    }
    await click('.ways button[aria-controls="way-bridge"]')
    await click('#way-bridge a[href="/partners"]')
    await ready('/partners')
    console.log(w+' About street questions, work options, keyboard and partner link passed')
    await visit('/tools')
    await click('[name=goal][value="1"]')
    await click('[name=goal][value="3"]')
    await click('#planner [type=submit]')
    await ready('/contact')
    assert.equal(await evaluate('document.querySelector("#need").value'),'A new website')
    assert.match(await evaluate('document.querySelector("textarea").value'),/catalogue[\s\S]+appointment/)
    if (w===390) {
      await click('input[value="question"]')
      assert.equal(await evaluate('document.querySelector("#meeting button").textContent'),'Send question')
    }
    await evaluate('document.querySelector("#name").value="Local '+w+'";document.querySelector("#contact").value="invalid"')
    await click('#meeting button')
    await until('document.querySelector("#contact").getAttribute("aria-invalid")==="true"')
    assert.equal(await evaluate('document.activeElement.id'),'contact')
    await evaluate('document.querySelector("#contact").value="test@example.invalid";document.querySelector("#contact").dispatchEvent(new Event("input",{bubbles:true}))')
    retryAfter=17
    await click('#meeting button')
    await until('document.querySelector("[role=alert]").textContent.includes("17 seconds")')
    assert.match(await evaluate('document.querySelector("#message").value'),/catalogue/)
    retryAfter=0
    simulateFailure=true
    await click('#meeting button')
    await until('document.querySelector("[role=alert]").textContent.includes("couldn’t confirm")')
    assert.equal(await evaluate('document.querySelector("#meeting button").textContent'),'Try again')
    assert.ok(await evaluate('document.querySelector(".send .whatsapp").offsetHeight>0'))
    assert.equal(await evaluate('document.querySelector("#contact").value'),'test@example.invalid')
    simulateFailure=false
    await click('#meeting button')
    await until('!document.querySelector("#confirmation").hidden')
    assert.match(await evaluate('document.querySelector("#confirmation").innerText'),/saved locally/)
    await shot((w<700?'mobile':'desktop')+'-confirmed')
    await visit('/')
    await click('.hero a','nearest')
    await ready('/enquiry')
    assert.ok(await evaluate('document.querySelector("#meeting").checkValidity()===false'))
    for (const [url,topic] of [['/start-a-business','start'],['/business-consulting','consulting'],['/services#digital','digital']]){
      await visit('/')
      if(topic==='consulting')await click('[data-path="grow"]')
      if(topic==='digital'){
        for(const answer of ['no','yes','yes'])await click('.story-step:not([hidden]) [data-answer="'+answer+'"]')
        await click('.check-result a[href="'+url+'"]')
      }else await click('.tool-help[href="'+url+'"]')
      await ready(url.split('#')[0])
      assert.equal(await evaluate('location.pathname+location.hash'),url)
      await click('main a[href="/enquiry?topic='+topic+'"]')
      await ready('/enquiry')
      assert.equal(await evaluate('document.querySelector("#need option:checked").dataset.topic'),topic)
    }
    await visit('/')
    assert.equal(await evaluate('document.querySelectorAll("main>section").length'),9)
    for(const [i,id] of ['address','catalogue','connect'].entries()){
      await until(`document.querySelector('.story-step:not([hidden]) img[src="/media/${id}.webp"]')!==null`)
      await evaluate('Promise.all(document.querySelector(".customer-story").getAnimations({subtree:true}).map(a=>a.finished))')
      await click('.story-step:not([hidden]) [data-answer="'+(i===1?'no':'yes')+'"]')
    }
    await until("document.querySelector('.check-result:not([hidden]) a').hash==='#pricing-tool'")
    await click('.check-result button')
    await until("document.querySelector('[data-check=\"0\"]').getAttribute('aria-current')==='step'")
    await evaluate("document.querySelector('.gallery-heading a').focus()")
    await key('Tab',9)
    for(const [direction,id] of [[-1,'japan'],[-1,'teaverse'],[1,'japan'],[1,'els']]){
      await key(direction===1?'ArrowRight':'ArrowLeft',direction===1?39:37)
      await until(`!!document.querySelector('#view-${id}:not([aria-busy])')`)
      assert.equal(await evaluate('document.querySelector(".spotlight article").id'),'view-'+id)
    }
    for(const dest of ['/start-a-business','/pricing']){
      await click('.before-talk details:has(a[href="'+dest+'"]) summary')
      assert.ok(await evaluate('document.querySelector(\'.before-talk details[open] a[href="'+dest+'"]\')!==null'))
    }
    await click('.before-talk>.link')
    await ready('/faq')
    assert.ok(await evaluate('[...document.querySelectorAll("#topics a")].every(a=>document.querySelector(a.hash+" summary"))'))
    await click('#topics a[href="#ownership"]')
    await click('#ownership summary')
    assert.ok(await evaluate('!!document.querySelector("#ownership details[open]")'))
    const searchFAQ=text=>evaluate('document.querySelector("#faq-search").value='+JSON.stringify(text)+';document.querySelector("#faq-search").dispatchEvent(new Event("input"))')
    await searchFAQ('how much will a website cost?')
    assert.equal(await evaluate('document.querySelector(".answers [role=status]").textContent'),'1 matching question')
    await evaluate('document.querySelector("#faq-search").focus()')
    await key('Enter',13)
    assert.ok(await evaluate('document.activeElement.matches("#cost-and-timing summary")'))
    await searchFAQ('xyzabc')
    assert.ok(await evaluate('!document.querySelector("#faq-empty").hidden'))
    await click('.find-answer button')
    assert.ok(await evaluate('document.activeElement.id==="faq-search" && !document.querySelector("#ownership").hidden'))
    await click('#topics a[href="#all-questions"]')
    assert.equal(await evaluate('document.querySelectorAll(".answers section:not([hidden]) details:not([hidden])").length'),15)
    await click('.closing a')
    await ready('/contact')
    assert.equal(await evaluate('document.querySelector("#meeting button").textContent'),'Send question')
    console.log(w+' homepage choices, meeting topics, pottery story, linked devices, FAQ and question mode passed')
    await visit('/ventures')
    for(const id of ['jazura','teaverse','shilpo','founders']){
      await click('main a[href="#'+id+'"]')
      await until('location.hash==="#'+id+'" && document.activeElement.id==="'+id+'"')
    }
    assert.equal(await evaluate('document.querySelector("#jazura a").href'),'https://jazura.vercel.app/')
    assert.equal(await evaluate('document.querySelectorAll("#teaverse a,#shilpo a").length'),0)
    assert.deepEqual(await evaluate('[...document.querySelectorAll("#founders .jump a")].map(a=>a.pathname)'),['/start-a-business','/business-consulting','/services'])
    await click('#founders a[href="/start-a-business"]')
    await ready('/start-a-business')
    await click('a[href="/ventures#founders"]')
    await ready('/ventures')
    assert.equal(await evaluate('location.hash'),'#founders')
    // Let the browser finish scrolling to the fragment before moving to the next action.
    await until('Math.abs(document.querySelector("#founders").getBoundingClientRect().top-parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop))<2 || scrollY+innerHeight>=document.documentElement.scrollHeight-1')
    await click('.closing a')
    await ready('/enquiry')
    assert.equal(await evaluate('document.querySelector("select").value'),'A venture conversation')
    assert.match(await evaluate('document.querySelector("label[for=message]").textContent'),/each founder/)
    console.log(w+' keyboard, navigation, planner, validation, request, direct CTA and venture topic passed')
    await visit('/work')
    await click('#els .enlarge span')
    await until('document.querySelector("#preview").open')
    assert.equal(await evaluate('document.activeElement.textContent'),w===390?'Mobile':'Desktop')
    await click('#preview [aria-pressed="false"]')
    assert.equal(await evaluate('document.querySelector("#preview [aria-pressed=true]").textContent'),w===390?'Desktop':'Mobile')
    await key('Escape',27)
    await until('document.activeElement.matches("#els .enlarge") && !document.querySelector("#preview").open')
    for(const device of ['phone','desktop']){
      await click('#els .'+device+'-screen')
      await until('document.querySelector("#preview").open')
      assert.equal(await evaluate('document.activeElement.textContent'),device==='phone'?'Mobile':'Desktop')
      await click('#preview form button')
      await until('!document.querySelector("#preview").open')
    }
    assert.deepEqual(await evaluate('[...document.querySelectorAll("main nav a")].map(a=>a.getAttribute("href"))'),['#all','#demo','#community','#commercial','#open'])
    for(const id of ['demo','commercial','community','open']){
      await click('main nav a[href="#'+id+'"]')
      await until('location.hash==="#'+id+'" && document.activeElement.id==="'+id+'" && document.querySelector(".filters [aria-current]").hash===location.hash')
      assert.deepEqual(await evaluate('[...document.querySelectorAll("#demo,#community,#commercial,#open")].filter(el=>!el.hidden).map(el=>el.id)'),[id])
    }
    assert.equal(await evaluate('document.querySelector("#els .link").pathname'),'/community')
    assert.equal(await evaluate('document.querySelectorAll("#japan .photo-credit a").length'),2)
    await click('.closing a')
    await ready('/enquiry')
    assert.equal(await evaluate('location.search'),'?topic=new')
    assert.equal(await evaluate('document.querySelector("#need").value'),'A new website')
    assert.match(await evaluate('document.querySelector("label[for=message]").textContent'),/customers/)
    console.log(w+' Work navigation, photo credit and new website request passed')
    await visit('/community')
    assert.equal(await evaluate('document.querySelectorAll("main section").length'),5)
    assert.equal(await evaluate('document.querySelectorAll("main img").length'),1)
    assert.equal(await evaluate('document.querySelector(".community a").href'),'https://elsmbstu.qzz.io/')
    await click('.society-view')
    await ready('/work')
    assert.equal(await evaluate('location.hash'),'#els')
    await click('#els .link')
    await ready('/community')
    for(const count of [1,0]){
      await click('.community .launch label')
      assert.equal(await evaluate('document.querySelector(".step-count output").value'),count+' of 4 steps complete')
      assert.equal(await evaluate('document.querySelector(".step-count progress").value'),count)
    }
    await evaluate('document.querySelector(".community summary").scrollIntoView({block:"end"});document.querySelector(".community summary").focus()')
    await key('Enter',13)
    await until('document.querySelector(".community details").open && document.querySelector(".community details p").getBoundingClientRect().bottom<=innerHeight && document.querySelector(".community details p").offsetHeight>0')
    // Wait for the disclosure's own scroll before moving to the page ending.
    await evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
    assert.equal(await evaluate('document.querySelector(".opener .button").getAttribute("href")'),'/enquiry?topic=community')
    await click('.closing a')
    await ready('/enquiry')
    assert.equal(await evaluate('location.search'),'?topic=community')
    assert.equal(await evaluate('document.querySelector("#need").value'),'A community website')
    assert.match(await evaluate('document.querySelector("#message").labels[0].textContent'),/organisation.*approves updates/)
    console.log(w+' Community portfolio links, checklist, disclosure and meeting prompt passed')
    await visit('/pricing')
    assert.equal(await evaluate('document.querySelectorAll("main section").length'),10)
    for (const path of ['/start-a-business','/business-consulting','/services#digital']){
      await click('.pricing details:has(a[href="'+path+'"]) summary')
      await until('document.querySelector(\'.pricing details[open] a[href="'+path+'"]\').offsetHeight>0')
    }
    for (const [id,goals] of [['service-site',['0','2']],['catalogue-site',['1','5']],['improve-site',null]]){
      await visit('/pricing')
      await click('.pricing a[href="#examples"]')
      await until('location.hash==="#examples"')
      const height=await evaluate('document.querySelector(".scope-examples").offsetHeight')
      await click('button[aria-controls="'+id+'"]')
      assert.deepEqual(await evaluate('[...document.querySelectorAll(".scope-examples article:not([hidden])")].map(e=>e.id)'),[id])
      assert.equal(await evaluate('document.querySelector(".scope-examples").offsetHeight'),height)
      await click('#'+id+' a')
      await ready(goals?'/tools':'/contact')
      if(goals)assert.deepEqual(await evaluate('[...document.querySelectorAll("#planner input:checked")].map(e=>e.value)'),goals)
      else assert.equal(await evaluate('document.querySelector("#need option:checked").dataset.topic'),'existing')
    }
    await visit('/pricing')
    assert.deepEqual(await evaluate('[...document.querySelectorAll("main .button")].map(a=>a.getAttribute("href"))'),['/enquiry','/enquiry'])
    await click('.closing .button')
    await ready('/enquiry')
    assert.equal(await evaluate('document.querySelector("#need").value'),'')
    console.log(w+' Pricing support, website choices, planner goals and general quote passed')
    await click('#meeting button')
    assert.equal(await evaluate('document.activeElement.id'),'name')
    assert.equal(await evaluate('document.querySelectorAll("#meeting [aria-invalid]").length'),4)
    assert.equal(await evaluate('document.querySelectorAll("#meeting optgroup").length'),3)
    const topics=await evaluate('[...document.querySelectorAll("#need [data-topic]")].map(o=>o.dataset.topic)')
    assert.equal(new Set(topics).size,10)
    const labels=new Set()
    await evaluate('document.querySelector("#message").value="Sample draft"')
    for(const id of topics){
      await evaluate(`document.querySelector('[data-topic="${id}"]').selected=true;document.querySelector('#need').dispatchEvent(new Event('change',{bubbles:true}))`)
      labels.add(await evaluate(prompt))
      assert.equal(await evaluate(`document.querySelector('#meeting a[href="/tools"]').offsetHeight>0`),['new','existing'].includes(id))
      assert.equal(await evaluate('document.querySelector("#message").value'),'Sample draft')
    }
    assert.equal(labels.size,10)
    for(const source of ['/privacy','/accessibility','/terms']){
      await visit(source)
      await click('main a[href*="topic=other"]')
      await ready('/contact')
      assert.equal(await evaluate('document.querySelector("h1").textContent'),'Ask a question')
      assert.equal(await evaluate('document.querySelector("#need option:checked").dataset.topic'),'other')
      await click('input[value="meeting"]')
      assert.equal(await evaluate('document.querySelector("h1").textContent'),'Book a meeting')
    }
    console.log(w+' Contact topics, draft, errors and question shortcuts passed')
  }
  assert.deepEqual(database.db.prepare('select intent from meeting_requests order by intent').all().map(r=>r.intent),['meeting','question'])
  await transitionDone()
  await call('Page.navigate',{url:'about:blank'})
  await until('location.href==="about:blank" && document.readyState==="complete"')
  await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
  await visit('/')
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".hero .button")).transitionDuration'),'0s')
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".exhibit")).height'),'0px')
  scriptsEnabled=false
  await call('Emulation.setScriptExecutionDisabled',{value:true})
  await visit('/demos')
  assert.equal(await evaluate('document.querySelectorAll(".collection:not([hidden])").length'),4)
  assert.equal(await evaluate('document.querySelectorAll("main nav a").length'),4)
  await visit('/pricing')
  assert.equal(await evaluate('document.querySelectorAll(".scope-examples article:not([hidden])").length'),3)
  assert.ok(await evaluate('document.querySelector(".scope-examples .switches").hidden'))
  await visit('/about')
  assert.equal(await evaluate('document.querySelectorAll(".street-answer>div:not([hidden]),.ways article:not([hidden])").length'),7)
  assert.ok(await evaluate('[...document.querySelectorAll(".switches")].every(e=>e.hidden)'))
  await visit('/faq')
  assert.equal(await evaluate('[...document.querySelectorAll("main summary")].filter(el=>el.offsetHeight).length'),15)
  assert.ok(await evaluate('document.querySelector(".find-answer").hidden'))
  await click('#meetings summary')
  assert.ok(await evaluate('!!document.querySelector("#meetings details[open]")'))
  await click('.closing a')
  await ready('/contact')
  assert.equal(await evaluate('document.querySelector("h1").textContent'),'Ask a question')
  assert.equal(await evaluate('document.querySelector("#meeting").elements.intent.value'),'question')
  assert.equal(await evaluate('document.querySelector("#need option:checked").dataset.topic'),'other')
  await visit('/')
  assert.equal(await evaluate('document.querySelectorAll(".demo-wall a").length'),9)
  assert.equal(await evaluate('document.querySelectorAll(".spotlight .show").length'),1)
  assert.equal(await evaluate('document.querySelectorAll(".story-step .diagnosis>p").length'),3)
  assert.equal(await evaluate('document.querySelectorAll(".story-step .fix a").length'),3)
  assert.ok(await evaluate('[...document.querySelectorAll(".story-step p,.story-step figure")].every(p=>p.offsetHeight>0)'))
  await click('.before-talk summary')
  assert.ok(await evaluate('!!document.querySelector(".before-talk details[open]")'))
  await visit('/enquiry')
  await evaluate('document.querySelector("#preferred").value="Tuesday"')
  await click('input[value="question"]')
  assert.equal(await evaluate('document.querySelector("#meeting").method'),'post')
  assert.ok(await evaluate('!document.querySelector(".local").hidden'))
  await evaluate('document.querySelector("#name").value="Script free test";document.querySelector("#contact").value="test@example.invalid";document.querySelector("select").selectedIndex=2;document.querySelector("textarea").value="Test"')
  await click('#meeting button')
  await ready('/api/meeting')
  assert.match(await evaluate('document.querySelector("h1").textContent'),/saved locally/)
  assert.equal(database.db.prepare('select count(*) n from meeting_requests').get().n,3)
  assert.equal(database.db.prepare("select preferred from meeting_requests where name='Script free test'").get().preferred,'')
  assert.deepEqual(errors,[])
  console.log('Reduced motion, script-free form markup and local-only network checks passed.')
} finally {
  if (call && ws?.readyState===1) await call('Browser.close').catch(()=>{})
  ws?.close()
  if (browser.exitCode===null && !call) browser.kill()
  server.close()
  database.db.close()
}
