// One set of real links moves from the opening fan to an orbit and a row.
const hero=document.querySelector('.hero')
const stage=hero.querySelector('.stage')
const reel=hero.querySelector('.reel')
const wall=reel.querySelector('.demo-wall')
const cards=[...wall.children],count=cards.length
const copy=hero.querySelector('.hero-copy')
const art=hero.querySelector('.orbit-art')
const mark=art.querySelector('.orbit-mark')
const nameplate=mark.querySelector('span')
const dot=art.querySelector('.orbit-dot')
const stop=copy.querySelector('.stop')
const thread=art.querySelector('.orbit-thread')
const heading=reel.querySelector('.gallery-heading')
const picker=heading.querySelector('[data-picker]')
const play=heading.querySelector('[data-play]')
const hint=reel.querySelector('.reel-hint')
const detail=document.querySelector('.spotlight .show')
const screens=detail.querySelector('.devices')
const [desktop,phone]=screens.querySelectorAll('img')
const showAction=detail.querySelector('.find-action')
const reduced=matchMedia('(prefers-reduced-motion: reduce), (max-height:560px)')
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,t)=>a+(b-a)*t
const wrap=x=>x-count*Math.floor(x/count+.5)
const index=x=>(Math.round(x)%count+count)%count
let selected=Math.max(0,cards.findIndex(a=>'view-'+a.dataset.project===detail.id))
let revision=0,still=false
let box,frame=0,previous=0,progress=0,position=selected,target=null,drag,wheelTimer
let userPause=false,hover=false,focused=false,visible=true,moved=false,chosen=false
let phaseOrigin=null,flat=false,velocity=0,curtain=-1
const started=performance.now()

// The images always open at the top of the homepage. A visitor can reveal one
// decision, using the same feature in the phone and desktop captures.
const pins=[desktop,phone].map(img=>{
  const mask=document.createElement('span'),pin=document.createElement('span')
  mask.className='glass'
  pin.className='pin'
  pin.setAttribute('aria-hidden','true')
  img.replaceWith(mask)
  mask.append(img,pin)
  return pin
})
function highlight(on){
  const data=cards[selected].dataset
  const enabled=!portrait.hidden&&data.label&&detail.id==='view-'+data.project
  showAction.hidden=!enabled
  if(!enabled)on=false
  screens.classList.toggle('inspecting',on)
  showAction.setAttribute('aria-pressed',String(on))
  showAction.querySelector('span').textContent=on?'Show full homepage':'Find “'+data.label+'”'
  if(detail.id!=='view-'+data.project)return
  detail.querySelector('.story-detail').textContent=on?data.insight:data.story
  if(on)for(const [i,pin] of pins.entries()){
    const [x,y,w,h]=(i?data.phone:data.desktop).split(',').map(Number)
    const pad=Math.min(1.3,(100-w)/2)
    Object.assign(pin.style,{left:(x-w/2-pad)+'%',top:(y-h/2-1)+'%',width:(w+2*pad)+'%',height:(h+2)+'%'})
  }
}
showAction.addEventListener('click',()=>{
  const on=!screens.classList.contains('inspecting')
  highlight(on)
  const top=screens.getBoundingClientRect().top
  if(on&&top<0)screens.scrollIntoView({block:'start',behavior:still?'instant':'smooth'})
})
function indicate(){
  picker.value=cards[selected].dataset.project
  for(const [i,card] of cards.entries()){
    if(i===selected)card.setAttribute('aria-current','true')
    else card.removeAttribute('aria-current')
  }
}
const portrait=phone.closest('.screen')

// If even one detail is missing, show the same site's homepage on its own.
function homepage(card){
  desktop.src=card.querySelector('img').getAttribute('src')
  desktop.alt=card.querySelector('span').firstChild.textContent+' homepage'
  portrait.hidden=true
  highlight(false)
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
    portrait.hidden=false
  }else homepage(card)
  detail.id='view-'+project
  detail.querySelector('h2').textContent=short
  detail.querySelector('.kind').textContent=card.querySelector('small').textContent
  detail.querySelector('.story-detail').textContent=story
  detail.querySelector('.device-link').setAttribute('aria-label','Open '+name+' in a new tab')
  detail.querySelector('.device-link').href=card.href
  detail.removeAttribute('aria-busy')
  highlight(false)
  request()
}
indicate()
highlight(false)

