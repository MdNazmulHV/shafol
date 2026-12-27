// One moving set of links. Only a visitor's deliberate selection changes the devices.
const hero=document.querySelector('.hero')
const stage=hero.querySelector('.stage')
const reel=hero.querySelector('.reel')
const wall=reel.querySelector('.demo-wall')
const cards=[...wall.children],count=cards.length
const copy=hero.querySelector('.hero-copy')
const art=hero.querySelector('.orbit-art')
const mark=art.querySelector('.orbit-mark')
const dot=art.querySelector('.orbit-dot')
const stop=copy.querySelector('.stop')
const thread=art.querySelector('.orbit-thread')
const heading=reel.querySelector('.gallery-heading')
const hint=reel.querySelector('.reel-hint')
const detail=document.querySelector('.spotlight .show')
const screens=detail.querySelector('.devices')
const [desktop,phone]=screens.querySelectorAll('img')
const reduced=matchMedia('(prefers-reduced-motion: reduce), (max-height:560px)')
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,t)=>a+(b-a)*t
const wrap=x=>x-count*Math.floor(x/count+.5)
const index=x=>(Math.round(x)%count+count)%count
let selected=Math.max(0,cards.findIndex(a=>'view-'+a.dataset.project===detail.id))
let revision=0

function indicate(){
  for(const [i,card] of cards.entries()){
    if(i===selected)card.setAttribute('aria-current','true')
    else card.removeAttribute('aria-current')
  }
}

// If even one detail is missing, show the same site's homepage on its own.
function homepage(card){
  desktop.src=card.querySelector('img').getAttribute('src')
  desktop.alt=card.querySelector('span').firstChild.textContent+' homepage'
  phone.parentElement.hidden=true
  phone.removeAttribute('src')
}
function missing(image){
  const card=cards[selected]
  if(detail.id==='view-'+card.dataset.project&&image.getAttribute('src')?.startsWith('/media/'+card.dataset.detail))
    homepage(card)
}
for(const image of [desktop,phone]){
  image.addEventListener('error',()=>missing(image))
  if(image.complete&&!image.naturalWidth)missing(image)
}

