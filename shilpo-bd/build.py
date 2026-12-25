#!/usr/bin/env python3
import os,re,shutil,html,base64,sys,json
sys.path.insert(0,os.path.expanduser('~/workspace/shilpo-bd-website'))
from translations import GI_BN,PROD_BN,TYPE_BN,note_bn
from dpdt_gi import OFFICIAL,NEW_GI,DPDT_URL,DPDT_UPDATED
from gi_history_1 import HISTORY as _H1
from gi_history_2 import HISTORY as _H2
from gi_history_3 import HISTORY as _H3
from gi_history_4 import HISTORY as _H4
GI_HISTORY={**_H1,**_H2,**_H3,**_H4}
from craft_villages import VILLAGES
from PIL import Image
ROOT=os.path.expanduser('~/workspace/shilpo-bd-website'); SRC=os.path.join(ROOT,'assets-src'); OUT=ROOT
RESEARCH=os.path.expanduser('~/workspace/shafol-ventures/research/gi-and-district-products.md')
WA='https://wa.me/8801521749687'
# image mapping by hash fragment
KNOWN={'jamdani':'5c597b63','tangail':'c64c05b1','muslin':'1953721a','gift':'b7920ee8','kantha':'45422810','shital':'a12fcbb3','silk':'985b3ba5','manipuri':'25ca1b24'}
def find(frag):
 for f in os.listdir(SRC):
  if frag in f and f.endswith('.webp'): return os.path.join(SRC,f)
 return None
# second batch files unknown order: assign remaining webp sorted by mtime after build list in manifest if present
extra=[]
man=os.path.join(ROOT,'extra-images.txt')
if os.path.exists(man):
 extra=[l.strip() for l in open(man) if l.strip()]
# extra order: jute, brass-clay, sweets, loom
for k,i in [('jute',0),('brass',1),('sweets',2),('loom',3)]:
 if i<len(extra): KNOWN[k]=extra[i]
os.makedirs(os.path.join(OUT,'assets'),exist_ok=True)
def save_webp(dst,im,quality=72):
 im.save(dst,'WEBP',quality=quality,method=6)
 # b64 twin is what the push manifest ships; decode_assets.py restores the webp
 open(dst+'.b64','w').write(base64.b64encode(open(dst,'rb').read()).decode())
def emit_img(key):
 p=find(KNOWN[key]) if key in KNOWN else None
 if not p: p=find(KNOWN['jamdani'])
 dst=os.path.join(OUT,'assets',key+'.webp')
 im=Image.open(p).convert('RGB'); im.thumbnail((900,675)); save_webp(dst,im,62)
 return '/assets/'+key+'.webp'
IMG={k:emit_img(k) for k in KNOWN}
# logo + icon to webp with alpha
for src,name in [(os.path.expanduser('~/workspace/your_files/shilpo-bd/logo-pack/shilpo-bd-logo-transparent.png'),'logo'),
 (os.path.expanduser('~/workspace/your_files/shilpo-bd/logo-pack/media-generation-trace-this-logo-artwork-exactl-0-bdb7ffbd-4cd6-4e0f-99bc-fa26234389b5.webp'),'icon')]:
 im=Image.open(src).convert('RGBA'); im.thumbnail((600,600)); save_webp(os.path.join(OUT,'assets',name+'.webp'),im,90)
IMG['logo']='/assets/logo.webp'; IMG['icon']='/assets/icon.webp'
# existing mockups as webp
for src,key in [('media-generation-proper-product-photograph-of-h-0-eb091763-4c71-40c0-bec3-08903e1fca09.webp','packaging'),
('media-generation-two-panel-photograph-left-pane-0-0337a84e-5ca1-4464-8631-9acc093b4863.webp','showroom')]:
 p=os.path.expanduser('~/workspace/your_files/shilpo-bd/logo-mockups/'+src)
 im=Image.open(p).convert('RGB'); im.thumbnail((900,675)); save_webp(os.path.join(OUT,'assets',key+'.webp'),im,62)
 IMG[key]='/assets/'+key+'.webp'

# new specific images (42): hero set, 12 districts, GI/product, artisans, pages
NEWDIR=os.path.join(ROOT,'assets','new')
for f in sorted(os.listdir(NEWDIR)):
 if f.endswith('.webp'):
  stem=f[:-5]; dst=os.path.join(OUT,'assets',f)
  im=Image.open(os.path.join(NEWDIR,f)).convert('RGB'); im.thumbnail((1400,1400) if stem.startswith('hero-') else (800,800)); save_webp(dst,im,58 if stem.startswith('hero-') else 55)
  IMG[stem]='/assets/'+f
# mobile-specific hero: safe crop of the portrait hero so both people stay fully
# in frame on a phone (faces in the top third, clear of nav and headline)
_ms=os.path.join(NEWDIR,'hero-mobile-river-delta-craft-textiles.webp')
if os.path.exists(_ms):
 im=Image.open(_ms).convert('RGB').crop((60,200,896,1600)); im.thumbnail((780,1400))
 save_webp(os.path.join(OUT,'assets','hero-mobile-safe.webp'),im,62)
 IMG['hero-mobile-safe']='/assets/hero-mobile-safe.webp'
_ff=os.path.join(OUT,'assets','footer-finish-craft-waves.webp')
if os.path.exists(_ff):
 im=Image.open(_ff).convert('RGB'); im.thumbnail((1400,800)); save_webp(_ff,im,58)
os.makedirs(os.path.join(OUT,'assets','tiny'),exist_ok=True)
for f in os.listdir(os.path.join(OUT,'assets')):
 if f.endswith('.webp'):
  try:
   im=Image.open(os.path.join(OUT,'assets',f)); im.load(); im=im.convert('RGB'); im.thumbnail((32,32))
   save_webp(os.path.join(OUT,'assets','tiny',f),im,30)
  except Exception as ex: print('tiny skip',f,ex)
print('new images',sum(1 for k in IMG if '-' in k))
DISTRICT_IMG={'barishal':'district-barishal-shital-pati-river','chattogram':'district-chattogram-cane-bamboo',
'cumilla':'district-cumilla-khadi','jamalpur':'district-jamalpur-nakshi-kantha','khulna':'district-khulna-sundarbans-honey-jute',
'kushtia':'district-kushtia-kumarkhali-textile','narayanganj':'district-narayanganj-jamdani','rajshahi':'district-rajshahi-silk',
'rangpur':'district-rangpur-shataranji','sirajganj':'district-sirajganj-tant','sylhet':'district-sylhet-shital-pati',
'tangail':'district-tangail-handloom-saree','dhaka':'dhakai-muslin','gopalganj':'gopalganj-brass-jewellery'}
DISTRICT_REAL={}
_dp=os.path.join(ROOT,'district-images.json')
if os.path.exists(_dp):
 for _e in json.load(open(_dp)): DISTRICT_REAL[_e['slug']]=_e
def district_img(d,fallback=None):
 e=DISTRICT_REAL.get(slug(d))
 if e: return e['file']
 k=DISTRICT_IMG.get(slug(d))
 return IMG[k] if k and k in IMG else (fallback or IMG['sweets'])
def district_credit(d):
 e=DISTRICT_REAL.get(slug(d))
 if not e: return ''
 return f'<p class="en">জেলার ছবি: {esc(e["title"])} · {esc(e["author"])} · {esc(e["license"])} · <a href="{esc(e["source_url"])}" rel="noopener">Wikimedia Commons</a></p>'
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def esc(s): return html.escape(str(s))
# parse GI
gi=[]; districts={}
for line in open(RESEARCH):
 cells=[c.strip() for c in line.strip().strip('|').split('|')]
 if len(cells)>=6 and cells[0].isdigit() and int(cells[0])<=64:
  gi.append(dict(no=int(cells[0]),name=cells[1],place=cells[2],type=cells[3],year=cells[4]))
 elif len(cells)>=6 and cells[0] not in ('District','---') and not cells[0].isdigit() and (cells[5].startswith('http') or cells[4].startswith('http')):
  conf,src=(cells[4],cells[5]) if cells[5].startswith('http') else (cells[5],cells[4])
  districts.setdefault(cells[0],[]).append(dict(product=cells[1],type=cells[2],note=cells[3],conf=conf,src=src))
gi=sorted(gi+NEW_GI,key=lambda g:g['no'])
print('GI',len(gi),'districts',len(districts))
def img_for(name):
 n=name.lower()
 # specific new images first; order matters (katan before silk, gamcha before generic textile)
 specific=[('gi-rajbari-kheer-chomchom',['kheer chomchom']),('gi-satkhira-clay-tile',['clay tile']),('gi-chapainawabganj-gopalbhog-mango',['gopalbhog']),('jamdani-saree',['jamdani']),('dhakai-muslin',['muslin','phuti']),
 ('tangail-saree',['tangail saree','tangail sari']),('mirpur-katan-saree',['katan']),
 ('rajshahi-silk-saree',['rajshahi silk','silk']),('manipuri-saree',['manipuri']),
 ('nakshi-kantha',['nakshi kantha','nakshi-kantha']),('shital-pati',['shital','shitalpati','cane mat']),
 ('shataranji-rug',['shataranji']),('cumilla-khadi',['khadi']),
 ('sirajganj-gamcha-lungi',['gamcha','gamchha','lungi']),
 ('gopalganj-brass-jewellery',['bronze jewellery','brass jewellery']),
 ('district-kushtia-kumarkhali-textile',['kumarkhali']),
 ('district-khulna-sundarbans-honey-jute',['sundarbans honey']),
 ('food-doi',['doi','curd','ghee','dairy']),('food-spices',['sweet betel','mishti paan','misti pan']),
 ('food-sweets',['sweet','rasmalai','rasgolla','chomchom','sandesh','monda','khaja','kachagolla','payesh','misti','mishti','langcha','jilapi','kotkoti','kheerpuri','ras kadam','rasmanjari','rosmonjori','chanamukhi','chhanamukhi','bakarkhani','biscuit','pitha','kulfi','patkhir','patakhir','lal chini','red sugar','sugar','bora','kheer']),
 ('food-doi',['doi','curd','ghee','dairy']),('food-mango',['mango']),('food-rice',['rice','paddy']),
 ('food-ilish',['hilsa','ilish','sea fish','haor fish','freshwater fish','fish and']),
 ('food-shrimp',['shrimp','prawn']),('food-pineapple',['pineapple']),('food-banana',['banana']),
 ('food-litchi',['litchi']),('food-honey',['honey']),('food-gur',['gur','molasses','jaggery']),
 ('food-tea',['tea']),('food-ponir',['cheese','ponir','paneer']),('food-jackfruit',['jackfruit']),
 ('food-spices',['chilli','turmeric','ginger','garlic','mustard','satkora','hatkora','chui','agar','betel','paan','lime']),
 ('food-vegetables',['potato','onion','kachu','kochu','taro','guava','coconut','watermelon','amra','hog plum','lotkon','latkon','maize','peanut','cashew','wheat','mung','dal','soybean','sugarcane','vegetable','roti','chira','papad','pickle','goat','beef','meat','chicken','curry','biryani','shutki','dried fish','dry fish']),
 ('clay-pottery',['pottery','white clay','china clay']),('jute-bag',['jute goods','jute bag']),
 ('cane-basket',['cane basket','basket']),('leather-bag',['leather']),
 ('wooden-craft',['wooden','wood craft'])]
 for k,words in specific:
  if any(w in n for w in words) and k in IMG: return IMG[k]
 rules=[('kantha',['kantha','bedsheet','embroidery','stitch']),
 ('manipuri',['towel','shawl','pinon','hadi']),
 ('jute',['jute','flower']),('brass',['bronze','brass','clay','jewellery','lime']),
 ('loom',['handloom','textile','cloth','saree','sari','taant','hosiery','knitwear','handicraft','cotton']),
 ('sweets',['doi','curd','mango','sweet','ras','misti','mishti','gur','molasses','jaggery','banana','litchi','pineapple','jackfruit','rice','hilsa','ilish','shrimp','prawn','fish','shutki','cheese','ponir','honey','khaja','monda','sandesh','payesh','amra','lotkon','latkon','kachu','kochu','goat','paan','betel','agar','chomchom','langcha','jilapi','pitha','biscuit','bakarkhani','biryani','beef','meat','chicken','curry','tea','guava','potato','onion','chilli','garlic','turmeric','ginger','maize','peanut','cashew','coconut','watermelon','wheat','sugar','ghee','dairy','roti','chira','papad','pickle','satkora','hatkora','bora','kotkoti','kheer','kulfi','dal','mustard','oil','soybean','sugarcane'])]
 for k,words in rules:
  if any(w in n for w in words) and k in IMG: return IMG[k]
 return IMG.get('food-sweets',IMG.get('sweets',IMG['jamdani']))
