#!/usr/bin/env python3
"""Lane B image dedupe harvester: products + craft villages + heritage + lost arts.

Collects licensed Wikimedia Commons candidates into concept pools, assigns one
unique file per item (no reuse across items, no reuse of GI real images),
downloads 800px thumbs, converts to WebP + tiny + .b64 twins, and writes
lane-b-images.json (the build mapping) + lane-b-report.json.

Usage: python3 lane_b_harvest.py [pools|assign|download|all]
Cache: /tmp/lane-b/pools.json  (delete to re-harvest)
"""
import os, re, sys, json, time, html, hashlib, base64
import urllib.request, urllib.parse, urllib.error

ROOT = os.path.expanduser('~/workspace/shilpo-bd-website')
CACHE = '/tmp/lane-b'
os.makedirs(CACHE, exist_ok=True)
UA = {'User-Agent': 'ShilpoBD-image-dedupe/1.0 (https://shilpo-bd.vercel.app; lane B)'}
sys.path.insert(0, ROOT)

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

# ---------------------------------------------------------------- items
def load_items():
    items = []
    research = os.path.expanduser('~/workspace/shafol-ventures/research/gi-and-district-products.md')
    districts = {}
    for line in open(research):
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) >= 6 and cells[0] not in ('District', '---') and not cells[0].isdigit() \
           and (cells[5].startswith('http') or cells[4].startswith('http')):
            districts.setdefault(cells[0], []).append(dict(product=cells[1], type=cells[2], note=cells[3]))
    prods = {}
    for d, v in districts.items():
        for x in v:
            e = prods.setdefault(slug(x['product']), dict(x, district=d, districts=[]))
            if d not in e['districts']: e['districts'].append(d)
    for s, x in prods.items():
        items.append(dict(section='products', slug=s, name=x['product'],
                          place=', '.join(x['districts']), hint=x['product'] + ' ' + x['type']))
    from craft_villages import VILLAGES
    for e in VILLAGES:
        items.append(dict(section='craft-villages', slug=e['slug'], name=e['name'],
                          place=e['district'], hint=e['name'] + ' ' + e['craft'][:160]))
    txt = open(os.path.expanduser('~/workspace/shafol-ventures/research/heritage-lost-arts.md')).read()
    def entries(a, b):
        sec = txt.split(a, 1)[1].split(b, 1)[0]; out = []
        for m in re.finditer(r'^## (\d+)\. (.+)$', sec, re.M):
            body = sec[m.end():]
            nxt = re.search(r'^## \d+\. |^# ', body, re.M)
            if nxt: body = body[:nxt.start()]
            out.append((int(m.group(1)), m.group(2).strip(), body))
        return out
    for section, a, b in [('heritage', '# A. Textiles', '## Cross-cutting'),
                          ('lost-arts', '# Bangladesh Lost', '## Research gaps')]:
        for no, name, body in entries(a, b):
            en = name.split(' - ')[0].strip()
            items.append(dict(section=section, slug=f"{no:02d}-{slug(en)}", name=en,
                              place='', hint=en))
    return items

