# Optimization batch: exec'd from build.py after matrix_links.py.
# SEO head, shared CSS/JS, global search, trust line, accessibility, WA prefill.
import os, re, json, html as _h, urllib.parse
SITE='https://shilpo-bd.vercel.app'
# ---- global search page + index (built from page titles) ----
def _pages():
 out=[]
 for r,ds,fs in os.walk(OUT):
  if 'screenshots' in r or 'assets' in r: continue
  for f in fs:
   if f=='index.html':
    rel=os.path.relpath(os.path.join(r,f),OUT)
    url='/' if rel=='index.html' else '/'+rel[:-len('index.html')]
    out.append((url,os.path.join(r,f)))
 return sorted(out)
_idx=[]
for url,path in _pages():
 s=open(path).read()
 t=re.search(r'<title>(.*?)</title>',s,re.S)
 h=re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S)
 clean=lambda x: re.sub(r'\s+',' ',_h.unescape(re.sub(r'<[^>]+>',' ',x or ''))).strip()
 sec=url.strip('/').split('/')[0] or 'home'
 _idx.append({'u':url,'t':clean(t.group(1) if t else url),'h':clean(h.group(1) if h else ''),'s':sec})
open(os.path.join(OUT,'search-index.json'),'w').write(json.dumps(_idx,ensure_ascii=False))
_syn={'doi':'doi curd দই','দই':'doi','jamdani':'jamdani জামদানি','জামদানি':'jamdani','tangail':'tangail টাঙ্গাইল','টাঙ্গাইল':'tangail','saree':'saree শাড়ি','শাড়ি':'saree','mango':'mango আম','আম':'mango','honey':'honey মধু','মধু':'honey','kantha':'kantha কাঁথা','কাঁথা':'kantha'}
_search_body='''<div class="wrap"><h2>Search Shilpo BD</h2><p>GI, district, product, craft village, heritage, entrepreneur. Bangla or English.</p><label for="gq">Search</label><input id="gq" type="search" placeholder="Jamdani, টাঙ্গাইল, doi, honey" autocomplete="off"><div class="chips" style="margin:0 0 18px"><style>.chips a{background:#123528;color:#fff;border-color:#123528}</style><a href="/search/?q=jamdani">Jamdani</a><a href="/search/?q=tangail">Tangail</a><a href="/search/?q=doi">Bogura doi</a><a href="/search/?q=honey">Honey</a><a href="/gi/">All GI</a><a href="/districts/">All districts</a></div><p id="gcount" aria-live="polite"></p><div class="linkcloud" id="gres"></div></div><script>const SYN='''+json.dumps(_syn,ensure_ascii=False)+''';let IDX=[];const q=document.getElementById('gq'),res=document.getElementById('gres'),cnt=document.getElementById('gcount');function run(){let v=q.value.trim().toLowerCase();if(SYN[v])v=v+' '+SYN[v];const terms=v.split(/\\s+/).filter(Boolean);const hits=terms.length?IDX.filter(x=>terms.every(t=>(x.t+' '+x.h+' '+x.u+' '+x.s).toLowerCase().includes(t))):[];cnt.textContent=terms.length?hits.length+' results':IDX.length+' pages indexed';res.innerHTML=hits.slice(0,80).map(x=>'<a href="'+x.u+'">'+x.t+' · '+x.s+'</a>').join('')}fetch('/search-index.json').then(r=>r.json()).then(d=>{IDX=d;q.value=new URLSearchParams(location.search).get('q')||'';run()});q.addEventListener('input',run)</script>'''
page('search/index.html','Search',_search_body,hero=IMG['hero-tablet-river-delta-loom'],herotitle='Search',herosub='সব page এক search-এ।')
# sitemap xml add search
_sx=open(os.path.join(OUT,'sitemap.xml')).read()
if '/search/' not in _sx:
 open(os.path.join(OUT,'sitemap.xml'),'w').write(_sx.replace('</urlset>',f'<url><loc>{SITE}/search/</loc></url>\n</urlset>'))
