// From website after a build: node flagship/tests/measure.mjs
// Local navigation only. Cache disabled, browser process reused, no interaction or throttling.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {application,localStore} from '../server.mjs'

// Install before page scripts to capture even the first paint and any early shifts.
function observe(){
  const metrics=window.probe={lcpMs:null,element:null,cls:0}
  new PerformanceObserver(list=>{
    const entry=list.getEntries().at(-1)
    const node=entry.element
    metrics.lcpMs=entry.startTime
    metrics.element=[node?.localName,node?.id && '#'+node.id,node?.classList.value,
      entry.url || node?.textContent.trim().replace(/\s+/g,' ').slice(0,70)].filter(Boolean).join(' ')
  }).observe({type:'largest-contentful-paint',buffered:true})
  let start=0,last=0,score=0
  new PerformanceObserver(list=>{
    for(const {hadRecentInput,startTime,value} of list.getEntries()){
      if(hadRecentInput) continue
      if(!score || startTime-last>=1000 || startTime-start>=5000){
        score=0
        start=startTime
      }
      last=startTime
      score+=value
      metrics.cls=Math.max(metrics.cls,score)
    }
  }).observe({type:'layout-shift',buffered:true})
}

const profile=await mkdtemp(join(tmpdir(),'shafol-measure-'))
const store=localStore(':memory:')
const server=application(store).listen(0,'127.0.0.1')
await once(server,'listening')
const base='http://127.0.0.1:'+server.address().port
const browser=spawn(process.env.CHROMIUM || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',[
  '--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking',
  '--disable-sync','--hide-scrollbars','--remote-debugging-port=0','--user-data-dir='+profile,
  '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--proxy-server=127.0.0.1:1','--proxy-bypass-list=127.0.0.1','about:blank'
],{windowsHide:true,stdio:['ignore','ignore','pipe']})

let ws,call
try {
  const port=await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Browser startup timed out')),18000).unref()
    browser.once('error',reject)
    browser.stderr.on('data',data=>{
      const match=data.toString().match(/DevTools listening on ws:\/\/127.0.0.1:(\d+)/)
      if(match){clearTimeout(timer);resolve(match[1])}
    })
  })
  const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()
  ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl)
  await once(ws,'open',{signal:AbortSignal.timeout(10000)})
  const transfers=new Map(),errors=[]
  let serial=0,loaded
  // Only one DevTools command is outstanding at a time.
  call=(method,params={})=>new Promise((resolve,reject)=>{
    const id=++serial
    const timer=setTimeout(()=>reject(Error('Timeout: '+method)),15000)
    ws.onmessage=({data})=>{
      const msg=JSON.parse(data)
      if(msg.id!==id) return
      clearTimeout(timer)
      if(msg.error) reject(Error(msg.error.message))
      else resolve(msg.result)
    }
    ws.send(JSON.stringify({id,method,params}))
  })
  ws.addEventListener('message',({data})=>{
    const {method,params}=JSON.parse(data)
    if(method==='Page.loadEventFired') loaded?.()
    if(method==='Network.requestWillBeSent' && /^https?:/.test(params.request.url)){
      if(!params.request.url.startsWith(base+'/')) errors.push(params.request.url)
      transfers.set(params.requestId,null)
    }
    if(method==='Network.responseReceived' && params.response.status>=400) errors.push(params.response.url)
    if(method==='Network.loadingFinished' && transfers.has(params.requestId)) transfers.set(params.requestId,params.encodedDataLength)
  })
  await call('Page.enable')
  await call('Network.enable')
  await call('Network.setCacheDisabled',{cacheDisabled:true})
  await call('Page.addScriptToEvaluateOnNewDocument',{source:'('+observe+')()'})
  console.log('Loopback, browser cache disabled, DPR 1, unthrottled. Sample through 1 s after load and fonts ready.')
  console.log('LCP in ms from navigation start. Bytes and requests include all completed HTTP transfers reported by DevTools.')
  const summary=[]
  for(const [width,height] of [[1440,900],[390,844]]){
    await call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<700})
    for(const path of ['/','/work','/contact']){
      const runs=[]
      for(let run=1;run<=3;run++){
        transfers.clear()
        const ready=new Promise((resolve,reject)=>{
          loaded=resolve
          setTimeout(()=>reject(Error('Load timed out: '+path)),15000).unref()
        })
        const [nav]=await Promise.all([call('Page.navigate',{url:base+path}),ready])
        assert.ok(!nav.errorText,nav.errorText)
        const {result,exceptionDetails}=await call('Runtime.evaluate',{
          expression:'document.fonts.ready.then(()=>new Promise(resolve=>setTimeout(()=>resolve({...window.probe,url:location.href,width:innerWidth}),1000)))',
          returnByValue:true,awaitPromise:true
        })
        assert.ok(!exceptionDetails,exceptionDetails?.text)
        const sample=result.value
        assert.equal(sample.url,base+path)
        assert.equal(sample.width,width)
        assert.ok(sample.lcpMs>0 && sample.element,'Missing LCP for '+path)
        assert.deepEqual(errors,[])
        assert.ok(transfers.size && ![...transfers.values()].includes(null),'Failed or pending request on '+path)
        sample.requests=transfers.size
        sample.bytes=[...transfers.values()].reduce((sum,n)=>sum+n,0)
        runs.push(sample)
        console.log(width+' '+path+' #'+run,sample.lcpMs+' ms',sample.element)
      }
      const median=key=>runs.map(r=>r[key]).sort((a,b)=>a-b)[1]
      summary.push({viewport:width+'x'+height,path,lcpMs:median('lcpMs'),cls:median('cls'),bytes:median('bytes'),requests:median('requests')})
    }
  }
  console.log('Medians of three navigations per viewport and route')
  console.table(summary)
} finally {
  if(call && ws?.readyState===1) await call('Browser.close').catch(()=>browser.kill())
  else if(browser.exitCode===null) browser.kill()
  ws?.close()
  server.close()
  store.db.close()
}