# ---------------------------------------------------------------- concepts
# concept -> (search queries, title keywords that confirm the concept)
CONCEPTS = {
 'jamdani': (['jamdani saree bangladesh', 'jamdani weaver narayanganj', 'jamdani loom'], ['jamdani']),
 'tangail-saree': (['tangail saree weaving', 'tangail tant saree', 'pathrail tangail weaving', 'tangail sari'], ['tangail']),
 'muslin': (['dhakai muslin', 'muslin fabric dhaka', 'phuti karpas cotton'], ['muslin', 'phuti']),
 'silk': (['rajshahi silk bangladesh', 'silk saree bangladesh', 'sericulture silkworm bangladesh', 'silk cocoon reeling'], ['silk', 'sericulture', 'silkworm', 'cocoon']),
 'manipuri': (['manipuri saree moulvibazar bangladesh', 'manipuri weaving bangladesh', 'meitei weaving loom', 'manipuri handloom'], ['manipuri', 'meitei']),
 'khadi': (['khadi cloth bangladesh', 'khadi weaving cumilla', 'khadi fabric'], ['khadi']),
 'nakshi-kantha': (['nakshi kantha', 'nakshi kantha jamalpur', 'kantha embroidery bangladesh'], ['kantha']),
 'shital-pati': (['shital pati', 'shitalpati mat sylhet', 'murta cane mat'], ['shital', 'sheetal', 'shitalpati', 'murta']),
 'shataranji': (['shataranji', 'satranji rug rangpur', 'shataranji weaving nisbetganj'], ['shataranji', 'satranji', 'sataranji']),
 'benarasi-katan': (['mirpur benarasi', 'benarasi saree dhaka', 'katan saree'], ['benarasi', 'katan', 'banarasi']),
 'tant-handloom': (['handloom weaving bangladesh', 'tant saree sirajganj', 'weaver handloom bangladesh', 'taant saree'], ['handloom', 'tant', 'taant', 'weaver', 'loom', 'saree', 'sari']),
 'lungi-gamcha-towel': (['lungi bangladesh', 'gamcha towel bangladesh', 'lungi weaving'], ['lungi', 'gamcha', 'gamchha', 'towel']),
 'hill-weaving': (['chakma pinon hadi', 'backstrap loom bangladesh', 'tribal weaving rangamati', 'waist loom weaving'], ['pinon', 'hadi', 'chakma', 'backstrap', 'loom', 'weaving']),
 'rakhine-weaving': (['rakhine weaving', 'rakhine longyi', 'burmese market cox bazar cloth'], ['rakhine', 'longyi']),
 'garo-weaving': (['garo people weaving', 'garo handloom', 'garo weaving bangladesh', 'dokmanda garo'], ['garo', 'dokmanda']),
 'indigenous-textile': (['indigenous weaving bangladesh hills', 'tribal handloom bandarban', 'hill tracts weaving'], ['weaving', 'handloom', 'loom', 'tribal', 'indigenous']),
 'hosiery-knitwear': (['knitwear factory bangladesh', 'garment factory narayanganj', 'hosiery bangladesh'], ['knitwear', 'garment', 'hosiery', 'factory']),
 'cloth-market': (['fabric market', 'cloth market bangladesh', 'baburhat textile market', 'saree market dhaka', 'fabric market bangladesh'], ['market', 'cloth', 'fabric', 'saree']),
 'jashore-stitch': (['jashore stitch embroidery', 'hand embroidery bangladesh', 'embroidery women bangladesh'], ['embroidery', 'stitch']),
 'pottery': (['pottery bangladesh kumar', 'clay pottery dhamrai', 'earthenware pottery bangladesh', 'terracotta pottery bangladesh'], ['pottery', 'clay', 'earthen', 'terracotta', 'kumar', 'pot']),
 'white-clay': (['bijoypur white clay', 'china clay bangladesh', 'white clay mine'], ['clay', 'kaolin']),
 'brass-bellmetal': (['brass utensils', 'dhamrai brass', 'bell metal bangladesh', 'brass utensils bangladesh', 'kansa bell metal'], ['brass', 'bell metal', 'kansa', 'bronze', 'pitol']),
 'bronze-jewellery': (['brass jewellery', 'bronze jewellery gopalganj', 'brass jewellery bangladesh', 'tribal brass jewellery'], ['jewellery', 'jewelry', 'bangle', 'bronze', 'brass']),
 'conch': (['conch shell bangle', 'shankharibazar conch', 'conch shell bangle', 'shankha bangles dhaka'], ['conch', 'shankha', 'shankhari']),
 'shola': (['shola craft', 'shola pith craft', 'sholapith'], ['shola']),
 'rickshaw-art': (['rickshaw painting dhaka', 'rickshaw art bangladesh', 'painted rickshaw dhaka'], ['rickshaw']),
 'cane-bamboo': (['cane furniture bangladesh', 'bamboo basket bangladesh', 'cane basket sylhet', 'bamboo craft bangladesh'], ['cane', 'bamboo', 'basket']),
 'jute': (['jute bangladesh', 'jute mill khulna', 'jute bag handicraft', 'jute fibre drying'], ['jute']),
 'leather': (['leather goods bangladesh', 'hazaribagh tannery', 'leather bag workshop dhaka'], ['leather', 'tannery']),
 'footwear': (['shoemaking workshop', 'shoe factory bangladesh', 'footwear workshop bangladesh', 'sandals market bangladesh'], ['shoe', 'footwear', 'sandal']),
 'wood-craft': (['wooden toys bangladesh', 'wood carving bangladesh', 'wooden doll sonargaon', 'wood turning lathe'], ['wood', 'wooden', 'carving', 'doll', 'toy']),
 'batik-dye': (['batik fabric dyeing -airplane -aircraft', 'batik bangladesh', 'batik dyeing fabric', 'yarn dyeing bangladesh', 'tie dye fabric bangladesh'], ['batik', 'dye', 'dyeing']),
 'block-print': (['block printing fabric', 'block print fabric bangladesh', 'screen printing textile bangladesh', 'hand block printing'], ['block print', 'printing', 'print']),
 'patachitra': (['patachitra scroll painting', 'patachitra bangladesh', 'gazir pata'], ['patachitra', 'pata', 'scroll']),
 'alpana': (['alpana painting', 'alpona floor painting bangladesh'], ['alpana', 'alpona']),
 'puppetry': (['puppetry bangladesh', 'putul nach puppet', 'string puppet bangladesh'], ['puppet', 'পুতুল']),
 'jatra': (['jatra theatre bangladesh', 'jatrapala folk theatre'], ['jatra']),
 'musical-instruments': (['ektara dotara bangladesh', 'folk musical instruments bangladesh', 'harmonium tabla bangladesh'], ['ektara', 'dotara', 'instrument', 'harmonium', 'tabla', 'flute', 'banshi']),
 'boat-building': (['wooden boat building bangladesh', 'boat building yard bangladesh', 'traditional boat bangladesh river'], ['boat']),
 'palanquin': (['palanquin bangladesh palki', 'palki palanquin bengal'], ['palanquin', 'palki']),
 'hookah': (['hookah traditional', 'hukka hookah bengal'], ['hookah', 'hukka']),
 'ivory-bone': (['ivory carving', 'bone carving craft'], ['ivory', 'bone']),
 'shell-jewellery': (['seashell jewellery', 'mother of pearl jewellery', 'shell ornaments cox bazar'], ['shell', 'pearl']),
 'blacksmith': (['blacksmith bangladesh kamar', 'blacksmith forge bangladesh'], ['blacksmith', 'forge', 'kamar']),
 'goldsmith-filigree': (['goldsmith workshop', 'goldsmith dhaka filigree', 'gold jewellery workshop dhaka', 'silver filigree jewellery'], ['goldsmith', 'filigree', 'gold', 'jewellery']),
 'indigo': (['indigo dye bangladesh', 'indigo plant dyeing', 'natural indigo fabric'], ['indigo']),
 'lac': (['lac insect shellac', 'lacquer lac craft'], ['lac', 'shellac', 'lacquer']),
 'mat-weaving': (['mat weaving bangladesh pati', 'hogla mat weaving', 'woven mat bangladesh'], ['mat', 'pati', 'hogla']),
 'agar-attar': (['agarwood moulvibazar', 'agar tree bangladesh', 'attar perfume'], ['agar', 'attar', 'oud']),
 'tea': (['tea garden sreemangal', 'tea garden sylhet bangladesh', 'seven layer tea'], ['tea']),
 'honey': (['sundarbans honey collection', 'honey collector bangladesh', 'wild honey sundarbans'], ['honey']),
 'mango': (['mango chapainawabganj bangladesh', 'himsagar mango', 'mango orchard bangladesh', 'fazli mango'], ['mango']),
 'litchi': (['litchi dinajpur bangladesh', 'bedana litchi', 'lychee orchard bangladesh'], ['litchi', 'lychee']),
 'banana': (['banana bangladesh market', 'sagar banana', 'banana bunch bangladesh'], ['banana']),
 'pineapple': (['pineapple madhupur tangail', 'pineapple bangladesh', 'pineapple field bangladesh'], ['pineapple']),
 'jackfruit': (['jackfruit bangladesh', 'jackfruit gazipur'], ['jackfruit']),
 'guava': (['guava bangladesh', 'guava market barishal', 'floating guava market'], ['guava']),
 'amra': (['hog plum amra bangladesh', 'amra fruit bangladesh'], ['amra', 'hog plum', 'spondias']),
 'lotkon': (['Baccaurea ramiflora fruit', 'lotkon fruit', 'latkon fruit bangladesh'], ['lotkon', 'latkon', 'baccaurea']),
 'betel-leaf': (['betel leaf paan bangladesh', 'paan betel leaf market', 'betel leaf vine'], ['betel', 'paan', 'pan']),
 'betel-nut': (['betel nut supari bangladesh', 'areca nut bangladesh'], ['betel nut', 'supari', 'areca']),
 'coconut': (['coconut bangladesh', 'coconut market bangladesh'], ['coconut']),
 'rice': (['rice paddy field bangladesh', 'rice harvest bangladesh', 'paddy rice bangladesh'], ['rice', 'paddy']),
 'hilsa': (['hilsa fish bangladesh', 'ilish fish market', 'hilsa chandpur'], ['hilsa', 'ilish']),
 'shrimp': (['bagda shrimp bangladesh', 'prawn shrimp market bangladesh', 'golda prawn'], ['shrimp', 'prawn', 'bagda', 'golda']),
 'dried-fish': (['shutki dried fish bangladesh', 'dried fish cox bazar', 'dry fish market bangladesh'], ['shutki', 'dried fish', 'dry fish']),
 'haor-fish': (['haor fish bangladesh', 'fish market haor kishoreganj', 'freshwater fish bangladesh market'], ['fish', 'haor']),
 'sea-fish': (['sea fish market bangladesh', 'fish market cox bazar', 'fishing boat bay of bengal fish'], ['fish']),
 'doi-curd': (['bogura doi curd', 'sweet curd doi bangladesh', 'buffalo curd bhola'], ['doi', 'curd', 'yogurt', 'yoghurt']),
 'cheese-ponir': (['paneer cheese', 'ashtagram cheese ponir', 'paneer cheese bangladesh', 'ponir cheese'], ['cheese', 'ponir', 'paneer']),
 'sweets': (['chomchom sweet', 'kachagolla sweet', 'monda sweet', 'rasmalai bangladesh', 'langcha sweet', 'jilapi sweet', 'tiler khaja', 'rasgolla sweet bangladesh', 'sandesh sweet bengal', 'bengali sweets shop'], ['rasmalai', 'rasgolla', 'chomchom', 'sandesh', 'monda', 'kachagolla', 'sweet', 'mishti', 'misti', 'langcha', 'jilapi', 'khaja', 'payesh', 'kotkoti']),
 'gur': (['khejur gur date palm jaggery', 'date palm molasses bangladesh', 'patali gur jaggery', 'hazari gur manikganj'], ['gur', 'jaggery', 'molasses', 'patali', 'date palm']),
 'sugar': (['sugarcane bangladesh', 'sugar mill bangladesh', 'red sugar laal chini'], ['sugar', 'sugarcane']),
 'spices': (['dried red chilli bangladesh', 'turmeric ginger market bangladesh', 'garlic market bangladesh', 'mustard oil bangladesh'], ['chilli', 'chili', 'turmeric', 'ginger', 'garlic', 'mustard', 'spice']),
 'vegetables': (['potato market bangladesh', 'onion market bangladesh', 'vegetable market bangladesh', 'taro kachu bangladesh'], ['potato', 'onion', 'vegetable', 'taro', 'kachu', 'kochu']),
 'grains-pulses': (['maize field', 'peanuts market', 'maize corn bangladesh field', 'peanuts bangladesh market', 'mung dal lentils', 'wheat field bangladesh', 'soybean bangladesh'], ['maize', 'corn', 'peanut', 'dal', 'lentil', 'wheat', 'soybean', 'mung']),
 'biryani-meat': (['kacchi biryani dhaka', 'mezbani beef chattogram', 'beef curry bangladesh', 'chicken curry bangladesh'], ['biryani', 'beef', 'curry', 'mezbani']),
 'bakery-pitha': (['bakarkhani dhaka', 'bela biscuit chattogram', 'pitha bangladesh', 'bibikhana pitha'], ['bakarkhani', 'biscuit', 'pitha']),
 'roti-chira': (['kalai roti chapainawabganj', 'chira flattened rice bangladesh', 'papad bangladesh'], ['roti', 'chira', 'papad']),
 'flowers': (['flower market bangladesh', 'godkhali flower market jashore', 'flower market bangladesh', 'marigold flower field bangladesh'], ['flower', 'marigold', 'godkhali']),
 'snail-lime': (['snail shell lime', 'lime making shell bangladesh', 'snail shells bangladesh'], ['snail', 'lime', 'shell']),
 'cashew': (['cashew nut', 'cashew nut rangamati', 'cashew fruit nut'], ['cashew']),
 'satkora': (['satkora citrus sylhet', 'hatkora citrus'], ['satkora', 'hatkora', 'citrus']),
 'watermelon': (['watermelon bangladesh market', 'watermelon field bangladesh'], ['watermelon']),
 'pickles-handicraft': (['burmese pickle cox bazar', 'achar pickle bangladesh market'], ['pickle', 'achar']),
 'bamboo-food': (['bamboo chicken cooking', 'bamboo cooked food'], ['bamboo']),
 'ghee-dairy': (['ghee bangladesh', 'pabna ghee', 'clarified butter ghee'], ['ghee', 'butter']),
 'sonargaon-heritage': (['panam nagar sonargaon', 'sonargaon folk art museum', 'sonargaon bangladesh heritage'], ['sonargaon', 'panam']),
 'bagerhat-heritage': (['bagerhat mosque city', 'sixty dome mosque bagerhat', 'terracotta bagerhat'], ['bagerhat', 'mosque']),
 'puthia-heritage': (['puthia temple rajshahi', 'puthia rajbari terracotta'], ['puthia', 'temple']),
 'mahasthangarh': (['mahasthangarh bogura', 'mahasthan garh ancient'], ['mahasthan', 'mahasthangarh']),
 'folk-museum-craft': (['folk art museum bangladesh craft', 'bangladesh handicraft shop', 'handicrafts bangladesh market'], ['handicraft', 'craft', 'folk']),
 'generic-craft': (['bangladesh handicrafts artisan', 'artisan workshop bangladesh'], ['handicraft', 'artisan', 'craft']),
}


