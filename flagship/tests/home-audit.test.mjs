// Regression checks for the landing page. Other routes keep their existing layout.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gallery} from '../gallery.mjs'
import {pagesFor} from '../pages.mjs'
import {layout} from '../components.mjs'

const pages=pagesFor()
const home=layout('index',pages.index)
const content=pages.index.content
test('An owner sees a specific offer, a project and package scope before the tools',()=>{
  assert.match(content,/<h1>.*[Ww]ebsites.*[Ss]mall businesses.*<\/h1>/)
  assert.match(content,/Bangladesh/)
  assert.match(home,/<nav aria-label="Mobile">[^]*?href="#tools">Free tools/)
  assert.equal((home.match(/<details class="footer-group"/g)||[]).length,4)
  assert.doesNotMatch(layout('work',pages.work),/footer-group/)
  const prices=content.slice(content.indexOf('What a website costs'),content.indexOf('id="tools"'))
  assert.match(prices,/Essential[^]*?services[^]*?Professional[^]*?Facebook Page[^]*?Google Business Profile[^]*?Custom[^]*?catalogue/i)
  assert.match(content,/confirm a time/i)
  assert.doesNotMatch(content,/Local preview|cover and reading link pending|fictional business/i)
})

test('Each real website has a guided inspection, and the logo strip avoids downloading full pages',async()=>{
  assert.match(home,/Drag to preview\. Tap to visit\./)
  assert.match(home,/data-play/)
  assert.match(home,/data-picker/)
  assert.equal((home.match(/data-brand="/g)||[]).length,11)
  for(const site of gallery){
    assert.ok(site.focusLabel && site.insight,site.name)
    for(const rect of [site.desktop,site.phone]){
      assert.equal(rect.length,4)
      assert.ok(rect.every(value=>value>0&&value<=100),site.name)
    }
  }
  const strip=content.split('<section class="partners-strip"')[1].split('</section>')[0]
  assert.doesNotMatch(strip,/-detail\.webp/)
  for(const [,path] of strip.matchAll(/src="(\/media\/[^"]+)"/g)){
    assert.ok((await readFile('dist'+path)).length<65000,path)
  }
  assert.match(strip,/Community project/)
  assert.match(strip,/proposed|pending/i)
})

test('The sales check has a practical example and points to the order test',()=>{
  assert.match(content,/blue vase/i)
  assert.match(content,/href="#test-order"/)
  assert.match(content,/data-check="2"/)
  assert.match(content,/data-answer="no"/)
  assert.equal((content.match(/class="story-step"/g)||[]).length,3)
})
