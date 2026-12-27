const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const panels=all('.tool')
const links=all('.tool-index nav a')
const money=new Intl.NumberFormat('en-BD',{style:'currency',currency:'BDT',currencyDisplay:'code'})
const bdt=n=>money.format(Math.abs(n)<.005?0:n)
const round=n=>Math.round((n+Number.EPSILON)*100)/100
const line=(tag,text,root)=>{
  const el=document.createElement(tag)
  el.textContent=text
  root.append(el)
  return el
}
const guides=all('.guide-list details')
const browse=$('[data-browse]')
let featured=guides[0]
function feature(guide,expanded=false){
  featured=guide
  for(const item of guides){
    item.hidden=!expanded&&item!==guide
    item.open=item===guide
  }
  browse.hidden=false
  browse.setAttribute('aria-expanded',String(expanded))
  browse.textContent=expanded?'Show current guide':'Browse all guides'
}
browse.addEventListener('click',()=>{
  const expanded=browse.getAttribute('aria-expanded')==='false'
  feature(featured,expanded)
  if(expanded&&innerWidth<=900)$('#guide-list').scrollIntoView({block:'nearest'})
})
function select(id,focus=false){
  const tool=panels.find(t=>t.id===id)
  if(!tool)return
  for(const panel of panels)panel.hidden=panel!==tool
  for(const a of links){
    if(a.hash==='#'+id)a.setAttribute('aria-current','true')
    else a.removeAttribute('aria-current')
  }
  feature($('#guide-'+id))
  if(focus){
    tool.querySelector('h3').focus({preventScroll:true})
    const rect=tool.getBoundingClientRect()
    if(rect.top<0||rect.top>innerHeight*.48)tool.scrollIntoView({block:'start'})
  }
}
function route(){
  const id=location.hash.slice(1)
  if(id==='test-order'){
    stage(false)
    $('.practice').open=true
    const task=$('#test-order')
    task.focus({preventScroll:true})
    task.scrollIntoView({block:'center'})
    return
  }
  const guide=guides.find(g=>g.id===id)
  if(guide){
    feature(guide)
    guide.scrollIntoView({block:'start'})
    guide.querySelector('summary').focus({preventScroll:true})
  }else select(id,true)
}
function stage(grow){
  for(const b of all('[data-path]'))b.setAttribute('aria-pressed',String((b.dataset.path==='grow')===grow))
  const help=$('.tool-help')
  help.href=grow?'/business-consulting':'/start-a-business'
  help.textContent=grow?'Find out why orders stall':'Get help starting out'
  select(grow?'profit':'launch')
}
function openTool(id){
  history.pushState(null,'','#'+id)
  select(id,true)
}
for(const b of all('[data-path]'))b.addEventListener('click',()=>{
  stage(b.dataset.path==='grow')
  history.replaceState(null,'','#'+$('.tool:not([hidden])').id)
})
for(const a of links)a.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  openTool(a.hash.slice(1))
})
addEventListener('hashchange',route)
document.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return
  const href=e.target.closest('a')?.getAttribute('href')
  if(href!==location.hash||!href?.startsWith('#'))return
  if(href==='#test-order'||href.startsWith('#guide-')||panels.some(t=>'#'+t.id===href)){
    e.preventDefault()
    route()
  }
})
for(const form of all('.tool form'))form.addEventListener('submit',e=>e.preventDefault())

const launch=$('#launch form')
function buildTasks(){
  const service=launch.elements.offer.selectedIndex===1
  const tasks=[
    ['Identify your first customer','/start-a-business','Define your audience'],
    [service?'Prepare a work sample':'Take a product photo','#guide-ai','Plan your product page'],
    ['Price your offer','#pricing-tool','Calculate a price'],
    [['Explain how to order','Pick a domain name','Post your opening hours'][launch.elements.channel.selectedIndex],['/services#digital','#domains','/services#address'][launch.elements.channel.selectedIndex],['Connect your channels','Check a domain','Set up your listing'][launch.elements.channel.selectedIndex]],
    ['Test the order and reply path','#test-order','Practise an order']
  ]
  const list=launch.querySelector('.tasks')
  list.replaceChildren()
  tasks.forEach(([text,url,action],i)=>{
    const label=document.createElement('label')
    const input=document.createElement('input')
    input.type='checkbox'
    if(i===4)input.id='test-order'
    input.dataset.url=url
    input.dataset.action=action
    input.checked=completed.has(text)
    input.addEventListener('change',()=>{
      if(input.checked)completed.add(text)
      else completed.delete(text)
      progress()
    })
    label.append(input,text)
    list.append(label)
  })
  progress()
}
const completed=new Set()
function progress(){
  const left=all('.tasks input:not(:checked)')
  $('#launch output').textContent=(5-left.length)+' of 5'
  $('#launch .task-ring circle:last-child').style.strokeDashoffset=left.length
  $('.hub-next strong').textContent=left.length?left[0].parentElement.textContent:'Ready for your first sale'
  const a=$('.hub-next a')
  a.textContent=left.length?left[0].dataset.action:'Plan your website'
  a.href=left.length?left[0].dataset.url:'/tools'
}
launch.addEventListener('change',e=>{if(e.target.matches('select'))buildTasks()})
buildTasks()

