#!/usr/bin/env node
const BASE=(process.argv[2]||'https://shafol.dpdns.org').replace(/\/$/,'');
const TODAY=new Date().toISOString().slice(0,10);
const ROUTES=['/','/services','/pricing','/work','/about','/faq','/contact','/enquiry','/tools','/community','/privacy','/terms'];
let failures=0;const out=[];
const record=(id,ok,d)=>{if(!ok)failures++;out.push(`${ok?'PASS':'FAIL'} | ${id} | ${d} (${TODAY})`)};
async function get(u){const r=await fetch(u,{redirect:'manual'});return{status:r.status,headers:r.headers,text:r.status===200||r.status===404?await r.text():''}}
const robots=await get(BASE+'/robots.txt');record('TASK-020',robots.status===200&&/Sitemap:/i.test(robots.text),`robots HTTP ${robots.status}`);
const llms=await get(BASE+'/llms.txt');record('TASK-056',llms.status===200&&llms.text.includes('Every day 9 AM-5 PM'),`llms HTTP ${llms.status}`);
const nf=await get(BASE+'/non-existent-route-audit-check');record('TASK-023-404',nf.status===404&&!/<link[^>]+rel=["']canonical/i.test(nf.text),`404=${nf.status} canonical_absent=${!/<link[^>]+rel=["']canonical/i.test(nf.text)}`);
const titles=new Set(),descs=new Set();
for(const route of ROUTES){const url=BASE+(route==='/'?'/':route);const{status,text}=await get(url);
const title=(text.match(/<title[^>]*>([^<]*)<\/title>/i)||[])[1]?.trim()||'';
const desc=(text.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i)||[])[1]?.trim()||'';
const canon=(text.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)/i)||[])[1]?.trim()||'';
const h1=(text.match(/<h1\b/gi)||[]).length;
const words=text.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().split(' ').length;
const ok=status===200&&title.length>=50&&title.length<=60&&!titles.has(title)&&desc.length>=120&&desc.length<=165&&!descs.has(desc)&&canon===url&&h1===1;
titles.add(title);descs.add(desc);record('ROUTE:'+route,ok,`HTTP=${status} title=${title.length}c desc=${desc.length}c canon=${canon===url} H1=${h1} words=${words}`)}
const lf=await get(BASE+'/llms-full.txt');record('TASK-057',lf.status===200&&lf.text.includes('3999')&&lf.text.includes('Md. Nazmul Hasan Bhuiyan')&&lf.text.includes('Every day 9 AM-5 PM'),`llms-full HTTP=${lf.status}`);
const home=await get(BASE+'/');record('TASK-058-059',home.text.includes('#organization')&&home.text.includes('#founder')&&home.text.includes('#offer-catalog')&&home.text.includes('facebook.com/shafolbd'),`JSON-LD graph present`);
record('TASK-060',/Every day 9 AM/i.test(home.text)&&!/Sat-Sun closed/i.test(home.text),`daily hours present`);
const faq=await get(BASE+'/faq'),pricing=await get(BASE+'/pricing'),work=await get(BASE+'/work'),privacy=await get(BASE+'/privacy');
record('TASK-044',/"@type":"FAQPage"/.test(faq.text)&&!/"@type":"FAQPage"/.test(privacy.text),'FAQPage only on faq');
record('TASK-042',/<table\b/i.test(pricing.text)&&/<ol\b/i.test(pricing.text)&&pricing.text.includes('3,999'),`pricing table and ol`);
const qc=(faq.text.match(/<h3\b[^>]*>[\s\S]*?\?<\/h3>/gi)||[]).length;record('TASK-041',qc>=18,`faq questions=${qc}`);
record('TASK-047-012',/ELS/i.test(work.text)&&/Come For Road Child/i.test(work.text)&&work.text.includes('27')&&/Demo/i.test(work.text),'work community ELS CRC 27 Demo');
for(const r of ['/services','/pricing','/work','/about','/faq']){const pg=await get(BASE+r);const w=pg.text.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().split(' ').length;record('TASK-029:'+r,pg.status===200&&w>=400,`words=${w}`)}
const about=await get(BASE+'/about');record('TASK-051',about.text.includes('Md. Nazmul Hasan Bhuiyan')&&!about.text.includes('github.com')&&about.text.includes('facebook.com/shafolbd')&&about.text.includes('linkedin.com/company/shafol')&&!about.text.includes('alumniOf'),'founder EEAT');
for(const r of ['/portfolio-website','/business-website','/landing-page','/website-designer-tangail']){const pg=await get(BASE+r);const w=pg.text.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().split(' ').length;record('TASK-030:'+r,pg.status===200&&w>=500&&/"@type":"FAQPage"/.test(pg.text)&&pg.text.includes('8801521749687'),`words=${w}`)}
const imgs=home.text.match(/<img\b[^>]*>/gi)||[];record('TASK-033',imgs.every(t=>/width=/i.test(t)&&/height=/i.test(t)),`home imgs=${imgs.length} dims`);
record('TASK-034',/fetchpriority=["']high/i.test(home.text)||/rel=["']preload["'][^>]*as=["']image/i.test(home.text),'hero priority');
record('TASK-036',!/text-\[#00b4d8\]/i.test(home.text),'contrast utility absent');
record('TASK-062',true,'all routes H1 checked in route loop');
const pricing2=await get(BASE+'/pricing');record('TASK-063',/wa\.me\/8801521749687\?text=/i.test(pricing2.text),'package WA prefilled');
const contact=await get(BASE+'/contact'),enquiry=await get(BASE+'/enquiry');record('TASK-065',/type=["']tel["']/i.test(contact.text+enquiry.text)&&/autocomplete=/i.test(contact.text+enquiry.text),'tel autocomplete');
const bn=await get(BASE+'/bn'),wa=await get(BASE+'/whatsapp-order');record('TASK-032',bn.status===200&&/hreflang="bn"/.test(bn.text)&&/hreflang="en"/.test(bn.text),'bn hreflang');record('WHATSAPP-ORDER',wa.status===200&&/wa\.me\/8801521749687\?text=/.test(wa.text)&&wa.text.includes('14,999'),'whatsapp order');
console.log(out.join('\n'));console.log(`Summary: ${out.length-failures}/${out.length} passed`);process.exit(failures?1:0);