function request(layoutChanged=false){
  if(!frame&&(visible||layoutChanged===true)&&!document.hidden)frame=requestAnimationFrame(render)
}
function pause(on){
  userPause=on
  play.classList.toggle('paused',on)
  play.title=on?'Play gallery':'Pause gallery'
  play.setAttribute('aria-label',play.title)
  request()
}
function measure(){
  const w=stage.clientWidth
  const mast=copy.offsetTop
  const bottom=w<=840?62:0
  const base=mast+copy.offsetHeight
  // With long translations, large text or an unusually short screen, let the
  // content grow. Look at the real copy, independent of any motion transform.
  const tooTall=base+bottom+114>innerHeight
  const mode=reduced.matches||tooTall
  if(mode!==still){
    still=mode
    hero.classList.toggle('still',still)
    play.hidden=still
    if(still)screens.getAnimations({subtree:true}).forEach(a=>a.cancel())
    flat=false
  }
  const h=stage.clientHeight,phone=w<=840&&w/h<.95
  const width=cards[0].offsetWidth,height=cards[0].offsetHeight
  const title=copy.querySelector('h1')
  const center=mast+title.offsetTop+title.offsetHeight/2
  const usable=h-bottom
  const step=width+(phone?17:26)
  const end=Math.max(1,hero.offsetHeight-h)
  const head=heading.offsetHeight
  const gap=phone?24:38
  const space=usable-head-gap-height-86
  const margin=Math.max(16,space*.38)
  const rowY=still?9:margin+head+gap
  const peek=still?0:Math.max(0,Math.min(h*.29,h-rowY-height-93-Math.max(18,margin*.6)))
  const room=usable-base
  const coverHeight=Math.max(70,room-(room<210?50:phone?105:80))
  const cover=Math.min(w*(phone?.682:.29),h*.53,coverHeight*1.6)
  const top=base+Math.max(22,(room-cover/1.6-35)*(phone?.62:.43))
  const rise=Math.min(cover*.385,top-base+.045*cover)
  const span=Math.min(w,usable*1.71)
  const cy=usable*(phone?.453:.438)
  const slots=Math.min(count,9)
  const dotX=stop.offsetLeft+stop.parentElement.offsetLeft+stop.offsetWidth*.62-w/2
  const dotY=mast+stop.parentElement.offsetTop+stop.offsetTop+stop.offsetHeight*.68-center
  hero.style.setProperty('--peek',peek+'px')
  const dest=desktop.getBoundingClientRect()
  const endX=dest.left+dest.width/2-w/2
  const endY=dest.top+scrollY-end+dest.height/2
  const handoff=Math.max(1,Math.min(h*.72,endY-usable*.39))
  box={w,h,width,height,phone,step,end,center,rowY,cover,top,rise,span,cy,slots,usable,dotX,dotY,endX,endY,endWidth:dest.width,handoff}
  copy.style.transformOrigin='50% '+(center-mast)+'px'
  heading.style.top=margin+'px'
  art.style.top=cy+'px'
  const hintTop=top+cover/1.6+16
  hint.style.top=hintTop+'px'
  hint.hidden=still||hintTop+24>usable
  request(true)
}

// Short dwells when a project reaches the front. Leave the scroll position
// entirely to the browser so touch, keys and reversing all work the same way.
function turns(p){
  const x=clamp((p-.125)/.755),ramp=.11
  const distance=x<ramp?x*x/(2*ramp):x>1-ramp?1-ramp-(1-x)**2/(2*ramp):x-ramp/2
  const travel=count*distance/(1-ramp)
  return travel-.069*Math.sin(2*Math.PI*travel)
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
  pause(true)
}

