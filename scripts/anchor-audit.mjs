const base=process.argv[2]||'https://shafol.dpdns.org';
const html=await (await fetch(base)).text();
const anchors=[...html.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)].map(m=>[m[1],m[2].replace(/<[^>]+>/g,'').trim()]);
console.log('anchors',anchors.length,'external',anchors.filter(a=>a[0].startsWith('http')).length,'empty',anchors.filter(a=>!a[1]).length);
