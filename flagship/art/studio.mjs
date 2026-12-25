// Optional art studio. Draws physical miniatures offline. No three.js payload on the website.
import {chromium} from '../../.preview/node_modules/playwright-core/index.mjs'
import sharp from '../../.preview/node_modules/sharp/lib/index.js'
import {readFile} from 'node:fs/promises'

const draft=process.argv.includes('--draft')
const objects=process.argv.slice(2).filter(s=>!s.startsWith('--'))
const sources={
  '/models.js':'flagship/art/maquettes.js',
  '/three.module.js':'.preview/node_modules/three/build/three.module.js',
  '/three.core.js':'.preview/node_modules/three/build/three.core.js',
  '/round.js':'.preview/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js'
}
const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-sync']
})
try{
  const page=await browser.newPage()
  page.on('pageerror',e=>console.log(e.message))
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
  await page.route('**/*',async route=>{
    const path=new URL(route.request().url()).pathname
    if(path==='/')return route.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"/three.module.js"}}</script>'})
    if(Object.hasOwn(sources,path))return route.fulfill({contentType:'text/javascript',body:await readFile(sources[path])})
    return route.abort()
  })
  for(const name of objects){
    if(!/^[a-z]+$/.test(name))throw Error('Expected a model name')
    await page.goto('http://127.0.0.1/')
    const frame=await page.evaluate(async params=>(await import('/models.js')).render(...params),[name,draft?720:1800,draft?4:28])
    const output=draft?'.preview/'+name+'.png':'flagship/media/'+name+'.webp'
    const pixels=sharp(Buffer.from(frame.split(',')[1],'base64'))
    const result=await (draft?pixels.png():pixels.resize(1320).webp({quality:92})).toFile(output)
    console.log(output,result.width,result.height,result.size)
  }
}finally{await browser.close()}