CATEGORIES = {
 'jamdani':['Jamdani'],'muslin':['Muslin'],'silk':['Silk sarees','Sericulture'],
 'khadi':['Khadi cloth'],'nakshi-kantha':['Kantha'],'shital-pati':['Mats of Bangladesh'],
 'benarasi-katan':['Banarasi saree','Benarasi sari','Banarasi brocade','Saris of Bangladesh'],'tant-handloom':['Weaving in Bangladesh','Handlooms','Saris of Bangladesh'],
 'lungi-gamcha-towel':['Lungi','Gamcha'],'hill-weaving':['Backstrap looms','Chakma people'],
 'rakhine-weaving':['Rakhine people'],'garo-weaving':['Garo people'],
 'indigenous-textile':['Indigenous peoples of Bangladesh','Backstrap looms'],
 'hosiery-knitwear':['Textile industry in Bangladesh'],'cloth-market':['Markets in Bangladesh'],
 'jashore-stitch':['Embroidery'],'pottery':['Pottery of Bangladesh','Terracotta of Bangladesh'],
 'white-clay':['Kaolin'],'brass-bellmetal':['Brassware','Bell metal'],
 'bronze-jewellery':['Bronze jewellery','Brass jewellery','Jewellery of Bangladesh'],'conch':['Shankha','Conch shells'],
 'rickshaw-art':['Rickshaw art','Rickshaws in Bangladesh'],'cane-bamboo':['Bamboo products','Basketry','Cane furniture'],
 'jute':['Jute','Jute industry'],'leather':['Tanneries','Leather goods'],
 'footwear':['Shoemaking'],'wood-craft':['Wooden toys','Wood carving'],
 'batik-dye':['Batik'],'block-print':['Block printing'],'patachitra':['Patachitra'],
 'alpana':['Alpana'],'puppetry':['Puppetry in Bangladesh'],'jatra':['Jatra (theatre)'],
 'musical-instruments':['Musical instruments of Bangladesh'],'boat-building':['Boat building','Boats in Bangladesh'],
 'palanquin':['Palanquins'],'hookah':['Hookahs'],'ivory-bone':['Ivory carving'],
 'shell-jewellery':['Shell jewellery','Seashells'],'blacksmith':['Blacksmiths'],
 'goldsmith-filigree':['Goldsmiths','Filigree'],'indigo':['Indigo dye'],'lac':['Shellac','Lacquerware'],
 'mat-weaving':['Mats','Mat weaving'],'agar-attar':['Agarwood'],
 'tea':['Tea gardens in Bangladesh','Tea in Bangladesh'],'honey':['Honey','Sundarbans'],
 'mango':['Mangoes'],'litchi':['Lychees'],'banana':['Bananas'],'pineapple':['Pineapples'],
 'jackfruit':['Jackfruit'],'guava':['Guavas'],'amra':['Spondias dulcis'],
 'lotkon':['Baccaurea ramiflora','Baccaurea'],'betel-leaf':['Betel leaves','Piper betle'],
 'betel-nut':['Areca nuts','Betel nuts'],'coconut':['Coconuts'],
 'rice':['Rice in Bangladesh','Paddy fields'],'hilsa':['Tenualosa ilisha','Hilsa'],
 'shrimp':['Shrimp','Prawns'],'dried-fish':['Dried fish'],
 'haor-fish':['Fish markets in Bangladesh'],'sea-fish':['Fish markets','Fishing in Bangladesh'],
 'doi-curd':['Yogurt','Curd'],'cheese-ponir':['Paneer'],
 'sweets':['Bengali sweets','Sweets in Bangladesh','Chomchom','Rasmalai','Kachagolla','Rasgulla','Sandesh'],
 'gur':['Jaggery','Palm sugar'],'sugar':['Sugarcane','Sugar mills'],
 'spices':['Chillies','Turmeric','Garlic'],'vegetables':['Potatoes','Onions','Vegetable markets'],
 'grains-pulses':['Maize','Peanuts','Wheat','Lentils'],'biryani-meat':['Biryani','Beef dishes'],
 'bakery-pitha':['Pitha','Biscuits'],'roti-chira':['Roti','Flattened rice'],
 'flowers':['Flower markets','Marigolds'],'snail-lime':['Snails'],
 'cashew':['Cashew nuts'],'satkora':['Citrus macroptera'],'watermelon':['Watermelons'],
 'pickles-handicraft':['Pickles','Achar'],'ghee-dairy':['Ghee'],
 'sonargaon-heritage':['Panam Nagar','Sonargaon'],'bagerhat-heritage':['Sixty Dome Mosque','Bagerhat'],
 'puthia-heritage':['Puthia Temple Complex'],'mahasthangarh':['Mahasthangarh'],
 'folk-museum-craft':['Handicrafts of Bangladesh'],'generic-craft':['Handicrafts of Bangladesh'],
 'manipuri':['Meitei people','Manipuri culture'],'tangail-saree':['Tangail Saree','Tangail saris','Saris of Bangladesh'],
 'shataranji':['Shataranji','Rugs of Bangladesh'],'shola':['Shola'],
}

