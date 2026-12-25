const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* mobile nav */
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav nav');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

/* hero rotating dish */
const dishes = [
  { name: 'Tandoori Cha', bn: 'তান্দুরি চা' },
  { name: 'Malai Cha', bn: 'তান্দুরি মালাই চা' },
  { name: 'Chicken Pasta', bn: 'চিকেন পাস্তা' },
  { name: 'Chaap and Luchi', bn: 'চিকেন চাপ আর লুচি' },
];
const imgs = [...document.querySelectorAll('.dish-img')];
const dishName = document.getElementById('dishName');
const dishBn = document.getElementById('dishBn');
const dotsWrap = document.getElementById('dishDots');
if (imgs.length && dishName && dotsWrap) {
  let cur = 0, timer;
  dishes.forEach((d, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', d.name);
    if (i === 0) b.classList.add('active');
    b.onclick = () => { showDish(i); restart(); };
    dotsWrap.appendChild(b);
  });
  const dots = [...dotsWrap.children];
  function showDish(i) {
    if (i === cur && imgs[i].classList.contains('active')) return;
    cur = i;
    imgs.forEach((im, j) => im.classList.toggle('active', j === i));
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
    dishName.classList.add('swap'); dishBn.classList.add('swap');
    setTimeout(() => {
      dishName.textContent = dishes[i].name;
      dishBn.textContent = dishes[i].bn;
      dishName.classList.remove('swap'); dishBn.classList.remove('swap');
    }, reduced ? 0 : 480);
  }
  function restart() {
    clearInterval(timer);
    if (!reduced) timer = setInterval(() => showDish((cur + 1) % dishes.length), 3400);
  }
  restart();
}

/* the pour: smooth scroll scrub, 8 locked-composition frames */
const pour = document.getElementById('pour');
if (pour) {
  const frames = [...pour.querySelectorAll('.pour-frame')];
  const pourBar = document.getElementById('pourBar');
  const pourTitle = document.getElementById('pourTitle');
  const pourText = document.getElementById('pourText');
  const phases = [
    [0, 'The kettle rises.', 'Al-Amin vai made the cha. The reel of 30 January 2022 was called Tandori Tea Pouring SlowMo.', 'কেতলি উঠলো।', 'আল-আমিন ভাই চা বানাতেন। 30 January 2022-এর reel-এর নাম ছিল Tandori Tea Pouring SlowMo।'],
    [0.18, 'The kettle tilts.', 'The first drop falls, then a thin stream.', 'কেতলি কাত হলো।', 'প্রথম ফোঁটা নামছে, তারপর সরু ধারা।'],
    [0.42, 'The stream falls.', 'Cha falls from a height into the clay cup, foam rising.', 'ধারা নামছে।', 'চায়ের ধারা উঁচু থেকে মাটির ভাঁড়ে পড়ছে, ফেনা উঠছে।'],
    [0.72, 'The cup fills.', 'Foam and steam rise together.', 'ভাঁড় ভরছে।', 'ফেনা আর ধোঁয়া একসাথে উঠছে।'],
    [0.9, 'Steam rises.', 'A full cup of cha, foam and steam on top.', 'ধোঁয়া উঠছে।', 'ভাঁড় ভরা চা, উপরে ফেনা ও ধোঁয়া।'],
  ];
  frames.forEach(f => { const im = new Image(); im.src = f.src; if (im.decode) im.decode().catch(() => {}); });
  const clamp01 = v => Math.min(1, Math.max(0, v));
  let target = 0, current = 0, phase = -1, raf = null;
  function measure() {
    const r = pour.getBoundingClientRect();
    const total = Math.max(1, pour.offsetHeight - innerHeight);
    target = reduced ? 1 : clamp01(-r.top / total);
  }
  function draw() {
    const seg = current * (frames.length - 1);
    const lo = Math.floor(seg), frac = seg - lo;
    frames.forEach((f, i) => {
      f.style.opacity = i === lo ? (1 - frac).toFixed(3) : i === lo + 1 ? frac.toFixed(3) : '0';
    });
    if (pourBar) pourBar.style.transform = `scaleX(${current.toFixed(4)})`;
    let next = 0;
    phases.forEach((ph, i) => { if (current >= ph[0]) next = i; });
    if (next !== phase) {
      phase = next;
      const bn = document.documentElement.lang === 'bn';
      pourTitle.textContent = bn ? phases[next][3] : phases[next][1];
      pourText.textContent = bn ? phases[next][4] : phases[next][2];
    }
  }
  function tick() {
    measure();
    const diff = target - current;
    current += diff * 0.14;              // lerp: no jump cuts, stream grows continuously
    if (Math.abs(diff) < 0.0004) current = target;
    draw();
    const r = pour.getBoundingClientRect();
    const near = r.bottom > -innerHeight && r.top < innerHeight * 2;
    raf = (near || Math.abs(target - current) > 0.0004) ? requestAnimationFrame(tick) : null;
  }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
  measure(); current = target; draw(); wake();
}