# Bangla district names
BN={'Bagerhat':'বাগেরহাট','Bandarban':'বান্দরবান','Barguna':'বরগুনা','Barishal':'বরিশাল','Bhola':'ভোলা','Bogura':'বগুড়া','Brahmanbaria':'ব্রাহ্মণবাড়িয়া','Chandpur':'চাঁদপুর','Chapainawabganj':'চাঁপাইনবাবগঞ্জ','Chattogram':'চট্টগ্রাম','Chuadanga':'চুয়াডাঙ্গা','Cox\'s Bazar':'কক্সবাজার','Cumilla':'কুমিল্লা','Dhaka':'ঢাকা','Dinajpur':'দিনাজপুর','Faridpur':'ফরিদপুর','Feni':'ফেনী','Gaibandha':'গাইবান্ধা','Gazipur':'গাজীপুর','Gopalganj':'গোপালগঞ্জ','Habiganj':'হবিগঞ্জ','Jamalpur':'জামালপুর','Jashore':'যশোর','Jhalokati':'ঝালকাঠি','Jhenaidah':'ঝিনাইদহ','Joypurhat':'জয়পুরহাট','Khagrachhari':'খাগড়াছড়ি','Khulna':'খুলনা','Kishoreganj':'কিশোরগঞ্জ','Kurigram':'কুড়িগ্রাম','Kushtia':'কুষ্টিয়া','Lakshmipur':'লক্ষ্মীপুর','Lalmonirhat':'লালমনিরহাট','Madaripur':'মাদারীপুর','Magura':'মাগুরা','Manikganj':'মানিকগঞ্জ','Meherpur':'মেহেরপুর','Moulvibazar':'মৌলভীবাজার','Munshiganj':'মুন্সীগঞ্জ','Mymensingh':'ময়মনসিংহ','Naogaon':'নওগাঁ','Narail':'নড়াইল','Narayanganj':'নারায়ণগঞ্জ','Narsingdi':'নরসিংদী','Natore':'নাটোর','Netrokona':'নেত্রকোণা','Nilphamari':'নীলফামারী','Noakhali':'নোয়াখালী','Pabna':'পাবনা','Panchagarh':'পঞ্চগড়','Patuakhali':'পটুয়াখালী','Pirojpur':'পিরোজপুর','Rajbari':'রাজবাড়ী','Rajshahi':'রাজশাহী','Rangamati':'রাঙামাটি','Rangpur':'রংপুর','Satkhira':'সাতক্ষীরা','Shariatpur':'শরীয়তপুর','Sherpur':'শেরপুর','Sirajganj':'সিরাজগঞ্জ','Sunamganj':'সুনামগঞ্জ','Sylhet':'সিলেট','Tangail':'টাঙ্গাইল','Thakurgaon':'ঠাকুরগাঁও'}
def bn(d): return BN.get(d,d)
def gibn(g): return OFFICIAL.get(g['no'],(GI_BN.get(g['name'],g['name']),))[0]
def prodbn(x): return PROD_BN.get(x['product'] if isinstance(x,dict) else x, x['product'] if isinstance(x,dict) else x)
def place_bn(t):
 t=clean(t)
 for en,b in sorted(BN.items(),key=lambda kv:-len(kv[0])): t=t.replace(en,b)
 reps={'Bangladesh (national, coastal)':'বাংলাদেশ, উপকূল','Bangladesh (national)':'বাংলাদেশ','Sundarbans':'সুন্দরবন','applicant:':'আবেদনকারী:','district administration':'জেলা প্রশাসন','region':'অঞ্চল','national':'জাতীয়','coastal':'উপকূল','inferred, see notes':'',' and ':' ও '}
 for a,b in reps.items(): t=t.replace(a,b)
 return t.strip(' ,')
def clean(t):
 t=re.sub(r'\s*\(inferred[^)]*\)','',str(t))
 t=t.replace(', check before public use','').replace(', also listed in the 64 district list','')
 t=re.sub(r', note .*check.*$','',t)
 return t.strip()