# item hint keyword -> concept, ordered specific first
RULES = [
 ('honey queen', 'pineapple'), ('boat building', 'boat-building'), ('wooden boat', 'boat-building'),
 ('freshwater fish', 'haor-fish'), ('ras kadam', 'sweets'), ('kadam', 'sweets'),
 ('seven layer tea', 'tea'), ('sreemangal tea', 'tea'), ('flatland tea', 'tea'), (' tea', 'tea'),
 ('jamdani', 'jamdani'), ('tangail saree', 'tangail-saree'), ('tangail tant', 'tangail-saree'),
 ('muslin', 'muslin'), ('phuti', 'muslin'),
 ('manipuri', 'manipuri'), ('khadi', 'khadi'), ('nakshi kantha', 'nakshi-kantha'),
 ('shital', 'shital-pati'), ('shataranji', 'shataranji'), ('benarasi', 'benarasi-katan'),
 ('katan', 'benarasi-katan'), ('pinon', 'hill-weaving'), ('chakma', 'hill-weaving'),
 ('backstrap', 'hill-weaving'), ('rakhine', 'rakhine-weaving'), ('garo', 'garo-weaving'),
 ('rajshahi silk', 'silk'), ('silk', 'silk'), ('sericulture', 'silk'),
 ('hosiery', 'hosiery-knitwear'), ('knitwear', 'hosiery-knitwear'),
 ('baburhat', 'cloth-market'), ('madhabdi', 'cloth-market'), ('wholesale textile', 'cloth-market'),
 ('jashore stitch', 'jashore-stitch'), ('embroidery', 'jashore-stitch'),
 ('white clay', 'white-clay'), ('china clay', 'white-clay'),
 ('bronze jewellery', 'bronze-jewellery'), ('brass and copper jewellery', 'bronze-jewellery'),
 ('conch', 'conch'), ('shankha', 'conch'), ('shola', 'shola'),
 ('rickshaw', 'rickshaw-art'),
 ('pottery', 'pottery'), ('terracotta', 'pottery'), ('mritshilpa', 'pottery'), ('clay toy', 'pottery'),
 ('brass', 'brass-bellmetal'), ('bell metal', 'brass-bellmetal'),
 ('cane', 'cane-bamboo'), ('bamboo', 'cane-bamboo'), ('basket', 'cane-bamboo'),
 ('jute', 'jute'), ('footwear', 'footwear'), ('paduka', 'footwear'), ('leather', 'leather'),
 ('wooden', 'wood-craft'), ('wood ', 'wood-craft'),
 ('batik', 'batik-dye'), ('dyeing', 'batik-dye'), ('block print', 'block-print'),
 ('patachitra', 'patachitra'), ('alpana', 'alpana'), ('puppet', 'puppetry'), ('jatra', 'jatra'),
 ('musical instrument', 'musical-instruments'), ('boat', 'boat-building'),
 ('palanquin', 'palanquin'), ('hookah', 'hookah'), ('ivory', 'ivory-bone'),
 ('mother of pearl', 'shell-jewellery'), ('shell jewellery', 'shell-jewellery'), ('shell livelihood', 'shell-jewellery'),
 ('blacksmith', 'blacksmith'), ('goldsmith', 'goldsmith-filigree'), ('filigree', 'goldsmith-filigree'),
 ('indigo', 'indigo'), ('lac', 'lac'), ('mat weaving', 'mat-weaving'),
 ('agar', 'agar-attar'), ('attar', 'agar-attar'),
 ('honey', 'honey'), ('mango', 'mango'), ('litchi', 'litchi'), ('banana', 'banana'),
 ('pineapple', 'pineapple'), ('jackfruit', 'jackfruit'), ('guava', 'guava'),
 ('amra', 'amra'), ('hog plum', 'amra'), ('lotkon', 'lotkon'),
 ('betel leaf', 'betel-leaf'), ('mishti paan', 'betel-leaf'), ('betel nut', 'betel-nut'),
 ('coconut', 'coconut'),
 ('hilsa', 'hilsa'), ('ilish', 'hilsa'),
 ('shrimp', 'shrimp'), ('prawn', 'shrimp'),
 ('shutki', 'dried-fish'), ('dried fish', 'dried-fish'), ('dry fish', 'dried-fish'),
 ('haor fish', 'haor-fish'), ('sea fish', 'sea-fish'), ('sea hilsa', 'hilsa'),
 ('cheese', 'cheese-ponir'), ('ponir', 'cheese-ponir'),
 ('doi', 'doi-curd'), ('curd', 'doi-curd'),
 ('gur', 'gur'), ('molasses', 'gur'), ('jaggery', 'gur'),
 ('sugar', 'sugar'),
 ('rasmalai', 'sweets'), ('rasgolla', 'sweets'), ('chomchom', 'sweets'), ('sandesh', 'sweets'),
 ('monda', 'sweets'), ('kachagolla', 'sweets'), ('sweet', 'sweets'), ('mishti', 'sweets'),
 ('misti', 'sweets'), ('langcha', 'sweets'), ('jilapi', 'sweets'), ('khaja', 'sweets'),
 ('payesh', 'sweets'), ('kotkoti', 'sweets'), ('kheerpuri', 'sweets'), ('patkhir', 'sweets'),
 ('kulfi', 'sweets'), ('chanamukhi', 'sweets'), ('chhanamukhi', 'sweets'), ('bora', 'sweets'),
 ('bakarkhani', 'bakery-pitha'), ('biscuit', 'bakery-pitha'), ('pitha', 'bakery-pitha'),
 ('biryani', 'biryani-meat'), ('mezbani', 'biryani-meat'), ('beef', 'biryani-meat'),
 ('chicken curry', 'biryani-meat'), ('chui jhal', 'biryani-meat'),
 ('kalai roti', 'roti-chira'), ('chira', 'roti-chira'), ('papad', 'roti-chira'),
 ('ghee', 'ghee-dairy'),
 ('flowers', 'flowers'), ('snail', 'snail-lime'), ('cashew', 'cashew'),
 ('satkora', 'satkora'), ('watermelon', 'watermelon'),
 ('pickles', 'pickles-handicraft'), ('bamboo chicken', 'bamboo-food'),
 ('chilli', 'spices'), ('turmeric', 'spices'), ('ginger', 'spices'), ('garlic', 'spices'),
 ('mustard', 'spices'),
 ('potato', 'vegetables'), ('onion', 'vegetables'), ('kochu', 'vegetables'), ('kachu', 'vegetables'),
 ('maize', 'grains-pulses'), ('peanut', 'grains-pulses'), ('mung', 'grains-pulses'),
 ('wheat', 'grains-pulses'), ('soybean', 'grains-pulses'),
 ('rice', 'rice'), ('paddy', 'rice'),
 ('sonargaon', 'sonargaon-heritage'), ('panam', 'sonargaon-heritage'),
 ('bagerhat', 'bagerhat-heritage'), ('puthia', 'puthia-heritage'),
 ('mahasthangarh', 'mahasthangarh'), ('mahasthan', 'mahasthangarh'),
 ('folk art', 'folk-museum-craft'), ('museum craft', 'folk-museum-craft'),
 ('towel', 'lungi-gamcha-towel'), ('lungi', 'lungi-gamcha-towel'), ('gamcha', 'lungi-gamcha-towel'),
 ('handloom', 'tant-handloom'), ('tant', 'tant-handloom'), ('taant', 'tant-handloom'),
 ('saree', 'tant-handloom'), ('textile', 'tant-handloom'), ('cloth', 'tant-handloom'),
 ('indigenous', 'indigenous-textile'),
]
FALLBACK = {
 'jamdani': ['tant-handloom'], 'tangail-saree': ['tant-handloom'], 'muslin': ['tant-handloom'],
 'silk': ['tant-handloom'], 'manipuri': ['tant-handloom'], 'khadi': ['tant-handloom'],
 'nakshi-kantha': ['jashore-stitch', 'tant-handloom'], 'shital-pati': ['mat-weaving', 'cane-bamboo'],
 'shataranji': ['tant-handloom'], 'benarasi-katan': ['silk', 'tant-handloom'],
 'hill-weaving': ['indigenous-textile', 'tant-handloom'], 'rakhine-weaving': ['indigenous-textile', 'tant-handloom'],
 'garo-weaving': ['indigenous-textile', 'tant-handloom'], 'indigenous-textile': ['tant-handloom'],
 'lungi-gamcha-towel': ['tant-handloom'], 'cloth-market': ['tant-handloom'],
 'white-clay': ['pottery'], 'bronze-jewellery': ['brass-bellmetal'], 'conch': ['shell-jewellery'],
 'shola': ['folk-museum-craft'], 'cane-bamboo': ['mat-weaving'], 'footwear': ['leather'],
 'batik-dye': ['block-print', 'tant-handloom'], 'block-print': ['batik-dye'],
 'patachitra': ['folk-museum-craft'], 'alpana': ['folk-museum-craft'], 'puppetry': ['folk-museum-craft'],
 'jatra': ['folk-museum-craft'], 'musical-instruments': ['folk-museum-craft'],
 'palanquin': ['folk-museum-craft'], 'hookah': ['brass-bellmetal'], 'ivory-bone': ['folk-museum-craft'],
 'shell-jewellery': ['conch'], 'goldsmith-filigree': ['bronze-jewellery'],
 'indigo': ['batik-dye'], 'lac': ['folk-museum-craft'], 'mat-weaving': ['shital-pati', 'cane-bamboo'],
 'agar-attar': ['generic-craft'], 'haor-fish': ['sea-fish'], 'sea-fish': ['hilsa'],
 'doi-curd': ['ghee-dairy'], 'cheese-ponir': ['doi-curd'], 'ghee-dairy': ['doi-curd'],
 'roti-chira': ['rice'], 'bakery-pitha': ['sweets'], 'snail-lime': ['shell-jewellery'],
 'satkora': ['spices'], 'pickles-handicraft': ['spices'], 'bamboo-food': ['biryani-meat', 'cane-bamboo'],
 'amra': ['guava'], 'lotkon': ['guava'], 'cashew': ['grains-pulses'],
 'sonargaon-heritage': ['folk-museum-craft'], 'bagerhat-heritage': ['pottery'],
 'puthia-heritage': ['pottery'], 'mahasthangarh': ['pottery'],
}

