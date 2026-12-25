# Heritage, Lost Arts, Craft Villages pages. Exec'd from build.py with page/IMG/esc/img_for in scope.
import os, re, json
RES = os.path.expanduser('~/workspace/shafol-ventures/research/heritage-lost-arts.md')
txt = open(RES).read()

def entries(start_marker, end_marker):
    sec = txt.split(start_marker, 1)[1].split(end_marker, 1)[0]
    out = []
    for m in re.finditer(r'^## (\d+)\. (.+)$', sec, re.M):
        body = sec[m.end():]
        nxt = re.search(r'^## \d+\. |^# ', body, re.M)
        if nxt: body = body[:nxt.start()]
        out.append((int(m.group(1)), m.group(2).strip(), body.strip()))
    return out

def field(body, *names):
    for n in names:
        m = re.search(r'^-?\s*' + re.escape(n) + r'[^:]*:\s*(.+)$', body, re.M)
        if m: return m.group(1).strip()
    return ''

def sources(body):
    return re.findall(r'https?://\S+', body)

IMGKW = [('jamdani','jamdani-saree'),('muslin','dhakai-muslin'),('tangail','tangail-saree'),
 ('silk','rajshahi-silk-saree'),('manipuri','manipuri-saree'),('kantha','nakshi-kantha'),
 ('shital','shital-pati'),('shataranji','shataranji-rug'),('khadi','cumilla-khadi'),
 ('katan','mirpur-katan-saree'),('lungi','sirajganj-gamcha-lungi'),('gamcha','sirajganj-gamcha-lungi'),
 ('brass','gopalganj-brass-jewellery'),('bronze','gopalganj-brass-jewellery'),
 ('pottery','clay-pottery'),('jute','jute-bag'),('cane','cane-basket'),('bamboo','cane-basket'),
 ('leather','leather-bag'),('wood','wooden-craft'),('boat','district-barishal-shital-pati-river'),
 ('mat','shital-pati'),('tant','district-sirajganj-tant'),('handloom','district-tangail-handloom-saree')]
def him(name, section=None, no=None):
    # Lane B: unique licensed image per heritage / lost-arts item
    if section and no:
        e = LANE_B.get((section, f"{no:02d}-{slug(name)}"))
        if e: return e['file']
    n = name.lower()
    for kw, key in IMGKW:
        if kw in n and key in IMG: return IMG[key]
    return img_for(name)

FILTER = '''<div class="filters" id="hf">%s</div>
<input type="search" id="hq2" placeholder="খুঁজুন / Search" aria-label="খুঁজুন" style="max-width:420px">
<script>const hb=[...document.querySelectorAll('#hf button')],hc=[...document.querySelectorAll('.hcard')];let hf='all';
const hap=()=>{const q=document.getElementById('hq2').value.toLowerCase();hc.forEach(c=>c.style.display=((hf==='all'||c.dataset.cat===hf)&&c.textContent.toLowerCase().includes(q))?'':'none')};
hb.forEach(b=>b.onclick=()=>{hb.forEach(x=>x.classList.remove('on'));b.classList.add('on');hf=b.dataset.f;hap()});
document.getElementById('hq2').addEventListener('input',hap);</script>'''

def hcard(img, title_bn, title_en, cat, cat_label, meta, summary, detail, srcs, credit=''):
    tiny = img.replace('/assets/', '/assets/tiny/')
    src_html = ' · '.join(f'<a href="{esc(s)}" rel="noopener">source</a>' for s in srcs[:3])
    return (f'<article class="card hcard" data-cat="{esc(cat)}"><img src="{tiny}" data-src="{img}" alt="{esc(title_bn)}" loading="lazy" decoding="async" width="800" height="600">'
            f'<div><h3>{esc(title_bn)}</h3><p class="en">{esc(title_en)}</p><span class="badge o">{esc(cat_label)}</span>'
            f'<p>{esc(meta)}</p><p>{esc(summary)}</p>'
            + (f'<details><summary>ইতিহাস ও বিস্তারিত</summary><p>{esc(detail)}</p></details>' if detail else '')
            + credit
            + (f'<p class="en">{src_html}</p>' if src_html else '') + '</div></article>')

