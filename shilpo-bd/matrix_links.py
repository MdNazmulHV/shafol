# Internal-link matrix: exec'd from build.py after all pages exist.
# Injects related cards, link clouds, prev/next and contextual body links
# into every page, then builds /sitemap/ + sitemap.xml. No orphan pages.
import os, re
STORIES={'tangail-saree':('Tangail',31),'jamdani':('Narayanganj',1),'nakshi-kantha':('Jamalpur',30),'shital-pati':('Sylhet',12)}
def _kw(t): return [w for w in re.split(r'[^a-z]+',str(t).lower()) if len(w)>4 and w not in ('bangladesh','district','saree','products')]
def _match(kws,text): return any(w in str(text).lower() for w in kws)
def _cloud(items):
 seen=[]; 
 for u,t in items:
  if u not in [x[0] for x in seen]: seen.append((u,t))
 return '<div class="linkcloud">'+''.join(f'<a href="{u}">{esc(t)}</a>' for u,t in seen)+'</div>' if seen else ''
USED_IMGS=set()
def _cards(items):
 seen=set();keep=[];links=[]
 for u,im,t,sub,b in items:
  if im in USED_IMGS or im in seen: links.append((u,t));continue
  seen.add(im);keep.append((u,im,t,sub,b))
  if len(keep)>=6: break
 USED_IMGS.update(seen)
 out='<div class="grid">'+''.join(card(u,im,t,sub,b) for u,im,t,sub,b in keep)+'</div>' if keep else ''
 if links: out+=_cloud(links)
 return out
def _rot(items,url):
 if len(items)<2: return items
 k=sum(ord(c) for c in url)%len(items); return items[k:]+items[:k]
def _sec(title,inner):
 return f'<div class="wrap related"><h2>{title}</h2>{inner}</div>' if inner else ''
def _pn(items,idx):
 if idx is None or len(items)<2: return ''
 pu,pt=items[idx-1]; nu,nt=items[(idx+1)%len(items)]
 return f'<div class="prevnext"><a href="{pu}">← {esc(pt)}</a><a href="{nu}">{esc(nt)} →</a></div>'
HUBS=[('/map/','Craft Map'),('/districts/','64 Districts'),('/gi/','67 GI Products'),('/products/','Products'),('/craft-villages/','Craft Villages'),('/heritage/','Heritage'),('/lost-arts/','Lost Arts'),('/entrepreneurs/','Entrepreneurs'),('/artisans/','Artisans'),('/suppliers/','Suppliers'),('/stories/','Stories'),('/passport/','Craft Passport'),('/gift-box/','Gift Box'),('/custom-order/','Custom Order'),('/sitemap/','Sitemap')]
def _gi_card(g): return (f"/gi/{slug(g['name'])}/",gi_img(g),gibn(g),place_bn(g['place'])+' · '+g['name'],'GI '+str(g['no']))
def _d_card(d): return (f"/districts/{slug(d)}/",district_img(d),bn(d),prodbn(districts[d][0])+' · '+d,'')
def _p_card(x): return (f"/products/{slug(x['product'])}/",lane_b_img('products',slug(x['product']),img_for(x['product'])),prodbn(x),bn(x['district'])+' · '+x['product'],'')
def _v_card(e): return (f"/craft-villages/{e['slug']}/",village_img(e),e['name'],bn(e['district'])+' · '+CAT_BN[e['category']],CAT_BN[e['category']])
def _ents(pred,limit=8):
 return [(f'/entrepreneurs/#ent-{i}',(r['business'] or r['name'])+' · '+r['product_gi']) for i,r in enumerate(_ent) if pred(r)][:limit]