SLUG_OVERRIDE = {
 'sonargaon-and-panam-nagar-narayanganj-heritage-craft-town': 'sonargaon-heritage',
 'bagerhat-mosque-city-and-terracotta-craft-heritage': 'bagerhat-heritage',
 'puthia-rajshahi-terracotta-temple-town': 'puthia-heritage',
 'mahasthangarh-shibganj-bogura-ancient-city-craft-landscape': 'mahasthangarh',
 'sonargaon-folk-art-and-shilpacharya-zainul-museum-craft-village': 'folk-museum-craft',
 'bamboo-chicken-and-bamboo-cooked-food': 'bamboo-food',
 'black-cumin-honey': 'honey',
 'burmese-pickles-and-rakhine-handicrafts': 'pickles-handicraft',
 'moheshkhali-and-sonadia-shell-livelihood-cox-s-bazar-with-chan-khola-s': 'shell-jewellery',
 'rangamati-bandarban-and-khagrachhari-hill-weaving-and-bamboo-loom-clus': 'hill-weaving',
 'balla-and-rampur-tangail': 'tangail-saree', 'baraid-union-saturia-manikganj-tant-cluster': 'tant-handloom',
 'jamalganj-shital-pati-villages-sunamganj': 'shital-pati',
 'ghasitula-betpalli-cane-furniture-sylhet-city-with-haripur-basket-fami': 'cane-bamboo',
 'baraiyadhala-bamboo-villages-sitakunda-chattogram': 'cane-bamboo',
 'islampur-bamboo-and-cane-villages-jamalpur': 'cane-bamboo',
 'khagrachhari-cane-chairs-and-cane-furniture': 'cane-bamboo',
 'shankharibazar-conch-lane-old-dhaka': 'conch',
 'indranarayanpur-wooden-toys-rajbari': 'wood-craft',
 'manikganj-block-print-and-ayesha-abed-foundation-with-rajshahi-sopura-': 'block-print',
 'kagmari-kansa-tangail': 'brass-bellmetal', 'sherpur-tulshimala-rice': 'rice',
 'kansat-shibganj-chapainawabganj-mango-khirsapat': 'mango',
 'basdi-eco-handicraft-cluster-madhukhali-faridpur': 'jute',
 'dashuria-and-munshidpur-jute-handicraft-exporter-cluster-ishwardi-pabn': 'jute',
}
def concept_for(item):
    if item['slug'] in SLUG_OVERRIDE: return SLUG_OVERRIDE[item['slug']]
    h = ' ' + item['hint'].lower() + ' '
    # word-boundary prefix match: 'agar' must not fire inside 'nagar', 'lac' not in 'black'
    for kw, c in RULES:
        if re.search(r'\b' + re.escape(kw.strip()), h): return c
    return 'generic-craft'