# ---- per page transforms ----
_css_extra='.skip{position:absolute;left:-9999px;top:0;background:#151513;color:#fff;padding:12px 20px;z-index:99;border-radius:0 0 14px 0}.skip:focus{left:0}.trust{background:#fff;border:1px dashed #d9a05b;border-radius:16px;padding:16px 20px;margin:18px 0;font-size:.95rem}@media(prefers-reduced-motion:reduce){.carousel img,.gi-car figure,.card,.card img{transition:none!important}}'
_app_js=None
for url,path in _pages():
 s=open(path).read()
 title_m=re.search(r'<title>(.*?)</title>',s,re.S); title=_h.unescape(title_m.group(1)) if title_m else 'Shilpo BD'
 # unique title with brand suffix
 if 'Shilpo BD' not in title: title=title+' | Shilpo BD'
 s=re.sub(r'<title>.*?</title>',f'<title>{esc(title)}</title>',s,count=1,flags=re.S)
 # meta description from first real paragraph
 paras=[re.sub(r'\s+',' ',_h.unescape(re.sub(r'<[^>]+>',' ',p))).strip() for p in re.findall(r'<p[^>]*>(.*?)</p>',s,re.S)]
 desc=next((p for p in paras if len(p)>60),title+' Bangladesh GI products, craft map and artisan stories by Shilpo BD, a Shafol Ventures product.')[:157]
 s=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{esc(desc)}">',s,count=1)
 imgs=[i for i in re.findall(r'<img[^>]+src="(/assets/[^"]+\.webp)"',s) if 'logo' not in i]
 og=SITE+(imgs[0] if imgs else '/assets/footer-finish-craft-waves.webp')
 canon=SITE+url
 sec=url.strip('/').split('/')[0] or 'home'
 ld=[{"@context":"https://schema.org","@type":"WebPage","name":title,"description":desc,"url":canon,"image":og,"inLanguage":["en","bn"],"isPartOf":{"@type":"WebSite","name":"Shilpo BD","url":SITE+"/"},"publisher":{"@type":"Organization","name":"Shilpo BD","url":SITE+"/","parentOrganization":{"@type":"Organization","name":"Shafol Ventures","url":"https://shafol.dpdns.org"}}}]
 crumbs=[{"@type":"ListItem","position":1,"name":"Home","item":SITE+"/"}]
 if sec!='home': crumbs.append({"@type":"ListItem","position":2,"name":sec.replace('-',' ').title(),"item":SITE+"/"+sec+"/"})
 if len([x for x in url.split('/') if x])>1: crumbs.append({"@type":"ListItem","position":3,"name":title.split('|')[0].strip(),"item":canon})
 ld.append({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":crumbs})
 head_extra=(f'<link rel="canonical" href="{canon}"><meta name="robots" content="index,follow">'
  f'<meta property="og:type" content="website"><meta property="og:site_name" content="Shilpo BD"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}"><meta property="og:url" content="{canon}"><meta property="og:image" content="{og}">'
  f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{esc(title)}"><meta name="twitter:description" content="{esc(desc)}"><meta name="twitter:image" content="{og}">'
  f'<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>')
 s=s.replace('</head>',head_extra+'</head>',1)
 # shared CSS: extract inline style to assets/style.css, keep critical nav/hero inline
 sm=re.search(r'<style>(.*?)</style>',s,re.S)
 if sm:
  if _app_js is None:
   open(os.path.join(OUT,'assets/style.css'),'w').write(sm.group(1)+_css_extra)
  s=s.replace(sm.group(0),'<style>body{margin:0;background:#FBF3E8}.nav{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:50}.hero{min-height:72svh;background:#123528;color:#fff}</style><link rel="stylesheet" href="/assets/style.css">',1)
 # shared JS: extract final big inline script
 scripts=list(re.finditer(r'<script>(const io=.*?)</script>',s,re.S))
 if scripts:
  m=scripts[-1]
  if _app_js is None:
   _app_js=m.group(1); open(os.path.join(OUT,'assets/app.js'),'w').write(_app_js)
  s=s[:m.start()]+'<script src="/assets/app.js" defer></script>'+s[m.end():]
 # accessibility: skip link, main id, alt fill, search nav link
 s=s.replace('<body>','<body><a class="skip" href="#main">Skip to content</a>',1)
 s=s.replace('<main>','<main id="main">',1)
 s=s.replace('<a href="/contact/">যোগাযোগ</a>','<a href="/search/">Search</a><a href="/contact/">যোগাযোগ</a>',1)
 def _alt(m):
  tag=m.group(0)
  if 'alt=""' in tag and 'hero' not in tag and 'carousel' not in tag:
   return tag.replace('alt=""',f'alt="{esc(title.split("|")[0].strip())}"')
  return tag
 s=re.sub(r'<img[^>]*>',_alt,s)
 # srcset tiny+full and sizes for card/detail images, lazy decode
 def _srcset(m):
  tag=m.group(0); src=re.search(r'src="(/assets/(?!tiny/)[^"]+\.webp)"',tag)
  if not src or 'srcset=' in tag or 'logo' in src.group(1): return tag
  tiny='/assets/tiny/'+src.group(1)[len('/assets/'):]
  if not os.path.isfile(os.path.join(OUT,tiny.lstrip('/'))): return tag
  return tag.replace('src=',f'srcset="{tiny} 32w, {src.group(1)} 1100w" sizes="(max-width:760px) 50vw, 260px" src=',1)
 s=re.sub(r'<img[^>]*>',_srcset,s)
 # WhatsApp prefilled per page
 wa_text=urllib.parse.quote('Assalamu alaikum, Shilpo BD website theke likhchi: '+title.split('|')[0].strip()+' '+canon)
 s=s.replace('href="https://wa.me/8801521749687"',f'href="https://wa.me/8801521749687?text={wa_text}"')
 # trust/source line on detail pages
 if len([x for x in url.split('/') if x])==2 and sec in ('gi','districts','products','craft-villages','heritage','lost-arts','stories'):
  src_line='Source: DPDT official GI list, updated 4 Nov 2026. ' if sec=='gi' else 'Sources are linked on this page where available. '
  trust=(f'<div class="wrap" style="padding-top:0"><div class="trust"><b>Shilpo BD</b> is a <a href="https://shafol.dpdns.org">Shafol Ventures</a> product. '
   f'Creators: Nazmul, Asif Afroz, ABS Osman. {src_line}Last updated 26 Dec 2026. '
   f'Image credits: <a href="/credits/">credits page</a>. Selling is paused, this page is for discovery and stories.</div></div>')
  s=s.replace('<section class="finish">',trust+'<section class="finish">',1)
 open(path,'w').write(s)
# make duplicate titles/descriptions unique with slug context
_seen={}
for url,path in _pages():
 s=open(path).read(); tm=re.search(r'<title>(.*?)</title>',s)
 if tm and tm.group(1) in _seen and url!='/':
  slug_t=url.strip('/').split('/')[-1].replace('-',' ').title()
  s=s.replace(tm.group(0),f'<title>{esc(tm.group(1).replace(" | Shilpo BD",""))} ({esc(slug_t)}) | Shilpo BD</title>',1); open(path,'w').write(s)
 elif tm: _seen[tm.group(1)]=url
print('optimize: pages',len(_pages()),'search index',len(_idx))