const domain=$('#domains form')
const {brand,extension,full}=domain.elements
const copy=domain.querySelector('[data-copy]')
function checkName(){
  let label=brand.value.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/\/$/,'').normalize('NFC')
  const options=[...extension.options].map(o=>o.value).sort((a,b)=>b.length-a.length)
  const suffix=options.find(ext=>label.endsWith(ext))
  if(suffix){
    extension.value=suffix
    label=label.slice(0,-suffix.length)
    if(document.activeElement!==brand)brand.value=label
  }
  const local=extension.selectedIndex>1
  const bangla=extension.value==='.বাংলা'
  const destination=local?'BTCL':'ICANN'
  const script=bangla?'Bangla letters for .বাংলা':'English letters for '+extension.value
  $('#domain-hint').textContent='Use '+script+'.'
  let problem=''
  if(label){
    if(bangla&&/[a-z]/i.test(label)||!bangla&&/[\u0980-\u09ff]/.test(label))problem='Use '+script+'.'
    else if(label.startsWith('-')||label.endsWith('-'))problem='Keep hyphens between letters or digits.'
    else if(!(bangla?/^[\u0980-\u09ff][\u0980-\u09ff0-9-]*$/u:/^[a-z0-9-]+$/).test(label))problem='Use one name without spaces, slashes or dots.'
    else try{
      if(new URL('https://'+label+'.com').hostname.split('.')[0].length>63)problem='Shorten the name. Each part can use up to 63 encoded characters.'
    }catch{problem='Check the spelling and use '+script+'.'}
  }
  brand.setAttribute('aria-invalid',String(!!problem))
  full.value=label&&!problem?label+extension.value:''
  copy.disabled=!full.value
  domain.querySelector('output').textContent=problem||'Copy your name and paste it on '+destination+'.'
  all('.portals a').forEach((a,i)=>a.className=(local?i===1:i===0)?'button':'link')
}
domain.addEventListener('input',checkName)
brand.addEventListener('blur',checkName)
copy.addEventListener('click',async()=>{
  try{
    await navigator.clipboard.writeText(full.value)
    domain.querySelector('output').textContent='Copied. Paste it on the lookup page.'
  }catch{
    full.select()
    domain.querySelector('output').textContent='Select Copy on your device.'
  }
})
checkName()

let hintNumber=0
function fieldError(input,message){
  let hint=input.parentElement.querySelector('.field-error')
  if(!message&&!hint)return
  if(!hint){
    hint=line('small','',input.parentElement)
    hint.className='field-error'
    hint.id='tool-hint-'+(++hintNumber)
    input.setAttribute('aria-describedby',hint.id)
  }
  input.setAttribute('aria-invalid',String(!!message))
  hint.textContent=message
  hint.hidden=!message
}
function numberError(input){
  const v=input.validity
  const label=input.parentElement.firstChild.textContent
  if(v.valid)return ''
  if(v.badInput||v.valueMissing)return 'Enter a number for '+label+'.'
  if(v.rangeOverflow||v.rangeUnderflow)return label+' must be between '+input.min+' and '+input.max+'.'
  return label+(input.step==='1'?' must be a whole number.':' allows up to two decimal places.')
}
function calculate(id,render){
  const form=$('#'+id+' form')
  const update=event=>{
    const output=form.querySelector('output')
    output.replaceChildren()
    const inputs=[...form.querySelectorAll('input[type=number]')]
    for(const input of inputs){
      if(input===event?.target||input.hasAttribute('aria-invalid'))fieldError(input,numberError(input))
    }
    const invalid=inputs.find(input=>!input.validity.valid)
    if(invalid)output.textContent=numberError(invalid)
    else render(output,key=>Number(form.elements[key].value))
    const example=form.querySelector('.tool-example')
    if(example)example.textContent=inputs.every(i=>i.value===i.defaultValue)?'Blue vase example · Tk 1,000 including delivery':'Your figures · All amounts in Tk'
  }
  form.addEventListener('input',update)
  update()
  return update
}
function result(out,label,sum){
  const row=line('span',label,out)
  line('strong',bdt(sum),row)
}
const sale=value=>Math.ceil(Math.round(value('cost')*100)*10000/(10000-Math.round(value('margin')*100)))/100
function split(out,price,cost){
  if(!price&&!cost)return
  const rest=price-cost
  const bar=line('div','',out)
  bar.className='cost-split'
  bar.style.setProperty('--cost',100*cost/Math.max(cost,price)+'%')
  line('b','Cost '+bdt(cost),bar)
  const percent=price?100*rest/price:0
  line('b',rest<0?'Loss':price?(cost>0&&percent>99.9900001?'>99.99':Number(percent.toFixed(2)))+'% left':'No sale',bar)
}
calculate('pricing-tool',(out,value)=>{
  const price=sale(value)
  result(out,'Selling price',price)
  result(out,'Gross profit',price-value('cost'))
  split(out,price,value('cost'))
})
const profitUpdate=calculate('profit',(out,value)=>{
  const cost=value('pack')+value('delivery')
  result(out,'Delivered',value('price')-cost-value('payment')-value('purchase'))
  result(out,'Returned',-cost-value('back'))
  split(out,value('price'),cost+value('payment')+value('purchase'))
})
const transfer=$('.transfer')
const fields=$('#profit form').elements
let previousPrice
$('[data-use-price]').addEventListener('click',()=>{
  const f=$('#pricing-tool form')
  if(!f.reportValidity())return
  const amount=sale(k=>Number(f.elements[k].value))
  if(fields.price.value!==String(amount)||fields.purchase.value!==f.elements.cost.value){
    previousPrice=[fields.price.value,fields.purchase.value]
    fields.price.value=amount
    fields.purchase.value=f.elements.cost.value
    transfer.hidden=false
  }
  profitUpdate()
  openTool('profit')
})
$('[data-undo]').addEventListener('click',()=>{
  if(!previousPrice)return
  ;[fields.price.value,fields.purchase.value]=previousPrice
  transfer.hidden=true
  profitUpdate()
  fields.price.focus()
})
$('#profit form').addEventListener('input',e=>{
  if(e.target===fields.price||e.target===fields.purchase)transfer.hidden=true
})