CSS='''*{box-sizing:border-box}html,body{overflow-x:clip}body{margin:0;font-family:Inter,"Hind Siliguri",sans-serif;background:#FBF3E8;color:#151513;line-height:1.65}img{max-width:100%}h1,h2,h3{font-family:"Hind Siliguri",Inter,sans-serif;line-height:1.2;margin:.2em 0 .5em;overflow-wrap:break-word}h1{font-size:clamp(2rem,6vw,4.8rem)}h2{font-size:clamp(1.7rem,4vw,3rem)}a{color:inherit}a:focus-visible,input:focus-visible{outline:3px solid #F4763F;outline-offset:2px}.nav{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:50;background:rgba(251,243,232,.96);border:1px solid #e5d5bd;border-radius:999px;padding:8px 18px;display:flex;gap:16px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.12);width:max-content;max-width:96vw;overflow-x:auto;white-space:nowrap;scrollbar-width:none;-webkit-overflow-scrolling:touch}.nav::-webkit-scrollbar{display:none}.nav a{flex:0 0 auto}.nav img{height:42px;width:auto;display:block;flex:none}.nav a{text-decoration:none;font-weight:600;font-size:.92rem}.hero{min-height:92svh;display:flex;align-items:flex-end;padding:120px 6vw 60px;background:linear-gradient(rgba(10,25,20,.18),rgba(10,25,20,.74)),var(--bg) center/cover no-repeat;color:#fff}.hero>div{max-width:820px;min-width:0}.hero-pic{position:relative;background:none;isolation:isolate}.hero-pic picture{position:absolute;inset:0;z-index:0}.hero-pic picture img{width:100%;height:100%;object-fit:cover;display:block}.hero-pic::after{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(10,25,20,.18),rgba(10,25,20,.74))}.hero-pic>div{position:relative;z-index:2}.card.tall img{height:340px;object-position:top center}.hero p{font-size:1.2rem;max-width:640px;overflow-wrap:break-word}.btn{display:inline-block;background:#F4763F;color:#fff;padding:13px 24px;border-radius:999px;text-decoration:none;font-weight:700;border:0}.wrap{max-width:1180px;margin:auto;padding:70px 6vw}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:22px}.card{background:#fff;border-radius:20px;overflow:hidden;border:1px dashed #d9a05b;text-decoration:none;display:block;min-width:0}.card img{width:100%;height:210px;object-fit:cover;display:block}.card div{padding:18px}.card p{overflow-wrap:break-word}.en{font-size:.82rem;color:#6b5a44}.badge{display:inline-block;background:#151513;color:#fff;border-radius:999px;padding:3px 11px;font-size:.78rem;font-weight:700;margin:2px 0 8px}.badge.o{background:#F4763F}.stats{background:#123528;color:#fff;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,42vw),1fr));text-align:center;padding:34px 6vw;gap:18px}.stats b{font-size:2.2rem;display:block}.split{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center}.split>*{min-width:0}.split img{width:100%;border-radius:24px;aspect-ratio:4/3;object-fit:cover;display:block}.finish{line-height:0;background:#FBF3E8}.finish img{width:100%;height:auto;display:block}footer{background:#151513;color:#f5ead8;padding:56px 6vw 120px}footer a{color:#ffb287}footer .flogo{height:56px;width:auto;border-radius:12px;display:block}.wa{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:60;background:#25D366;color:#fff;border-radius:999px;padding:14px 20px;font-weight:800;text-decoration:none;box-shadow:0 10px 26px rgba(0,0,0,.25)}input,select,textarea{width:100%;padding:13px;border-radius:12px;border:1px solid #d8c6a8;margin:6px 0 16px;font:inherit}.search{background:rgba(255,255,255,.95);border-radius:18px;padding:14px;max-width:640px;color:#151513}
.glass{background:rgba(255,255,255,.16);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.45);border-radius:22px;padding:16px;max-width:680px;margin-top:26px;color:#fff}
.glass input{background:rgba(255,255,255,.94);border:0;margin:0;font-size:1.05rem}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.chips a{background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.5);color:#fff;text-decoration:none;padding:6px 14px;border-radius:999px;font-size:.9rem;font-weight:600}
.chips a:hover{background:#F4763F;border-color:#F4763F}
.card{transition:transform .35s ease,box-shadow .35s ease}.card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(21,21,19,.16)}
.card img{transition:transform .6s ease}.card:hover img{transform:scale(1.05)}
.btn:hover{filter:brightness(1.08)}
.reveal{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s ease}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}}
.hero{min-height:100svh}
.nav{background:rgba(251,243,232,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.nav{top:16px;width:min(1180px,94vw);justify-content:space-between;padding:10px 14px 10px 20px;transition:all .45s cubic-bezier(.4,0,.2,1);overflow:visible;white-space:normal}
.nav .brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.05rem}
.nav .links{display:flex;gap:14px;align-items:center}
.nav .links a{padding:6px 2px;border-bottom:2px solid transparent}
.nav .links a:hover{border-color:#F4763F}
.nav .navwa-icon{background:#25D366;color:#fff!important;width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.nav .burger{display:none;background:none;border:0;font-size:1.5rem;cursor:pointer;padding:4px 8px;line-height:1}
.nav.scrolled{top:0;width:100%;max-width:none;border-radius:0;border-left:0;border-right:0;border-top:0;background:rgba(251,243,232,.97);box-shadow:0 6px 24px rgba(21,21,19,.14);padding:8px 4vw}
@media(max-width:1180px){.nav .links{display:none;position:absolute;top:calc(100% + 10px);left:0;right:0;background:rgba(251,243,232,.98);border:1px solid #e5d5bd;border-radius:20px;padding:16px 20px;flex-direction:column;align-items:flex-start;gap:14px;box-shadow:0 18px 40px rgba(21,21,19,.18)}
.nav.open .links{display:flex}.nav .burger{display:block}.nav.scrolled .links{top:100%;border-radius:0 0 20px 20px}}

.carousel{position:absolute;inset:0;z-index:0}
.carousel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.4s ease}
.carousel img.on{opacity:1}
.dots{position:absolute;left:auto;right:6vw;bottom:34px;z-index:3;display:flex;gap:7px}
.dots button{width:9px;height:9px;border-radius:99px;border:0;background:rgba(255,255,255,.45);cursor:pointer;padding:0}
.dots button.on{background:#F4763F;width:26px}
@media(max-width:760px){.dots{right:20px;bottom:22px}}
.card img[data-src]{filter:blur(14px);transform:scale(1.04);transition:filter .7s ease,transform .7s ease}img.loaded{filter:none;transform:none}
.wa{width:60px;height:60px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%}.wa svg{width:32px;height:32px;fill:#fff}
.creators{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:20px}.creator{background:#fff;border:1px dashed #d9a05b;border-radius:20px;padding:26px;text-align:center}.avatar{width:84px;height:84px;border-radius:50%;background:#123528;color:#fff;font-size:1.7rem;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 14px}.passport{background:#123528;color:#fff;border-radius:26px;padding:34px}.passport .grid{grid-template-columns:repeat(auto-fill,minmax(min(150px,100%),1fr))}.passport label{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:10px 14px;cursor:pointer;display:block}.passport input{width:auto;margin:0 8px 0 0}.quiz{background:#fff;border:1px dashed #d9a05b;border-radius:26px;padding:34px}.quiz button{margin:6px 6px 0 0;padding:10px 18px;border-radius:999px;border:1px solid #d8c6a8;background:#FBF3E8;cursor:pointer;font:inherit;font-weight:600}.quiz button.right{background:#123528;color:#fff}
.langbtn{border:1px solid #d8c6a8;background:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-weight:700;cursor:pointer}
.gi-car{position:relative;border-radius:24px;overflow:hidden;aspect-ratio:4/3;background:#e9dcc4}.gi-car figure{position:absolute;inset:0;margin:0;opacity:0;transition:opacity 1.2s ease}.gi-car figure.on{opacity:1}.gi-car img{width:100%;height:100%;object-fit:cover;display:block;border-radius:0;aspect-ratio:auto}.gi-car figcaption{position:absolute;left:0;right:0;bottom:0;padding:28px 16px 12px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff;font-size:.78rem}.gi-car figcaption a{color:#ffd9c2}.gi-dots{display:flex;gap:7px;justify-content:center;margin-top:12px}.gi-dots button{width:9px;height:9px;border-radius:99px;border:0;background:#d8c6a8;cursor:pointer;padding:0}.gi-dots button.on{background:#F4763F;width:26px}.filters{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0}.filters button{padding:9px 18px;border-radius:999px;border:1px solid #d8c6a8;background:#fff;cursor:pointer;font:inherit;font-weight:700}.filters button.on{background:#123528;color:#fff}

.finish{position:relative}.finish::after{content:"";position:absolute;inset:auto 0 0;height:45%;background:linear-gradient(transparent,#0d2018)}
footer{position:relative;background:radial-gradient(900px 420px at 85% -10%,rgba(244,118,63,.28),transparent 60%),radial-gradient(700px 380px at 8% 0,rgba(0,180,216,.14),transparent 55%),linear-gradient(180deg,#0d2018,#151513 55%);color:#f5ead8;padding:74px 6vw 110px;border-top:4px solid #F4763F;overflow:hidden}
footer::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.025) 0 2px,transparent 2px 14px),repeating-linear-gradient(-45deg,rgba(244,118,63,.035) 0 2px,transparent 2px 18px);pointer-events:none}
.foot-grid{position:relative;max-width:1180px;margin:auto;display:grid;grid-template-columns:1.5fr 1fr 1fr 1.2fr;gap:44px}
footer .flogo{height:96px;width:auto;display:block;filter:drop-shadow(0 8px 22px rgba(0,0,0,.45))}
.foot-tag{font-size:1.45rem;font-weight:700;line-height:1.35;margin:18px 0 10px;color:#fff}
.foot-ventures{font-size:1.08rem;color:#ffd9c2}.foot-ventures a{color:#ffb287;font-weight:800;text-decoration:none;border-bottom:2px solid #F4763F}
footer h3{color:#fff;font-size:1.12rem;margin:0 0 16px}
.foot-links{list-style:none;padding:0;margin:0;display:grid;gap:10px}
.foot-links a{color:#e9dcc4;text-decoration:none}.foot-links a:hover{color:#ffb287}
.socials{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.socials a{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.28);color:#fff;padding:10px 16px;border-radius:999px;text-decoration:none;font-weight:700}
.socials a:hover{background:#F4763F;border-color:#F4763F}
.foot-bottom{position:relative;max-width:1180px;margin:52px auto 0;padding-top:24px;border-top:1px solid rgba(255,255,255,.18);display:flex;justify-content:space-between;gap:18px;flex-wrap:wrap;color:#d8c9ae}
.foot-bottom b{color:#fff}
@media(max-width:900px){.foot-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.foot-grid{grid-template-columns:1fr;gap:34px}footer{padding:54px 20px 110px}footer .flogo{height:82px}.foot-tag{font-size:1.28rem}}
@media(max-width:760px){.split{grid-template-columns:1fr}.nav{left:10px;right:10px;transform:none;width:auto;max-width:none;gap:13px;padding:8px 14px}.hero{padding:110px 20px 48px;min-height:88svh}.hero p{font-size:1.05rem}.wrap{padding:48px 20px}footer{padding:54px 20px 120px}.stats{padding:28px 20px 104px}}
/* final QA fixes */
.nav img{height:58px}.nav{padding-top:6px;padding-bottom:6px}
.hero-pic{background:#123528}
.hero-pic>.carousel{position:absolute;inset:0;z-index:0;max-width:none;margin:0}
.hero-pic>.dots{position:absolute;z-index:3;max-width:92vw}
.carousel img{filter:none!important;transform:none!important}
.carousel img.on{opacity:1}
.dots{max-width:92vw;flex-wrap:wrap;justify-content:flex-end}
.shop-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:20px;margin:18px 0}
.shop{background:#fff;border:1px dashed #d9a05b;border-radius:20px;padding:22px}
.shop h3{margin-top:0}.shop a{color:#b44a1b;font-weight:700}
details.deep{background:#fff;border:1px dashed #d9a05b;border-radius:20px;padding:20px 24px;margin:18px 0}
details.deep summary{cursor:pointer;font-weight:800;font-size:1.1rem}
@media(max-width:760px){.nav img{height:50px}.dots{right:20px;left:20px;bottom:16px;justify-content:center}.hero{padding-bottom:72px}.wa{width:54px;height:54px}}/* mobile optimize 390px */
@media(max-width:760px){
html{-webkit-text-size-adjust:100%}
body{font-size:16px;line-height:1.6}
h1{font-size:2.15rem;line-height:1.14}
h2{font-size:1.65rem;line-height:1.2}
h3{font-size:1.18rem}
.nav{top:10px;left:10px;right:10px;padding:6px 8px 6px 14px;gap:8px}
.nav img{height:44px}
.nav.scrolled{padding:6px 12px 6px 14px}
.nav .burger{width:48px;height:48px;font-size:1.6rem;display:flex;align-items:center;justify-content:center}
.nav .links{gap:2px;padding:10px 14px;max-height:calc(100svh - 96px);overflow-y:auto}
.nav .links a{padding:13px 10px;font-size:1.05rem;width:100%;border-bottom:1px solid #efe0c8}
.nav .links .langbtn{min-height:48px;margin:10px 0 4px;font-size:1rem}
.nav .links .navwa-icon{width:48px;height:48px;margin:6px 0}
.hero{min-height:0;padding:104px 18px 44px}
.hero.hero-pic{min-height:78svh;padding-bottom:58px}
.hero p{font-size:1.02rem;margin:.4em 0}
.glass{padding:14px;margin-top:18px;border-radius:18px}
.glass label{font-weight:700}
.glass input{min-height:52px;font-size:16px;padding:12px 14px}
.chips{gap:8px}
.chips a{padding:11px 16px;min-height:44px;display:inline-flex;align-items:center;font-size:.95rem}
.dots{bottom:14px;gap:4px}
.dots button{width:22px;height:22px;background:transparent;position:relative}
.dots button::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:9px;height:9px;border-radius:99px;background:rgba(255,255,255,.55)}
.dots button.on{width:34px}
.dots button.on::after{width:24px;background:#F4763F}
.stats{grid-template-columns:1fr 1fr;padding:26px 18px 30px;gap:20px 12px}
.stats b{font-size:1.9rem}
.wrap{padding:40px 18px}
.grid{grid-template-columns:1fr 1fr;gap:14px}
.card{border-radius:16px}
.card img{height:128px}
.card.tall img{height:190px}
.card div{padding:12px}
.card h3{font-size:1rem;margin:.1em 0 .3em}
.card p{font-size:.88rem;line-height:1.5;margin:.3em 0}
.badge{font-size:.72rem;padding:2px 9px}
.filters{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin:14px -18px;padding:2px 18px 8px}
.filters::-webkit-scrollbar{display:none}
.filters button{flex:0 0 auto;min-height:46px;padding:11px 18px}
input,select,textarea{min-height:52px;font-size:16px;padding:12px 14px}
.btn{min-height:50px;display:inline-flex;align-items:center;justify-content:center;padding:13px 24px}
.shop-grid{grid-template-columns:1fr;gap:14px}
.shop{padding:18px}
.shop a{display:inline-block;padding:6px 2px}
details.deep{padding:16px 18px}
details.deep summary{min-height:44px;display:flex;align-items:center}
.gi-car{aspect-ratio:4/3;border-radius:18px}
.gi-dots button{width:22px;height:22px;background:transparent;position:relative}
.gi-dots button::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:9px;height:9px;border-radius:99px;background:#d8c6a8}
.gi-dots button.on{width:34px}
.gi-dots button.on::after{width:24px;background:#F4763F}
.split{gap:22px}
.passport,.quiz{padding:22px 18px;border-radius:20px}
.quiz button{min-height:48px;padding:12px 18px}
.creators{grid-template-columns:1fr;gap:14px}
.finish img{aspect-ratio:16/7;object-fit:cover}
footer{padding:44px 18px 104px}
.foot-grid{grid-template-columns:1fr 1fr;gap:30px 18px}
.foot-grid>div:first-child{grid-column:1/-1}
footer .flogo{height:72px}
.foot-tag{font-size:1.22rem}
.foot-links{gap:2px}
.foot-links a{display:block;padding:9px 0}
.socials a{min-height:46px;display:inline-flex;align-items:center;padding:11px 18px}
.foot-bottom{flex-direction:column;gap:8px;margin-top:36px}
.wa{width:54px;height:54px;right:14px;bottom:14px}
.wa svg{width:28px;height:28px}
}
@media(max-width:380px){
.grid{grid-template-columns:1fr}
.card img{height:180px}
h1{font-size:1.95rem}
}@media(max-width:760px){
.hero:not(.hero-pic){min-height:330px;padding-top:126px}
.dots{left:0;right:0;justify-content:center}
.reveal{opacity:1;transform:none;transition:none}
}
.carousel picture{display:contents}
@media(max-width:760px){
/* mobile hero: portrait safe crop, faces above the headline, text zone darkened */
.hero.hero-pic{min-height:max(78svh,620px)}
.carousel img{object-position:50% 22%}
.carousel img.hero-first{object-position:50% 18%}
.hero-pic::after{background:linear-gradient(rgba(10,25,20,.04),rgba(10,25,20,.28) 36%,rgba(10,25,20,.76) 60%,rgba(10,25,20,.86))}
.hero-pic h1,.hero-pic p{text-shadow:0 2px 14px rgba(0,0,0,.45)}
/* mobile nav: transparent glass pill, stays floating when scrolled, never a solid block */
.nav{background:rgba(251,243,232,.36);backdrop-filter:blur(18px) saturate(1.5);-webkit-backdrop-filter:blur(18px) saturate(1.5);border:1px solid rgba(255,255,255,.55);box-shadow:0 10px 34px rgba(10,25,20,.22)}
.nav.scrolled{top:10px;left:10px;right:10px;width:auto;max-width:none;border-radius:999px;background:rgba(251,243,232,.46);backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5);border:1px solid rgba(255,255,255,.55);box-shadow:0 10px 34px rgba(10,25,20,.24);padding:6px 8px 6px 14px}
.nav .links{background:rgba(251,243,232,.82);backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);border:1px solid rgba(255,255,255,.6);box-shadow:0 18px 44px rgba(10,25,20,.26)}
.nav .links a{color:#151513}
.nav .burger{color:#151513}
}
.crumbs{max-width:1180px;margin:auto;padding:18px 6vw 0;font-size:.92rem;color:#6b5a44}.crumbs a{font-weight:700;text-decoration:none}.crumbs a:hover{color:#b44a1b}
.related{background:#fff8ee;border-top:1px dashed #d9a05b}.linkcloud{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.linkcloud a{background:#fff;border:1px solid #d8c6a8;border-radius:999px;padding:7px 14px;text-decoration:none;font-weight:600;font-size:.92rem}.linkcloud a:hover{background:#123528;color:#fff}
.prevnext{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:26px 0}.prevnext a{background:#123528;color:#fff;border-radius:999px;padding:12px 20px;text-decoration:none;font-weight:700}
.foot-sitemap{position:relative;max-width:1180px;margin:44px auto 0;padding-top:26px;border-top:1px solid rgba(255,255,255,.18)}.foot-sitemap h3{color:#fff}.foot-sitemap .linkcloud a{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.25);color:#e9dcc4}.foot-sitemap .linkcloud a:hover{background:#F4763F;color:#fff}
@media(max-width:760px){.crumbs{padding:14px 18px 0}.prevnext a{flex:1;text-align:center}}
/* compact organization management */
body{line-height:1.55}h1{font-size:clamp(1.9rem,5vw,3.8rem)}h2{font-size:clamp(1.45rem,3vw,2.2rem);margin:.1em 0 .35em}h3{font-size:1.05rem}
.wrap{padding:42px 6vw}.grid{grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:16px}
.card{border-radius:16px}.card img{height:158px}.card div{padding:13px}.card p{margin:.25em 0;font-size:.92rem}
.hero{min-height:72svh;padding:104px 6vw 44px}.hero.hero-pic{min-height:88svh}
.stats{padding:22px 6vw}.stats b{font-size:1.8rem}
.split{gap:24px}.split img{aspect-ratio:16/10}
.finish img{height:230px;object-fit:cover;object-position:center}
footer{padding:48px 6vw 84px}.foot-grid{gap:28px}.foot-bottom{margin-top:30px}.foot-sitemap{margin-top:28px}
.linkcloud{gap:6px}.linkcloud a{padding:5px 11px;font-size:.86rem}
details.deep{padding:14px 18px;margin:12px 0;border-radius:16px}
.shop{padding:16px;border-radius:16px}.shop-grid{gap:14px}
.hubgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(180px,100%),1fr));gap:12px}
.hub{background:#123528;color:#fff;border-radius:16px;padding:18px;text-decoration:none}.hub b{display:block;font-size:1.08rem}.hub span{opacity:.85;font-size:.9rem}
@media(max-width:760px){.wrap{padding:30px 18px}.grid{gap:12px}.card img{height:112px}.hero{min-height:300px;padding:104px 18px 34px}.hero.hero-pic{min-height:max(72svh,560px)}footer{padding:38px 18px 92px}.finish img{height:150px}.hubgrid{grid-template-columns:1fr 1fr}}

'''

