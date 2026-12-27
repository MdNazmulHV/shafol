// One set of real links runs along the opening arc, the orbit and the flat track.
const hero=document.querySelector('.hero')
const stage=hero.querySelector('.stage')
const reel=hero.querySelector('.reel')
const wall=reel.querySelector('.demo-wall')
const cards=[...wall.children]
const count=cards.length
const copy=hero.querySelector('.hero-copy')
const heading=reel.querySelector('.gallery-heading')
const hint=reel.querySelector('.reel-hint')
const controls=reel.querySelector('.reel-controls')
const play=controls.querySelector('[data-play]')
const reduced=matchMedia('(prefers-reduced-motion: reduce), (max-height:560px)')
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,p)=>a+(b-a)*p
const wrap=x=>x-count*Math.floor(x/count+.5)
let dims,frame=0,offset=0,drag,coast=0,paused=false,hover=false,last=0,flat=false,visible=true
let preventClick=false,goTo=null
const started=performance.now()

// A projective transform fits a link exactly to four points. The browser also
// uses that geometry for touch, focus, context menus and opening a new tab.
function project(card,[a,b,c,d],w,h){
  const dx=b.x-c.x,dy=b.y-c.y,ex=d.x-c.x,ey=d.y-c.y
  const ax=a.x-b.x+c.x-d.x,ay=a.y-b.y+c.y-d.y
  const det=dx*ey-ex*dy
  if(Math.abs(det)<1){card.style.opacity=0;card.style.pointerEvents='none';return}
  const g=(ax*ey-ex*ay)/det,k=(dx*ay-ax*dy)/det
  if(Math.min(1+g,1+k,1+g+k)<.08){card.style.opacity=0;card.style.pointerEvents='none';return}
  const mat=[(b.x*(1+g)-a.x)/w,(b.y*(1+g)-a.y)/w,0,g/w,
    (d.x*(1+k)-a.x)/h,(d.y*(1+k)-a.y)/h,0,k/h,0,0,1,0,a.x,a.y,0,1]
  card.style.transform='matrix3d('+mat.join(',')+')'
}
function measure(){
  const w=stage.clientWidth,h=stage.clientHeight
  const phone=w<761
  const width=cards[0].offsetWidth,height=cards[0].offsetHeight
  const end=hero.offsetHeight-h
  const title=copy.querySelector('h1')
  const center=copy.offsetTop+title.offsetTop+title.offsetHeight/2
  copy.style.transformOrigin='50% '+(center-copy.offsetTop)+'px'
  const header=heading.offsetHeight|| (phone?88:80)
  const rowY=reduced.matches?8:Math.max(header+32,(h-height-120+header)*.39)
  controls.style.top=(rowY+height+84)+'px'
  heading.style.top=(rowY-header-26)+'px'
  dims={w,h,width,height,phone,end,center,rowY,step:width+(phone?14:24),base:copy.offsetTop+copy.offsetHeight}
  request()
}
function request(){
  if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(render)
}
function render(now){
  frame=0
  const {w,h,phone,width,height,end,center,rowY,step,base}=dims
  const dt=Math.min(48,now-last||16)
  last=now
  const p=reduced.matches?1:clamp(scrollY/end)
  const open=ease(p/.26),land=ease((p-.71)/.28)
  const turn=2*Math.PI*ease((p-.12)/.66)
  const bank=-.23*Math.sin(turn)
  const intro=reduced.matches?0:1-ease((now-started)/850)
  const showing=p>=.99
  const focus=wall.matches(':has(:focus-visible)')
  const running=showing&&!paused&&!hover&&!focus&&!reduced.matches&&!drag&&goTo===null
  if(goTo!==null){
    offset+=wrap(goTo-offset)*(reduced.matches?1:1-Math.exp(-dt/62))
    if(Math.abs(wrap(goTo-offset))<.002){offset=goTo;goTo=null}
  }else if(Math.abs(coast)>.00003){
    offset+=coast*dt
    coast*=Math.exp(-dt/148)
  }else if(running)offset+=dt/12000
  if(!drag)offset=wrap(offset)
  if(!flat||!showing){
    const retreat=ease(p/.205),exit=ease((p-.54)/.18)
    copy.classList.toggle('in-flight',p>0&&!reduced.matches)
    copy.style.transform=reduced.matches?'':`translateY(${(h*.475-center)*retreat}px) scale(${1-.52*retreat-.26*exit}) rotate(${bank*.77}rad)`
    copy.style.opacity=reduced.matches?1:1-exit
    copy.style.setProperty('--detail',reduced.matches?1:1-ease(p/.105))
    copy.classList.toggle('receded',!reduced.matches&&p>.1)
    reel.style.setProperty('--label',ease((p-.92)/.07))
    heading.style.opacity=ease((p-.82)/.15)
    controls.hidden=!showing
    heading.hidden=p<.8
    reel.classList.toggle('landed',showing)
    flat=showing
  }
  // Front half of the ribbon at rest. The outer cards return behind the title.
  const cover=phone?Math.min(w*.72,414):Math.min(w*.315,h*.51)
  const top=base+Math.max(phone?32:26,(h-base-cover/1.6)*.36)
  if(!showing||!hint.hidden){
    const hintTop=top+cover/1.6+15
    hint.hidden=p>.09||hintTop+30+(phone?66:0)>h
    if(!hint.hidden){
      hint.style.top=hintTop+'px'
      hint.style.opacity=(1-ease(p/.09))*(1-intro)
    }
  }
  const radius=Math.min(w*(phone?.51:.448),h*.89)
  const depth=Math.min(h*.296,w*(phone?.57:.28))
  const cardH=Math.min(h*.21,w*(phone?.31:.19))
  const cs=Math.cos(bank),sn=Math.sin(bank)
  const xs=[0,cover*.5,phone?w*.97:w*.395,phone?w*1.26:w*.493,w*.6,w*.72]
  const ys=phone?[0,0,-.18,-.36,-.48,-.58]:[0,0,-.20,-.62,-1.04,-1.33]
  const scales=[1,1,.80,.49,.35,.26]
  for(let i=0;i<count;i++){
    const card=cards[i],slot=wrap(i+offset)
    if(land===1){
      card.style.pointerEvents=''
      card.style.transform=`translate3d(${(w-width)*.5+slot*step}px,${rowY}px,0)`
      card.style.opacity=1
      card.style.zIndex='1'
      continue
    }
    const angle=turn+slot*Math.PI*2/count
    const near=Math.cos(angle)
    const visibleEnd=1-ease((Math.abs(slot)-3.92)/.57)
    const front=near>.18?1:-1
    const initial=1-ease((Math.abs(slot)-(phone?1.1:2.1))/(phone?.65:.82))
    card.style.zIndex=String(Math.round(50+mix(-Math.abs(slot)*9,near*30,open)))
    const faded=mix(mix(initial,1,ease((open-.54)/.46)),visibleEnd,land)
    card.style.opacity=faded
    card.style.pointerEvents=faded<.06?'none':''
    if(!faded)continue
    const quad=[]
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
      const side=u-.5,t=slot+side*.975
      const distance=Math.abs(t),sign=Math.sign(t)
      const seg=Math.min(4,Math.floor(distance+.5))
      const fraction=seg?distance-seg+.5:distance*2
      const sample=arr=>mix(arr[seg],arr[seg+1],fraction)
      const size=cover/1.6
      const edge=sample(scales)
      const x=w/2+sign*sample(xs)*(1+(v-.5)*.085*Math.min(1,distance))
      const y=top+size*(sample(ys)+(v-.5)*edge+.5)+intro*size*.42
      const phi=angle+side*front*6.09/count
      const z=Math.cos(phi),lens=1-.18*z
      const rx=radius*Math.sin(phi)*(1+.09*(v-.5))/lens
      const ry=(depth*(z-.18)+cardH*(v-.5))/lens
      const ringX=w*.5+rx*cs-ry*sn,ringY=h*.475+ry*cs+rx*sn
      quad.push({x:mix(mix(x,ringX,open),w*.5+slot*step+side*width,land),
        y:mix(mix(y,ringY,open),rowY+height*v,land)})
    }
    project(card,quad,width,height)
  }
  if(running||intro>0||Math.abs(coast)>.00003||goTo!==null)request()
}