const bill=$('#invoice form')
const issue=bill.elements.issued
const date=new Date()
issue.defaultValue=new Date(date-date.getTimezoneOffset()*60000).toISOString().slice(0,10)
const lines=$('.lines')
const template=lines.firstElementChild.cloneNode(true)
function rows(){
  return all('.bill-line').map(row=>{
    const [item,qty,rate]=row.querySelectorAll('input')
    return [item.value.trim(),qty.value,bdt(Number(rate.value)),round(Number(qty.value)*Number(rate.value))]
  })
}
const total=items=>items.reduce((sum,row)=>sum+Math.round(row[3]*100),0)/100
const updateBill=calculate('invoice',out=>result(out,'Total',total(rows())))
function lineCount(){
  const buttons=all('[data-remove]')
  for(const b of buttons)b.disabled=buttons.length===1
  $('[data-add]').disabled=buttons.length>=30
  updateBill()
}
lineCount()
$('[data-add]').addEventListener('click',()=>{
  const row=template.cloneNode(true)
  lines.append(row)
  lineCount()
  row.querySelector('input').focus()
})
lines.addEventListener('click',e=>{
  if(!e.target.matches('[data-remove]'))return
  e.target.closest('.bill-line').remove()
  lineCount()
})
const clear=$('[data-clear]')
const confirmClear=clear.nextElementSibling
function confirmDraft(show){
  clear.hidden=show
  confirmClear.hidden=!show
  ;(show?$('[data-cancel]'):clear).focus()
}
clear.addEventListener('click',()=>confirmDraft(true))
$('[data-cancel]').addEventListener('click',()=>confirmDraft(false))
bill.addEventListener('input',e=>{
  if(!confirmClear.hidden){
    clear.hidden=false
    confirmClear.hidden=true
  }
  if(e.target.type!=='number'&&e.target.hasAttribute('aria-invalid'))fieldError(e.target,'')
})
bill.addEventListener('invalid',e=>{
  const input=e.target
  fieldError(input,input.type==='number'?numberError(input):'Enter '+input.parentElement.firstChild.textContent.toLowerCase()+'.')
},true)
bill.addEventListener('reset',()=>{
  confirmDraft(false)
  for(const input of bill.querySelectorAll('input[aria-invalid]'))fieldError(input,'')
  lines.replaceChildren(template.cloneNode(true))
  $('#paper').replaceChildren()
  queueMicrotask(lineCount)
})
$('[data-print]').addEventListener('click',()=>{
  for(const input of bill.querySelectorAll('input[required]:not([type])'))input.value=input.value.trim()
  if(!bill.reportValidity())return
  const fields=bill.elements, paper=$('#paper')
  paper.replaceChildren()
  line('h2',fields.doc.value+' #'+fields.number.value,paper)
  line('h3',fields.business.value,paper)
  line('p','Prepared for '+fields.customer.value+' · '+issue.value,paper)
  const table=line('table','',paper)
  const headers=table.createTHead().insertRow()
  for(const label of ['Item','Qty','Rate','Amount'])line('th',label,headers)
  const items=rows()
  const tbody=table.createTBody()
  for(const item of items){
    const row=tbody.insertRow()
    item.forEach((value,i)=>line('td',i===3?bdt(value):value,row))
  }
  line('h3','Total   '+bdt(total(items)),paper)
  line('p',fields.note.value,paper)
  document.body.classList.add('printing-bill')
  paper.hidden=false
  window.print()
})
addEventListener('afterprint',()=>{
  document.body.classList.remove('printing-bill')
  $('#paper').hidden=true
  $('#paper').replaceChildren()
})
stage(['#profit','#invoice','#guide-profit','#guide-invoice'].includes(location.hash))
route()