GLASS='''<div class="glass"><label for="hq">জেলা বা পণ্য খুঁজুন</label><input id="hq" type="search" placeholder="টাঙ্গাইল, জামদানি, Tangail, jamdani"><div class="chips"><a href="/districts/tangail/">টাঙ্গাইল শাড়ি</a><a href="/gi/jamdani-saree/">জামদানি</a><a href="/districts/jamalpur/">নকশি কাঁথা</a><a href="/districts/sylhet/">শীতল পাটি</a><a href="/districts/rajshahi/">রাজশাহী সিল্ক</a><a href="/map/">সব জেলা</a></div></div><script>document.getElementById("hq").addEventListener("keydown",e=>{if(e.key==="Enter")location.href="/map/?q="+encodeURIComponent(e.target.value)})</script>'''
CARJS='const car=document.getElementById("car");if(car){const ims=[...car.querySelectorAll("img")],dts=[...document.querySelectorAll("#dots button")];let ci=0,timer;const show=n=>{ci=(n+ims.length)%ims.length;ims.forEach((im,i)=>{if(i===ci&&im.dataset.src){im.src=im.dataset.src;delete im.dataset.src}im.classList.toggle("on",i===ci)});dts.forEach((d,i)=>d.classList.toggle("on",i===ci))};const play=()=>timer=setInterval(()=>show(ci+1),4500);play();car.parentElement.addEventListener("pointerenter",()=>clearInterval(timer));car.parentElement.addEventListener("pointerleave",play);car.parentElement.addEventListener("touchstart",()=>clearInterval(timer),{passive:true});dts.forEach((d,i)=>d.onclick=()=>show(i))}'
GICARJS='document.querySelectorAll(".gi-car").forEach(car=>{const fs=[...car.querySelectorAll("figure")],ds=[...car.nextElementSibling.querySelectorAll("button")];if(fs.length<2)return;let i=0,t;const show=n=>{i=(n+fs.length)%fs.length;fs.forEach((f,k)=>{f.classList.toggle("on",k===i);const im=f.querySelector("img");if(k===i&&im.dataset.src){im.src=im.dataset.src;delete im.dataset.src}});ds.forEach((d,k)=>d.classList.toggle("on",k===i))};const play=()=>t=setInterval(()=>show(i+1),4200);play();car.addEventListener("pointerenter",()=>clearInterval(t));car.addEventListener("pointerleave",play);car.addEventListener("touchstart",()=>clearInterval(t),{passive:true});ds.forEach((d,k)=>d.onclick=()=>show(k))});'
SWAPJS='const swap=im=>{if(!im.dataset.src)return;const f=new Image();f.onload=()=>{im.src=im.dataset.src;delete im.dataset.src;im.classList.add("loaded")};f.src=im.dataset.src};const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){swap(e.target);io2.unobserve(e.target)}}),{rootMargin:"300px"});document.querySelectorAll("img[data-src]").forEach(im=>io2.observe(im));'
LANGJS="const DICT={'হোম': 'Home', 'মানচিত্র': 'Map', 'জেলা': 'Districts', 'GI পণ্য': 'GI Products', 'পণ্য': 'Products', 'কারিগর': 'Artisans', 'শিল্পের গ্রাম': 'Craft Villages', 'বাংলাদেশের শিল্পের গ্রাম': 'Craft villages of Bangladesh', 'সাপ্লায়ার': 'Suppliers', 'গল্প': 'Stories', 'যোগাযোগ': 'Contact', 'কারিগরের গল্প,': 'The artisan story,', 'হাতে তৈরি পণ্য।': 'handmade products.', 'বাংলাদেশের 64 জেলা। প্রতিটা জেলার বিখ্যাত পণ্য এক জায়গায়।': '64 districts of Bangladesh. Each district famous product, in one place.', 'জেলা ধরে ঘুরুন': 'Explore by district', 'কোন জেলা কিসের জন্য বিখ্যাত, মানচিত্রে দেখুন।': 'See what each district is famous for, on the map.', 'মানচিত্র খুলুন': 'Open the map', 'বাংলাদেশের স্বীকৃত GI পণ্য, জায়গার নামসহ।': 'Recognised GI products of Bangladesh, with their place names.', 'সব GI পণ্য': 'All GI products', 'কারিগরের হাত, জেলার নাম': 'Artisan hands, district names', 'জেলার গিফট বক্স': 'District gift box', 'হাতে তৈরি জিনিস': 'Handmade things', 'সব জেলা': 'All districts', 'হস্তশিল্পের মানচিত্র': 'Craft map', 'আমাদের কথা': 'About us', 'সাধারণ প্রশ্ন': 'FAQ', 'কাস্টম অর্ডার': 'Custom order', 'ছবির কৃতিত্ব': 'Image credits', 'WhatsApp করুন': 'Message on WhatsApp', 'আমার craft passport': 'My craft passport', 'ছোট্ট quiz': 'Small quiz', 'বাংলাদেশের 67 GI পণ্য': '67 GI products of Bangladesh', 'জায়গার নামে স্বীকৃত পণ্য।': 'Products recognised by their place name.', 'কথা বলুন': 'Talk to us', 'যাঁরা শুরু করেছিলেন': 'The creators','ঐতিহ্য':'Heritage','উদ্যোক্তা':'Entrepreneurs','জেলা বা পণ্য খুঁজুন':'Search district or product','টাঙ্গাইল শাড়ি':'Tangail saree','জামদানি':'Jamdani','নকশি কাঁথা':'Nakshi kantha','শীতল পাটি':'Shital pati','রাজশাহী সিল্ক':'Rajshahi silk','জেলা':'Districts','GI পণ্য':'GI Products','জেলাভিত্তিক পণ্যের তথ্য':'district product records','মানচিত্র':'Craft Map','কারিগরের গল্প, হাতে তৈরি পণ্য।':'The artisan story, handmade products.','গিফট বক্স':'Gift box','কাস্টম অর্ডার':'Custom order','সাধারণ প্রশ্ন':'FAQ','ছবির কৃতিত্ব':'Image credits','আমাদের কথা':'About us','বিলুপ্ত শিল্প':'Lost Arts','শিল্পের গ্রাম':'Craft Villages','Explore':'Explore','Heritage':'Heritage','কোন জেলা কিসের জন্য বিখ্যাত':'What each district is famous for','বাংলাদেশের 67 GI পণ্য':'67 GI products of Bangladesh','জায়গার নামে স্বীকৃত পণ্য।':'Products recognised by their place name.','সব জেলা':'All districts','হস্তশিল্পের মানচিত্র':'Craft map','জেলায় যান। বিখ্যাত পণ্যটা চিনুন।':'Go to a district. Know its famous product.','প্রতিটা জেলার নিজের পরিচিতি আছে।':'Every district has its own identity.','64 জেলা':'64 districts','গল্প':'Stories','ইতিহাস':'History','বিস্তারিত':'Details','সূত্র':'Sources','কোথায় পাবেন':'Where to get it','বিখ্যাত দোকান ও storefront':'Famous shops and storefronts','গভীর ইতিহাস':'Deep history','সব':'All'};let lang=localStorage.getItem('shilpo-lang')||'en';const orig=new Map();document.querySelectorAll('body *:not(script):not(style)').forEach(el=>{if(el.children.length===0&&el.textContent.trim())orig.set(el,el.textContent)});const h1=document.querySelector('h1');const h1orig=h1?h1.innerHTML:'';const apply=()=>{document.documentElement.lang=lang;if(h1&&h1orig.includes('কারিগরের'))h1.innerHTML=lang==='en'?'The artisan story,<br>handmade products.':h1orig;document.getElementById('lang').textContent=lang==='en'?'বাংলা':'EN';orig.forEach((t,el)=>{el.textContent=lang==='en'?(DICT[t.trim()]||t):t});document.querySelectorAll('input[placeholder]').forEach(i=>{if(!i.dataset.ph)i.dataset.ph=i.placeholder;i.placeholder=lang==='en'?'Tangail, Jamdani, doi':i.dataset.ph})};apply();document.getElementById('lang').onclick=()=>{lang=lang==='en'?'bn':'en';localStorage.setItem('shilpo-lang',lang);apply()};"
FILTERJS="document.querySelectorAll('.grid:not([data-filtered])').forEach(g=>{const cards=[...g.querySelectorAll('.card')];if(cards.length<8)return;const cats=['সব','বস্ত্র','কারুশিল্প','খাবার','কৃষি','শাড়ি','আম','মিষ্টি'];const bar=document.createElement('div');bar.className='filters';cats.forEach((c,i)=>{const b=document.createElement('button');b.textContent=c;if(i===0)b.classList.add('on');b.onclick=()=>{bar.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');cards.forEach(card=>card.style.display=(i===0||(card.dataset.cat||card.textContent).includes(c))?'':'none')};bar.appendChild(b)});g.before(bar)});"
def page(path,title,body,hero=None,herotitle=None,herosub='',hero_set=None,search=False):
 nav=''.join(f'<a href="{u}">{t}</a>' for t,u in [('হোম','/'),('মানচিত্র','/map/'),('জেলা','/districts/'),('GI পণ্য','/gi/'),('পণ্য','/products/'),('ঐতিহ্য','/heritage/'),('উদ্যোক্তা','/entrepreneurs/'),('যোগাযোগ','/contact/')])
 if hero_set:
  d,t,m=hero_set
  slides=['hero-desktop-river-delta-craft-textiles','artisan-man-weaver','artisan-woman-kantha-hijab','artisan-woman-shital-hijab','jamdani-saree','clay-pottery','artisan-man-brass-worker','rajshahi-silk-saree','jute-bag','cane-basket','wooden-craft','tangail-saree']
  car_html=''
  if search:
   parts=[]
   for i,k in enumerate(slides):
    if i==0:
     parts.append(f'<picture><source media="(max-width:760px)" srcset="{m}"><img class="on hero-first" src="{IMG[k]}" alt="" fetchpriority="high"></picture>')
    elif i==1:
     parts.append(f'<img src="{IMG[k]}" alt="" loading="lazy">')
    else:
     parts.append(f'<img src="{IMG[k].replace(chr(47)+"assets"+chr(47),chr(47)+"assets/tiny"+chr(47))}" data-src="{IMG[k]}" alt="" decoding="async">')
   imgs=''.join(parts)
   dots=''.join(f'<button class="{"on" if i==0 else ""}" aria-label="ছবি {i+1}"></button>' for i in range(len(slides)))
   car_html=f'<div class="carousel" id="car">{imgs}</div><div class="dots" id="dots">{dots}</div>'
  h=(f'<section class="hero hero-pic">'+car_html+'<picture style="display:none">'
     f'<source media="(max-width:640px)" srcset="{m}">'
     f'<source media="(max-width:1024px)" srcset="{t}">'
     f'<img src="{d}" alt="" fetchpriority="high"></picture>'
     f'<div><h1>{herotitle}</h1><p>{herosub}</p>'+(GLASS if search else '')+'</div></section>')
 elif hero:
  h=f'<section class="hero" style="--bg:url({hero})"><div><h1>{herotitle}</h1><p>{herosub}</p></div></section>'
 else:
  h=''
 _seg=[x for x in path.split('/') if x and x!='index.html']
 _lab={'map':'Craft Map','districts':'Districts','gi':'GI Products','products':'Products','artisans':'Artisans','craft-villages':'Craft Villages','suppliers':'Suppliers','stories':'Stories','heritage':'Heritage','lost-arts':'Lost Arts','entrepreneurs':'Entrepreneurs','about':'About','faq':'FAQ','gift-box':'Gift Box','custom-order':'Custom Order','credits':'Credits','contact':'Contact','passport':'Craft Passport','sitemap':'Sitemap'}
 _crumbs='<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>'+''.join(f' / <a href="/{"/".join(_seg[:i+1])}/">{_lab.get(x,esc(title))}</a>' if i<len(_seg)-1 else f' / <span>{esc(title)}</span>' for i,x in enumerate(_seg))+'</nav>' if _seg else ''
 doc=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title) if title.strip()!='Shilpo BD' else 'Shilpo BD, Bangladesh GI products, craft map and artisan stories'}</title><meta name="description" content="{esc(title)}. Shilpo BD. কারিগরের গল্প, হাতে তৈরি পণ্য।"><link rel="icon" href="/assets/icon.webp"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;700&family=Inter:wght@400;700&display=swap" rel="stylesheet"><style>{CSS}</style></head><body>