# ---------------------------------------------------------------- commons
def api(params, tries=6):
    params = dict(params, action='query', format='json')
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=40) as r:
                d = json.load(r)
            if 'error' in d:
                if 'too-busy' in d['error'].get('code', ''):
                    time.sleep(2 + i * 2); continue
                print('API error', d['error']); return None
            return d
        except Exception as e:
            print('API retry', e); time.sleep(2 + i * 2)
    return None

ALLOWED = ('cc0', 'public domain', 'cc by', 'cc by-sa', 'pd-', 'no restrictions')
BAD_TITLE = ['map', 'flag', 'coat of arms', 'diagram', 'logo', 'location', 'screenshot',
             'book page', 'stamp', 'banknote', 'coin', 'signboard', 'poster', 'banner',
             'collage', 'montage', 'infographic', 'chart', 'graph', 'seal of', 'emblem',
 'minister', 'certificate', 'speech', 'inauguration', 'signage', 'prison', 'convicted',
 'jail', 'cow market', 'cattle market', 'birthday', 'bug on', 'army', 'entrance to',
 'illustration', 'hot weather', 'drawing water', 'sword', 'foundation stone', 'main gate',
 'main office', 'research institute', 'tea board', 'tea research', 'presents gi',
 'hands over', 'inspects', 'inspection of', 'fresher', 'reception', 'thali', 'pav--',
 'snail jewellery', 'kolusu', 'village pathway', 'zamindar bari', 'stair',
 'hasina', 'sheikh', 'inaugurates', 'inaugurate', 'sale shop', '2005maize', '2005wheat',
 'humayun', 'abdus shahid', 'asaduzzaman', 'zakia sultana', 'commuter train',
 'railway station', 'train halting', 'special train']