// Decode both images before committing the pair. Never mix two different projects.
async function present(i){
  if(i===selected&&detail.id==='view-'+cards[i].dataset.project&&!detail.hasAttribute('aria-busy'))return
  const token=++revision
  selected=i
  indicate()
  const card=cards[i],{project,story,short,detail:stem}=card.dataset
  const name=card.querySelector('span').firstChild.textContent
  const buffers=['','-phone'].map(suffix=>{
    const image=new Image()
    if(stem)image.src='/media/'+stem+suffix+'.webp'
    return image
  })
  detail.setAttribute('aria-busy','true')
  let paired=!!stem
  if(paired)try{await Promise.all(buffers.map(image=>image.decode()))}catch{paired=false}
  if(token!==revision)return
  if(paired){
    desktop.src=buffers[0].getAttribute('src')
    desktop.alt=name+' on a laptop'
    phone.src=buffers[1].getAttribute('src')
    phone.alt=name+' on a phone'
    phone.parentElement.hidden=false
  }else homepage(card)
  detail.id='view-'+project
  detail.querySelector('h2').textContent=short
  detail.querySelector('.kind').textContent=card.querySelector('small').textContent
  detail.querySelector('.story-detail').textContent=story
  detail.querySelector('.device-link').setAttribute('aria-label','Open '+name+' in a new tab')
  detail.querySelector('.device-link').href=card.href
  detail.removeAttribute('aria-busy')
  if(!reduced.matches&&screens.animate){
    for(const [j,screen] of screens.querySelectorAll('.screen').entries()){
      screen.getAnimations().forEach(a=>a.cancel())
      screen.animate([{opacity:.38,transform:'translateY('+(j?20:10)+'px)'},{opacity:1,transform:'none'}],
        {duration:360,delay:j*55,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'})
    }
  }
}
indicate()

let box,frame=0,previous=0,progress=0,position=selected,target=null,drag,wheelTimer
let userPause=false,hover=false,focused=false,visible=true,moved=false,resumeAt=0
let phaseOrigin=null,flat=false,velocity=0
const started=performance.now()
function request(layoutChanged=false){
  if(!frame&&(visible||layoutChanged===true)&&!document.hidden)frame=requestAnimationFrame(render)
}

function measure(){
  const w=stage.clientWidth,h=stage.clientHeight,phone=w<761&&w/h<.91
  const width=cards[0].offsetWidth,height=cards[0].offsetHeight
  const title=copy.querySelector('h1')
  const center=copy.offsetTop+title.offsetTop+title.offsetHeight/2
  const base=copy.offsetTop+copy.offsetHeight
  const bottom=w<=840?62:0
  const usable=h-bottom
  const step=width+(phone?16:26)
  const end=Math.max(1,hero.offsetHeight-h)
  const head=heading.offsetHeight
  const gap=phone?25:40
  const space=usable-head-gap-height-84
  const rowY=reduced.matches?10:Math.max(18,space*.33)+head+gap
  const peek=Math.max(0,Math.min(h*.36,h-rowY-height-112))
  const room=usable-base
  const coverHeight=Math.min(room-40,Math.max(phone?113:134,room-77))
  const cover=Math.min(w*(phone?.73:.308),h*.54,Math.max(80,coverHeight)*1.6)
  const top=base+Math.max(phone?26:24,(usable-base-cover/1.6-34)*.42)
  const span=Math.min(w,usable*1.74)
  const cy=usable*.49
  const slots=Math.min(count,9)
  const dotX=stop.offsetLeft+stop.parentElement.offsetLeft+stop.offsetWidth*.62-w/2
  const dotY=copy.offsetTop+stop.parentElement.offsetTop+stop.offsetTop+stop.offsetHeight*.68-center
  box={w,h,width,height,phone,step,end,center,rowY,cover,top,span,cy,slots,usable,dotX,dotY}
  copy.style.transformOrigin='50% '+(center-copy.offsetTop)+'px'
  heading.style.top=(rowY-head-gap)+'px'
  hero.style.setProperty('--peek',(reduced.matches?0:peek)+'px')
  art.style.top=cy+'px'
  const hintTop=top+cover/1.6+16
  hint.style.top=hintTop+'px'
  hint.hidden=reduced.matches||hintTop+26>usable
  request(true)
}

// At the ends of a full turn the order is identical. If the user drags halfway
// through, make that point the new front, easing back onto the path at both ends.
// A short ease at either end keeps the middle at a predictable speed.
function turns(p){
  const x=clamp((p-.195)/.59),ramp=.19
  const distance=x<ramp?x*x/(2*ramp):x>1-ramp?1-ramp-(1-x)**2/(2*ramp):x-ramp/2
  return count*distance/(1-ramp)
}
function phase(p){
  if(!phaseOrigin)return turns(p)
  const {at,value}=phaseOrigin
  const strength=p<at?ease(p/at):ease((1-p)/(1-at))
  return turns(p)-value*strength
}
function takeOver(){
  if(progress>0&&progress<1){
    position=wrap(position+phase(progress))
    phaseOrigin={at:progress,value:wrap(turns(progress))}
  }
  target=null
  clearTimeout(wheelTimer)
  resumeAt=Infinity
}

// Cards keep their aspect ratio, including at the two sides of the ellipse.
// Their screen centres, widths and inclinations are interpolated separately.
function place(p,intro){
  const {w,phone,width,height,rowY,cover,top,step,span,cy,usable,slots}=box
  const open=ease((p-.018)/.219),land=ease((p-.766)/.222)
  const spin=phase(p),tilt=Math.sin(p*2*Math.PI)*open*(1-land)
  const radius=phone?w*.337:span*.401
  const depth=phone?Math.min(usable*.36,w*.75):Math.min(usable*.316,span*.34)
  const wings=w>=1024&&w/box.h>=1.24
  const centerY=top+cover/3.2+intro*cover*.16
  for(let i=0;i<count;i++){
    const a=cards[i],s=wrap(i-position-spin),d=Math.abs(s)
    const start=wings?1-ease((d-4)/.5):1-ease((d-(phone?1:2))/.83)
    const ring=slots===count?1:1-ease((d-slots/2+.31)/.31)
    const beyond=d*step-(w+width)/2
    const row=land===1?Number(beyond<16):1-ease(beyond/width)
    const flight=mix(start,ring,start===0?ease((open-.37)/.63):open)
    const opacity=mix(flight,row,row===0?ease(land*1.85):land)
    if(opacity<.001){
      if(a.style.opacity!=='0'){a.style.opacity='0';a.style.pointerEvents='none'}
      continue
    }
    a.style.opacity=opacity>.999?'1':opacity.toFixed(3)
    a.style.pointerEvents=opacity<.12?'none':''
    let x=s*step,y=rowY+height/2,size=width,rot=0,skew=0,z=1
    if(land<1){
      const arc=s*2*Math.PI/slots
      const angle=phone?arc+.095*Math.sin(2*arc):arc+.20*Math.sin(arc)-.064*Math.sin(2*arc)
      const near=Math.cos(angle),side=Math.sin(angle)
      // Let the last two pairs climb the margins beside the headline.
      const bend=Math.min(1.61,d*.414+.16*Math.sin(d*.78))
      const startX=Math.sign(s)*(wings?w*.421*Math.sin(bend):cover*(.953*Math.min(1,d)+.797*Math.max(0,d-1)))
      const startY=wings?centerY-Math.min(w*.218,usable*.37)*(1-Math.cos(d*.414)):centerY-cover*(.049*d+.036*d*d)
      const startSize=wings?Math.min(cover,w*.248)*Math.max(.49,1-.145*d):cover*Math.max(.4,1-.18*d)
      const rx=radius*side*(1+.045*near)
      const ry=depth*near+rx*.048*tilt
      const scale=phone?Math.min(w,usable*.65)*(.255+.014*near**12):span*(.137+.046*near+.072*near*near)
      x=mix(mix(startX,rx,open),x,land)
      y=mix(mix(startY,cy+ry,open),y,land)
      size=mix(mix(startSize,scale,open),width,land)
      rot=mix(-s*(wings?3.6:4.6+1.65*d),-16*Math.sin(angle*2)+3*tilt,open)*(1-land)
      skew=mix(-s*2.2,-side*near*10,open)*(1-land)
      z=Math.round(mix(32-d*5,32+near*15,open))
    }
    a.style.zIndex=String(z)
    const move=`translate3d(${(w-width)/2+x}px,${y-height/2}px,0)`
    a.style.transform=land===1?move:move+` rotate(${rot}deg) skewX(${skew}deg) scale(${size/width})`
  }
}

function render(time){
  frame=0
  const elapsed=time-previous
  const dt=elapsed>50?16.67:Math.max(1,elapsed)
  previous=time
  const raw=reduced.matches?1:clamp(window.scrollY/box.end)
  const change=raw-progress
  // Critically damp wheel steps without changing native page scrolling.
  // Integrate in elapsed time so the same gesture works at 60 and 120 Hz.
  if(drag||focused||reduced.matches||window.scrollY>box.end+box.h*.25||Math.abs(change)<.00008){
    progress=raw
    velocity=0
  }else{
    const rate=.035, decay=Math.exp(-rate*dt)
    const slope=velocity-rate*change
    const step=change+(slope*dt-change)*decay
    velocity=(velocity-rate*slope*dt)*decay
    progress=step*change>0&&Math.abs(step)>=Math.abs(change)?raw:clamp(progress+step)
    if(progress===raw)velocity=0
  }
  const p=progress
  const landed=p>=.995
  const intro=reduced.matches?0:1-ease((time-started)/860)
  if(target!==null){
    const delta=wrap(target-position)
    if(reduced.matches||Math.abs(delta)<.002){position=wrap(target);target=null}
    else position=wrap(position+delta*(1-Math.exp(-dt/52)))
  }
  const auto=landed&&!userPause&&!hover&&!focused&&!reduced.matches&&!drag&&target===null
  if(auto&&time>resumeAt)position=wrap(position-dt/12000)
  if(!flat||!landed){
    const retreat=ease(p/.208),exit=ease((p-.11)/.064)
    const reveal=ease((p-.144)/.056)*(1-ease((p-.791)/.09))
    const touch=p>0&&!reduced.matches
    copy.classList.toggle('receded',touch&&p>.095)
    const lift=(box.cy-box.center)*retreat-(1-ease((p-.18)/.055))*retreat*box.h*.095
    const shrink=1-.71*retreat
    copy.style.transform=touch?`translateY(${lift}px) scale(${shrink})`:''
    copy.style.opacity=reduced.matches?1:1-exit
    copy.style.setProperty('--detail',reduced.matches?1:1-ease(p/.10))
    // Carry the headline's full stop down to the centre of the curve.
    const travel=ease((p-.101)/.074)
    const depart=ease((p-.10)/.013)
    stop.style.opacity=reduced.matches?1:1-depart
    dot.style.opacity=depart*(1-ease((p-.155)/.029))
    if(travel>0&&travel<1){
      const x=box.dotX*shrink*(1-travel)
      const y=(box.center+lift-box.cy+box.dotY*shrink)*(1-travel)+Math.sin(Math.PI*travel)*box.h*.066
      dot.style.transform=`translate3d(${x}px,${y}px,0) scale(${.72+travel*1.4})`
    }
    mark.style.transform=`translate(-50%,-50%) scale(${.68+.32*reveal})`
    mark.style.opacity=reveal
    thread.style.opacity=(.52+.48*reveal)*(1-ease((p-.765)/.157))
    thread.style.transform=`translate3d(${-4*Math.sin(2*Math.PI*p)}%,${.31*(1-retreat)*100}%,0) rotate(${-7*Math.sin(2*Math.PI*p)}deg)`
    hint.style.opacity=(1-ease(p/.085))*(1-intro)
    reel.style.setProperty('--label',ease((p-.91)/.077))
    heading.style.opacity=ease((p-.826)/.093)
    heading.inert=p<.90
    reel.classList.toggle('landed',landed)
    flat=landed
  }
  place(p,intro)
  if(auto||intro>0||progress!==raw||target!==null)request()
}

function choose(value){
  target=wrap(Math.round(value))
  resumeAt=performance.now()+3500
  present(index(target))
  request()
}
wall.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  moved=false
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,speed:0}
})
wall.addEventListener('pointermove',e=>{
  if(e.pointerId!==drag?.id)return
  const dx=e.clientX-drag.x
  if(!moved){
    if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
    takeOver()
    moved=true
    wall.setPointerCapture(e.pointerId)
    wall.classList.add('dragging')
  }
  const unit=flat?box.step:box.cover*.94
  const delta=-dx/unit
  position=wrap(position+delta)
  drag.speed=delta/Math.max(12,e.timeStamp-drag.time)
  drag.time=e.timeStamp
  drag.x=e.clientX
  request()
})
function release(e){
  if(e.pointerId!==drag?.id)return
  if(moved){
    const speed=!reduced.matches&&e.type==='pointerup'&&e.timeStamp-drag.time<75?drag.speed:0
    choose(position+Math.max(-.8,Math.min(.8,speed*88)))
  }
  drag=null
  wall.classList.remove('dragging')
  request()
}
addEventListener('pointerup',release)
addEventListener('pointercancel',release)
wall.addEventListener('click',e=>{
  if(e.detail&&moved){e.preventDefault();return}
  const card=e.target.closest('a')
  if(card)choose(cards.indexOf(card))
},true)
wall.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.ctrlKey)return
  e.preventDefault()
  takeOver()
  position=wrap(position+e.deltaX*(e.deltaMode===1?17:1)/box.step)
  wheelTimer=setTimeout(()=>choose(position),115)
  request()
},{passive:false})
wall.addEventListener('pointerover',e=>{
  if(e.pointerType==='mouse'&&e.target.closest('a'))hover=true
})
wall.addEventListener('pointerout',e=>{
  if(!e.relatedTarget?.closest?.('.demo-wall a')){hover=false;request()}
})
wall.addEventListener('focusin',e=>{
  if(!e.target.matches(':focus-visible'))return
  focused=true
  target=null
  position=cards.indexOf(e.target)
  if(!reduced.matches)scrollTo({top:box.end,behavior:'instant'})
  present(position)
  request()
})
wall.addEventListener('focusout',()=>{focused=false;request()})
wall.addEventListener('keydown',e=>{
  if(e.key===' '){
    e.preventDefault()
    if(!e.repeat)userPause=!userPause
    return
  }
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  cards[index(cards.indexOf(e.target)+(e.key==='ArrowRight'?1:-1))].focus({preventScroll:true})
})
copy.addEventListener('focusin',e=>{
  if(e.target.matches(':focus-visible')&&!reduced.matches)scrollTo({top:0,behavior:'instant'})
})
function setup(){
  reel.classList.add('enhanced')
  hero.classList.add('interactive')
  if(reduced.matches)screens.getAnimations({subtree:true}).forEach(a=>a.cancel())
  hero.style.setProperty('--length',(160+Math.max(0,count-9)*11)+'svh')
  flat=false
  measure()
}
setup()
new IntersectionObserver(([item])=>{visible=item.isIntersecting;request()}).observe(stage)
const observer=new ResizeObserver(measure)
for(const el of [stage,copy,cards[0],heading])observer.observe(el)
addEventListener('resize',measure)
addEventListener('scroll',request,{passive:true})
addEventListener('pageshow',measure)
document.addEventListener('visibilitychange',request)
reduced.addEventListener('change',()=>{
  setup()
  const focused=document.activeElement
  if(focused.matches(':focus-visible'))requestAnimationFrame(()=>focused.scrollIntoView({block:'nearest',behavior:'instant'}))
})

