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
  if len(keep)>=4: break
 USED_IMGS.update(seen)
 out='<div class="grid">'+''.join(card(u,im,t,sub,b) for u,im,t,sub,b in keep)+'</div>' if keep else ''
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
 # Clutter fix: one related block, max 4 cards, detail pages only.
 # Hub and simple pages get no tail; full inventory lives on /sitemap/.
 seg=[x for x in url.split('/') if x]
 if len(seg)!=2: return ''
 kind,name=seg
 if kind=='districts':
  d=next((x for x in districts if slug(x)==name),None)
  if not d: return ''
  gis=[g for g in gi if d.lower() in g['place'].lower()]
  if gis: out=_sec('এই জেলার GI পণ্য',_cards([_gi_card(g) for g in gis]))
  else: out=_sec('এই জেলার শিল্পের গ্রাম',_cards([_v_card(e) for e in VILLAGES if e['district']==d]))
  dl=sorted(districts); return out+_pn([(f'/districts/{slug(x)}/',bn(x)) for x in dl],dl.index(d))
 if kind=='gi':
  g=next((x for x in gi if slug(x['name'])==name),None)
  if not g: return ''
  ds=[d for d in districts if d.lower() in g['place'].lower()]
  same=_rot([x for x in gi if x is not g and (x['type']==g['type'] or any(d.lower() in x['place'].lower() for d in ds))],url)
  return _sec('একই ধরনের GI পণ্য',_cards([_gi_card(x) for x in same]))+_pn([(f"/gi/{slug(x['name'])}/",gibn(x)) for x in gi],gi.index(g))
 if kind=='products':
  x=prods.get(name)
  if not x: return ''
  kws=_kw(x['product'])
  gis=[g for g in gi if _match(kws,g['name']) or any(d.lower() in g['place'].lower() for d in x['districts'])]
  return _sec('সম্পর্কিত GI পণ্য',_cards([_gi_card(g) for g in gis]))
 if kind=='craft-villages':
  e=next((x for x in VILLAGES if x['slug']==name),None)
  if not e: return ''
  same=_rot([x for x in VILLAGES if x is not e and x['category']==e['category']],url)
  return _sec('একই কাজের গ্রাম',_cards([_v_card(x) for x in same]))+_pn([(f"/craft-villages/{x['slug']}/",x['name']) for x in VILLAGES],VILLAGES.index(e))
 if kind=='stories':
  d,no=STORIES.get(name,(None,None)); g=next((x for x in gi if x['no']==no),None)
  return _sec('গল্পের জেলা ও GI পণ্য',_cards(([ _d_card(d)] if d in districts else [])+([_gi_card(g)] if g else [])))
 return ''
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
  if '<a ' in inner or count[0]>=14 or len(inner)<80: return m.group(0)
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
# sitemap hub page + xml (every page linked, zero orphans, human names)
NAMES={'/':'Home','/map/':'Craft Map','/districts/':'64 Districts','/gi/':'67 GI Products','/products/':'Products','/craft-villages/':'Craft Villages','/heritage/':'Heritage','/lost-arts/':'Lost Arts','/entrepreneurs/':'Entrepreneurs','/artisans/':'Artisans','/suppliers/':'Suppliers','/stories/':'Stories','/passport/':'Craft Passport','/gift-box/':'Gift Box','/custom-order/':'Custom Order','/about/':'About','/faq/':'FAQ','/contact/':'Contact','/credits/':'Credits','/search/':'Search','/sitemap/':'Sitemap'}
for g in gi: NAMES[f"/gi/{slug(g['name'])}/"]=gibn(g)+' · '+g['name']
for d in districts: NAMES[f'/districts/{slug(d)}/']=bn(d)+' · '+d
for e in VILLAGES: NAMES[f"/craft-villages/{e['slug']}/"]=e['name']+' · '+bn(e['district'])
for sl,x in prods.items(): NAMES[f'/products/{sl}/']=prodbn(x)+' · '+x['product']
for sl in STORIES: NAMES[f'/stories/{sl}/']=sl.replace('-',' ').title()
def _human(u):
 return NAMES.get(u,u.strip('/').split('/')[-1].replace('-',' ').title() or 'Home')
GROUPS=[('Main pages',[u for u in NAMES if u.count('/')<=2 and u in [x for x,_ in urls]+['/sitemap/','/search/']]),
 ('GI products',[f"/gi/{slug(g['name'])}/" for g in gi]),
 ('Districts',[f'/districts/{slug(d)}/' for d in districts]),
 ('Craft villages',[f"/craft-villages/{e['slug']}/" for e in VILLAGES]),
 ('Products',[f'/products/{sl}/' for sl in prods])]
_used=set(u for _,us in GROUPS for u in us)
_rest=[u for u,_ in sorted(urls) if u not in _used]
if _rest: GROUPS.append(('Heritage, stories and more',_rest))
sm=''
for i,(title,us) in enumerate(GROUPS):
 us=sorted(set(us))
 sm+=f'<details class="sitemap-group"{" open" if i==0 else ""}><summary>{esc(title)} ({len(us)})</summary>'+_cloud([(u,_human(u)) for u in us])+'</details>'
page('sitemap/index.html','Sitemap',f'<div class="wrap"><p>Shilpo BD-র সব page, নাম ধরে সাজানো।</p>{sm}</div>',hero=IMG['hero-tablet-river-delta-loom'],herotitle='Sitemap',herosub='সব page এক জায়গায়।')
allurls=sorted(set([u for u,_ in urls]+['/sitemap/']))
open(os.path.join(OUT,'sitemap.xml'),'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>https://shilpo-bd.vercel.app{u}</loc></url>\n' for u in allurls)+'</urlset>\n')
open(os.path.join(OUT,'robots.txt'),'w').write('User-agent: *\nAllow: /\nSitemap: https://shilpo-bd.vercel.app/sitemap.xml\n')
print('matrix: pages',len(allurls))