def related_for(url):
 seg=[x for x in url.split('/') if x]
 out=''
 if len(seg)==2 and seg[0]=='districts':
  d=next((x for x in districts if slug(x)==seg[1]),None)
  if not d: return ''
  gis=[g for g in gi if d.lower() in g['place'].lower()]
  vils=[e for e in VILLAGES if e['district']==d]
  prods_d=[prods[slug(x['product'])] for x in districts[d]]
  out+=_sec('এই জেলার GI পণ্য',_cards([_gi_card(g) for g in gis]))
  out+=_sec('এই জেলার শিল্পের গ্রাম',_cards([_v_card(e) for e in vils]))
  out+=_sec('এই জেলার উদ্যোক্তা',_cloud(_ents(lambda r:r['district']==d)))
  out+=_sec('আরও ঘুরুন',_cloud([(f'/products/{slug(x["product"])}/',prodbn(x)) for x in prods_d]+[('/heritage/','ঐতিহ্য'),('/lost-arts/','বিলুপ্ত শিল্প'),('/artisans/','কারিগর'),('/suppliers/','সাপ্লায়ার'),('/gift-box/','জেলার গিফট বক্স'),('/custom-order/','কাস্টম অর্ডার')]+[(f'/stories/{s}/',s.replace('-',' ').title()) for s,(dd,_) in STORIES.items() if dd==d]))
  dl=sorted(districts); out+=_pn([(f'/districts/{slug(x)}/',bn(x)+' '+x) for x in dl],dl.index(d))
 elif len(seg)==2 and seg[0]=='gi':
  g=next((x for x in gi if slug(x['name'])==seg[1]),None)
  if not g: return ''
  ds=[d for d in districts if d.lower() in g['place'].lower()]
  kws=_kw(g['name'])
  ps=[x for x in prods.values() if _match(kws,x['product'])][:6]
  vils=[e for e in VILLAGES if e['district'] in ds or _match(kws,e['craft']+' '+e['name'])][:6]
  same=_rot([x for x in gi if x is not g and (x['type']==g['type'] or any(d.lower() in x['place'].lower() for d in ds))],url)[:6]
  out+=_sec('জেলা',_cards([_d_card(d) for d in ds]))
  out+=_sec('সম্পর্কিত পণ্য',_cards([_p_card(x) for x in ps]))
  out+=_sec('শিল্পের গ্রাম',_cards([_v_card(e) for e in vils]))
  out+=_sec('এই পণ্য নিয়ে কাজ করা উদ্যোক্তা',_cloud(_ents(lambda r:_match(kws,r['product_gi']))))
  out+=_sec('একই ধরনের GI পণ্য',_cards([_gi_card(x) for x in same]))
  out+=_sec('আরও ঘুরুন',_cloud(HUBS+[(f'/stories/{s}/',s.replace('-',' ').title()) for s,(_,no) in STORIES.items() if no==g['no']]))
  out+=_pn([(f"/gi/{slug(x['name'])}/",gibn(x)) for x in gi],gi.index(g))
 elif len(seg)==2 and seg[0]=='products':
  x=prods.get(seg[1])
  if not x: return ''
  kws=_kw(x['product'])
  gis=[g for g in gi if _match(kws,g['name']) or any(d.lower() in g['place'].lower() for d in x['districts'])][:6]
  vils=[e for e in VILLAGES if e['district'] in x['districts'] or _match(kws,e['craft'])][:6]
  same=_rot([y for y in prods.values() if y is not x and (y['district'] in x['districts'] or y['type']==x['type'])],url)[:6]
  out+=_sec('জেলা',_cards([_d_card(d) for d in x['districts']]))
  out+=_sec('সম্পর্কিত GI পণ্য',_cards([_gi_card(g) for g in gis]))
  out+=_sec('শিল্পের গ্রাম',_cards([_v_card(e) for e in vils]))
  out+=_sec('উদ্যোক্তা',_cloud(_ents(lambda r:_match(kws,r['product_gi']) or r['district'] in x['districts'])))
  out+=_sec('একই জেলা ও ধরনের পণ্য',_cards([_p_card(y) for y in same]))
  out+=_sec('আরও ঘুরুন',_cloud(HUBS))
  pl=list(prods.values()); out+=_pn([(f"/products/{slug(y['product'])}/",prodbn(y)) for y in pl],pl.index(x))
 elif len(seg)==2 and seg[0]=='craft-villages':
  e=next((x for x in VILLAGES if x['slug']==seg[1]),None)
  if not e: return ''
  gis=[g for g in gi if e['district'].lower() in g['place'].lower()][:6]
  ps=[prods[slug(x['product'])] for x in districts.get(e['district'],[])][:6]
  same=_rot([x for x in VILLAGES if x is not e and (x['category']==e['category'] or x['division']==e['division'])],url)[:6]
  out+=_sec('জেলা',_cards([_d_card(e['district'])] if e['district'] in districts else []))
  out+=_sec('এই জেলার GI পণ্য',_cards([_gi_card(g) for g in gis]))
  out+=_sec('এই জেলার পণ্য',_cards([_p_card(x) for x in ps]))
  out+=_sec('উদ্যোক্তা',_cloud(_ents(lambda r:r['district']==e['district'])))
  out+=_sec('একই কাজ ও বিভাগের গ্রাম',_cards([_v_card(x) for x in same]))
  out+=_sec('আরও ঘুরুন',_cloud(HUBS))
  out+=_pn([(f"/craft-villages/{x['slug']}/",x['name']) for x in VILLAGES],VILLAGES.index(e))
 elif len(seg)==2 and seg[0]=='stories':
  d,no=STORIES.get(seg[1],(None,None)); g=next((x for x in gi if x['no']==no),None)
  out+=_sec('গল্পের জেলা ও GI পণ্য',_cards(([ _d_card(d)] if d in districts else [])+([_gi_card(g)] if g else [])))
  out+=_sec('শিল্পের গ্রাম',_cards([_v_card(e) for e in VILLAGES if e['district']==d][:6]))
  out+=_sec('উদ্যোক্তা',_cloud(_ents(lambda r:r['district']==d)))
  out+=_sec('আরও গল্প ও ঘোরাঘুরি',_cloud([(f'/stories/{s}/',s.replace('-',' ').title()) for s in STORIES if s!=seg[1]]+HUBS))
 else:
  # home + every hub/simple page: spokes to all hubs and featured spokes
  feat_g=[g for g in gi if g['no'] in (1,31,30,12,8,37)]
  out+=_sec('সব পথ এক জায়গায়',_cloud(HUBS))
  if url!='/':
   out+=_sec('বিখ্যাত GI পণ্য',_cards([_gi_card(g) for g in feat_g]))
   out+=_sec('বিখ্যাত জেলা',_cloud([(f'/districts/{slug(d)}/',bn(d)+' '+d) for d in ['Tangail','Dhaka','Narayanganj','Jamalpur','Sylhet','Rajshahi','Cumilla','Bogura','Rangpur','Kushtia','Chattogram','Khulna'] if d in districts]))
 return out