def strip_html(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()

def harvest_pools(needed, demand=None):
    demand = demand or {}
    cache_f = os.path.join(CACHE, 'pools.json')
    pools = json.load(open(cache_f)) if os.path.exists(cache_f) else {}
    todo = [c for c in sorted(needed)
            if not (c in pools and len(pools[c]) >= max(6, demand.get(c, 1) * 2))]
    print('pools todo', len(todo), 'cached', len(needed) - len(todo), flush=True)
    from concurrent.futures import ThreadPoolExecutor
    def one(concept):
        queries, _ = CONCEPTS[concept]
        d = demand.get(concept, 3)
        queries = queries[:1] if d <= 3 else queries[:2] if d <= 9 else queries
        found = {c['title']: c for c in pools.get(concept, [])}
        # category members first: fast, no Cirrus search; search only as supplement
        fetches = [(f'category:{cat}', dict(generator='categorymembers',
                    gcmtitle='Category:' + cat, gcmtype='file', gcmlimit=50,
                    prop='imageinfo', iiprop='url|size|sha1|mime|extmetadata', iiurlwidth=800))
                   for cat in CATEGORIES.get(concept, [])]
        need = max(8, demand.get(concept, 3) * 2)
        for q, params in fetches + [(q, dict(generator='search',
                gsrsearch=q + ' filetype:bitmap', gsrnamespace=6, gsrlimit=50,
                prop='imageinfo', iiprop='url|size|sha1|mime|extmetadata', iiurlwidth=800))
                for q in queries]:
            if len(found) >= need and not q.startswith('category:'):
                break
            d = api(params)
            time.sleep(0.3)
            if not d: continue
            for p in d.get('query', {}).get('pages', {}).values():
                ii = (p.get('imageinfo') or [None])[0]
                if not ii: continue
                em = ii.get('extmetadata', {})
                lic = strip_html(em.get('LicenseShortName', {}).get('value', ''))
                title = p['title'].replace('File:', '')
                low = title.lower()
                if not any(lic.lower().startswith(a) for a in ALLOWED): continue
                if ii.get('mime') not in ('image/jpeg', 'image/png', 'image/webp'): continue
                if ii['width'] < 640 or ii['height'] < 400: continue
                ar = ii['width'] / ii['height']
                if ar < 0.45 or ar > 2.4: continue
                if any(b in low for b in BAD_TITLE): continue
                found[title] = dict(
                    title=title, sha1=ii.get('sha1', ''), width=ii['width'], height=ii['height'],
                    thumb=ii.get('thumburl') or ii['url'], license=lic,
                    author=strip_html(em.get('Artist', {}).get('value', ''))[:120] or 'Unknown',
                    desc=strip_html(em.get('ImageDescription', {}).get('value', ''))[:400],
                    source_url='https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(title.replace(' ', '_')),
                    query=q, via_category=q.startswith('category:'))
        return concept, list(found.values())
    with ThreadPoolExecutor(max_workers=3) as ex:
        for concept, vals in ex.map(one, todo):
            pools[concept] = vals
            print(concept, len(vals), flush=True)
            json.dump(pools, open(cache_f, 'w'))
    return pools

# ---------------------------------------------------------------- assign
NAMED = {
 'sweets': ['rasmalai','rasgolla','rasagulla','sandesh','chomchom','monda','kachagolla',
            'langcha','jilapi','khaja','payesh','kotkoti','kheerpuri','patkhir','kulfi','langcha'],
 'mango': ['himsagar','fazli','langra','khirsapat','haribhanga','amrapali','ashwina','surjapuri'],
 'rice': ['kataribhog','kalijira','tulshimala','rataboro','balam','boro'],
 'litchi': ['bedana','hazrapuri'],
 'banana': ['malbhog','amritasagar','sagar'],
}
STOP = set('the and of in at a an or with for from bangladesh district village cluster area town region'.split())
def tokens(s):
    return [t for t in re.findall(r'[a-z]{3,}', s.lower()) if t not in STOP]

def assign(items, pools):
    gi_used = set()
    gf = os.path.join(ROOT, 'gi-real-images.json')
    if os.path.exists(gf):
        for e in json.load(open(gf)):
            gi_used.add(urllib.parse.unquote(e.get('source_url', '')).split('File:')[-1].replace('_', ' ').lower())
    used_sha, used_title = set(), set(gi_used)
    # candidate edges
    edges = []
    for idx, item in enumerate(items):
        concept = concept_for(item)
        item['concept'] = concept
        chain = [concept] + FALLBACK.get(concept, []) + ['generic-craft']
        name_toks = set(tokens(item['name'])) | set(tokens(item['place']))
        distinctive = set(tokens(item['name'])) - set(tokens(concept.replace('-', ' ')))
        for rank, c in enumerate(chain):
            kws = CONCEPTS[c][1]
            for cand in pools.get(c, []):
                text = (cand['title'] + ' ' + cand['desc']).lower()
                title_low = cand['title'].lower()
                if any(b in title_low for b in BAD_TITLE): continue
                kw_hit = any(re.search(r'\b' + re.escape(k), text) for k in kws)
                if rank == 0 and not kw_hit: continue
                score = 100 - rank * 35
                if kw_hit: score += 20
                if cand.get('via_category'): score += 6
                if any(re.search(r'\b' + re.escape(k), title_low) for k in kws): score += 10
                overlap = name_toks & set(tokens(cand['title'] + ' ' + cand['desc']))
                score += len(overlap) * 12
                if distinctive & set(tokens(cand['title'])): score += 18
                if 'bangladesh' in text: score += 8
                for named in NAMED.get(item['concept'], []):
                    if named in title_low and named not in item['hint'].lower():
                        score -= 30
                if cand['width'] >= 1200: score += 3
                edges.append((score, idx, c, cand))
    edges.sort(key=lambda e: -e[0])
    chosen = {}
    for score, idx, c, cand in edges:
        if idx in chosen: continue
        if cand['sha1'] in used_sha or cand['title'].lower() in used_title: continue
        if score < 55: continue
        chosen[idx] = (score, c, cand)
        used_sha.add(cand['sha1']); used_title.add(cand['title'].lower())
    out = []
    for idx, item in enumerate(items):
        if idx in chosen:
            score, c, cand = chosen[idx]
            text = (cand['title'] + ' ' + cand['desc']).lower()
            specific_toks = (set(tokens(item['name'])) | set(tokens(item['place']))) - \
                set(tokens(item['concept'].replace('-', ' '))) - \
                {'saree', 'sweet', 'fish', 'rice', 'mango', 'cloth', 'handloom', 'weaving', 'craft'}
            specific = bool(specific_toks & set(tokens(cand['title'] + ' ' + cand['desc']))) and c == item['concept']
            out.append(dict(item, score=score, pool=c, kind='specific' if specific else 'representative', **cand))
        else:
            out.append(dict(item, score=0, pool='', kind='gap'))
    return out

# ---------------------------------------------------------------- download
def download(res):
    from PIL import Image
    import io
    outdir = os.path.join(ROOT, 'assets', 'lane-b')
    tinydir = os.path.join(ROOT, 'assets', 'tiny', 'lane-b')
    os.makedirs(outdir, exist_ok=True); os.makedirs(tinydir, exist_ok=True)
    mapping, seen_hash = [], {}
    old_titles = {}
    _mf = os.path.join(ROOT, 'lane-b-images.json')
    if os.path.exists(_mf):
        old_titles = {(e['section'], e['slug']): e.get('title') for e in json.load(open(_mf))}
    for r in res:
        if r['kind'] == 'gap':
            mapping.append({k: r.get(k, '') for k in ('section', 'slug', 'name', 'place', 'concept', 'kind')})
            continue
        fname = f"{r['section']}-{r['slug']}.webp"[:120]
        dst = os.path.join(outdir, fname)
        if not (os.path.exists(dst) and os.path.getsize(dst) > 3000
                and old_titles.get((r['section'], r['slug'])) == r['title']):
            for attempt in range(5):
                try:
                    req = urllib.request.Request(r['thumb'], headers=UA)
                    with urllib.request.urlopen(req, timeout=40) as resp:
                        data = resp.read()
                    im = Image.open(io.BytesIO(data)).convert('RGB')
                    break
                except Exception as e:
                    print('dl retry', r['slug'], e); time.sleep(2 + attempt * 2)
            else:
                print('DL FAIL', r['section'], r['slug']); r = dict(r, kind='gap')
                mapping.append({k: r.get(k, '') for k in ('section', 'slug', 'name', 'place', 'concept', 'kind')})
                continue
            im.thumbnail((800, 800))
            im.save(dst, 'WEBP', quality=68, method=6)
            time.sleep(0.15)
        raw = open(dst, 'rb').read()
        open(dst + '.b64', 'w').write(base64.b64encode(raw).decode())
        h = hashlib.sha256(raw).hexdigest()
        if h in seen_hash:
            print('HASH DUP', r['slug'], seen_hash[h])
        seen_hash[h] = r['slug']
        im = Image.open(dst).convert('RGB'); im.thumbnail((32, 32))
        tiny = os.path.join(tinydir, fname)
        im.save(tiny, 'WEBP', quality=30, method=6)
        open(tiny + '.b64', 'w').write(base64.b64encode(open(tiny, 'rb').read()).decode())
        mapping.append(dict(section=r['section'], slug=r['slug'], name=r['name'], place=r['place'],
                            concept=r['concept'], pool=r['pool'], kind=r['kind'], score=r['score'],
                            file='/assets/lane-b/' + fname, tiny='/assets/tiny/lane-b/' + fname,
                            title=r['title'], author=r['author'], license=r['license'],
                            source_url=r['source_url'], sha256=h, bytes=len(raw)))
    json.dump(mapping, open(os.path.join(ROOT, 'lane-b-images.json'), 'w'), indent=1, ensure_ascii=False)
    from collections import Counter
    print('mapping', len(mapping), Counter((m['section'], m['kind']) for m in mapping))
    print('unique files', len(set(m.get('file') for m in mapping if m.get('file'))),
          'unique hashes', len(seen_hash),
          'total MB', round(sum(m.get('bytes', 0) for m in mapping) / 1e6, 1))
    return mapping

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'all'
    items = load_items()
    from collections import Counter
    print('items', len(items), Counter(i['section'] for i in items))
    needed = set()
    for i in items:
        c = concept_for(i); needed.add(c); needed.update(FALLBACK.get(c, []))
    needed.add('generic-craft')
    print('concepts needed', len(needed), Counter(concept_for(i) for i in items).most_common())
    if mode == 'download' and os.path.exists(os.path.join(CACHE, 'assignment.json')):
        res = json.load(open(os.path.join(CACHE, 'assignment.json')))
        download(res); sys.exit()
    from collections import Counter as _C
    pools = harvest_pools(needed, dict(_C(concept_for(i) for i in items)))
    print('pool sizes', {k: len(v) for k, v in sorted(pools.items()) if k in needed})
    if mode == 'pools': sys.exit()
    res = assign(items, pools)
    json.dump(res, open(os.path.join(CACHE, 'assignment.json'), 'w'), indent=1)
    print(Counter((r['section'], r['kind']) for r in res))
    for r in res:
        if r['kind'] == 'gap' or r['score'] < 90:
            print(r['score'], r['section'], r['slug'], '|', r['concept'], '->', r.get('pool'), '|', r.get('title', 'GAP'))
    if mode in ('download', 'all'):
        download(res)