function logoStrip(){
  const marks=$('.partners-strip .marks'),items=all('.mark-loop>*'),count=items.length
  if(!marks||count<2)return
  const links=all('.mark-loop a'),play=$('[data-logo-play]')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let offset=0,remaining=0,frame=0,last=0,drag,dragged=false,paused=false,hover=false,focus=false,visible=false
  // Keep one spare slot beyond the edge. Each link wraps out of sight without clones.
  marks.style.setProperty('--slots',count-1)
  marks.classList.add('scrolling')
  $('.logo-controls').hidden=false
  function draw(){
    offset=(offset%count+count)%count
    items.forEach((item,i)=>{
      item.style.transform='translate3d('+100*(i+offset>=count-1?offset-count:offset)+'%,0,0)'
    })
  }
  function running(){
    return !paused&&!hover&&!focus&&!drag&&!reduced.matches
  }
  function request(){
    if(visible&&!frame&&!document.hidden&&(remaining||running()))frame=requestAnimationFrame(tick)
  }
  function tick(now){
    frame=0
    const dt=Math.min(40,now-last)
    last=now
    if(remaining){
      const shift=Math.abs(remaining)<.001?remaining:remaining*(1-Math.exp(-dt/105))
      offset+=shift
      remaining-=shift
    }else if(running())offset+=dt/11000
    draw()
    request()
  }
  function move(steps){
    if(reduced.matches){offset+=steps;draw()}
    else{remaining+=steps;request()}
  }
  for(const button of all('[data-logo-step]'))button.addEventListener('click',()=>move(-Number(button.dataset.logoStep)))
  play.addEventListener('click',()=>{
    paused=!paused
    play.textContent=paused?'Play logos':'Pause logos'
    play.setAttribute('title',play.textContent)
    play.classList.toggle('paused',paused)
    remaining=0
    request()
  })
  const width=()=>items[0].getBoundingClientRect().width
  marks.addEventListener('focusin',e=>{
    if(!e.target.matches(':focus-visible'))return
    focus=true
    remaining=0
    offset=(marks.clientWidth/width()-1)/2-items.indexOf(e.target)
    draw()
  })
  marks.addEventListener('focusout',()=>{focus=false;request()})
  marks.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const delta=e.key==='ArrowLeft'?-1:1
    links[(links.indexOf(e.target)+delta+links.length)%links.length].focus({preventScroll:true})
  })
  marks.addEventListener('pointerenter',e=>{hover=e.pointerType==='mouse'})
  marks.addEventListener('pointerleave',()=>{hover=false;request()})
  marks.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return
    remaining=0
    dragged=false
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,w:width(),time:e.timeStamp,speed:0}
  })
  marks.addEventListener('pointermove',e=>{
    if(e.pointerId!==drag?.id)return
    const dx=e.clientX-drag.x
    if(!dragged){
      if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-drag.y))return
      dragged=true
      marks.setPointerCapture(e.pointerId)
      marks.classList.add('dragging')
    }
    offset+=dx/drag.w
    drag.speed=dx/drag.w/Math.max(10,e.timeStamp-drag.time)
    drag.time=e.timeStamp
    drag.x=e.clientX
    draw()
  })
  function release(e){
    if(e.pointerId!==drag?.id)return
    if(!reduced.matches&&dragged&&e.type==='pointerup'&&e.timeStamp-drag.time<75)move(Math.max(-1.5,Math.min(1.5,drag.speed*105)))
    marks.classList.remove('dragging')
    drag=null
    request()
  }
  addEventListener('pointerup',release)
  addEventListener('pointercancel',release)
  marks.addEventListener('click',e=>{if(dragged&&e.detail)e.preventDefault()},true)
  marks.addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY))return
    e.preventDefault()
    remaining=0
    offset-=e.deltaX/width()
    draw()
  },{passive:false})
  function motion(){
    play.hidden=reduced.matches
    remaining=0
    request()
  }
  draw()
  motion()
  reduced.addEventListener('change',motion)
  document.addEventListener('visibilitychange',request)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request()}).observe(marks)
}
logoStrip()