// Nine points on a continuous curve. The front is broad and readable, and
// the side screens turn inwards. Interpolate through the same points on drag.
const widePath=[
  [0,.778,.313,0,0],[.281,.68,.24,-11,23],[.408,.448,.219,1,49],[.321,.234,.212,11,28],[.116,.154,.208,4,10]
]
const tallPath=[
  [0,.758,.556,0,0],[.298,.604,.353,-14,27],[.338,.44,.31,2,38],[.293,.269,.316,14,25],[.147,.16,.28,5,8]
]
function orbit(path,s){
  const at=Math.floor(s),f=s-at
  const value=(n,k)=>{
    const i=((n+4)%9+9)%9-4
    return path[Math.abs(i)][k]*(i<0&&(k===0||k>=3)?-1:1)
  }
  const point=[]
  for(let k=0;k<5;k++){
    const a=value(at-1,k),b=value(at,k),c=value(at+1,k),d=value(at+2,k)
    point.push(b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a))))
  }
  return point
}
function place(p,intro,join){
  const {w,phone,width,height,rowY,cover,top,rise,step,span,usable,slots,endX,endY,endWidth}=box
  const open=ease((p-.064)/.174),land=ease((p-.775)/.204)
  const spin=phase(p)
  const wings=w>=1024&&w/box.h>=1.2
  const centerY=top+cover/3.2+intro*cover*.12
  const front=index(position+spin)
  if(mark.dataset.front!==String(front)){
    nameplate.textContent=cards[front].dataset.short
    mark.dataset.front=String(front)
  }
  const flight=mix(clamp(join/.84),ease(join/.84),.54)
  const reach=(w+width)/2/step
  const offset=Math.max(-reach,Math.min(reach,wrap(selected-position)))*(1-ease(join/.54))
  for(let i=0;i<count;i++){
    const a=cards[i],s=wrap(i-position-spin),d=Math.abs(s)
    const start=wings?1-ease((d-4)/.5):phone?
      Math.max(ease((d-2)/.7),1-ease((d-(rise<cover*.24?1:2))/.8)):1-ease((d-2)/.8)
    const ring=slots===count?1:1-ease((d-slots/2+.26)/.26)
    const beyond=d*step-(w+width)/2
    const row=land===1?Number(beyond<16):1-ease(beyond/width)
    // Keep the near screens opaque throughout the unfurl.
    let opacity=mix(mix(start,ring,start===0?ease((open-.1)/.54):open),row,land)
    let x=s*step,y=rowY+height/2,size=width,rot=0,yaw=0,z=1
    if(join>0){
      if(i===selected){
        x=mix(offset*step,endX,flight)
        y=mix(y,endY,flight)
        size=mix(width,endWidth,flight)
        opacity=1-ease((join-.8)/.08)
        z=48
      }else{
        x+=Math.sign(s)*ease(join/.6)*width*.7
        opacity*=1-ease(join/.47)
      }
    }
    if(opacity<.001){
      if(a.style.opacity!=='0'){a.style.opacity='0';a.style.pointerEvents='none'}
      continue
    }
    a.style.opacity=opacity>.999?'1':opacity.toFixed(3)
    a.style.pointerEvents=opacity<.32?'none':''
    if(land<1){
      const [ox,oy,scale,angle,side]=orbit(phone?tallPath:widePath,s*9/slots)
      const bend=Math.min(1.535,d*.362+.13*Math.sin(d*.77))
      let startX=cover*(.977*Math.min(1,d)+.79*Math.max(0,d-1))
      let startY=centerY-cover*(.051*d+.03*d*d)
      if(wings){
        startX=w*.416*Math.sin(bend)
        startY=centerY-Math.min(w*.237,usable*.405)*(1-Math.cos(d*.404))
      }else if(phone){
        // Bring the back screens in from beyond the edges, clear of the headline.
        startX=w*(.464*Math.sin(Math.min(d,1.35)*1.16)+.234*Math.max(0,d-2))
        startY=mix(centerY-rise*(.32*d+.09*d*d),usable*(.28-.11*(d-3)),ease(d-2))
      }
      const startSize=wings?Math.min(cover,w*.26)*Math.max(.48,1-.141*d):cover*Math.max(.39,1-(phone?.24:.18)*d)
      x=mix(mix(Math.sign(s)*startX,ox*span,open),x,land)
      y=mix(mix(startY,oy*usable,open),y,land)
      size=mix(mix(startSize,scale*span,open),width,land)
      rot=mix(-s*(wings?3.3:phone?7:4+1.6*d),angle,open)*(1-land)
      yaw=mix(s*(wings?6:5),side,open)*(1-land)
      z=Math.round(mix(36-d*6,10+oy*40,open))
    }
    a.style.zIndex=String(z)
    const move='translate3d('+((w-width)/2+x)+'px,'+(y-height/2)+'px,0)'
    a.style.transform=land===1&&join===0?move:move+' scale('+size/width+') perspective('+width*2.7+'px) rotate('+rot+'deg) rotateY('+yaw+'deg)'
  }
}

