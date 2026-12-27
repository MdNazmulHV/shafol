import {mkdir,copyFile,writeFile,readFile,cp} from 'node:fs/promises'
import {origin,layout,publicPaths} from './components.mjs'
import {pages} from './pages.mjs'
import {demos} from './portfolio.mjs'

await mkdir('dist',{recursive:true})
for (const [slug,page] of Object.entries(pages)) {
  await writeFile('dist/'+slug+'.html',layout(slug,page))
}

for (const file of ['logo-mark.png','els-homepage.webp',...demos.map(d=>'demo-'+d[3]+'.jpg')]) {
  await copyFile('public/'+file,'dist/'+file)
}
const styles=await Promise.all(['site','sections','revision'].map(name=>readFile('flagship/'+name+'.css','utf8')))
await writeFile('dist/site.css',styles.join('\n'))
for (const file of ['site.js','scene.js','cove.js','motion.css','landing.css','reel.js','hub.css','hub.js','services.css','services.js']) {
  await copyFile('flagship/'+file,'dist/'+file)
}
for (const name of ['media','fonts']) {
  await cp('flagship/'+name,'dist/'+name,{recursive:true})
}

const urls = publicPaths.map(path=>`<url><loc>${origin}${path}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>\n`)
await writeFile('dist/robots.txt','User-agent: *\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n')
await writeFile('dist/app.webmanifest',JSON.stringify({
  name:'Shafol',short_name:'Shafol',start_url:'/',display:'standalone',
  theme_color:'#0A192F',background_color:'#ffffff',
  icons:[192,512].map(size=>({src:'/media/app-'+size+'.png',sizes:size+'x'+size,type:'image/png'}))
}))
console.log('Built '+publicPaths.length+' pages, a 404 page and '+demos.length+' demo previews.')