<nav class="nav" id="nav" aria-label="প্রধান মেনু"><a class="brand" href="/"><img src="/assets/logo.webp" alt="Shilpo BD"></a><div class="links">{nav}<button id="lang" class="langbtn" aria-label="Switch language">বাংলা</button><a class="navwa-icon" href="{WA}" aria-label="WhatsApp"><svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.5L3 29l6.7-1.8C11.5 28.3 13.7 29 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm6 16.7c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1.1-1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6L12.2 9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.4z"/></svg></a></div><button class="burger" id="burger" aria-label="মেনু খুলুন" aria-expanded="false">&#9776;</button></nav>{h}<main>{_crumbs}{body}</main>
<section class="finish"><img src="/assets/footer-finish-craft-waves.webp" alt="বাংলাদেশের হাতে তৈরি শাড়ি, কাঁথা আর কারিগরি পণ্য নদীর ধারে" loading="lazy"></section><footer><div class="foot-grid"><div><img class="flogo" src="/assets/logo-white-orange.webp" alt="Shilpo BD"><p class="foot-tag">কারিগরের গল্প, হাতে তৈরি পণ্য।</p><p class="foot-ventures">Shilpo BD is a <a href="https://shafol.dpdns.org">Shafol Ventures</a> product.</p><p class="foot-ventures"><a href="{WA}">WhatsApp 01521-749687</a></p></div><div><h3>Explore</h3><ul class="foot-links"><li><a href="/map/">Craft map</a></li><li><a href="/districts/">64 districts</a></li><li><a href="/gi/">67 GI products</a></li><li><a href="/products/">Products</a></li><li><a href="/artisans/">Artisans</a></li></ul></div><div><h3>Heritage</h3><ul class="foot-links"><li><a href="/heritage/">ঐতিহ্য</a></li><li><a href="/lost-arts/">বিলুপ্ত শিল্প</a></li><li><a href="/craft-villages/">শিল্পের গ্রাম</a></li><li><a href="/entrepreneurs/">Entrepreneur Journey</a></li><li><a href="/stories/">Stories</a></li></ul></div><div><h3>Shilpo BD</h3><ul class="foot-links"><li><a href="/about/">আমাদের কথা</a></li><li><a href="/faq/">সাধারণ প্রশ্ন</a></li><li><a href="/gift-box/">গিফট বক্স</a></li><li><a href="/custom-order/">কাস্টম অর্ডার</a></li><li><a href="/credits/">ছবির কৃতিত্ব</a></li></ul><div class="socials"><a href="{WA}">WhatsApp</a><a href="https://facebook.com/ShilpoBD.Official">Facebook</a><a href="https://instagram.com/shilpobd">Instagram</a></div></div></div><div class="foot-sitemap"><h3>Explore the full map</h3><div class="linkcloud"><a href="/map/">Craft Map</a><a href="/districts/">64 Districts</a><a href="/gi/">67 GI Products</a><a href="/products/">Products</a><a href="/craft-villages/">Craft Villages</a><a href="/heritage/">Heritage</a><a href="/lost-arts/">Lost Arts</a><a href="/entrepreneurs/">Entrepreneurs</a><a href="/artisans/">Artisans</a><a href="/suppliers/">Suppliers</a><a href="/stories/">Stories</a><a href="/passport/">Craft Passport</a><a href="/gift-box/">Gift Box</a><a href="/custom-order/">Custom Order</a><a href="/about/">About</a><a href="/faq/">FAQ</a><a href="/contact/">Contact</a><a href="/credits/">Credits</a><a href="/sitemap/">Sitemap</a></div><div class="linkcloud"><a href="/districts/tangail/">Tangail</a><a href="/districts/dhaka/">Dhaka</a><a href="/districts/narayanganj/">Narayanganj</a><a href="/districts/jamalpur/">Jamalpur</a><a href="/districts/sylhet/">Sylhet</a><a href="/districts/rajshahi/">Rajshahi</a><a href="/districts/cumilla/">Cumilla</a><a href="/districts/bogura/">Bogura</a><a href="/districts/rangpur/">Rangpur</a><a href="/districts/kushtia/">Kushtia</a><a href="/districts/chattogram/">Chattogram</a><a href="/districts/khulna/">Khulna</a><a href="/gi/jamdani-saree/">Jamdani</a><a href="/gi/tangail-saree/">Tangail Saree</a><a href="/gi/dhakai-muslin/">Dhakai Muslin</a><a href="/gi/nakshi-kantha-of-jamalpur/">Nakshi Kantha</a><a href="/gi/bangladesh-shital-pati/">Shital Pati</a><a href="/gi/rajshahi-silk/">Rajshahi Silk</a><a href="/gi/manipuri-saree-of-sylhet/">Manipuri Saree</a><a href="/gi/rasmalai-of-cumilla/">Cumilla Rasmalai</a><a href="/gi/bogura-doi-curd/">Bogura Doi</a><a href="/gi/porabari-chomchom-of-tangail/">Porabari Chomchom</a></div></div><div class="foot-bottom"><span>Creators: <b>Nazmul</b>, <b>Asif Afroz</b>, <b>ABS Osman</b></span><span>A <a href="https://shafol.dpdns.org" style="color:#ffb287;font-weight:800">Shafol Ventures</a> product</span></div></footer>
<a class="wa" href="{WA}" aria-label="WhatsApp 01521749687"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.5L3 29l6.7-1.8C11.5 28.3 13.7 29 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.7c-2 0-3.9-.5-5.6-1.5l-.4-.2-4.2 1.1 1.1-4-.3-.4C5.6 20 5 18 5 16 5 9.9 9.9 5 16 5s11 4.9 11 11-4.9 10.7-11 10.7zm6-8c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1.1-1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6L12.2 9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.4z"/></svg></a><script>const io=new IntersectionObserver(es=>es.forEach(e=>{{if(e.isIntersecting){{e.target.classList.add("in");io.unobserve(e.target)}}}}),{{threshold:.08}});{CARJS}{GICARJS}{SWAPJS}{LANGJS}{FILTERJS}const nv=document.getElementById("nav");const onscroll=()=>nv.classList.toggle("scrolled",scrollY>40);addEventListener("scroll",onscroll,{{passive:true}});onscroll();const bg=document.getElementById("burger");bg.onclick=()=>{{const o=nv.classList.toggle("open");bg.setAttribute("aria-expanded",o)}};document.querySelectorAll(".wrap,.card,.split,.stats").forEach(el=>{{el.classList.add("reveal");io.observe(el)}})</script></body></html>'''
 assert '\u2014' not in doc and 'eyebrow' not in doc.lower()
 full=os.path.join(OUT,path); os.makedirs(os.path.dirname(full),exist_ok=True); open(full,'w').write(doc)

def official_html(g):
 o=OFFICIAL.get(g['no'])
 if not o: return ''
 name,app,date,applicant,cls=o
 return (f'<p><b>রেজিস্ট্রেশন নং:</b> {g["no"]}</p><p><b>আবেদন নং:</b> {esc(app)}</p>'
 f'<p><b>আবেদনের তারিখ:</b> {esc(date)}</p><p><b>আবেদনকারী:</b> {esc(applicant)}</p>'
 f'<p><b>পণ্যের শ্রেণী:</b> {esc(cls)}</p>'
 f'<p class="en">তথ্য: <a href="{DPDT_URL}">DPDT অফিসিয়াল GI তালিকা</a>, হালনাগাদ {DPDT_UPDATED}</p>')

GI_DETAIL={
1:('রূপগঞ্জ ও সোনারগাঁও, শীতলক্ষ্যা নদীর পাড়','মসলিন সুতো','পিট তাঁতে দুই তাঁতি পাশাপাশি বসে বাড়তি বুননে নকশা তোলেন। একটা শাড়িতে সপ্তাহ থেকে মাস লাগে।','জামদানি তাঁতি পরিবার','UNESCO 2013: Traditional art of Jamdani weaving'),
31:('টাঙ্গাইলের পাথরাইল ও দেলদুয়ার','হালকা তুলা ও হাফ সিল্ক','তাঁতে বোনা, চওড়া পাড়ের নকশা। করটিয়ার হাট মঙ্গল ও বুধবার।','বসাক তাঁতি সম্প্রদায়','UNESCO 2025: Tangail saree weaving'),
37:('সিলেট অঞ্চল, মণিপুরি সম্প্রদায়ের গ্রাম, কামালগঞ্জ ও শ্রীমঙ্গল এলাকায়ও বোনা হয়','হালকা তুলা','দুই নারী এক তাঁতে বসে বোনেন, উজ্জ্বল মন্দির পাড়ের নকশা ওঠে।','মণিপুরি নারী তাঁতিরা','DPDT GI 37'),
12:('সিলেট অঞ্চলসহ বাংলাদেশ','মুর্তা বেত','বেতের ফালি বুনে ঠান্ডা মসৃণ পাটি তৈরি হয়, পরিবারের কাজ, নারীরা নেতৃত্ব দেন।','পাটিকর পরিবার','UNESCO 2017: Shital Pati weaving of Sylhet'),
30:('জামালপুর','পুরনো কাপড় ও রঙিন সুতো','হাতে সেলাই করা নকশি কাজ, স্তরে স্তরে কাপড় জুড়ে নকশা ওঠে।','জামালপুরের নারী শিল্পীরা','DPDT GI 30'),
9:('ঢাকা','ফুটি কার্পাস তুলা','অতি সূক্ষ্ম সুতোয় হাতে বোনা মসলিন।','ঢাকার তাঁতি ঐতিহ্য','DPDT GI 9'),
8:('রাজশাহী','রেশম সুতো','রেশম পোকা থেকে সুতো, তারপর তাঁতে বুনন।','রাজশাহীর রেশম চাষি ও তাঁতিরা','DPDT GI 8'),
}
GI_SHOPS={}
_sp=os.path.join(ROOT,'gi_shops.json')
if os.path.exists(_sp):
 for _e in json.load(open(_sp)): GI_SHOPS[_e['reg']]=_e
def gi_shops_html(g):
 e=GI_SHOPS.get(g['no'])
 if not e: return ''
 cards=''
 for sh in e.get('shops',[]):
  links=[]
  if sh.get('phone'): links.append(f'<a href="tel:{esc(sh["phone"])}">{esc(sh["phone"])}</a>')
  if sh.get('maps_url'): links.append(f'<a href="{esc(sh["maps_url"])}" rel="noopener">Google Map</a>')
  if sh.get('web_url'): links.append(f'<a href="{esc(sh["web_url"])}" rel="noopener">Website / Facebook</a>')
  if sh.get('source_url'): links.append(f'<a href="{esc(sh["source_url"])}" rel="noopener">Source</a>')
  cards+=f'<article class="shop"><h3>{esc(sh["name"])}</h3><p>{esc(sh.get("area",""))}</p><p>{" · ".join(links)}</p></article>'
 srcs=''.join(f'<li><a href="{esc(u)}" rel="noopener">{esc(u.split("/")[2] if "://" in u else u)}</a></li>' for u in e.get('sources',[]))
 deep=''
 if e.get('deep_history'):
  paras=''.join(f'<p>{esc(p)}</p>' for p in e['deep_history'].split(chr(10)+chr(10)) if p.strip())
  deep=f'<details class="deep"><summary>গভীর ইতিহাস / Deep history</summary>{paras}</details>'
 return (f'<div class="wrap"><details class="deep"><summary>কোথায় পাবেন, বিখ্যাত দোকান ও সূত্র</summary><p>{esc(e.get("where_available",""))}</p>'
  f'<div class="shop-grid">{cards}</div>{deep}'
  f'<h3>সূত্র ও backlink</h3><ul>{srcs}</ul></details></div>')
