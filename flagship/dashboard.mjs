// Local preview only. The server never serves this module or exports it to dist.
import {randomBytes} from 'node:crypto'
import {createInterface} from 'node:readline/promises'
import {escapeText as esc} from './components.mjs'

export async function terminalApproval(label){
  if(!process.stdin.isTTY)return false
  const terminal=createInterface({input:process.stdin,output:process.stdout})
  try{
    const answer=await terminal.question('Dashboard sign-in for '+label+'. If this matches your browser, type allow. ',{signal:AbortSignal.timeout(60000)})
    return answer.trim()==='allow'
  }finally{terminal.close()}
}

const states=['New','Follow up','Meeting confirmed','Closed']
const shell=(title,body)=>`<!doctype html><html lang="en"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title} | Shafol</title><link rel="stylesheet" href="/site.css">
  </head><body><main class="wrap inbox"><h1>${title}</h1>${body}</main></body></html>`

function signIn(){
  const label='local-'+randomBytes(5).toString('hex')
  return shell('Owner sign-in',`<p>Only Nazmul can review test requests. Keep the local preview terminal open.</p>
    <form action="/api/sign-in" method="post">
      <input type="hidden" name="label" value="${label}">
      <p>After you select Sign in, check that the terminal shows <strong>${label}</strong>. Type <strong>allow</strong> there to continue.</p>
      <button class="button">Sign in</button>
    </form><a class="link" href="/">Return home</a>`)
}
function entry(r){
  return `<article id="r-${r.request_key}">
    <div><h2>${esc(r.name)}</h2><p>${esc(r.business)} ${esc(r.contact)}</p>
    <p><strong>${r.intent==='question'?'Question':'Meeting request'}</strong> · ${esc(r.need)}<br>${esc(r.created_at)} UTC</p>
    <p class="message">${esc(r.message)}</p>
    ${r.preferred?'<p>Preferred time · '+esc(r.preferred)+'</p>':''}
    ${r.whatsapp?`<details><summary>WhatsApp draft</summary>
      <label>Local rehearsal only. Nothing is sent.
      <textarea rows="4">Hello ${esc(r.name)}, this is Nazmul from Shafol. Thanks for your enquiry. ${r.intent==='meeting'?'What time would suit you?':'How can I help?'}</textarea></label></details>`:''}
    </div>
    <div><form method="post" action="/api/status">
      <input name="key" type="hidden" value="${r.request_key}">
      <label>Status<select name="status">${states.map(s=>'<option'+(s===r.status?' selected':'')+'>'+s+'</option>').join('')}</select></label>
      <label class="field">Follow-up or agreed meeting time<input name="schedule" maxlength="120" value="${esc(r.schedule)}"></label>
      <button class="button">Save status</button>
    </form>
    <p>Email ${esc(r.email_alert)} · WhatsApp ${esc(r.chat_alert)}</p></div></article>`
}
function inbox(db,filter){
  const rows=db.prepare("SELECT * FROM meeting_requests WHERE ?='' OR status=? ORDER BY created_at DESC, rowid DESC").all(filter,filter)
  return shell('Requests',`<form method="post" action="/api/sign-out"><button class="link">Sign out</button></form>
    <p>Local preview for Nazmul. Alerts are simulated. A status change sends nothing.</p>
    <nav class="jump" aria-label="Request status">${['',...states].map(s=>'<a class="link" '+(filter===s?'aria-current="page" ':'')+'href="/dashboard'+(s?'?status='+encodeURIComponent(s):'')+'">'+(s||'All')+'</a>').join('')}</nav>
    ${rows.map(entry).join('')||'<p>No requests here.</p>'}`)
}

export function dashboard(db,approve=terminalApproval,now=Date.now){
  let session,waiting=false
  return async (req,res,path,query)=>{
    const html=(status,body)=>res.writeHead(status,{'Content-Type':'text/html; charset=utf-8'}).end(body)
    const redirect=location=>res.writeHead(303,{location}).end()
    const denied=(code=401)=>html(code,shell('Sign-in required','<a class="link" href="/sign-in">Owner sign-in</a>'))
    const allowed=()=>session && now()<session.until && req.headers.cookie?.split(/; */).includes('shafol='+session.id)
    if(req.method==='GET' && path==='/sign-in')return html(200,signIn())
    if(path!=='/api/sign-in' && !allowed())return denied()
    if(req.method==='GET' && path==='/dashboard'){
      const status=new URLSearchParams(query).get('status')
      return html(200,inbox(db,states.includes(status)?status:''))
    }
    if(req.method!=='POST'||req.headers.origin!=='http://'+req.headers.host||
        req.headers['content-type']?.split(';')[0]!=='application/x-www-form-urlencoded')return denied(403)
    let raw=''
    for await(const part of req){
      raw+=part.toString('latin1')
      if(raw.length>2048)return res.writeHead(413).end()
    }
    const form=new URLSearchParams(raw)
    if(path==='/api/sign-in'){
      const label=form.get('label')
      if(waiting||!/^local-[a-z0-9]{4,12}$/.test(label||''))return denied(403)
      waiting=true
      try{
        if(!await approve(label))return denied(403)
        session={id:randomBytes(32).toString('hex'),until:now()+1800000}
        res.setHeader('Set-Cookie','shafol='+session.id+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=1800')
        return redirect('/dashboard')
      }catch{return denied(403)}finally{waiting=false}
    }
    if(!allowed())return denied()
    if(path==='/api/sign-out'){
      session=null
      res.setHeader('Set-Cookie','shafol=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0')
      return redirect('/sign-in')
    }
    if(path!=='/api/status')return denied(403)
    const key=form.get('key'),status=form.get('status'),schedule=(form.get('schedule')||'').trim()
    if(!states.includes(status)||!(/^[a-f0-9]{64}$/.test(key))||schedule.length>120||/[\x00-\x1f]/.test(schedule)||
        (status==='Meeting confirmed'&&!schedule))
      return html(422,shell('Check the status','<p>Include the agreed time when confirming a meeting.</p><a class="link" href="/dashboard">Return to requests</a>'))
    const result=db.prepare('UPDATE meeting_requests SET status=?,schedule=? WHERE request_key=?').run(status,schedule,key)
    if(!result.changes)return res.writeHead(404).end()
    return redirect('/dashboard#r-'+key)
  }
}
