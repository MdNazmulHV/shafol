import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFile} from 'node:fs/promises'
import {editor} from '../editor/server.mjs'
import {editable,projects} from '../directory.mjs'

async function setup(t){
  const db=new DatabaseSync(':memory:')
  let allow=false,time=0
  const server=editor({db,approve:async()=>allow,now:()=>time,privateEntries:[{name:'Private item'}]})
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  t.after(()=>{server.close(); db.close()})
  const root='http://127.0.0.1:'+server.address().port
  let token=''
  const post=(path,body={},origin=root)=>fetch(root+'/'+path,{method:'POST',headers:{
    'Content-Type':'application/json',Origin:origin,Authorization:'Bearer '+token,'X-Workspace':'blue-door'
  },body:JSON.stringify(body)})
  async function login(){
    allow=true
    const res=await post('sign-in')
    assert.equal(res.status,200)
    token=(await res.json()).token
  }
  return {root,post,login,expire:()=>{time+=1800000}}
}

test('editor denies unapproved, expired and signed-out sessions and never serves enquiries',async t=>{
  const {root,post,login,expire}=await setup(t)
  assert.equal((await post('sign-in')).status,403)
  assert.equal((await post('sign-in',{},'http://other.invalid')).status,403)
  for(const path of ['workspace','save','preview'])assert.equal((await post(path)).status,401)
  for(const path of ['/workspace','/drafts.sqlite','/.local-data/directory.json','/api/meeting'])
    assert.equal((await fetch(root+path)).status,404)
  await login()
  for(const path of ['publish','enquiries','api/meeting'])assert.equal((await post(path)).status,403)
  const res=await post('workspace')
  assert.equal(res.headers.get('cache-control'),'no-store')
  assert.match(await res.text(),/Private item/)
  expire()
  for(const path of ['workspace','save','preview'])assert.equal((await post(path)).status,401)
  await login()
  assert.equal((await post('sign-out')).status,200)
  assert.equal((await post('workspace')).status,401)
})

test('all 15 fields preview escaped copy, only real projects can lead and drafts never publish',async t=>{
  const {post,login}=await setup(t)
  await login()
  const original=await readFile('dist/index.html','utf8')
  const draft={revision:0,copy:{intro:'Test <label> & sample'},featured:'omni'}
  assert.equal(Object.keys(editable).length,15)
  for(const field of Object.values(editable)){
    const res=await post('preview',{...draft,path:field.path.split('#')[0],copy:{[field.key]:draft.copy.intro}})
    const {html}=await res.json()
    assert.ok(html.includes('Test &lt;label&gt; &amp; sample'),field.key)
    assert.doesNotMatch(html,/<script|<a [^>]*href=|Private item/)
  }
  for(const {id} of projects){
    const {html}=await (await post('preview',{...draft,path:'/',featured:id})).json()
    assert.equal(html.match(/class="show" id="view-(\w+)"/)[1],id)
  }
  for(const change of [{copy:{intro:' '}},{copy:{intro:'x'.repeat(129)}},{copy:{status:'test'}},{featured:'orbit'},{url:'sample'}])
    assert.equal((await post('save',{...draft,...change})).status,422)
  assert.equal((await post('save',draft)).status,200)
  assert.equal((await post('save',draft)).status,409)
  await post('sign-out')
  await login()
  const data=await (await post('workspace')).json()
  assert.equal(data.revision,1)
  assert.deepEqual(data.draft.copy,draft.copy)
  assert.equal(data.draft.featured,'omni')
  assert.equal(await readFile('dist/index.html','utf8'),original)
  assert.doesNotMatch(original,/Private item|Test &lt;label|\/editor/)
})

test('the script-free landing preview can load its styles and approved local artwork',async t=>{
  const {root,post,login}=await setup(t)
  await login()
  const {html}=await (await post('preview',{path:'/',copy:{},featured:'japan'})).json()
  const files=new Set([...html.matchAll(/(?:href|src|srcset)="(\/[^"]+)"/g)].map(match=>match[1]))
  assert.ok(files.has('/landing.css')&&files.has('/hub.css')&&files.has('/media/gallery/japan.webp'))
  for(const path of files){
    const asset=await fetch(root+path)
    assert.equal(asset.status,200,path)
    await asset.arrayBuffer()
  }
  for(const path of ['/hub.js','/reel.js','/media/gallery/japan.js','/media/gallery/nested/els.webp'])
    assert.equal((await fetch(root+path)).status,404)
})