def gi_detail_html(g):
 h=GI_HISTORY.get(g['no']); place=place_bn(g['place'])
 if not h: return f'<div class="wrap"><h2>বিস্তারিত</h2><p>{esc(place)}-এর GI পণ্য।</p></div>'+gi_shops_html(g)
 def _src(x):
  t,u=((x[0],x[1]) if isinstance(x,tuple) else (x.split('/')[2] if '://' in x else x,x))
  return f'<li><a href="{esc(u)}" rel="noopener">{esc(t)}</a></li>'
 src=''.join(_src(x) for x in h['sources'])
 return (f'<div class="wrap"><h2>গল্প</h2><p>{esc(h["story_bn"])}</p>'
 f'<details class="deep"><summary>ইতিহাস</summary><p>{esc(h["history_bn"])}</p></details>'
 f'<details class="deep"><summary>বিস্তারিত, উপকরণ ও তৈরির পদ্ধতি</summary><p><b>উপকরণ:</b> {esc(h["material_bn"])}</p>'
 f'<p><b>তৈরির পদ্ধতি:</b> {esc(h["process_bn"])}</p>'
 f'<p><b>কারিগর ও উৎপাদক সম্প্রদায়:</b> {esc(h["community_bn"])}</p>'
 f'<p><b>কোথায় পাবেন:</b> {esc(place)} ও Shilpo BD-তে খোঁজ নিন WhatsApp-এ।</p>'
 f'<h3>সূত্র</h3><ul>{src}</ul></details></div>'+gi_shops_html(g))

GI_REAL={}
_rp=os.path.join(ROOT,'gi-real-images.json')
if os.path.exists(_rp):
 for _e in json.load(open(_rp)): GI_REAL.setdefault(_e['no'],[]).append(_e)
# Lane B dedupe: one unique licensed Wikimedia image per product / craft village /
# heritage / lost-arts item (lane_b_harvest.py -> lane-b-images.json). No file is
# shared between two different items; representative photos are labelled as such.
LANE_B={}
_lb=os.path.join(ROOT,'lane-b-images.json')
if os.path.exists(_lb):
 for _e in json.load(open(_lb)):
  if _e.get('file'): LANE_B[(_e['section'],_e['slug'])]=_e
def lane_b_img(section,slug_,fallback):
 _e=LANE_B.get((section,slug_))
 return _e['file'] if _e else fallback
def lane_b_credit(section,slug_):
 _e=LANE_B.get((section,slug_))
 if not _e: return ''
 _lab='একই ধরনের কাজের প্রতিনিধিত্বমূলক ছবি · ' if _e.get('kind')=='representative' else 'ছবি: '
 return (f'<p class="en">{_lab}{esc(_e.get("author",""))} · {esc(_e.get("license",""))} · '
         f'<a href="{esc(_e.get("source_url",""))}" rel="noopener">Wikimedia Commons</a></p>')
LANE_B_CREDIT_LIST=''
if LANE_B:
 _rows=''.join(f'<li>{esc(_e["section"])} / {esc(_e["name"])}: {esc(_e.get("author",""))} · '
               f'{esc(_e.get("license",""))} · <a href="{esc(_e.get("source_url",""))}" rel="noopener">'
               f'{esc(_e.get("title",""))}</a>{" (representative)" if _e.get("kind")=="representative" else ""}</li>'
               for _e in sorted(LANE_B.values(),key=lambda x:(x['section'],x['slug'])))
 LANE_B_CREDIT_LIST=(f'<h2>পণ্য, শিল্পের গ্রাম ও ঐতিহ্যের ছবি ({len(LANE_B)}টি)</h2>'
  '<p>প্রতিটা পণ্য, গ্রাম ও ঐতিহ্যের জন্য আলাদা Wikimedia Commons ছবি। '
  'যেখানে নির্দিষ্ট জায়গার ছবি পাওয়া যায়নি, সেখানে একই ধরনের কাজের '
  'প্রতিনিধিত্বমূলক ছবি দেওয়া হয়েছে এবং তা লেখা আছে।</p><ul>'+_rows+'</ul>')
def gi_img(g):
 imgs=GI_REAL.get(g['no'],[])
 return imgs[0]['file'] if imgs else img_for(g['name'])
def gi_carousel(g):
 imgs=GI_REAL.get(g['no'],[])
 if not imgs:
  return f'<div><div class="gi-car"><figure class="on"><img src="{img_for(g["name"])}" alt="{esc(gibn(g))}" loading="lazy" decoding="async"></figure></div><div class="gi-dots"></div></div>'
 figs=''
 for i,e in enumerate(imgs):
  cap=esc(e.get('title') or gibn(g))+' · '+esc(e.get('author') or '')+' · '+esc(e.get('license') or '')
  if e.get('source_url'): cap+=f' · <a href="{esc(e["source_url"])}" rel="noopener">Wikimedia Commons</a>'
  if i==0: im=f'<img src="{e["file"]}" alt="{esc(gibn(g))}" fetchpriority="high" decoding="async">'
  else: im=f'<img src="{e["tiny"]}" data-src="{e["file"]}" alt="{esc(gibn(g))}" loading="lazy" decoding="async">'
  figs+=f'<figure class="{"on" if i==0 else ""}">{im}<figcaption>{cap}</figcaption></figure>'
 dots=''.join(f'<button class="{"on" if i==0 else ""}" aria-label="ছবি {i+1}"></button>' for i in range(len(imgs)))
 return f'<div><div class="gi-car">{figs}</div><div class="gi-dots">{dots}</div></div>'
def card(url,img,title,sub,badge='',tall=False,cat=''):
 tiny=img.replace('/assets/','/assets/tiny/')
 return f'<a class="card{" tall" if tall else ""}" data-cat="{esc(cat)}" href="{url}"><img src="{tiny}" data-src="{img}" alt="{esc(title)}" loading="lazy" decoding="async" width="800" height="600"><div><h3>{esc(title)}</h3>{f"<span class=badge>{esc(badge)}</span>" if badge else ""}<p>{esc(sub)}</p></div></a>'
# home
feat=[g for g in gi if g['no'] in (1,31,30,12)]
body=f'''<section class="stats"><div><b>64</b><span>জেলা</span></div><div><b>67</b><span>GI পণ্য</span></div><div><b>170</b><span>জেলাভিত্তিক পণ্যের তথ্য</span></div><div><b>1</b><span>মানচিত্র</span></div></section>
<div class="wrap"><h2>জেলা ধরে ঘুরুন</h2><p>কোন জেলা কিসের জন্য বিখ্যাত, মানচিত্রে দেখুন।</p><div class="grid">{''.join(card('/districts/'+slug(d)+'/',district_img(d,img_for(v[0]['product'])),bn(d),prodbn(v[0])+' · '+d) for d,v in list(districts.items())[:4])}</div><p><a class="btn" href="/map/">মানচিত্র খুলুন</a></p></div>
<div class="wrap"><h2>GI পণ্য</h2><p>বাংলাদেশের স্বীকৃত GI পণ্য, জায়গার নামসহ।</p><div class="grid">{''.join(card('/gi/'+slug(g['name'])+'/',gi_img(g),gibn(g),place_bn(g['place'])+' · '+g['name'],'GI '+str(g['no'])) for g in feat)}</div><p><a class="btn" href="/gi/">সব GI পণ্য</a></p></div>
<div class="wrap split"><img src="{IMG['artisan-man-weaver']}" alt="তাঁতি তাঁতে কাজ করছেন"><div><h2>কারিগরের হাত, জেলার নাম</h2><p>প্রতিটা পণ্যের পেছনে একজন মানুষ আছেন। তাঁর গ্রাম আছে, তাঁর কাজের ধরন আছে। Shilpo BD সেই পরিচয়টাই সামনে আনে।</p><a class="btn" href="/artisans/">কারিগরদের কথা</a></div></div>
<div class="wrap"><h2>সব hub এক জায়গায়</h2><div class="hubgrid"><a class="hub" href="/craft-villages/"><b>শিল্পের গ্রাম</b><span>95 গ্রাম ও cluster</span></a><a class="hub" href="/heritage/"><b>ঐতিহ্য</b><span>চলমান ঐতিহাসিক পণ্য</span></a><a class="hub" href="/lost-arts/"><b>বিলুপ্ত শিল্প</b><span>হারানো ও বিপন্ন শিল্প</span></a><a class="hub" href="/entrepreneurs/"><b>উদ্যোক্তা</b><span>Entrepreneur Journey</span></a><a class="hub" href="/stories/"><b>গল্প</b><span>মানুষ আর জায়গা</span></a><a class="hub" href="/passport/"><b>Craft Passport</b><span>64 জেলা tick ও quiz</span></a><a class="hub" href="/gift-box/"><b>গিফট বক্স</b><span>জেলার জিনিস এক বাক্সে</span></a><a class="hub" href="/custom-order/"><b>কাস্টম অর্ডার</b><span>নিজের মতো বানানো</span></a></div></div>'''
passport=''.join(f'<label><input type="checkbox" class="pp" value="{slug(d)}">{esc(bn(d))} · <a href="/districts/{slug(d)}/">{esc(d)}</a></label>' for d in districts)
PASSPORT_BODY=open(os.path.join(ROOT,'home_extra.tmpl')).read().replace('{passport}',passport)
# hero with search injected via body top? use hero param + search in first wrap
page('index.html','Shilpo BD',body,hero_set=(IMG['hero-desktop-river-delta-craft-textiles'],IMG['hero-tablet-river-delta-loom'],IMG['hero-mobile-safe']),herotitle='কারিগরের গল্প,<br>হাতে তৈরি পণ্য।',herosub='বাংলাদেশের 64 জেলা। প্রতিটা জেলার বিখ্যাত পণ্য এক জায়গায়।',search=True)
page('passport/index.html','Craft Passport',PASSPORT_BODY+'<div class="wrap"><h2>জেলা ধরে এগিয়ে যান</h2><div class="linkcloud">'+''.join(f'<a href="/districts/{slug(d)}/">{esc(bn(d))}</a>' for d in districts)+'</div></div>',hero=IMG['district-tangail-handloom-saree'],herotitle='My craft passport',herosub='কোন কোন জেলার বিখ্যাত পণ্য চিনলেন, tick দিন।')
# map
pins=''.join(card('/districts/'+slug(d)+'/',district_img(d,img_for(v[0]['product'])),bn(d),' · '.join(prodbn(x) for x in v[:3])+' · '+d) for d,v in districts.items())
page('map/index.html','হস্তশিল্পের মানচিত্র',f'<div class="wrap"><h2>কোন জেলা কিসের জন্য বিখ্যাত</h2><div class="search"><label for="q">জেলা বা পণ্য খুঁজুন</label><input id="q" type="search" placeholder="যেমন টাঙ্গাইল, Tangail, jamdani"><div id="r"></div></div><br><div class="grid" id="all">{pins}</div></div><script>const q=document.getElementById("q");q.oninput=()=>{{let s=q.value.toLowerCase();document.querySelectorAll("#all .card").forEach(c=>c.style.display=c.textContent.toLowerCase().includes(s)?"":"none")}}</script>',hero=IMG['district-khulna-sundarbans-honey-jute'],herotitle='হস্তশিল্পের মানচিত্র',herosub='জেলায় যান। বিখ্যাত পণ্যটা চিনুন।')
page('districts/index.html','সব জেলা',f'<div class="wrap"><h2>64 জেলা</h2><div class="grid">{pins}</div></div>',hero=IMG['hero-tablet-river-delta-loom'],herotitle='সব জেলা',herosub='প্রতিটা জেলার নিজের পরিচিতি আছে।')
for d,v in districts.items():
 rel=[g for g in gi if d.lower() in g['place'].lower()]
 b=f'<div class="wrap"><h2>{esc(bn(d))} কিসের জন্য বিখ্যাত</h2><div class="grid">{"".join(card("/products/"+slug(x["product"])+"/",lane_b_img("products",slug(x["product"]),img_for(x["product"])),prodbn(x),note_bn(clean(x["note"])) or x["product"]) for x in v)}</div>'
 if rel: b+=f'<h2>GI পণ্য</h2><div class="grid">{"".join(card("/gi/"+slug(g["name"])+"/",gi_img(g),gibn(g),place_bn(g["place"])+" · "+g["name"],"GI "+str(g["no"])) for g in rel)}</div>'
 b+=district_credit(d)+f'<p>এই জেলার কোনো পণ্য নিয়ে জানতে চাইলে <a href="{WA}">WhatsApp করুন</a>।</p></div>'
 page(f'districts/{slug(d)}/index.html',bn(d)+' ('+d+')',b,hero=district_img(d,img_for(v[0]['product'])),herotitle=esc(bn(d)),herosub=esc(prodbn(v[0])+' · '+d))