/* menu tabs, items slide in top to bottom */
const MENU = {
  cha: [
    ['Tandoori Cha', 'তান্দুরি চা', 'hero-premium/hero-tandoori-desktop', '20 taka, menu card 2022'],
    ['Tandoori Malai Cha', 'তান্দুরি মালাই চা', 'hero-premium/hero-malai-desktop', '30 taka, menu card 2022'],
    ['Tandoori Chocolate Cha', 'তান্দুরি চকোলেট চা', 'real/chocolate-tea', '30 taka, menu card 2022'],
    ['Kaju Badam Cha', 'কাজু বাদাম চা', 'kaju-badam-cha-4x5', '30 taka, menu card 2022'],
    ['Horlicks Cha', 'হরলিক্স চা', 'real/horlicks-tea', '30 taka, menu card 2022'],
    ['TeaVerse Special Cha', 'টিভার্স স্পেশাল চা', 'teaverse-special-cha-4x5', '60 taka, menu card 2022'],
  ],
  coffee: [
    ['Tandoori Coffee', 'তান্দুরি কফি', 'real/tandoori-coffee', '30 taka, menu card 2022'],
    ['Lemon Mint', 'লেমন মিন্ট', 'real/lemon-mint-fb', '20 taka, 2023'],
    ['Chocolate Cold Coffee', 'চকলেট কোল্ড কফি', 'real/chocolate-tea', 'Price not recorded, 2023'],
  ],
  food: [
    ['Chicken Pasta', 'চিকেন পাস্তা', 'hero-premium/hero-pasta-desktop', '90 taka, 2022'],
    ['Special Pasta', 'স্পেশাল পাস্তা', 'real/chicken-pasta-ig', '130 taka, 2023'],
    ['Vegetable Pasta', 'ভেজিটেবল পাস্তা', 'pasta', 'Nazmul-confirmed, no record, no price'],
    ['Chicken Chaap Masala', 'চিকেন চাপ মাসালা', 'hero-premium/hero-chaap-desktop', '100 taka, 2022'],
    ['Luchi', 'লুচি', 'luchi-only-4x5', '10 taka per piece, 2022'],
    ['Chicken Chowmein', 'চিকেন চাওমিন', 'real/chicken-pasta-ig', '100 taka, 2023'],
  ],
};
const list = document.getElementById('menuList');
if (list) {
  const menuImg = document.getElementById('menuImg');
  const menuImgName = document.getElementById('menuImgName');
  const menuImgBn = document.getElementById('menuImgBn');
  function setPhoto(item) {
    const src = `assets/${item[2]}.webp`;
    if (menuImg.getAttribute('src') !== src) {
      menuImg.classList.add('swap');
      setTimeout(() => { menuImg.src = src; menuImg.alt = item[0]; menuImg.classList.remove('swap'); }, reduced ? 0 : 220);
    }
    menuImgName.textContent = item[0];
    menuImgBn.textContent = item[1];
  }
  function renderMenu(cat) {
    list.innerHTML = '';
    MENU[cat].forEach((item, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'menu-item' + (i === 0 ? ' selected' : '');
      btn.style.transitionDelay = (i * 90) + 'ms';
      btn.innerHTML = `<span class="num">0${i + 1}</span><span class="name">${item[0]}</span><span class="bn" lang="bn">${item[1]}</span><span class="price">${item[3]}</span>`;
      btn.title = item[3];
      const pick = () => {
        list.querySelectorAll('.menu-item').forEach(el => el.classList.remove('selected'));
        btn.classList.add('selected');
        setPhoto(item);
      };
      btn.addEventListener('mouseenter', pick);
      btn.addEventListener('click', pick);
      btn.addEventListener('focus', pick);
      li.appendChild(btn);
      list.appendChild(li);
      requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add('in')));
    });
    setPhoto(MENU[cat][0]);
  }
  document.querySelectorAll('.tab').forEach(tab => {
    tab.onclick = () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.cat);
    };
  });
  renderMenu('cha');
}

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.02, rootMargin: '0px 0px 18% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
/* mobile safety: never leave content invisible if observer misses on fast scroll */
setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach(el => {
  const r = el.getBoundingClientRect();
  if (r.top < innerHeight * 1.4) el.classList.add('in');
}), 1600);

