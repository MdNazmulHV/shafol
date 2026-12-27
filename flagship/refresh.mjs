// Owner-only utility. This file, the controls and the browser runtime stay outside dist.
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {readFile,mkdir,rename,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {gallery} from './gallery.mjs'
const requireLocal=createRequire(new URL('../.preview/package.json',import.meta.url))
const load=name=>{
  try{return requireLocal(name)}
  catch{throw Error('Missing local preview runtime: '+name+'. Use the complete Windows ZIP.')}
}
const files='flagship/media/gallery'
const fixed=new Set(gallery.map(p=>p.id))
async function save(file,buf){
  await mkdir(join(file,'..'),{recursive:true})
  const temp=file+'.'+process.pid+'.new'
  await writeFile(temp,buf)
  await rename(temp,file)
}

export async function refresh(which,capture,source=files,output='dist/media/gallery'){
  if(which!=='all'&&!fixed.has(which))throw Error('Unknown selection')
  const results=[]
  for(const project of gallery.filter(p=>which==='all'||p.id===which)){
    const file=project.id+'.webp'
    const path=join(source,file)
    let status
    try{
      const next=await capture(project)
      if(next.length<5000||next.toString('ascii',8,12)!=='WEBP')throw Error('Incomplete image')
      const old=await readFile(path).catch(()=>null)
      const changed=!old?.equals(next)
      if(changed)await save(path,next)
      try{
        await save(join(output,file),next)
        status=changed?'Updated':'Unchanged'
      }catch{status='Source saved. Rebuild the local preview.'}
    }catch(e){status='Kept previous image. '+e.message.split('\n')[0].slice(0,110)}
    results.push({id:project.id,status})
  }
  return results
}

// Never accept user-supplied destinations. Only the nine approved homepages
// can be top-level navigations, each in a fresh context without owner bindings.
export async function screenshot(page,project,sharp){
  await page.route('**/*',route=>{
    const r=route.request(),u=new URL(r.url())
    const top=r.isNavigationRequest()&&r.frame()===page.mainFrame()
    const allowed=['GET','HEAD','OPTIONS'].includes(r.method())&&
      (!top||u.href===project.url)&&
      !/google-analytics|googletagmanager|facebook\.net|hotjar|clarity\.ms/.test(u.hostname)
    return allowed?route.continue():route.abort()
  })
  const response=await page.goto(project.url,{waitUntil:'domcontentloaded',timeout:22000})
  if(!response?.ok()||page.url()!==project.url)throw Error('Check destination')
  await page.waitForFunction(()=>{
    const title=document.querySelector('h1')
    return document.fonts.status==='loaded'&&document.body.innerText.trim().length>40&&
      (!title||title.getBoundingClientRect().height>0)&&
      [...document.images].every(i=>{
        const r=i.getBoundingClientRect()
        return !r.width||r.y>=innerHeight||r.bottom<=0||i.naturalWidth>0
      })
  },null,{timeout:10000})
  await page.waitForTimeout(1200)
  if(project.id==='els'||project.id==='teaverse'){
    await page.waitForFunction(id=>{
      const match=id==='els'?/(Master Public Speaking|Build Communication Skills|Build Critical Thinking|Access Global Opportunities|Grow Your Confidence)/i:/Tandoori Cha/i
      const it=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
      let node
      while((node=it.nextNode())){
        if(!match.test(node.textContent.trim()))continue
        const el=node.parentElement,r=el.getBoundingClientRect()
        if(r.width&&r.height&&r.y>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth&&el.checkVisibility({opacityProperty:true,visibilityProperty:true})&&el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))return true
      }
      return false
    },project.id,{timeout:16000,polling:70})
  }
  if(page.url()!==project.url)throw Error('Unexpected destination')
  const frame=await page.screenshot({timeout:7000})
  const img=sharp(frame)
  if((await img.stats()).entropy<1)throw Error('Empty or incomplete frame')
  return img.resize(960,600).webp({quality:84}).toBuffer()
}

async function main(){
  const {chromium}=load('playwright-core'),sharp=load('sharp')
  const panel=await chromium.launch({channel:'msedge',headless:false,args:['--disable-background-networking','--disable-sync']})
  let busy=false
  try{
    const ui=await panel.newPage({viewport:{width:990,height:800}})
    await ui.route('**/*',r=>r.abort())
    await ui.exposeFunction('updatePictures',async id=>{
      if(busy)return []
      busy=true
      let browser
      try{
        browser=await chromium.launch({channel:'msedge',args:['--disable-background-networking']})
        return await refresh(id,async project=>{
          const page=await browser.newPage({viewport:{width:1440,height:900},serviceWorkers:'block',acceptDownloads:false})
          try{return await screenshot(page,project,sharp)}
          finally{await page.close()}
        })
      }finally{busy=false;await browser?.close()}
    })
    await ui.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Shafol | Local previews</title>
      <style>body{font:16px/1.5 "Segoe UI",sans-serif;color:#0a192f;margin:42px auto;width:min(90%,880px)}header,article{display:flex;align-items:center;justify-content:space-between;gap:22px}h1{letter-spacing:-1.5px}article{border-top:1px solid #cadde0;padding:10px 0}button{font:600 15px "Segoe UI";border:none;background:#0a192f;color:#fff;padding:11px 19px;border-radius:11px;cursor:pointer}button:disabled{opacity:.45}span{flex:1;color:#00617c;font-size:14px}</style>
      <header><h1>Refresh gallery previews</h1><button id="all">Refresh all</button></header>
      <p>Choose a site to visit its public homepage and update the local preview. Nothing is published.</p>
      ${gallery.map(p=>'<article><b>'+p.name+'</b><span></span><button id="'+p.id+'">Refresh</button></article>').join('')}
      <p role="status">Ready</p></html>`)
    await ui.evaluate(()=>{
      document.addEventListener('click',async e=>{
        if(!e.target.matches('button'))return
        const status=document.querySelector('[role=status]'),buttons=document.querySelectorAll('button')
        buttons.forEach(b=>b.disabled=true)
        status.textContent='Checking the selected homepages. Keep this window open.'
        try{
          const reports=await window.updatePictures(e.target.id)
          for(const row of reports)document.getElementById(row.id).previousElementSibling.textContent=row.status
          status.textContent='Finished. Reload the local landing page to see the results.'
        }catch{status.textContent='Could not start the refresh. Check that Edge is installed.'}
        finally{buttons.forEach(b=>b.disabled=false)}
      })
    })
    await ui.waitForEvent('close',{timeout:0})
  }finally{await panel.close()}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)
  main().catch(e=>{console.error(e.message);process.exitCode=1})