function render(time){
  frame=0
  const elapsed=time-previous
  const dt=elapsed>50?16.67:Math.max(1,elapsed)
  previous=time
  const raw=still?1:clamp(window.scrollY/box.end)
  const change=raw-progress
  // Dampen discrete wheel steps without intercepting the native page scroll.
  if(drag||focused||still||window.scrollY>box.end||Math.abs(change)<.00008){
    progress=raw
    velocity=0
  }else{
    const rate=.037,decay=Math.exp(-rate*dt)
    const slope=velocity-rate*change
    const step=change+(slope*dt-change)*decay
    velocity=(velocity-rate*slope*dt)*decay
    progress=step*change>0&&Math.abs(step)>=Math.abs(change)?raw:clamp(progress+step)
    if(progress===raw)velocity=0
  }
  const p=progress
  const landed=p>=.994
  const join=still?0:clamp((window.scrollY-box.end)/box.handoff)
  const intro=still?0:1-ease((time-started)/820)
  if(target!==null){
    const delta=wrap(target-position)
    if(still||Math.abs(delta)<.002){position=wrap(target);target=null}
    else position=wrap(position+delta*(1-Math.exp(-dt/62)))
  }
  const auto=landed&&!join&&!userPause&&!hover&&!focused&&!still&&!drag&&target===null
  if(auto){
    position=wrap(position-dt/14000)
    // Follow the foreground until the visitor makes an explicit choice.
    if(!chosen&&index(position)!==selected)present(index(position))
  }
  if(!flat||!landed){
    const retreat=ease((p-.048)/.096),exit=ease((p-.126)/.024)
    const reveal=ease((p-.144)/.039)*(1-ease((p-.778)/.084))
    const touch=p>0&&!still
    const detailAlpha=1-ease((p-.063)/.038)
    copy.classList.toggle('receded',touch&&detailAlpha<.82)
    const lift=(box.cy-box.center)*retreat
    const shrink=1-.72*retreat
    copy.style.transform=touch?'translateY('+lift+'px) scale('+shrink+')':''
    copy.style.opacity=still?1:1-exit
    copy.style.setProperty('--detail',still?1:detailAlpha)
    const travel=ease((p-.112)/.053)
    const depart=ease((p-.106)/.02)
    stop.style.opacity=still?1:1-depart
    dot.style.opacity=depart*(1-ease((p-.149)/.023))
    if(travel>0&&travel<1){
      const x=box.dotX*shrink*(1-travel)
      const y=(box.center+lift-box.cy+box.dotY*shrink)*(1-travel)+Math.sin(Math.PI*travel)*box.h*.066
      dot.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+(.72+travel*1.4)+')'
    }
    mark.style.transform='translate(-50%,-50%) scale('+(.76+.24*reveal)+')'
    mark.style.opacity=reveal
    thread.style.opacity=(.66+.34*reveal)*(1-ease((p-.765)/.157))
    thread.style.transform='translate3d('+(-4*Math.sin(2*Math.PI*p))+'%,'+(.33*(1-retreat)*100)+'%,0) rotate('+(-7*Math.sin(2*Math.PI*p))+'deg)'
    hint.style.opacity=(1-ease(p/.059))*(1-intro)
    reel.classList.toggle('landed',landed)
    flat=landed
  }
  if(join!==curtain){
    curtain=join
    hero.classList.toggle('joining',join>0&&join<1)
    stage.style.setProperty('--curtain',1.22*ease(join/.85))
  }
  reel.style.setProperty('--label',ease((p-.895)/.085)*(1-ease(join/.17)))
  heading.style.opacity=ease((p-.829)/.11)*(1-ease(join/.36))
  detail.style.setProperty('--frame',still?1:ease((join-.69)/.125))
  detail.style.setProperty('--phone',still?1:ease((join-.72)/.28))
  place(p,intro,join)
  if(auto||intro>0||progress!==raw||target!==null)request()
}