# contextual body linkification: first mention of district/GI names inside <p>/<li>
TERMS=[]
for d in districts: TERMS.append((d,f'/districts/{slug(d)}/')); TERMS.append((bn(d),f'/districts/{slug(d)}/'))
for g in gi: TERMS.append((g['name'],f"/gi/{slug(g['name'])}/")); TERMS.append((gibn(g),f"/gi/{slug(g['name'])}/"))
TERMS=sorted(set(TERMS),key=lambda x:-len(x[0]))
def linkify(doc,url):
 main=doc.split('<main>',1)
 if len(main)<2: return doc
 head,rest=main; body,sep,tail=rest.partition('</main>')
 used=set(); count=[0]
 def repl_p(m):
  inner=m.group(2)
  if '<a ' in inner or count[0]>=14: return m.group(0)
  for term,u in TERMS:
   if u==url or u in used or len(term)<4: continue
   if term in inner:
    inner=inner.replace(term,f'<a href="{u}">{term}</a>',1); used.add(u); count[0]+=1
    if count[0]>=14: break
  return m.group(1)+inner+m.group(3)
 body=re.sub(r'(<p[^>]*>)(.*?)(</p>)',repl_p,body,flags=re.S)
 return head+'<main>'+body+sep+tail
urls=[]
for r,ds,fs in os.walk(OUT):
 if 'screenshots' in r or 'assets' in r: continue
 for f in fs:
  if f=='index.html':
   rel=os.path.relpath(os.path.join(r,f),OUT)
   url='/' if rel=='index.html' else '/'+rel[:-len('index.html')]
   urls.append((url,os.path.join(r,f)))
for url,path in urls:
 doc=open(path).read()
 if 'class="wrap related"' not in doc:
  USED_IMGS.clear(); USED_IMGS.update(re.findall(r'<img[^>]+src="(/assets/[^"]+\.webp)"',doc))
  rel=related_for(url)
  if rel: doc=doc.replace('<section class="finish">',rel+'<section class="finish">',1)
 doc=linkify(doc,url)
 open(path,'w').write(doc)
# sitemap hub page + xml (every page linked, zero orphans)
groups={}
for url,_ in sorted(urls):
 key=url.strip('/').split('/')[0] or 'home'; groups.setdefault(key,[]).append(url)
sm=''.join(f'<h2>{esc(k)} ({len(v)})</h2>'+_cloud([(u,u) for u in v]) for k,v in sorted(groups.items()))
page('sitemap/index.html','Sitemap',f'<div class="wrap"><h2>Sitemap</h2><p>Shilpo BD-র সব page, {len(urls)+1}টি।</p>{sm}</div>',hero=IMG['hero-tablet-river-delta-loom'],herotitle='Sitemap',herosub='সব page এক জায়গায়।')
doc=open(os.path.join(OUT,'sitemap/index.html')).read()
USED_IMGS.clear(); USED_IMGS.update(re.findall(r'<img[^>]+src="(/assets/[^"]+\.webp)"',doc))
doc=doc.replace('<section class="finish">',related_for('/sitemap/')+'<section class="finish">',1)
open(os.path.join(OUT,'sitemap/index.html'),'w').write(doc)
allurls=sorted(set([u for u,_ in urls]+['/sitemap/']))
open(os.path.join(OUT,'sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>https://shilpo-bd.vercel.app{u}</loc></url>\n' for u in allurls)+'</urlset>\n')
open(os.path.join(OUT,'robots.txt'),'w').write('User-agent: *\nAllow: /\nSitemap: https://shilpo-bd.vercel.app/sitemap.xml\n')
print('matrix: pages',len(allurls))
