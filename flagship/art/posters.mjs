// Offline render. The live site does not require the art tools or a remote renderer.
import {chromium} from '../../.preview/node_modules/playwright-core/index.mjs'
import sharp from '../../.preview/node_modules/sharp/lib/index.js'
import {readFile} from 'node:fs/promises'

const browser=await chromium.launch({
  executablePath:process.env.CHROMIUM||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-sync']
})
try{
  const page=await browser.newPage()
  await page.route('**/*',async route=>{
    const path=new URL(route.request().url()).pathname
    if(path==='/') return route.fulfill({contentType:'text/html',body:'<canvas></canvas>'})
    if(path==='/cove.js')return route.fulfill({contentType:'text/javascript',body:await readFile('flagship/cove.js')})
    if(path==='/horizon.webp')return route.fulfill({contentType:'image/webp',body:await readFile('flagship/media/horizon.webp')})
    return route.abort()
  })
  await page.goto('http://127.0.0.1/')
  await page.evaluate(async()=>{
    const {createView}=await import('/cove.js')
    const img=new Image()
    img.src='/horizon.webp'
    await img.decode()
    window.render=createView(document.querySelector('canvas'),img,{poster:true})
  })
  const draft=process.argv.includes('--draft')
  for(const [id,w,h] of (draft?[['draft',1440,540],['portrait',450,470]]:[['sea',2880,738],['bay',1632,850],['tide',1140,960]])){
    const frame=await page.evaluate(([width,height])=>{
      const canvas=document.querySelector('canvas')
      canvas.width=width
      canvas.height=height
      window.render(0,0)
      return canvas.toDataURL('image/png').split(',')[1]
    },[w*(draft?1:2),h*(draft?1:2)])
    const output=draft?'.preview/'+id+'.png':'flagship/media/'+id+'.webp'
    const pixels=sharp(Buffer.from(frame,'base64')).resize(w,h)
    const info=await (draft?pixels.png():pixels.webp({quality:91})).toFile(output)
    console.log(output,info.size)
  }
}finally{await browser.close()}
