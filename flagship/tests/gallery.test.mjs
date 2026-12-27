import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,readFile,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {refresh} from '../refresh.mjs'
import {gallery} from '../gallery.mjs'
import {pagesFor} from '../pages.mjs'

test('one gallery drives a paired device view before the tools, with the draft feature preserved',async()=>{
  const {content}=pagesFor().index
  assert.ok(content.includes('data-project="els"'),'Expected a connected selection')
  assert.deepEqual([...content.matchAll(/data-project="([^"]+)"/g)].map(m=>m[1]),gallery.map(p=>p.id))
  assert.equal(new Set(gallery.map(p=>p.id)).size,gallery.length)
  assert.equal((content.match(/class="show"/g)||[]).length,1)
  assert.doesNotMatch(content,/Selected work|class="switches"|data-switcher/)
  assert.ok(content.indexOf('id="view-els"')>content.indexOf('class="demo-wall"'))
  assert.ok(content.indexOf('id="view-els"')<content.indexOf('id="tools"'))
  assert.doesNotMatch(content,/reel-controls|view-nav|view-links/)
  assert.match(content,/class="device-link"/)
  assert.equal((content.match(/class="story-step"/g)||[]).length,3)
  for(const {id,detail} of gallery){
    assert.ok(detail,id)
    for(const variant of ['','-phone']){
      const bytes=await readFile('dist/media/'+detail+variant+'.webp')
      assert.equal(bytes.toString('ascii',8,12),'WEBP')
    }
  }
  for(const id of ['els','japan','omni']){
    const draft=pagesFor({featured:id}).index.content
    assert.ok(draft.includes('class="show" id="view-'+id+'"'))
  }
  assert.ok(!content.includes('omnimorph.vercel.app'))
})

test('Preview refresh only accepts approved selections, preserves good files and retries each site independently',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'shafol-gallery-'))
  const src=join(dir,'source'),dist=join(dir,'output')
  const picture=id=>readFile(new URL('../media/gallery/'+id+'.webp',import.meta.url))
  let calls=0
  async function capture({id}){calls++;return picture(id)}
  await assert.rejects(refresh('https://unknown.invalid',capture,src,dist),/Unknown selection/)
  assert.equal(calls,0)
  const [first]=await refresh('els',capture,src,dist)
  assert.equal(first.status,'Updated')
  assert.deepEqual(await readdir(src),['els.webp'])
  const [retry]=await refresh('els',capture,src,dist)
  assert.equal(retry.status,'Unchanged')
  const reports=await refresh('all',p=>p.id==='els'?Buffer.from('blank'):capture(p),src,dist)
  assert.equal(reports.length,9)
  assert.match(reports[0].status,/Kept previous image/)
  assert.equal(reports.filter(r=>r.status==='Updated').length,8)
  await refresh('els',()=>{throw Error('offline')},src,dist)
  for(const {id} of gallery){
    const expected=await picture(id)
    for(const folder of [src,dist])assert.ok((await readFile(join(folder,id+'.webp'))).equals(expected))
  }
})