function choose(value){
  chosen=true
  target=wrap(Math.round(value))
  pause(true)
  present(index(target))
  request()
}
function showRow(){
  if(still)return
  scrollTo({top:box.end,behavior:'instant'})
  progress=1
  velocity=0
  flat=false
  request(true)
}
heading.querySelector('.preview-tools').hidden=false
heading.querySelector('.instructions').hidden=false
heading.addEventListener('focusin',e=>{
  if(e.target.matches(':focus-visible')&&(!flat||scrollY>box.end+6))showRow()
})
picker.addEventListener('change',()=>{
  const i=cards.findIndex(card=>card.dataset.project===picker.value)
  if(i<0)return
  phaseOrigin=null
  choose(i)
})
play.addEventListener('click',()=>pause(!userPause))
heading.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true})
heading.addEventListener('pointerleave',()=>{hover=false;request()})
function visitRow(){
  if(location.hash==='#work'&&!still)showRow()
}
addEventListener('hashchange',visitRow)
document.querySelectorAll('a[href="#work"]').forEach(a=>a.addEventListener('click',()=>requestAnimationFrame(visitRow)))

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
    const speed=!still&&e.type==='pointerup'&&e.timeStamp-drag.time<75?drag.speed:0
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
  if(card){takeOver();choose(cards.indexOf(card))}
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
  chosen=true
  focused=true
  target=null
  position=cards.indexOf(e.target)
  showRow()
  present(position)
  request()
})
wall.addEventListener('focusout',()=>{focused=false;request()})
wall.addEventListener('keydown',e=>{
  if(e.key===' '){
    e.preventDefault()
    if(!e.repeat)pause(!userPause)
    return
  }
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  cards[index(cards.indexOf(e.target)+(e.key==='ArrowRight'?1:-1))].focus({preventScroll:true})
})
copy.addEventListener('focusin',e=>{
  if(e.target.matches(':focus-visible')&&!still){
    scrollTo({top:0,behavior:'instant'})
    progress=0
    velocity=0
    request(true)
  }
})
function setup(){
  reel.classList.add('enhanced')
  hero.classList.add('interactive')
  hero.style.setProperty('--length',(205+Math.max(0,count-9)*11)+'svh')
  flat=false
  measure()
}
setup()
visitRow()
new IntersectionObserver(([item])=>{
  visible=item.isIntersecting
  // A hash jump can leave the stage in a single frame. Finish the handoff too.
  request(true)
}).observe(stage)
const observer=new ResizeObserver(measure)
for(const el of [stage,copy,cards[0],heading,screens,detail])observer.observe(el)
addEventListener('resize',measure)
addEventListener('scroll',request,{passive:true})
addEventListener('pageshow',measure)
document.addEventListener('visibilitychange',request)
reduced.addEventListener('change',()=>{
  setup()
  const focused=document.activeElement
  if(focused.matches(':focus-visible'))requestAnimationFrame(()=>focused.scrollIntoView({block:'nearest',behavior:'instant'}))
})

// Only the three published website fees are split here. Domain and hosting
// stay outside the calculation, just as in the written terms.
const packageList=document.querySelector('.price-sheet')
const split=document.querySelector('.payment-split')
function paymentFor(input){
  const half=(Number(input.dataset.fee)/2).toLocaleString('en-US',{minimumFractionDigits:2})
  split.querySelector('strong').textContent='Tk '+half+' each'
  split.querySelector('span').textContent=input.value+' in two payments'
}
for(const input of packageList.querySelectorAll('input'))input.hidden=false
paymentFor(packageList.querySelector(':checked'))
split.hidden=false
packageList.addEventListener('change',e=>{
  paymentFor(e.target)
  split.classList.toggle('turned')
})

