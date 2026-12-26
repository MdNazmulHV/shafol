import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {application,localStore} from '../server.mjs'
import {intake,validate,hostedWriter} from '../intake.mjs'

const example = {name:'Test Visitor',contact:'test@example.invalid',need:'A new website',business:'',message:'Local test only.',intent:'meeting'}

async function setup(t, {filename=':memory:',...options}={}) {
  const store = localStore(filename)
  const server = application({...store,...options})
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const close=()=>{
    if (server.listening) server.close()
    if (store.db.isOpen) store.db.close()
  }
  t.after(close)
  const origin = 'http://127.0.0.1:'+server.address().port
  const post = (body,headers={})=>fetch(origin+'/api/meeting',{
    method:'POST',headers:{origin,accept:'application/json','content-type':'application/json',...headers},
    body:typeof body==='string'?body:JSON.stringify(body)
  })
  return {origin,post,close,db:store.db,rows:()=>store.db.prepare('select * from meeting_requests').all()}
}

test('normalises phone digits, accepts multilingual goals, rejects unknown fields and spam',()=>{
  const good=validate({...example,contact:'+৮৮০ (১৭০) ০০০-০০০০',message:'সফল'})
  assert.deepEqual(good.errors,{})
  assert.equal(good.record.contact,'+8801700000000')
  for (const patch of [{role:'admin'},{website:'bad'},{message:' '},{name:'x'.repeat(81)},{contact:'me@'},{need:'Fake'},{business:15},{message:'x'.repeat(1501)}])
    assert.ok(Object.keys(validate({...example,...patch}).errors).length)
})

test('all three owner journeys accept a local meeting request with its topic intact',async t=>{
  const {post,rows}=await setup(t)
  const topics=['Starting a business','Business consulting','Digital setup']
  for (const need of topics) assert.equal((await post({...example,need})).status,201)
  assert.deepEqual(rows().map(row=>row.need).sort(),topics.sort())
})

test('script-free corrections keep escaped text, topic and consent without putting data into URLs',async t=>{
  const {post}=await setup(t)
  const data={...example,contact:'wrong',preferred:'Next week',whatsapp:'yes',message:'Test </textarea> & $&'}
  const res=await post(new URLSearchParams(data).toString(),{accept:'text/html','content-type':'application/x-www-form-urlencoded'})
  const body=await res.text()
  assert.equal(res.status,422)
  assert.ok(body.includes('Test &lt;/textarea&gt; &amp; $&amp;'))
  assert.ok(body.includes('value="Next week"'))
  assert.ok(body.includes('data-topic="new" selected'))
  assert.ok(body.includes('value="yes" checked'))
  assert.ok(!body.includes('href="/contact?message='))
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
  const question=await post({...example,intent:'question'})
  assert.equal(question.status,201)
  assert.match((await question.json()).message,/question saved locally/)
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
  const {post}=await setup(t,{save(){ throw Error('sensitive details') }})
  for (let i=0;i<10;i++) {
    const res=await post(example)
    assert.equal(res.status,503)
    assert.doesNotMatch(await res.text(),/sensitive details/)
  }
  assert.equal((await post(example)).status,429)
})

test('two local servers and a restart share one limit, ignoring forwarded addresses',async t=>{
  let time=1234
  const filename=join(mkdtempSync(join(tmpdir(),'shafol-test-')),'limits.sqlite')
  const options={filename,now:()=>time}
  const first=await setup(t,options)
  const second=await setup(t,options)
  const results=await Promise.all(Array.from({length:16},(_,i)=>
    (i%2 ? first : second).post({...example,message:'Sample '+i},{
      'x-vercel-forwarded-for':'192.0.2.'+i,'x-forwarded-for':'192.0.2.'+i
    })))
  assert.equal(results.filter(res=>res.status===201).length,10)
  assert.equal(results.filter(res=>res.status===429 && res.headers.get('retry-after')==='60').length,6)
  assert.equal(first.rows().length,10)
  first.close()
  second.close()

  time+=59001
  const restarted=await setup(t,options)
  const blocked=await restarted.post(new URLSearchParams(example).toString(),{
    accept:'text/html','content-type':'application/x-www-form-urlencoded'
  })
  assert.equal(blocked.status,429)
  assert.equal(blocked.headers.get('retry-after'),'1')
  const retryPage=await blocked.text()
  assert.match(retryPage,/wait 1 second /)
  assert.ok(retryPage.includes(example.message))
  assert.equal(restarted.rows().length,10)
  time+=999
  assert.equal((await restarted.post(example)).status,201)
  assert.equal(restarted.rows().length,11)
})

test('only pseudonymous counters are retained, with bounded capacity and expiry',t=>{
  const {db,limit}=localStore(':memory:')
  t.after(()=>db.close())
  const count=()=>db.prepare('SELECT count(*) AS n FROM meeting_rate_limits').get().n
  assert.equal(limit('192.0.2.1',0),0)
  const counter=db.prepare('SELECT * FROM meeting_rate_limits').get()
  assert.deepEqual(Object.keys(counter),['client_id','attempts','expires_at'])
  assert.match(counter.client_id,/^[a-f0-9]{64}$/)
  for (let i=1;i<4096;i++) assert.equal(limit('2001:db8::'+i,1000),0)
  assert.equal(limit('192.0.2.2',5000),55)
  assert.equal(limit('192.0.2.1',5000),0)
  assert.equal(count(),4096)
  assert.equal(limit('192.0.2.2',60000),0)
  assert.equal(count(),4096)
  assert.equal(limit('192.0.2.2',61000),0)
  assert.equal(count(),1)
})

test('a limiter outage prevents storage and rolls back before retry',async t=>{
  let writes=0
  const {post,db}=await setup(t,{save(){ writes++ }})
  db.exec('PRAGMA query_only=ON')
  const failed=await post(example)
  assert.equal(failed.status,503)
  assert.doesNotMatch(await failed.text(),/sqlite|readonly|meeting_rate/i)
  const page=await post(new URLSearchParams(example).toString(),{
    accept:'text/html','content-type':'application/x-www-form-urlencoded'
  })
  assert.equal(page.status,503)
  assert.ok((await page.text()).includes(example.message))
  assert.equal(writes,0)
  db.exec('PRAGMA query_only=OFF')
  assert.equal((await post(example)).status,201)
  assert.equal(writes,1)
})

test('hosted intake cannot write without an approved shared limiter',async()=>{
  let writes=0
  const handle=intake({save(){ writes++ }})
  const req={method:'POST',body:example,headers:{
    origin:'https://shafol.dpdns.org',accept:'application/json',
    'content-type':'application/json','x-vercel-forwarded-for':'192.0.2.1'
  },async *[Symbol.asyncIterator](){}}
  const res={setHeader(){},end(){}}
  await handle(req,res)
  assert.equal(res.statusCode,503)
  assert.equal(writes,0)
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
