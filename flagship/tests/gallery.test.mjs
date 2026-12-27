import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtemp,readFile,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {refresh} from '../refresh.mjs'
import {gallery} from '../gallery.mjs'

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