function choose(delta){
  coast=0
  goTo=Math.round(goTo??offset)+delta
  request()
}
function pause(value){
  paused=value
  play.textContent=value?'Play':'Pause'
  request()
}
controls.querySelectorAll('[data-step]').forEach(el=>el.addEventListener('click',()=>choose(-Number(el.dataset.step))))
play.addEventListener('click',()=>pause(!paused))
wall.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  coast=0;goTo=null;preventClick=false
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,start:offset,speed:0}
})
wall.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x
  if(!preventClick){
    if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
    preventClick=true
    wall.setPointerCapture(e.pointerId)
    wall.classList.add('dragging')
  }
  const next=drag.start+dx/dims.step
  drag.speed=(next-offset)/Math.max(12,e.timeStamp-drag.time)
  drag.time=e.timeStamp
  offset=next
  request()
})
function release(e){
  if(!drag||drag.id!==e.pointerId)return
  if(preventClick&&e.type==='pointerup'&&!reduced.matches&&e.timeStamp-drag.time<75)
    coast=Math.max(-.006,Math.min(.006,drag.speed))
  drag=null
  wall.classList.remove('dragging')
  request()
}
addEventListener('pointerup',release)
addEventListener('pointercancel',release)
wall.addEventListener('click',e=>{if(e.detail&&preventClick)e.preventDefault()},true)
wall.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.ctrlKey)return
  e.preventDefault()
  offset-=e.deltaX/dims.step
  coast=0;goTo=null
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
  coast=0;goTo=null
  offset=-cards.indexOf(e.target)
  if(!reduced.matches)scrollTo({top:dims.end,behavior:'instant'})
  request()
})
wall.addEventListener('focusout',request)
wall.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  cards[(cards.indexOf(e.target)+(e.key==='ArrowRight'?1:-1)+count)%count].focus({preventScroll:true})
})
copy.addEventListener('focusin',e=>{
  if(e.target.matches(':focus-visible')&&!reduced.matches)scrollTo({top:0,behavior:'instant'})
})
function setup(){
  reel.classList.add('enhanced')
  hero.classList.add('interactive')
  play.hidden=reduced.matches
  flat=false
  measure()
}
setup()
new IntersectionObserver(([item])=>{visible=item.isIntersecting;request()}).observe(stage)
const observer=new ResizeObserver(measure)
observer.observe(stage)
observer.observe(copy)
observer.observe(cards[0])
addEventListener('resize',measure)
addEventListener('scroll',request,{passive:true})
addEventListener('pageshow',measure)
document.addEventListener('visibilitychange',request)
reduced.addEventListener('change',setup)