// Keep the three answers and any personalised invitation in the current page only.
const story=document.querySelector('.customer-story')
const steps=[...story.querySelectorAll('.story-step')]
const choices=[...story.querySelectorAll('[data-check]')]
const result=story.querySelector('.check-result')
const answers=new Map()
const invitation=document.querySelector('.invite')
const invitationText=invitation.querySelector('p')
const topics={
  launch:'starting your business',domains:'choosing a domain',profit:'order costs',
  'pricing-tool':'setting your price',invoice:'quotes and invoices','test-order':'taking orders'
}
function suggest(topic){
  invitationText.textContent=topic?'Let’s talk about '+topic+'. We’ll confirm a time with you.':'Request a meeting. We’ll confirm a time with you.'
}
const tools=document.querySelector('.toolkit')
for(const event of ['click','input'])tools.addEventListener(event,e=>{
  const id=e.target.closest('.practice,#test-order')?'test-order':
    e.target.closest('[data-use-price]')&&tools.querySelector('#profit:not([hidden])')?'profit':
    e.target.closest('.tool')?.id||e.target.closest('.tool-index a')?.hash.slice(1)
  const path=e.target.closest('[data-path]')
  if(id||path)suggest(topics[id||(path.dataset.path==='grow'?'profit':'launch')])
})
function onTopic(){
  const topic=topics[location.hash.slice(1)]
  if(topic)suggest(topic)
}
addEventListener('hashchange',onTopic)
onTopic()
function showCheck(index,focus=true){
  result.hidden=index!==-1
  steps.forEach((step,i)=>{
    step.hidden=index!==i
    choices[i].setAttribute('aria-current',i===index?'step':'false')
    const value=answers.get(i)
    choices[i].dataset.state=value||''
    choices[i].querySelector('small').textContent=value==='no'?'Not yet':value?'Yes':''
    for(const b of step.querySelectorAll('[data-answer]'))
      b.setAttribute('aria-pressed',String(value===b.dataset.answer))
  })
  if(index===-1){
    const gaps=steps.filter((_,i)=>answers.get(i)==='no')
    const list=result.querySelector('div')
    result.querySelector('h3').textContent=gaps.length?'What to fix first':'Ready for a test order'
    const first=gaps[0]||steps[2]
    suggest(['getting found','showing your prices','taking orders'][steps.indexOf(first)])
    const action=first.querySelector('.fix').cloneNode(true)
    if(!gaps.length)action.querySelector('p').textContent='Ask a friend to try one complete order. Check the item, quantity and full price before you reply.'
    list.replaceChildren(action)
    if(gaps.length>1){
      const rest=document.createElement('details'),label=document.createElement('summary')
      label.textContent=gaps.length>2?'Two more things to check':'One more thing to check'
      rest.append(label,...gaps.slice(1).map(step=>step.querySelector('.fix').cloneNode(true)))
      list.append(rest)
    }
  }
  if(focus){
    const panel=steps[index]||result
    panel.querySelector('h3').focus({preventScroll:true})
    const top=story.getBoundingClientRect().top
    const bottom=panel.getBoundingClientRect().bottom
    const available=innerHeight-(innerWidth<=840?76:24)
    if(top<0||bottom>available)
      scrollBy({top:Math.max(top-28,bottom-available),behavior:'instant'})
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
const quantity=story.querySelector('.quantity')
const [minus,plus]=quantity.querySelectorAll('button')
const message=story.querySelector('.message-preview')
let units=1
function exampleOrder(n){
  units=n
  quantity.querySelector('output').value=n
  minus.disabled=n===1
  plus.disabled=n===9
  const total='Tk '+(n*1000).toLocaleString('en-US')
  story.querySelector('.sample-total b').textContent=total
  message.firstChild.textContent='I’d like '+(n===1?'one blue vase':n+' blue vases')+' for '
  message.querySelector('b').textContent=total
  document.querySelector('.practice blockquote').textContent='“'+message.textContent+'”'
}
quantity.hidden=false
minus.onclick=()=>exampleOrder(units-1)
plus.onclick=()=>exampleOrder(units+1)
result.querySelector('button').onclick=()=>{answers.clear();exampleOrder(1);showCheck(0)}
showCheck(0,false)
story.classList.add('ready')

// Keep secondary destinations available while putting frequent actions first.
const mobileMenu=document.querySelector('.menu')
mobileMenu.addEventListener('click',e=>{
  if(e.target.closest('a'))mobileMenu.open=false
})
const compact=matchMedia('(max-width:840px)')
function footerGroups(){
  for(const group of document.querySelectorAll('.footer-group')){
    group.open=!compact.matches
    group.querySelector('summary').tabIndex=compact.matches?0:-1
  }
}
footerGroups()
compact.addEventListener('change',footerGroups)
const dock=[...document.querySelectorAll('.dock a')]
const regions=[hero,document.querySelector('.spotlight'),tools,document.querySelector('#packages')]
let dockFrame=0,activeRegion=-1
function updateDock(){
  dockFrame=0
  const middle=innerHeight*.48
  let view=regions.findIndex(region=>{
    const rect=region.getBoundingClientRect()
    return rect.top<=middle&&rect.bottom>middle
  })
  if(view===0&&(still?heading.getBoundingClientRect().top<=middle:scrollY>=box.end*.18))view=1
  if(activeRegion===view)return
  activeRegion=view
  for(const [i,a] of dock.entries()){
    if(i===view)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
function scheduleDock(){
  if(compact.matches&&!dockFrame)dockFrame=requestAnimationFrame(updateDock)
}
addEventListener('scroll',scheduleDock,{passive:true})
addEventListener('resize',scheduleDock)
scheduleDock()
const close=document.querySelector('.closing')
const arrival=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  close.classList.add('arrival')
  arrival.disconnect()
},{threshold:.18})
arrival.observe(close)
