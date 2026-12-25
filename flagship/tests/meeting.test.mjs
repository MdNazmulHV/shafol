import test from 'node:test'
import assert from 'node:assert/strict'
import {application,localStore} from '../server.mjs'
import {validate,hostedWriter} from '../intake.mjs'

const example = {name:'Test Visitor',contact:'test@example.invalid',need:'A new website',business:'',message:'Local test only.',intent:'meeting'}

async function setup(t, save) {
  const store = localStore(':memory:')
  const server = application({save:save || store.save})
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>{server.close();store.db.close()})
  const origin = 'http://127.0.0.1:'+server.address().port
  const post = (body,headers={})=>fetch(origin+'/api/meeting',{
    method:'POST',headers:{origin,accept:'application/json','content-type':'application/json',...headers},
    body:typeof body==='string'?body:JSON.stringify(body)
  })
  return {origin,post,rows:()=>store.db.prepare('select * from meeting_requests').all()}
}

test('normalises phone digits, accepts multilingual goals, rejects unknown fields and spam',()=>{
  const good=validate({...example,contact:'+৮৮০ (১৭০) ০০০-০০০০',message:'সফল'})
  assert.deepEqual(good.errors,{})
  assert.equal(good.record.contact,'+8801700000000')
  for (const patch of [{role:'admin'},{website:'bad'},{message:' '},{name:'x'.repeat(81)},{contact:'me@'},{need:'Fake'},{business:15},{message:'x'.repeat(1501)}])
    assert.ok(Object.keys(validate({...example,...patch}).errors).length)
})

test('JSON and plain HTML share a deduplicating writer and honest local result',async t=>{
  const {post,rows}=await setup(t)
  const first=await post(example)
  assert.equal(first.status,201)
  assert.equal((await first.json()).local,true)
  const second=await post(new URLSearchParams(example).toString(),{'content-type':'application/x-www-form-urlencoded',accept:'text/html'})
  assert.equal(second.status,201)
  assert.match(await second.text(),/saved locally/)
  assert.equal(rows().length,1)
  assert.equal(rows()[0].need,example.need)
  assert.equal(rows()[0].intent,'meeting')
  assert.equal((await post({...example,intent:'question'})).status,201)
  assert.equal(rows()[1].intent,'question')
})

test('method, origin, type, size and field guards all run before storage',async t=>{
  const {origin,post,rows}=await setup(t)
  assert.equal((await fetch(origin+'/api/meeting')).status,405)
  assert.equal((await post(example,{origin:'https://other.invalid'})).status,403)
  assert.equal((await post(example,{'sec-fetch-site':'cross-site'})).status,403)
  assert.equal((await post(example,{'content-type':'text/plain'})).status,415)
  assert.equal((await post('x'.repeat(16385))).status,413)
  assert.equal((await post('{')).status,400)
  assert.equal((await post({...example,contact:'invalid'})).status,422)
  assert.deepEqual(rows(),[])
})

test('limits bursts and avoids disclosing provider failures',async t=>{
  const {post}=await setup(t,()=>{ throw Error('sensitive details') })
  for (let i=0;i<10;i++) {
    const res=await post(example)
    assert.equal(res.status,503)
    assert.doesNotMatch(await res.text(),/sensitive details/)
  }
  assert.equal((await post(example)).status,429)
})

test('hosted writer requires matching server settings and explicit write confirmation, with no live fetches',async()=>{
  const env={SHAFOL_CONFIRMED_PROJECT:'a'.repeat(20),SHAFOL_INSERT_KEY:'fake'}
  const requests=[]
  const send=async (url,init)=>{requests.push({url,init});return {status:201}}
  const save=hostedWriter(env,send)
  await assert.rejects(save(example))
  env.SHAFOL_SUPABASE_URL='https://wrong.invalid'
  await assert.rejects(save(example))
  assert.equal(requests.length,0)
  env.SHAFOL_SUPABASE_URL='https://'+env.SHAFOL_CONFIRMED_PROJECT+'.supabase.co'
  env.VERCEL_ENV='preview'
  await assert.rejects(save(example))
  assert.equal(requests.length,0)
  env.VERCEL_ENV='production'
  await save(example)
  assert.equal(requests.length,1)
  assert.equal(requests[0].init.method,'POST')
  assert.equal(requests[0].init.redirect,'error')
  assert.match(requests[0].init.headers.Prefer,/return=minimal/)
  await assert.rejects(hostedWriter(env,async()=>({status:401}))(example))
})