/* EN/BN toggle: English default, Bangla translates UI and headings */
const I18N = {
 'Home':'হোম','Menu':'মেনু','Story':'গল্প','Gallery':'গ্যালারি','Visit':'ভিজিট','Pages':'পেজ','Archive':'আর্কাইভ',
 'Cantonment, Cumilla. Tandoori cha in a clay cup.':'ক্যান্টনমেন্ট, কুমিল্লা। মাটির কাপে তান্দুরি চা।',
 'Tandoori cha,':'তান্দুরি চা,','poured from':'ঢালা হয়','a height.':'উঁচু থেকে।',
 'Poured the way Al-Amin vai poured it':'আল-আমিন ভাই যেভাবে ঢালতেন, ঠিক সেভাবে',
 'From 28 January 2022, Senakalyan Market, Cantonment, Cumilla':'28 January 2022 থেকে, সেনাকল্যাণ মার্কেট, ক্যান্টনমেন্ট, কুমিল্লা',
 'Where would you like to start?':'কোথা থেকে শুরু করবেন?','Cha':'চা','Food':'খাবার',
 'See the menu':'মেনু দেখুন','Read the story':'গল্পটা পড়ুন','Opening day':'উদ্বোধনের দিন',
 'Items on the first menu card':'প্রথম মেনু কার্ডের আইটেম','Clay cup':'মাটির কাপ',
 'The photos show cha served in clay cups.':'ছবিগুলোতে মাটির ভাঁড়ে চা দেখা যায়।',
 'Poured from a height':'উঁচু থেকে ঢালা','Seen in the pouring reel of 30 January 2022.':'30 January 2022-এর pouring reel-এ দেখা যায়।',
 '7 items, menu card':'7 আইটেম, মেনু কার্ড','The printed menu card of 2 February 2022 lists seven items.':'2 February 2022-এর ছাপা মেনু কার্ডে সাতটা আইটেম আছে।',
 'Pasta, luchi and chicken chaap from June 2022.':'June 2022 থেকে পাস্তা, লুচি আর চিকেন চাপ।',
 'The cha people':'যে চাগুলোর জন্য','came for.':'লোকে আসতো।',
 'TeaVerse opened on 28 January 2022 with 50% off for two days. The printed menu card lists seven cha and coffee items. Food came later.':'28 January 2022-তে TeaVerse খুলেছিল, দুই দিন 50% ছাড়। ছাপা মেনু কার্ডে সাতটা চা আর কফি। খাবার পরে এসেছে।',
 'On the menu card, 20 taka in 2022.':'মেনু কার্ডে ছিল, 2022-তে 20 টাকা।',
 'On the menu card, 30 taka in 2022.':'মেনু কার্ডে ছিল, 2022-তে 30 টাকা।',
 'On the menu card at 60 taka. No recipe was recorded.':'মেনু কার্ডে 60 টাকা। রেসিপি পাওয়া যায়নি।',
 'Poured from a height, the foam rises on its own.':'উঁচু থেকে ঢাললে ফেনা নিজে নিজেই ওঠে।',
 'Our reel was called':'আমাদের reel-টার নামই ছিল','Cha first,':'চা আগে,','food followed.':'খাবার পরে এসেছে।',
 'The Food Corner opened on 24 June 2022 with pasta, luchi and chicken chaap masala. That post drew the strongest response on the Page.':'24 June 2022-তে Food Corner খুললো, পাস্তা, লুচি আর চিকেন চাপ মাসালা নিয়ে। ওই post-টাই Page-এর সবচেয়ে বেশি সাড়া পাওয়া post।',
 'Tandoori cha cups':'তান্দুরি চা-র কাপ','Chicken pasta':'চিকেন পাস্তা','Food Corner opens':'Food Corner চালু',
 'Chaap and luchi':'চাপ আর লুচি','Chocolate cha':'চকলেট চা','See the full menu':'পুরা মেনু দেখুন',
 'The small shop at':'সেনাকল্যাণ মার্কেটের','Senakalyan Market.':'ছোট্ট দোকানটা।',
 'Expanded Senakalyan Market, behind Zihan Hotel, beside the fruit market. TeaVerse opened there on 28 January 2022.':'সম্প্রসারিত সেনাকল্যাণ মার্কেট, জিহান হোটেলের পেছনে, ফলের বাজারের পাশে। সেখানেই 28 January 2022 TeaVerse খুলেছিল।',
 'The shop closed for Ramadan and reopened after Eid. The last post was on 22 September 2023. This site keeps that archive in order.':'রমজানে দোকান বন্ধ থাকতো, ঈদের পর আবার খুলতো। শেষ post 22 September 2023। এই site-টা সেই archive-টাই গুছিয়ে রাখা।',
 'The Founders':'প্রতিষ্ঠাতারা','Founders':'প্রতিষ্ঠাতারা','Founder':'প্রতিষ্ঠাতা','Founder, tea maker':'প্রতিষ্ঠাতা, চা বানাতেন','Founder at TeaVerse':'TeaVerse-এর প্রতিষ্ঠাতা',
 'The business is now closed. The founders handed TeaVerse to Nazmul, who built its brand. Their memory is kept here with respect.':'ব্যবসাটা এখন বন্ধ। প্রতিষ্ঠাতারা TeaVerse তুলে দিয়েছেন নাজমুলের হাতে, যিনি এর ব্র্যান্ডটা গড়ে দিয়েছিলেন। স্মৃতিটা এখানে সম্মানের সাথে রাখা।',
 'Memory':'স্মৃতির','album.':'অ্যালবাম।','82 real photos kept from Facebook and Instagram. The full set is in the Gallery.':'Facebook আর Instagram থেকে রাখা 82টা আসল ছবি। পুরোটা Gallery-তে।',
 'Find':'খুঁজে পেতে','TeaVerse.':'চাইলে।','TeaVerse was in Cantonment, Cumilla. The full archive is on Facebook and Instagram.':'TeaVerse ছিল ক্যান্টনমেন্ট, কুমিল্লায়। পুরো archive Facebook আর Instagram-এ আছে।',
 'Visit page':'Visit page','Cantonment, Cumilla. The record of 2022 to 2023.':'ক্যান্টনমেন্ট, কুমিল্লা। 2022 থেকে 2023-এর record।',
 'Seven items on the first menu card':'প্রথম মেনু কার্ডে সাতটা আইটেম',
 'TeaVerse is a':'TeaVerse একটি','business.':'ব্যবসা।'
};
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const btn = document.createElement('button');
  btn.className = 'lang-toggle';
  btn.type = 'button';
  nav.appendChild(btn);
  const leaf = () => [...document.querySelectorAll('h1,h2,h3,p,a,span,b,strong,em,li,button,figcaption,time,td,th')].filter(el => !el.children.length);
  function apply(lang) {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    btn.textContent = lang === 'bn' ? 'EN' : 'বাংলা';
    btn.setAttribute('aria-label', lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন');
    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = lang === 'bn' ? (el.dataset.bn || el.dataset.en) : el.dataset.en;
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const t = node.textContent.trim();
      if (!t || node.parentElement.closest('[data-en]')) return;
      if (lang === 'bn' && I18N[t]) { node._en = t; node.textContent = node.textContent.replace(t, I18N[t]); }
      else if (lang === 'en' && node._en) { node.textContent = node.textContent.replace(t, node._en); }
    });
    leaf().forEach(el => {
      if (el.dataset.en) return;
      const t = el.textContent.trim();
      if (!t) return;
      if (lang === 'bn' && I18N[t]) { el.dataset.enText = t; el.textContent = I18N[t]; }
      else if (lang === 'en' && el.dataset.enText) { el.textContent = el.dataset.enText; }
    });
    try { localStorage.setItem('teaverse-lang', lang); } catch (e) {}
    dispatchEvent(new Event('scroll'));
  }
  let saved = 'en';
  try { saved = localStorage.getItem('teaverse-lang') || 'en'; } catch (e) {}
  apply(saved === 'bn' ? 'bn' : 'en');
  btn.onclick = () => apply(document.documentElement.lang === 'bn' ? 'en' : 'bn');
})();