// Keep the check private to this page. Every recommendation is also available without JS.
const story=document.querySelector('.customer-story')
const steps=[...story.querySelectorAll('.story-step')]
const choices=[...story.querySelectorAll('[data-check]')]
const result=story.querySelector('.check-result')
const answers=new Map()
function showCheck(index,focus=true){
  result.hidden=index!==-1
  steps.forEach((step,i)=>{
    step.hidden=index!==i
    choices[i].setAttribute('aria-current',i===index?'step':'false')
    choices[i].dataset.state=answers.get(i)||''
    for(const b of step.querySelectorAll('[data-answer]'))
      b.setAttribute('aria-pressed',String(answers.get(i)===b.dataset.answer))
  })
  if(index===-1){
    const gaps=steps.filter((_,i)=>answers.get(i)==='no')
    result.querySelector('h3').textContent=gaps.length?'What to fix first':'All three steps are clear'
    const list=result.querySelector('div')
    list.replaceChildren(...gaps.map(step=>step.querySelector('.fix').cloneNode(true)))
    if(!gaps.length){
      list.textContent='Try a complete order with a friend. Check what you keep after delivery and fees. '
      const link=document.createElement('a')
      link.href='#profit'
      link.className='link'
      link.textContent='Check order profit'
      list.append(link)
    }
  }
  if(focus){
    const panel=steps[index]||result
    panel.querySelector('h3').focus({preventScroll:true})
    if(story.getBoundingClientRect().top<0||panel.getBoundingClientRect().bottom>innerHeight-65)
      story.scrollIntoView({block:'start'})
  }
}
story.querySelector('nav').hidden=false
steps.forEach((step,i)=>{
  choices[i].onclick=()=>showCheck(i)
  step.querySelector('.answers').hidden=false
  step.querySelector('.answers').onclick=e=>{
    if(!e.target.dataset.answer)return
    answers.set(i,e.target.dataset.answer)
    showCheck(steps.findIndex((_,n)=>!answers.has(n)))
  }
})
result.querySelector('button').onclick=()=>{answers.clear();showCheck(0)}
showCheck(0,false)
story.classList.add('ready')

const arrivals=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.intersectionRatio>=.28){
    entry.target.classList.add('arrival')
    arrivals.unobserve(entry.target)
  }
},{threshold:.28})
for(const section of document.querySelectorAll('.closing,.spotlight,.shop-story,.story-step'))arrivals.observe(section)
