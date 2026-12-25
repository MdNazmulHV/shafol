import {mkdir,copyFile,writeFile,readFile,cp} from 'node:fs/promises'
import {origin,layout} from './components.mjs'
import {pages} from './pages.mjs'
import {demos} from './portfolio.mjs'

await mkdir('dist',{recursive:true})
for (const [slug,page] of Object.entries(pages)) {
  await writeFile('dist/'+slug+'.html',layout(slug,page))
}

for (const file of ['logo-mark.png','els-homepage.webp',...demos.map(d=>'demo-'+d[3]+'.jpg')]) {
  await copyFile('public/'+file,'dist/'+file)
}
const styles=await Promise.all(['site','sections'].map(name=>readFile('flagship/'+name+'.css','utf8')))
await writeFile('dist/site.css',styles.join('\n'))
for (const file of ['site.js','scene.js','cove.js']) {
  await copyFile('flagship/'+file,'dist/'+file)
}
for (const name of ['media','fonts']) {
  await cp('flagship/'+name,'dist/'+name,{recursive:true})
}

const paths = Object.keys(pages).filter(slug=>slug!=='404').map(slug=>slug==='index'?'/':'/'+slug)
const urls = paths.map(path=>`<url><loc>${origin}${path}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>\n`)
await writeFile('dist/robots.txt','User-agent: *\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n')
console.log('Built '+paths.length+' pages, a 404 page and '+demos.length+' demo previews.')
