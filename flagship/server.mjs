import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {mkdirSync} from 'node:fs'
import {resolve,extname} from 'node:path'
import {pathToFileURL} from 'node:url'
import {intake,topics} from './intake.mjs'
import {publicNotice,previewNotice} from './pages.mjs'
import hosting from '../vercel.json' with {type:'json'}
import {contact,localContact} from './contact.mjs'
import {localRateLimit} from './rate-limit.mjs'
import {DatabaseSync} from 'node:sqlite'

export function localStore(filename) {
  const db=new DatabaseSync(filename)
  db.exec('PRAGMA busy_timeout=1000')
  db.exec('CREATE TABLE IF NOT EXISTS meeting_requests (request_key TEXT PRIMARY KEY, name TEXT, contact TEXT, business TEXT, need TEXT, message TEXT, intent TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)')
  const insert=db.prepare('INSERT INTO meeting_requests (request_key,name,contact,business,need,message,intent) VALUES (?,?,?,?,?,?,?) ON CONFLICT(request_key) DO NOTHING')
  return {db,limit:localRateLimit(db),save:r=>insert.run(r.request_key,r.name,r.contact,r.business,r.need,r.message,r.intent)}
}

const aliases=new Map(hosting.redirects.filter(r=>!r.has && r.destination.startsWith('/')).map(r=>[r.source,r.destination]))
aliases.set('/index.html','/')
function redirect(destination,query){
  const target=new URL(destination,'http://localhost')
  if (target.pathname==='/contact') for(const [key,value] of new URLSearchParams(query)){
    if ((key==='topic' && Object.hasOwn(topics,value)) || (key==='intent' && ['question','meeting'].includes(value)) ||
        (key==='goal' && /^[0-5]$/.test(value)) || (/^role[0-3]$/.test(key) && /^[01]$/.test(value)))
      target.searchParams.append(key,value)
  }
  return target.pathname+target.search+target.hash
}
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain','.woff2':'font/woff2','.glb':'model/gltf-binary'}
export function application({save,limit,now,root='dist'}) {
  const respond=intake({save,limit,now,local:true})
  return createServer(async (req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
    res.setHeader('X-Robots-Tag','noindex')
    res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'; img-src 'self' data:")
    res.setHeader('Cache-Control','no-store')
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '')) {
      res.writeHead(403).end()
      return
    }
    const [path,query]=req.url.split(/\?(.*)/)
    const suffix=query?'?'+query:''
    if (path==='/api/meeting') return respond(req,res)
    if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end()
    if (aliases.has(path)) return res.writeHead(308,{location:redirect(aliases.get(path),query)}).end()
    const missing=async()=>{
      const body=await readFile(resolve(root,'404.html')).catch(()=>Buffer.from('Missing page'))
      res.writeHead(404,{'Content-Type':mime['.html']}).end(body)
    }
    if (!/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]*(?:\.[a-z0-9]+)?$/.test(path)) return missing()
    if (path!=='/' && path.endsWith('/')) return res.writeHead(308,{location:path.slice(0,-1)+suffix}).end()
    if (path.endsWith('.html')) return res.writeHead(308,{location:path.slice(0,-5)+suffix}).end()
    const file=path==='/'?'index.html':path.slice(1)+(extname(path)?'':'.html')
    const type=mime[extname(file)]
    if (!type) return missing()
    try {
      const body=await readFile(resolve(root,file))
      res.writeHead(file==='404.html'?404:200,{'Content-Type':type})
      if (typeof save==='function' && typeof limit==='function'){
        if (file==='contact.html') return res.end(body.toString().replace(contact,localContact(query)))
        if (file==='privacy.html') return res.end(body.toString().replace(publicNotice,previewNotice))
      }
      res.end(body)
    } catch {
      return missing()
    }
  })
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
  mkdirSync('.local-data',{recursive:true})
  const store=localStore('.local-data/preview.sqlite')
  const port=Number(process.env.PORT || 4173)
  application(store).listen(port,'127.0.0.1',()=>console.log('Shafol preview http://127.0.0.1:'+port+' (local test data only)'))
}
