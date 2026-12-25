// Jazura storefront: Bata Bangladesh style structure/flow, Jazura material only.
const head=`<div class="sitehead" id="sitehead"><nav><a href="index.html"><img src="img/logo-full.webp?v=norainbow1" alt="Jazura"></a><div class="links">
<a href="shop.html?a=Men">Men</a><a href="shop.html?a=Women">Women</a><a href="shop.html?a=Kids">Kids</a><a href="shop.html?sale=1" class="salelink">Sale</a><a href="customize.html">Customize</a><a href="story.html">Stories</a><a href="help.html">Help</a></div>
<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">&#9776;</button>
<button class="iconbtn" onclick="location.href='shop.html'" aria-label="Search">&#128269;</button>
<button class="iconbtn" id="wishbtn" aria-label="Wish list">&#9829;<span class="badge" id="wishcount"></span></button>
<button class="iconbtn" id="cartbtn" aria-label="Cart">&#128722;<span class="badge" id="cartcount"></span></button>
<a class="btn" href="cart.html">Checkout</a></nav>
<div class="drawer" id="drawer"><a href="shop.html?a=Men">Men</a><a href="shop.html?a=Women">Women</a><a href="shop.html?a=Kids">Kids</a><a href="shop.html?sale=1">Sale</a><a href="shop.html">Shop All</a><a href="customize.html">Customize</a><a href="story.html">Stories</a><a href="help.html">Help</a><a href="cart.html">Cart and Checkout</a></div></div>`;
const foot=`<footer class="sitefoot">
<div class="foot-top"><div class="foot-brand"><img src="img/logo-full.webp?v=norainbow1" alt="Jazura"><p class="foot-tag">Old jeans. New steps.</p><p>Jazura is a co-founded venture of <a class="shafol-link" href="https://shafol.dpdns.org">Shafol Ventures</a>, founding partner.</p><p class="foot-care">Customer care on <a href="https://m.me/jazurabd">Messenger</a> and <a href="https://www.facebook.com/jazurabd">Facebook</a>.</p></div>
<div><b>Shop</b><a href="shop.html?a=Men">Men</a><a href="shop.html?a=Women">Women</a><a href="shop.html?a=Kids">Kids</a><a href="shop.html?sale=1">Sale</a><a href="customize.html">Customize</a></div>
<div><b>Categories</b><a href="shop.html?c=Flip-Flops">Flip-Flops</a><a href="shop.html?c=Sandals and Slides">Sandals and Slides</a><a href="shop.html?c=Covered Shoes">Covered Shoes</a><a href="shop.html?c=Kids and Baby">Kids and Baby</a><a href="shop.html?c=Painted and Custom">Painted and Custom</a></div>
<div><b>Help</b><a href="help.html">Help and FAQ</a><a href="cart.html">Cart and Checkout</a><a href="order.html">Order Form</a><a href="story.html">Our Story</a><a href="https://shafol.dpdns.org">Powered by Shafol</a></div></div>
<svg class="foot-stitch" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34 C200 8 380 52 600 30 S1000 10 1200 34"/></svg>
<div class="foot-reveal"><span>Wear</span><span>Your</span><span>Aura</span></div>
<div class="foot-base"><span>JAZURA - WEAR YOUR AURA</span><span>Handmade in Bangladesh</span><a href="index.html">Back to top</a></div>
</footer>
<div class="cartdrawer" id="cartdrawer" hidden><div class="cdhead"><b>Your Cart</b><button onclick="closeCart()" aria-label="Close cart">&times;</button></div><div id="cditems"></div><div class="cdfoot"><p id="cdtotal"></p><a class="btn" href="cart.html" style="display:block;text-align:center">Checkout</a><button class="btn light" style="width:100%;border:1px solid #111;margin-top:10px" onclick="closeCart()">Continue Shopping</button></div></div>
<div class="scrim" id="scrim" hidden onclick="closeCart()"></div>`;
document.body.insertAdjacentHTML('afterbegin',head);
document.body.insertAdjacentHTML('beforeend',foot);
if(document.querySelector('.hero2'))document.body.classList.add('has-hero');
async function products(){let d=await (await fetch('products.json?v=norainbow1')).json();return d.map(enrich)}
function enrich(p){p.img=p.img.split('?')[0]+'?v=norainbow1';if(p.thumb)p.thumb=p.thumb.split('?')[0]+'?v=norainbow1';
  let n=p.name.toLowerCase();
  let kids=p.c=='Kids and Baby'||/kids|mini|tiny|little|sock/.test(n);
  let women=/bloom|floral|kantha|sunset|heart|paint|river|skyline|leaf/.test(n);
  p.audience=kids?['Kids']:(women?['Women','Men']:['Men','Women']);
  let base={'Flip-Flops':1299,'Sandals and Slides':1599,'Covered Shoes':2499,'Kids and Baby':1299,'Painted and Custom':1999}[p.c]||1499;
  p.priceNum=Math.min(2499,base+(p.id%4)*200);
  p.price='Tk '+p.priceNum.toLocaleString('en-IN')+' planned';
  p.sale=p.id%3==0;
  p.colour=/black|midnight/.test(n)?'Black':/white|light/.test(n)?'White':/maroon|sunset/.test(n)?'Maroon':/olive|leaf/.test(n)?'Olive':/grey|clean fray/.test(n)?'Grey':/patchwork|two.tone|story/.test(n)?'Patchwork':'Blue';
  return p;
}
function wish(){try{return JSON.parse(localStorage.jzWish||'[]')}catch(e){return[]}}
function cart(){try{return JSON.parse(localStorage.jzCart||'[]')}catch(e){return[]}}
function saveCart(c){localStorage.jzCart=JSON.stringify(c);badges();renderCartDrawer()}
function badges(){
  let cc=document.getElementById('cartcount'),wc=document.getElementById('wishcount');
  let n=cart().reduce((s,i)=>s+i.qty,0);
  if(cc){cc.textContent=n;cc.style.display=n?'flex':'none'}
  if(wc){wc.textContent=wish().length;wc.style.display=wish().length?'flex':'none'}
}
function card(p){
  let on=wish().includes(p.id)?' on':'';
  let sizes=['36','37','38','39','40','41','42','43','44'].map(s=>`<button onclick="quickAdd(${p.id},'${s}')">${s}</button>`).join('');
  return `<div class="card">
  ${p.sale?'<span class="salebadge">Tk 100 off with old jeans</span>':''}
  <button class="heart${on}" aria-label="Add to Wish List" onclick="toggleWish(${p.id},this)">&#9829;</button>
  <a href="product.html?id=${p.id}"><img loading="lazy" decoding="async" width="800" height="600" src="${p.thumb||p.img}" alt="${p.name}"></a>
  <div class="quickadd"><span>Quick add &middot; select size</span><div class="qasizes">${sizes}</div></div>
  <p class="brandline">JAZURA</p>
  <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
  <p>${p.c} &middot; ${p.audience.join(' / ')} &middot; Made to order</p>
  <p class="price">${p.price}</p><button class="qabtn" onclick="this.closest('.card').classList.toggle('qa')">Quick add</button></div>`;
}
function toggleWish(id,el){let w=wish();w=w.includes(id)?w.filter(x=>x!=id):[...w,id];localStorage.jzWish=JSON.stringify(w);if(el)el.classList.toggle('on');badges()}
function quickAdd(id,size){let c=cart(),f=c.find(i=>i.id==id&&i.size==size);if(f)f.qty++;else c.push({id,size,qty:1});saveCart(c);openCart()}
function openCart(){document.getElementById('cartdrawer').hidden=false;document.getElementById('scrim').hidden=false;renderCartDrawer()}
function closeCart(){document.getElementById('cartdrawer').hidden=true;document.getElementById('scrim').hidden=true}
async function renderCartDrawer(){
  let box=document.getElementById('cditems');if(!box)return;
  let c=cart();
  if(!c.length){box.innerHTML='<p style="padding:20px;color:#666">Your cart is empty. Quick add a size from any design.</p>';document.getElementById('cdtotal').textContent='';return}
  let d=await products();let total=0;
  box.innerHTML=c.map((i,x)=>{let p=d[i.id];total+=p.priceNum*i.qty;
    return `<div class="cditem"><img loading="lazy" decoding="async" width="168" height="126" src="${p.img}" alt=""><div><b>${p.name}</b><p>Size ${i.size} &middot; Qty ${i.qty}</p><p class="price">Tk ${(p.priceNum*i.qty).toLocaleString('en-IN')} planned</p></div><button onclick="removeCart(${x})" aria-label="Remove">&times;</button></div>`}).join('');
  document.getElementById('cdtotal').innerHTML='<b>Planned total: Tk '+total.toLocaleString('en-IN')+'</b><br><span style="color:#666">Final price confirmed before making. Tk 100 off when you give clean old jeans.</span>';
}
function removeCart(x){let c=cart();c.splice(x,1);saveCart(c)}
document.getElementById('cartbtn').onclick=openCart;
document.getElementById('wishbtn').onclick=()=>location.href='shop.html?wish=1';
let burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
burger.onclick=()=>{let open=drawer.classList.toggle('open');burger.setAttribute('aria-expanded',open)};
badges();
document.body.insertAdjacentHTML('beforeend','<a class="msgfloat" href="https://m.me/jazurabd" aria-label="Message Jazura on Messenger">Messenger</a><div class="lightbox" id="lb" hidden><img alt="Jazura gallery image"></div>');
document.querySelectorAll('.gallery img').forEach(i=>{i.style.cursor='zoom-in';i.onclick=()=>{let lb=document.getElementById('lb');lb.querySelector('img').src=i.src;lb.hidden=false}});
document.getElementById('lb').onclick=e=>e.currentTarget.hidden=true;
document.querySelectorAll('.prose p').forEach(p=>{let b=p.querySelector('b');if(b&&p.innerHTML.includes('<br>')){let d=document.createElement('details');d.className='faq';d.innerHTML='<summary>'+b.textContent+'</summary><p>'+p.innerHTML.split('<br>').slice(1).join('<br>')+'</p>';p.replaceWith(d)}});
let ld=document.createElement('script');ld.type='application/ld+json';
ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'Jazura',slogan:'Wear Your Aura',url:'https://jazura.vercel.app',sameAs:['https://www.facebook.com/jazurabd']});
document.head.append(ld);
document.body.insertAdjacentHTML('beforeend','<nav class="bottomnav"><a href="index.html"><span>&#8962;</span>Home</a><a href="shop.html"><span>&#128722;</span>Shop</a><a href="customize.html"><span>&#9998;</span>Customize</a><a href="https://m.me/jazurabd"><span>&#9993;</span>Messenger</a></nav>');
let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});
document.querySelectorAll('section,.band,.sitefoot').forEach(s=>{s.classList.add('reveal');io.observe(s)});

/* Stitch line draws with scroll */
(()=>{let s=document.querySelector('.stitchstrip');if(!s)return;let tick=false;let upd=()=>{let r=s.getBoundingClientRect();let p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.72)));s.style.setProperty('--draw',p.toFixed(3));if(p>.18)s.classList.add('in');tick=false};addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd()})();

/* Hero carousel crossfade */
(()=>{let slides=[...document.querySelectorAll('.heroslide')],dots=[...document.querySelectorAll('.herodot')];if(slides.length<2)return;let i=0;let go=n=>{slides[i].classList.remove('on');dots[i]&&dots[i].classList.remove('on');i=n%slides.length;slides[i].classList.add('on');dots[i]&&dots[i].classList.add('on')};dots.forEach((d,n)=>d.onclick=()=>go(n));if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!document.hidden)go(i+1)},4500)})();