page('gi/index.html','GI পণ্য',f'<div class="wrap"><h2>বাংলাদেশের 67 GI পণ্য</h2><p>DPDT-র নিবন্ধিত তালিকার ক্রমে সাজানো। তালিকা হালনাগাদ: ৪ নভেম্বর ২০২৬। <a href="https://dpdt.gov.bd/pages/static-pages/6922dff0933eb65569e24bcf">অফিসিয়াল তালিকা দেখুন</a></p><div class="grid">{"".join(card("/gi/"+slug(g["name"])+"/",gi_img(g),gibn(g),place_bn(g["place"])+" · "+TYPE_BN.get(g["type"],g["type"])+" · "+g["name"],"GI "+str(g["no"]),cat=TYPE_BN.get(g["type"],g["type"])+" "+gibn(g)) for g in gi)}</div></div>',hero=IMG['jamdani-saree'],herotitle='GI পণ্য',herosub='জায়গার নামে স্বীকৃত পণ্য।')
for g in gi:
 b=f'''<div class="wrap split">{gi_carousel(g)}<div><h2>{esc(gibn(g))}</h2><p class="en">{esc(g['name'])}</p><span class="badge o">GI {g['no']}</span><p><b>জায়গা:</b> {esc(place_bn(g['place']))}</p><p><b>ধরন:</b> {esc(TYPE_BN.get(g['type'],g['type']))}</p><p><b>স্বীকৃতি:</b> {esc(g['year'])}</p>{official_html(g)}<p>এই পণ্যের কারিগর ও সরবরাহ নিয়ে জানতে WhatsApp করুন।</p><a class="btn" href="{WA}">WhatsApp করুন</a></div></div>'''
 page(f"gi/{slug(g['name'])}/index.html",gibn(g),b+gi_detail_html(g),hero=gi_img(g),herotitle=esc(gibn(g)),herosub=esc(place_bn(g['place'])+' · '+g['name']))
# products: district products dedup, cap pages all
prods={}
for d,v in districts.items():
 for x in v:
  e=prods.setdefault(slug(x['product']),dict(x,district=d,districts=[]))
  if d not in e['districts']: e['districts'].append(d)
page('products/index.html','পণ্য',f'<div class="wrap"><h2>জেলার পণ্য</h2><div class="grid">{"".join(card("/products/"+s+"/",lane_b_img("products",s,img_for(x["product"])),prodbn(x),bn(x['district'])+" · "+x["product"]) for s,x in prods.items())}</div></div>',hero=IMG['shataranji-rug'],herotitle='পণ্য',herosub='হাতে তৈরি, জায়গার পরিচয়ে।')
for s,x in prods.items():
 b=f'''<div class="wrap split"><img src="{lane_b_img('products',s,img_for(x['product']))}" alt="{esc(prodbn(x))}"><div><h2>{esc(prodbn(x))}</h2><p class="en">{esc(x['product'])}</p><p><b>জেলা:</b> {' · '.join(f'<a href="/districts/{slug(dd)}/">{esc(bn(dd))} ({esc(dd)})</a>' for dd in x['districts'])}</p><p>{esc(note_bn(clean(x['note'])) or clean(x['note']))}</p><p class="en">{esc(clean(x['note']))}</p>{lane_b_credit('products',s)}<a class="btn" href="{WA}">WhatsApp-এ জানুন</a></div></div>'''
 page(f'products/{s}/index.html',prodbn(x),b,hero=lane_b_img('products',s,img_for(x['product'])),herotitle=esc(prodbn(x)),herosub=esc(bn(x['district'])+' · '+x['product']))
# craft villages
CAT_BN={'Weaving':'বুনন ও বস্ত্র','Food and sweets':'খাবার ও মিষ্টি','Cane, bamboo and shital pati':'বেত, বাঁশ ও শীতল পাটি','Pottery':'মাটির কাজ','Brass and bronze':'কাঁসা ও পিতল','Jute':'পাট','Dye and colour':'রং ও ছাপ','Wood':'কাঠের কাজ','Painting':'ছবি আঁকা','Leather':'চামড়া'}
CAT_IMG={'Weaving':'artisan-man-weaver','Food and sweets':'food-sweets','Cane, bamboo and shital pati':'cane-basket','Pottery':'clay-pottery','Brass and bronze':'artisan-man-brass-worker','Jute':'jute-bag','Dye and colour':'cumilla-khadi','Wood':'wooden-craft','Painting':'nakshi-kantha','Leather':'leather-bag'}
def village_img(e):
    return lane_b_img('craft-villages',e['slug'],
        img_for(e['craft']+' '+e['name']) if e['category'] in ('Weaving','Food and sweets') else IMG[CAT_IMG[e['category']]])
def village_card(e):
    c=card('/craft-villages/'+e['slug']+'/',village_img(e),e['name'],bn(e['district'])+' · '+e['district']+' · '+CAT_BN[e['category']],CAT_BN[e['category']])
    return c.replace('<a class="card"',f'<a class="card" data-cat="{esc(e["category"])}" data-div="{esc(e["division"])}"',1)
cats=sorted(set(e['category'] for e in VILLAGES)); divs=sorted(set(e['division'] for e in VILLAGES))
fbtns=''.join(f'<button data-f="cat" data-v="{esc(c)}">{esc(CAT_BN[c])}</button>' for c in cats)
fbtns+=''.join(f'<button data-f="div" data-v="{esc(d)}">{esc(d)}</button>' for d in divs)
vjs="""<script>let vc='',vd='';document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{const on=b.classList.contains('on');document.querySelectorAll('.filters button[data-f=\"'+b.dataset.f+'\"]').forEach(x=>x.classList.remove('on'));if(b.dataset.f==='cat')vc=on?'':b.dataset.v;else vd=on?'':b.dataset.v;if(!on)b.classList.add('on');document.querySelectorAll('#villages .card').forEach(c=>c.style.display=(!vc||c.dataset.cat===vc)&&(!vd||c.dataset.div===vd)?'':'none')})</script>"""
page('craft-villages/index.html','শিল্পের গ্রাম',f'<div class="wrap"><h2>বাংলাদেশের শিল্পের গ্রাম</h2><p>{len(VILLAGES)}টি যাচাই করা গ্রাম ও artisan cluster। কাজ বা বিভাগ ধরে filter করুন।</p><div class="filters">{fbtns}</div><div class="grid" id="villages" data-filtered="1">{"".join(village_card(e) for e in VILLAGES)}</div></div>'+vjs,hero=IMG['district-tangail-handloom-saree'],herotitle='শিল্পের গ্রাম',herosub='গ্রাম বাংলার হাতের কাজ, গ্রাম ধরে।')
for e in VILLAGES:
    srcs=''.join(f'<li><a href="{esc(u)}">{esc(u)}</a></li>' for u in e['sources'])
    b=f'<div class="wrap split"><img src="{village_img(e)}" alt="{esc(e["name"])}"><div><h2>{esc(e["name"])}</h2><span class="badge o">{esc(CAT_BN[e["category"]])}</span>{lane_b_credit('craft-villages',e['slug'])}<p><b>জেলা:</b> <a href="/districts/{slug(e["district"])}/">{esc(bn(e["district"]))} ({esc(e["district"])})</a> · {esc(e["division"])} division</p><p><b>কাজ:</b> {esc(e["craft"])}</p><p><b>ইতিহাস:</b> {esc(e["history"])}</p>'
    if e['numbers']: b+=f'<p><b>কারিগরের সংখ্যা:</b> {esc(e["numbers"])}</p>'
    if e['reach']: b+=f'<p><b>যেভাবে যাবেন:</b> {esc(e["reach"])}</p>'
    if e['haat']: b+=f'<p><b>হাট:</b> {esc(e["haat"])}</p>'
    b+=f'<p><a class="btn" href="{esc(e["maps"])}">Google Map-এ দেখুন</a> <a class="btn" href="{WA}">WhatsApp করুন</a></p><h3>সূত্র</h3><ul>{srcs}</ul></div></div>'
    page(f"craft-villages/{e['slug']}/index.html",e['name'],b,hero=village_img(e),herotitle=esc(e['name']),herosub=esc(bn(e['district'])+' · '+CAT_BN[e['category']]))

