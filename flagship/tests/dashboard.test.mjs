import {test} from 'node:test'
import assert from 'node:assert/strict'
import {application,localStore} from '../server.mjs'

const request={name:'Sample only',contact:'+8800000000000',message:'See <script>bad()</script>',intent:'meeting',need:'A new website',preferred:'Tuesday, Dhaka time',whatsapp:'yes'}
async function fixture(t){
  let time=1
  const alerts=[]
  const store=localStore(':memory:',(channel,message)=>{
    alerts.push({channel,message})
    if(channel==='email') throw Error('Simulated failure')
  })
  const app=application({...store,approve:async label=>label==='local-test',now:()=>time})
  await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve))
  t.after(()=>{app.close();store.db.close()})
  const origin='http://127.0.0.1:'+app.address().port
  const call=(path,body,cookie='',ref=origin)=>fetch(origin+path,{
    headers:{origin:ref,cookie,accept:'application/json','content-type':'application/x-www-form-urlencoded'},
    method:body?'POST':'GET',body:body?new URLSearchParams(body):undefined,redirect:'manual'
  })
  const login=async()=>{
    const res=await call('/api/sign-in',{label:'local-test'})
    assert.equal(res.status,303)
    assert.match(res.headers.get('set-cookie'),/HttpOnly.*SameSite=Strict/)
    return res.headers.get('set-cookie').split(';')[0]
  }
  return {call,login,alerts,db:store.db,expire:()=>{time+=1800001}}
}

test('dashboard denies reads and updates before login, after sign-out and after expiry',async t=>{
  const {call,login,expire}=await fixture(t)
  const denied=async cookie=>{
    assert.equal((await call('/dashboard',null,cookie)).status,401)
    assert.equal((await call('/api/status',{},cookie)).status,401)
  }
  await denied('')
  assert.equal((await call('/api/sign-in',{label:'wrong-test'})).status,403)
  const cookie=await login()
  assert.equal((await call('/api/status',{},cookie,'http://other.invalid')).status,403)
  assert.equal((await call('/dashboard',null,cookie)).status,200)
  assert.equal((await call('/api/sign-out',{},cookie)).status,303)
  await denied(cookie)
  const next=await login()
  expire()
  await denied(next)
})

test('saved once even when alert fails, status changes persist and WhatsApp draft requires consent',async t=>{
  const {call,login,alerts,db}=await fixture(t)
  for(const data of [request,request,{...request,preferred:'',intent:'question',whatsapp:''}])
    assert.equal((await call('/api/meeting',data)).status,201)
  assert.equal(alerts.length,4)
  assert.ok(alerts.every(a=>a.message==='New Shafol request. Sign in to review.'))
  const cookie=await login()
  const view=async()=> (await call('/dashboard',null,cookie)).text()
  const html=await view()
  assert.match(html,/Email failed/)
  assert.match(html,/Tuesday, Dhaka time/)
  assert.doesNotMatch(html,/<script>bad|wa\.me/)
  assert.equal(html.split('WhatsApp draft').length,2)
  const key=db.prepare("select request_key from meeting_requests where intent='meeting'").get().request_key
  assert.equal((await call('/api/status',{key,status:'invalid'},cookie)).status,422)
  for (const status of ['Follow up','Meeting confirmed','Closed']){
    assert.equal((await call('/api/status',{key,status,schedule:'Tuesday at 10 AM, Dhaka'},cookie)).status,303)
    assert.equal(db.prepare('select status from meeting_requests where request_key=?').get(key).status,status)
  }
  assert.match(await view(),/Tuesday at 10 AM/)
  assert.equal(db.prepare('select count(*) n from meeting_requests').get().n,2)
})