# ---- Heritage: 21 continuing ----
her = entries('# A. Textiles', '## Cross-cutting')
CAT = [(12,'textile','বস্ত্র ও বুনন'),(14,'metal','ধাতু শিল্প'),(21,'craft','মাটি, আঁশ ও অন্যান্য')]
cards = []
for no, name, body in her:
    en, _, bnname = name.partition(' - ')
    cat, label = next((c,l) for lim,c,l in CAT if no <= lim)
    district = field(body,'District')
    summary = field(body,'বাংলা সার') or field(body,'Current state')[:220]
    detail = (field(body,'History') + ' ' + field(body,'Current state')).strip()
    cards.append(hcard(him(en, 'heritage', no), bnname or en, en, cat, label, district, summary, detail, sources(body), lane_b_credit('heritage', f"{no:02d}-{slug(en)}")))
btns = ''.join(f'<button data-f="{f}" class="{"on" if f=="all" else ""}">{l}</button>' for f,l in
               [('all','সব'),('textile','বস্ত্র ও বুনন'),('metal','ধাতু শিল্প'),('craft','মাটি, আঁশ ও অন্যান্য')])
body = (f'<div class="wrap"><h2>ঐতিহ্য</h2><p>বাংলাদেশের ঐতিহাসিক local product, আজও যেগুলো তৈরি হচ্ছে। '
        f'মোট {len(cards)}টি entry, প্রতিটা source যাচাই করে।</p>' + FILTER % btns +
        f'<div class="grid">{"".join(cards)}</div>'
        '<p><a class="btn" href="/lost-arts/">বিলুপ্ত শিল্প দেখুন</a> <a class="btn" href="/craft-villages/">শিল্পের গ্রাম দেখুন</a></p></div>')
page('heritage/index.html','ঐতিহ্য',body,hero=IMG['district-tangail-handloom-saree'],
     herotitle='ঐতিহ্য',herosub='শতাব্দী ধরে চলা বাংলাদেশের শিল্প।')

# ---- Lost Arts: 28 ----
lost = entries('# Bangladesh Lost', '## Research gaps')
STATUS = [('extinct','বিলুপ্ত'),('endangered','বিপন্ন'),('revived','পুনরুজ্জীবিত'),('continuing','চলমান')]
cards = []; counts = {}
for no, name, body in lost:
    parts = [p.strip() for p in name.split(' - ')]
    en = parts[0]; bnname = parts[1] if len(parts) > 1 else en
    cls = field(body,'Classification').lower()
    cat, label = next(((c,l) for c,l in STATUS if cls.startswith(c)), ('endangered','বিপন্ন'))
    counts[cat] = counts.get(cat,0) + 1
    district = field(body,'District/community')
    summary = field(body,'Evidence')[:260] or field(body,'History')[:260]
    detail = (field(body,'History') + ' ' + field(body,'Evidence') + ' ' + field(body,'Evidence of revival')).strip()
    cards.append(hcard(him(en, 'lost-arts', no), bnname, en, cat, label, district, summary, detail, sources(body), lane_b_credit('lost-arts', f"{no:02d}-{slug(en)}")))
btns = ''.join(f'<button data-f="{f}" class="{"on" if f=="all" else ""}">{l} ({counts.get(f,len(cards))})</button>' for f,l in
               [('all','সব')] + STATUS)
body = (f'<div class="wrap"><h2>বিলুপ্ত শিল্প</h2><p>হারিয়ে যাওয়া, বিপন্ন, ফিরে আসা আর চলমান শিল্পের তালিকা। '
        f'মোট {len(cards)}টি entry। বিলুপ্ত বলা হয়েছে শুধু যেখানে source স্পষ্ট বলেছে।</p>' + FILTER % btns +
        f'<div class="grid">{"".join(cards)}</div>'
        '<p><a class="btn" href="/heritage/">ঐতিহ্য দেখুন</a> <a class="btn" href="/craft-villages/">শিল্পের গ্রাম দেখুন</a></p></div>')
page('lost-arts/index.html','বিলুপ্ত শিল্প',body,hero=IMG['dhakai-muslin'],
     herotitle='বিলুপ্ত শিল্প',herosub='যা হারিয়েছে, যা হারাতে বসেছে, যা ফিরে এসেছে।')

print('heritage pages: heritage', len(her), 'lost', len(lost), counts)