simple=[
('artisans/index.html','কারিগর',IMG['artisan-woman-weaver-hijab'],'কারিগর','যাঁদের হাতে এই কাজ বেঁচে আছে।','<p>টাঙ্গাইলের তাঁতি, জামালপুরের কাঁথা শিল্পী, সিলেটের শীতল পাটির কারিগর। প্রতিটা জেলায় কাজটা পরিবার ধরে চলে আসছে।</p><p>আমরা কারিগরের নাম, গ্রাম আর কাজের গল্প সামনে রাখি। নিচের ছবিগুলো কাজের ধরন বোঝাতে তৈরি করা, যাচাই করা কারিগরের ছবি নামসহ ধাপে ধাপে যোগ হবে।</p><div class="grid">'+card('/districts/tangail/',IMG['artisan-elderly-master-weaver'],'প্রবীণ তাঁতি','তাঁতের কাজ',tall=True)+card('/districts/narayanganj/',IMG['artisan-man-weaver'],'তাঁতি','জামদানি বুনন',tall=True)+card('/districts/tangail/',IMG['artisan-woman-weaver-hijab'],'নারী তাঁতি','তাঁতের কাজ',tall=True)+card('/districts/jamalpur/',IMG['artisan-woman-kantha-hijab'],'কাঁথা শিল্পী','নকশি কাঁথা সেলাই',tall=True)+card('/districts/sylhet/',IMG['artisan-woman-shital-hijab'],'শীতল পাটির কারিগর','মুর্তা বেত বোনা',tall=True)+card('/districts/gopalganj/',IMG['artisan-man-brass-worker'],'কাঁসা ও পিতলের কারিগর','গয়না তৈরির কাজ',tall=True)+'</div>'),
('suppliers/index.html','সাপ্লায়ার',IMG['packaging-paper-bag'],'সাপ্লায়ার নেটওয়ার্ক','জেলা ধরে যাচাই করা সরবরাহ।','<p>প্রতিটা পণ্যের জন্য জেলার ভেতরের সরবরাহকারী যাচাই করা হবে। নমুনা দেখা, কাজের মান বোঝা, তারপর তালিকায় নাম।</p><p>আপনি কারিগর বা সরবরাহকারী হলে WhatsApp-এ আপনার জেলা আর পণ্যের কথা জানান।</p>'),
('stories/index.html','গল্প',IMG['nakshi-kantha'],'গল্প','পণ্যের পেছনের মানুষ আর জায়গা।','<div class="grid">'+card('/stories/tangail-saree/',IMG['tangail-saree'],'টাঙ্গাইল শাড়ি','তাঁতের শহর')+card('/stories/jamdani/',IMG['jamdani-saree'],'জামদানি','শীতলক্ষ্যার পাড়ের বুনন')+card('/stories/nakshi-kantha/',IMG['nakshi-kantha'],'নকশি কাঁথা','সুঁই সুতোয় গল্প')+card('/stories/shital-pati/',IMG['shital-pati'],'শীতল পাটি','মুর্তা বেতের কাজ')+'</div>'),
('gift-box/index.html','গিফট বক্স',IMG['gift-box-district-products'],'জেলার গিফট বক্স','এক জেলার পরিচিত জিনিস এক বাক্সে।','<p>টাঙ্গাইল বক্স, জামালপুর বক্স, সিলেট বক্স। উপলক্ষ আর বাজেট জানালে আমরা সাজিয়ে দেব।</p><div class="grid">'+card('/districts/tangail/',IMG['district-tangail-handloom-saree'],'টাঙ্গাইল বক্স','শাড়ি আর জেলার জিনিস')+card('/districts/jamalpur/',IMG['district-jamalpur-nakshi-kantha'],'জামালপুর বক্স','নকশি কাঁথা আর হাতের কাজ')+card('/districts/sylhet/',IMG['district-sylhet-shital-pati'],'সিলেট বক্স','শীতল পাটি আর জেলার জিনিস')+'</div>'),
('custom-order/index.html','কাস্টম অর্ডার',IMG['custom-order-consultation'],'কাস্টম অর্ডার','নিজের মতো করে বানানো।','<p>রং, নকশা, মাপ। কী চান, WhatsApp-এ ছবি বা বর্ণনা পাঠান। কারিগরের সঙ্গে কথা বলে সময় জানানো হবে।</p><div class="grid">'+card('/products/manipuri-handloom-shawl-and-saree/',IMG['manipuri-saree'],'মণিপুরি শাড়ি','রং আর নকশা বেছে নিন')+card('/products/khadi-cloth/',IMG['cumilla-khadi'],'কুমিল্লার খাদি','কাপড় বেছে অর্ডার করুন')+card('/products/nakshi-kantha/',IMG['nakshi-kantha'],'নকশি কাঁথা','নিজের নকশায় সেলাই')+'</div>'),
('about/index.html','আমাদের কথা',IMG['showroom-interior'],'আমাদের কথা','Shilpo BD, Shafol Ventures-এর একটি product।','<p>বাংলাদেশের প্রতিটা জেলার বিখ্যাত পণ্য এক জায়গায় আনা, কারিগরের পরিচয়সহ। এটাই Shilpo BD।</p><p>তিন বন্ধু মিলে যাত্রা শুরু হয়েছিল। এখন Shilpo BD একটি Shafol Ventures product।</p><h2>যাঁরা শুরু করেছিলেন</h2><div class="creators"><div class="creator"><div class="avatar">N</div><h3>Nazmul</h3><p>Creator, Management</p></div><div class="creator"><div class="avatar">AA</div><h3>Asif Afroz</h3><p>Creator, Management</p></div><div class="creator"><div class="avatar">AO</div><h3>ABS Osman</h3><p>Creator, Management</p></div></div>'),
('faq/index.html','সাধারণ প্রশ্ন',IMG['packaging-paper-bag'],'সাধারণ প্রশ্ন','সাধারণ প্রশ্নের উত্তর।','<h3>কীভাবে যোগাযোগ করব?</h3><p>WhatsApp 01521-749687 নম্বরে মেসেজ করুন।</p><h3>GI পণ্য মানে কী?</h3><p>নির্দিষ্ট জায়গার নামে স্বীকৃত পণ্য। তালিকা DPDT-র, এখন 67টি নিবন্ধিত GI পণ্য।</p><h3>আমি কারিগর, যুক্ত হব কীভাবে?</h3><p>WhatsApp-এ জেলা, পণ্য আর কাজের ছবি পাঠান।</p>'),
('credits/index.html','ছবির কৃতিত্ব',IMG['custom-order-consultation'],'ছবির কৃতিত্ব','স্বচ্ছতা আমাদের নিয়ম।','<p>GI পণ্য ও জেলার প্রধান ছবি Wikimedia Commons থেকে নেওয়া বাস্তব ছবি, প্রতিটার লেখক, লাইসেন্স ও সূত্র ছবির নিচে বা জেলার পাতায় দেওয়া আছে। যেখানে বাস্তব ছবি পাওয়া যায়নি, সেখানে ছবির নিচে illustrative generated image লেখা আছে। কারিগর ও শোরুমের ছবি Shilpo BD-র জন্য তৈরি করা, নির্দিষ্ট বাস্তব কারিগর বা দোকানের ছবি নয়।</p>'+LANE_B_CREDIT_LIST),
]
for path,t,hero,ht,hs,inner in simple:
 page(path,t,f'<div class="wrap">{inner}<p><a class="btn" href="{WA}">WhatsApp করুন</a></p></div>',hero=hero,herotitle=ht,herosub=hs)
for s,t,img,hero_img,txt in [('tangail-saree','টাঙ্গাইল শাড়ি',IMG['tangail-saree'],IMG['district-tangail-handloom-saree'],'পাথরাইল আর করটিয়ার হাট ঘিরে তাঁতিদের জীবন। 2025 সালে টাঙ্গাইল শাড়ি বুনন UNESCO তালিকায় উঠেছে।'),('jamdani','জামদানি',IMG['jamdani-saree'],IMG['district-narayanganj-jamdani'],'রূপগঞ্জ আর সোনারগাঁওয়ের বুনন। 2013 সালে UNESCO স্বীকৃতি পেয়েছে।'),('nakshi-kantha','নকশি কাঁথা',IMG['nakshi-kantha'],IMG['district-jamalpur-nakshi-kantha'],'জামালপুরের নারীদের হাতে পুরনো কাপড় নতুন গল্প পায়।'),('shital-pati','শীতল পাটি',IMG['shital-pati'],IMG['district-sylhet-shital-pati'],'সিলেটের মুর্তা বেতের পাটি। 2017 সালে UNESCO তালিকায় উঠেছে।')]:
 page(f'stories/{s}/index.html',t,f'<div class="wrap split"><img src="{img}" alt="{t}"><div><h2>{t}</h2><p>{txt}</p><a class="btn" href="{WA}">WhatsApp করুন</a></div></div>',hero=hero_img,herotitle=t,herosub='')
page('contact/index.html','যোগাযোগ',f'''<div class="wrap split"><img src="{IMG['packaging-paper-bag']}" alt="Shilpo BD প্যাকেজিং"><div><h2>কথা বলুন</h2><p>WhatsApp: <a href="{WA}">01521-749687</a></p><p>Facebook: <a href="https://facebook.com/ShilpoBD.Official">ShilpoBD.Official</a></p><p>Instagram: <a href="https://instagram.com/shilpobd">@shilpobd</a></p><a class="btn" href="{WA}">WhatsApp খুলুন</a></div></div>''',hero=IMG['packaging-paper-bag'],herotitle='যোগাযোগ',herosub='মেসেজ করুন, উত্তর পাবেন।')

# Entrepreneur Journey directory (best 100 featured on website, full 572 in Google Sheet)
import json as _json
_all=_json.load(open(os.path.join(ROOT,'entrepreneurs.json'),encoding='utf-8'))
def _score(r):
 return sum(bool(r.get(k)) for k in ['name','business','profile_url','website_or_facebook','news_url','wikipedia_url','public_contact','district','product_gi'])*10+(5 if r.get('news_url') else 0)+(5 if r.get('website_or_facebook') else 0)+(5 if r.get('profile_url') else 0)
# best 100, category-balanced round robin by score
_by={}
for r in sorted(_all,key=_score,reverse=True): _by.setdefault(r['category'],[]).append(r)
_ent=[]
while len(_ent)<100 and any(_by.values()):
 for c in sorted(_by):
  if _by[c] and len(_ent)<100: _ent.append(_by[c].pop(0))
_cats=sorted(set(r['category'] for r in _ent)); _dists=sorted(set(r['district'] for r in _ent if r['district']))
def _links(r):
 out=[]
 for lab,k in [('Profile','profile_url'),('Website/Facebook','website_or_facebook'),('News','news_url'),('Wikipedia','wikipedia_url'),('Source','source_url')]:
  if r.get(k) and str(r[k]).startswith('http'): out.append(f'<a href="{esc(r[k])}" target="_blank" rel="noopener">{lab}</a>')
 return ' · '.join(out)
def _ent_internal(r):
 out=[]
 if r['district'] in districts: out.append(f'<a href="/districts/{slug(r["district"])}/">{esc(bn(r["district"]))} জেলা</a>')
 _kw=[w for w in re.split(r'[^a-z]+',r['product_gi'].lower()) if len(w)>4]
 _mg=next((g for g in gi if any(w in g['name'].lower() for w in _kw)),None)
 if _mg: out.append(f'<a href="/gi/{slug(_mg["name"])}/">{esc(gibn(_mg))}</a>')
 _mp=next((x for x in prods.values() if any(w in x['product'].lower() for w in _kw)),None)
 if _mp: out.append(f'<a href="/products/{slug(_mp["product"])}/">{esc(prodbn(_mp))}</a>')
 out.append('<a href="/craft-villages/">শিল্পের গ্রাম</a>')
 return ' · '.join(out)
_cards=''.join(f'<article id="ent-{i}" class="card ent" data-cat="{esc(r["category"])}" data-dist="{esc(r["district"])}" data-text="{esc((r["name"]+" "+r["business"]+" "+r["product_gi"]+" "+r["district"]).lower())}"><div><span class="badge">{esc(r["category"])}</span><h3>{esc(r["business"] or r["name"])}</h3><p>{esc(r["name"])}</p><p>{esc(r["product_gi"])}</p><p class="en">{esc(r["district"])}</p><p>{_links(r)}</p><p>{_ent_internal(r)}</p></div></article>' for i,r in enumerate(_ent))
_opts=''.join(f'<option>{esc(c)}</option>' for c in _cats); _dopts=''.join(f'<option>{esc(d)}</option>' for d in _dists)
_body=f"""<div class="wrap"><h2>Entrepreneur Journey</h2><p>Best {len(_ent)} featured entrepreneurs and businesses working with Bangladesh local and GI products, selected from {len(_all)} verified entries in the full directory sheet. Every entry is source backed, with profile, own site, news or Wikipedia backlink where found. Full list: <a href="https://docs.google.com/spreadsheets/d/1z7TQMgrRlE_r8XGM66tgQIEQF82N_DFvPu6BEZ6v1qI" rel="noopener">Google Sheet</a></p><label>Search<input id="eq" type="search" placeholder="Jamdani, Tangail, doi"></label><label>Category<select id="ecat"><option value="">All categories</option>{_opts}</select></label><label>District<select id="edist"><option value="">All districts</option>{_dopts}</select></label><p id="ecount"></p><div class="grid" id="egrid">{_cards}</div></div><script>const q=document.getElementById('eq'),c=document.getElementById('ecat'),d=document.getElementById('edist'),cards=[...document.querySelectorAll('.ent')];function filt(){{let n=0;cards.forEach(x=>{{const ok=(!q.value||x.dataset.text.includes(q.value.toLowerCase()))&&(!c.value||x.dataset.cat===c.value)&&(!d.value||x.dataset.dist===d.value);x.style.display=ok?'':'none';if(ok)n++}});document.getElementById('ecount').textContent=n+' shown'}}[q,c,d].forEach(e=>e.addEventListener('input',filt));filt()</script>"""
page('entrepreneurs/index.html','উদ্যোক্তা',_body,hero=IMG['artisan-woman-kantha-hijab'],herotitle='Entrepreneur Journey',herosub='বাংলাদেশের local আর GI পণ্য নিয়ে যাঁরা কাজ করছেন।')

exec(open(os.path.join(ROOT,'heritage_pages.py')).read())
exec(open(os.path.join(ROOT,'matrix_links.py')).read())
open(os.path.join(OUT,'assets/style.css'),'w').write(CSS)
open(os.path.join(OUT,'README.md'),'w').write('# Shilpo BD\n\nMulti-page website. Bangladesh district craft map, GI products, artisans, suppliers.\n\nWhatsApp 01521-749687. A Shafol venture: https://shafol.dpdns.org\n')
open(os.path.join(OUT,'vercel.json'),'w').write('{"cleanUrls":true,"trailingSlash":true,"buildCommand":"python3 decode_assets.py","headers":[{"source":"/assets/(.*)" ,"headers":[{"key":"Cache-Control","value":"public, max-age=31536000, immutable"}]},{"source":"/(.*).html" ,"headers":[{"key":"Cache-Control","value":"public, max-age=0, must-revalidate"}]}]}\n')
pages=sum(len([f for f in fs if f.endswith('.html')]) for _,_,fs in os.walk(OUT))
imgs=len([f for f in os.listdir(os.path.join(OUT,'assets')) if f.endswith('.webp')])
print('pages',pages,'webp',imgs)
