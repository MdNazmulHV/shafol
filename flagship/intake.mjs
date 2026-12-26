import {createHash} from 'node:crypto'
import {isIP} from 'node:net'

const fields = ['name', 'contact', 'business', 'need', 'message', 'website', 'intent', 'preferred', 'whatsapp']
export const topics = {
  start:'Starting a business', consulting:'Business consulting', digital:'Digital setup',
  new:'A new website', existing:'Improve an existing site', profiles:'Business profiles and content',
  venture:'A venture conversation', partner:'A B2B partnership', community:'A community website', other:'Something else'
}
export const needs = Object.values(topics)
const text = (value) => typeof value === 'string' ? value.trim().normalize('NFC') : ''

export function validate(data) {
  const errors = {}
  if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).some(key => !fields.includes(key) || typeof data[key] !== 'string')) {
    return {errors:{form:'Please check the form and try again.'}}
  }
  const [name, contact, business, need, message, trap, intent, time, whatsapp] = fields.map(key => text(data[key]))
  if (!['meeting','question'].includes(intent)) return {errors:{form:'Please choose a meeting or a question.'}}
  if (trap) return {errors:{form:'Please leave the website field empty.'}}
  const simple = (s,max) => s.length <= max && !/[\u0000-\u001f\u007f]/u.test(s)
  if (!name || !simple(name,80)) errors.name = 'Enter your name in 80 characters or fewer.'
  if (!simple(business,120)) errors.business = 'Use up to 120 characters.'
  const digits = contact.replace(/[০-৯]/g, d=>String(d.charCodeAt(0)-0x9e6)).replace(/[ ()-]/g,'')
  const phone = /^\+?[0-9]{7,15}$/.test(digits)
  if (!simple(contact,200) || (!phone && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(contact))) errors.contact = 'Enter an email address or phone number.'
  const preferred=intent==='meeting'?time:''
  if (!simple(preferred,100)) errors.preferred='Use up to 100 characters for a meeting time.'
  if (whatsapp && (whatsapp!=='yes' || !phone)) errors.whatsapp='Enter a phone number above or clear WhatsApp permission.'
  if (!needs.includes(need)) errors.need = 'Choose what you want to discuss.'
  if (!message || message.length > 1500 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/u.test(message)) errors.message = 'Describe your goal in up to 1,500 characters.'
  return {errors,record:{name, contact:phone ? digits : contact, business, need, message, intent, preferred, whatsapp:whatsapp==='yes'}}
}

// The local server injects a SQLite writer. The hosted handler never falls
// back to local or in-memory storage if its approved service is unavailable.
export function hostedWriter(env=process.env, send=fetch) {
  return async (record) => {
    const ref=env.SHAFOL_CONFIRMED_PROJECT
    const key=env.SHAFOL_INSERT_KEY
    if (env.VERCEL_ENV !== 'production' || !/^[a-z0-9]{19,20}$/.test(ref || '') || ref === 'qlejbzlrzipqjeccucxk' || !key ||
        env.SHAFOL_SUPABASE_URL !== 'https://'+ref+'.supabase.co') throw Error('Missing confirmed backend')
    const response=await send(env.SHAFOL_SUPABASE_URL+'/rest/v1/meeting_requests?on_conflict=request_key',{
      method:'POST', redirect:'error', signal:AbortSignal.timeout(6000),
      headers:{'content-type':'application/json',apikey:key,Prefer:'resolution=ignore-duplicates,return=minimal'},
      body:JSON.stringify(record)
    })
    if (response.status !== 201) throw Error('Storage did not confirm insert')
  }
}

export function intake({save, limit, local=false, now=Date.now, recover}) {
  return async function handle(req,res) {
    const json = (req.headers.accept || '').includes('application/json')
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Content-Type-Options','nosniff')
    let data
    function result(status,message,errors={}) {
      res.statusCode=status
      if (json) {
        res.setHeader('Content-Type','application/json; charset=utf-8')
        return res.end(JSON.stringify({message,errors,local}))
      }
      res.setHeader('Content-Type','text/html; charset=utf-8')
      if(local && recover && data && [422,429,503].includes(status))
        return res.end(recover(data,status===422?errors:{form:message}))
      res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Meeting request | Shafol</title><link rel="stylesheet" href="/site.css"><main class="wrap page"><h1>'+message+'</h1><p>'+Object.values(errors).join(' ')+'</p><a href="'+(status===201?'/':'/contact')+'">Back to '+(status===201?'Shafol':'contact')+'</a></main></html>')
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow','POST')
      return result(405,'Use the meeting form.')
    }
    const origin=local ? 'http://'+req.headers.host : 'https://shafol.dpdns.org'
    if (req.headers.origin!==origin || (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin')) return result(403,'Please use the form on this website.')
    const type=req.headers['content-type']?.split(';')[0]
    if (!['application/json','application/x-www-form-urlencoded'].includes(type)) return result(415,'Unsupported form type.')
    if (Number(req.headers['content-length']) > 16384) return result(413,'Please shorten your request.')
    const time=now()
    const address=local ? req.socket?.remoteAddress : req.headers['x-vercel-forwarded-for']
    // A missing or unavailable shared limiter must never allow a write.
    const unavailable=()=>result(503,'We could not confirm your request. Please try again.')
    let wait,stop
    if (typeof limit==='function' && isIP(address)){
      try { wait=await limit(address,time) } catch { wait=undefined }
    }
    if (!Number.isSafeInteger(wait) || wait<0) stop=unavailable
    else if (wait>0) {
      res.setHeader('Retry-After',String(wait))
      stop=()=>result(429,'Please wait '+wait+' second'+(wait===1?'':'s')+' before trying again.')
    }
    // Only a local, script-free retry needs the bounded form body to restore the fields.
    if (stop && (!local || json || type!=='application/x-www-form-urlencoded')) return stop()
    try {
      let raw=''
      for await (const chunk of req) {
        raw+=Buffer.from(chunk).toString('latin1')
        if (raw.length>16384) return result(413,'Please shorten your request.')
      }
      if (!raw && req.body && typeof req.body==='object') {
        if (Buffer.byteLength(JSON.stringify(req.body))>16384) return result(413,'Please shorten your request.')
        data=req.body
      } else {
        const body=Buffer.from(raw,'latin1').toString('utf8')
        data=type==='application/json' ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body))
      }
    } catch { return result(400,'Please check your form.') }
    if (stop) return stop()
    const {errors,record}=validate(data)
    if (Object.keys(errors).length) return result(422,'Check the highlighted fields.',errors)
    const fingerprint=createHash('sha256').update(JSON.stringify([Math.floor(time/86400000),record])).digest('hex')
    try {
      await save({...record, request_key:fingerprint})
    } catch {
      return unavailable()
    }
    const question=record.intent==='question'
    const reply=question ? 'We’ll reply using the contact details you provided.' : 'Request received. We’ll contact you to agree on a time.'
    const preview=question ? 'Test question saved locally. No message was sent.' : 'Test request saved locally. No meeting has been arranged.'
    return result(201,local ? preview : reply)
  }
}
