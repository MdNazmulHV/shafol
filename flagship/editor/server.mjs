// Separate loopback service. Never import the enquiry database or expose a publish endpoint.
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFile,mkdir} from 'node:fs/promises'
import {extname} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createInterface} from 'node:readline/promises'
import {DatabaseSync} from 'node:sqlite'
import {fields,editable,ventures,projects} from '../directory.mjs'
import {demos} from '../portfolio.mjs'
import {layout} from '../components.mjs'
import {pagesFor} from '../pages.mjs'

const directory=[
  ...ventures.map(v=>({name:v.name,sector:v.sector,status:v.status,role:v.id==='jazura'?'Founding partner':'Founder history',text:v.fact,url:v.url,placement:'Ventures'})),
  {name:'Haate Gora',sector:'Arts and crafts',status:'In preparation',role:'Marketplace',placement:'Ventures'},
  {name:'Wovriko',status:'Upcoming venture',placement:'Ventures'},
  ...projects.map(p=>({name:p.name,sector:p.kind,status:'Listed',role:p.id==='els'?'Community':'Free project',
    text:p.text,url:p.url,placement:p.id==='els'?'Work, Home and Community':'Work and Home'})),
  {name:'Md. Nazmul Hasan Bhuiyan',sector:'Shafol',role:'Founder',status:'Listed',placement:'About'},
  ...demos.map(([name,sector,url,id])=>({name,sector,url,role:'Demo',status:url?'Fictional':'On hold',
    placement:!url?'Private':['red-queen','sadaikhana'].includes(id)?'Website demos, Work and Home':'Website demos'}))
]
const types={'.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.js':'text/javascript','.html':'text/html; charset=utf-8'}
const previewPages=new Set(['/',...Object.values(editable).map(f=>f.path.split('#')[0])])
const duration=30*60*1000
function validate({copy,featured}){
  if (!copy || typeof copy!=='object' || Array.isArray(copy) || !projects.some(p=>p.id===featured))return
  const draft={copy:{},featured}
  for(const [key,value] of Object.entries(copy)){
    if(!Object.hasOwn(editable,key) || typeof value!=='string' || !value.trim() || value.length>editable[key].max)return
    if(value.trim()!==editable[key].text)draft.copy[key]=value.trim()
  }
  return draft
}

export function editor({db,approve,privateEntries=[],now=Date.now}){
  db.exec('CREATE TABLE IF NOT EXISTS drafts (revision INTEGER PRIMARY KEY, content TEXT NOT NULL)')
  const last=db.prepare('SELECT * FROM drafts ORDER BY revision DESC LIMIT 1')
  const save=db.prepare('INSERT INTO drafts VALUES (?,?) ON CONFLICT DO NOTHING')
  let session,pending=false
  return createServer(async(req,res)=>{
    const path=req.url
    const host='127.0.0.1:'+req.socket.localPort
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Robots-Tag','noindex, nofollow')
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; img-src 'self' data:")
    const json=(status,data)=>res.writeHead(status,{'Content-Type':'application/json'}).end(JSON.stringify(data))
    const error=(status,message)=>json(status,{error:message})
    if(req.headers.host!==host)return error(403,'Access denied.')
    if(req.method==='GET'){
      const asset=path==='/'?'/index.html':path
      const source=['/index.html','/editor.css','/editor.js'].includes(asset)?'flagship/editor':
        /^\/(?:(?:site|landing|hub|services)\.css|logo-mark\.png|media\/gallery\/[\w-]+\.webp|(?:media\/|fonts\/|demo-)[\w-]+\.(?:webp|woff2|png|jpg))$/.test(asset)?'dist':null
      if(!source)return error(404,'Unavailable.')
      try{
        const file=await readFile(source+asset)
        return res.writeHead(200,{'Content-Type':types[extname(asset)]}).end(file)
      }catch{return error(404,'Unavailable.')}
    }
    if(req.method!=='POST' || req.headers.origin!=='http://'+host || req.headers['content-type']!=='application/json')
      return error(403,'Access denied.')
    if(path==='/sign-in'){
      if(pending)return error(409,'Another sign-in is waiting for approval.')
      pending=true
      try{
        const label=req.headers['x-workspace']
        if(!/^[a-z]{3,12}-[a-z]{3,12}$/.test(label||'') || !await approve(label))
          return error(403,'Access denied. Request approval again.')
        session={token:randomBytes(32).toString('hex'),expires:now()+duration}
        return json(200,{token:session.token,duration})
      }catch{return error(403,'Sign-in timed out. Try again.')}
      finally{pending=false}
    }
    const authorised=()=>session && session.expires>now() && req.headers.authorization==='Bearer '+session.token
    const expired=()=>error(401,'Session expired. Sign in again.')
    if(!authorised())return expired()
    if(path==='/sign-out'){
      session=null
      return json(200,{})
    }
    if(!['/workspace','/preview','/save'].includes(path))return error(403,'Access denied.')
    let data
    try{
      const chunks=[]
      let size=0
      for await(const chunk of req){
        size+=chunk.length
        if(size>32768)return error(413,'Draft too large.')
        chunks.push(chunk)
      }
      data=JSON.parse(Buffer.concat(chunks).toString())
    }catch{return error(400,'Check the draft format.')}
    if(!authorised())return expired()
    try{
      const current=last.get()
      const revision=current?.revision??0
      if(path==='/workspace')return json(200,{revision,fields,projects,
        directory:[...directory,...privateEntries.map(entry=>({...entry,placement:'Private'}))],
        draft:current?JSON.parse(current.content):{copy:{},featured:'els'}})
      const draft=data && validate(data)
      if(!draft || Object.keys(data).some(key=>!['revision','path','copy','featured'].includes(key)))
        return error(422,'Use the available fields and stay within their limits.')
      if(path==='/save'){
        if(data.revision!==revision || !save.run(revision+1,JSON.stringify(draft)).changes)
          return error(409,'A newer draft exists. Sign in again to load it.')
        return json(200,{revision:revision+1})
      }
      if(!previewPages.has(data.path))return error(422,'Choose a page to preview.')
      const slug=data.path==='/'?'index':data.path.slice(1)
      const page=pagesFor(draft)[slug]
      const html=layout(slug,page).replace(/<script[^>]*><\/script>/g,'')
        .replace(/<link [^>]*href="\/(?:motion\.css|app\.webmanifest)"[^>]*>/g,'')
        .replace(/(<a [^>]*?)href="[^"]*"/g,'$1tabindex="-1"').replaceAll('loading="lazy"','loading="eager"')
      return json(200,{html})
    }catch{return error(500,'Cannot read or save this draft. Check local storage.')}
  })
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  await mkdir('.local-data',{recursive:true})
  const privateEntries=await readFile('.local-data/directory.json','utf8').then(JSON.parse,e=>{
    if(e.code==='ENOENT')return []
    throw e
  })
  const approve=async label=>{
    if(!process.stdin.isTTY)return false
    const terminal=createInterface({input:process.stdin,output:process.stdout})
    try{
      const answer=await terminal.question('Editor sign-in for '+label+'. If this matches your browser, type allow. ',{signal:AbortSignal.timeout(60000)})
      return answer.trim()==='allow'
    }finally{terminal.close()}
  }
  editor({db:new DatabaseSync('.local-data/drafts.sqlite'),approve,privateEntries})
    .listen(4174,'127.0.0.1',()=>console.log('Open http://127.0.0.1:4174/ and approve your own sign-in here.'))
}
