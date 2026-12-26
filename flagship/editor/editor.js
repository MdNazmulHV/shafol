const $=selector=>document.querySelector(selector)
const all=selector=>[...document.querySelectorAll(selector)]
const node=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text})
const tell=text=>{$('#notice').textContent=text}
const frame=$('iframe')
let token='',data,fields,draft,expires,timer,previewTimer,generation=0,previous='copy'

function lock(message){
  clearTimeout(timer)
  clearTimeout(previewTimer)
  generation++
  token=''
  data=fields=draft=null
  frame.removeAttribute('srcdoc')
  $('#text').value=''
  $('#text').removeAttribute('aria-invalid')
  $('#save-error').textContent=''
  for(const el of all('#workspace select,#changes,#held,#choices,#entries,#comparison,#state,#found,#limit,#frame-status'))el.replaceChildren()
  $('#workspace').hidden=$('#exit').hidden=true
  $('#gate').hidden=false
  tell(message)
  $('#enter').focus()
}
async function request(path,body={},label=''){
  const active=token
  const response=await fetch('/'+path,{method:'POST',headers:{
    'Content-Type':'application/json',Authorization:'Bearer '+active,'X-Workspace':label
  },body:JSON.stringify(body)})
  const result=await response.json()
  if(active!==token)throw Error('Session changed.')
  if(response.status===401)lock(result.error)
  if(!response.ok)throw Error(result.error)
  return result
}
$('#enter').onclick=async()=>{
  const pick=items=>items[Math.floor(Math.random()*items.length)]
  const label=pick(['green','blue','silver','red','gold','teal','white','navy'])+'-'+pick(['door','river','island','boat','cloud','bridge','bird','wave'])
  $('#enter').disabled=true
  tell('Waiting for terminal approval of '+label+'.')
  try{
    const session=await request('sign-in',{},label)
    token=session.token
    expires=Date.now()+session.duration
    timer=setTimeout(()=>lock('Session expired. Sign in again.'),session.duration)
    data=await request('workspace')
    fields=Object.values(data.fields).flat()
    draft=structuredClone(data.draft)
    for(const [group,items] of Object.entries(data.fields)){
      const options=document.createElement('optgroup')
      options.label=group[0].toUpperCase()+group.slice(1)
      for(const f of items)options.append(new Option(f.label,f.key))
      $('#field').append(options)
    }
    for(const path of new Set(fields.map(f=>f.path.split('#')[0])))$('#path').add(new Option(path==='/'?'Home':path.slice(1),path))
    for(const filter of all('#filters select')){
      filter.add(new Option('All',''))
      for(const value of [...new Set(data.directory.map(item=>item[filter.id]).filter(Boolean))].sort())filter.add(new Option(value,value))
      filter.onchange=list
    }
    $('#held').textContent=data.directory.filter(item=>item.placement==='Private').map(item=>item.name+' ('+item.status.toLowerCase()+')').join(', ') || 'Review project and brand approvals.'
    for(const project of data.projects){
      const button=node('button',project.name)
      const image=node('img','')
      image.src='/media/'+project.id+'.webp'
      image.alt=''
      button.prepend(image)
      button.value=project.id
      button.onclick=()=>{draft.featured=project.id;refresh()}
      $('#choices').append(button)
    }
    $('#gate').hidden=true
    $('#workspace').hidden=$('#exit').hidden=false
    show('overview')
  }catch(error){lock(error.message)}
  finally{$('#enter').disabled=false}
}
$('#exit').onclick=()=>{
  const outgoing=request('sign-out')
  lock('Signed out.')
  outgoing.catch(error=>{if(!token && error.message!=='Session changed.')tell('Editor locked. Close the editor process to end the server session.')})
}
window.addEventListener('pagehide',()=>lock('Sign in again.'))
document.addEventListener('visibilitychange',()=>{if(token && Date.now()>=expires)lock('Session expired. Sign in again.')})

function list(){
  const entries=data.directory.filter(entry=>all('#filters select').every(select=>!select.value || entry[select.id]===select.value))
  $('#found').textContent=entries.length ? entries.length+(entries.length===1?' entry':' entries') : 'No entries match these filters.'
  $('#entries').replaceChildren(...entries.map(item=>{
    const row=document.createElement('details')
    const summary=node('summary',item.name)
    summary.append(node('span',item.status))
    row.append(summary,node('p',[item.sector,item.role,item.placement].filter(Boolean).join(' · ')))
    if(item.text)row.append(node('p',item.text))
    if(item.url){
      const a=node('a',item.url)
      a.href=item.url
      a.target='_blank'
      a.rel='noopener noreferrer'
      row.append(a)
    }
    return row
  }))
}
const selected=()=>fields.find(f=>f.key===$('#field').value)
function choose(){
  const f=selected()
  $('#text').maxLength=f.max
  $('#text').value=draft.copy[f.key]??f.text
  $('#path').value=f.path.split('#')[0]
  refresh()
}
function show(view){
  tell('')
  for(const el of all('#workspace>section'))el.hidden=el.id!==view
  for(const button of all('nav button')){
    if(button.dataset.view===view){
      button.setAttribute('aria-current','page')
      $('.title h1').textContent=button.textContent
    }else button.removeAttribute('aria-current')
  }
  $('#draft-preview').hidden=!['copy','feature','review'].includes(view)
  if(view==='feature'||view==='copy')previous=view
  if(view==='feature')$('#path').value='/'
  if(view==='directory')list()
  if(view==='copy')choose()
  else refresh()
  $('.title h1').focus({preventScroll:true})
  window.scrollTo(0,0)
}
for(const button of all('[data-view]'))button.onclick=()=>show(button.dataset.view)
$('#field').onchange=choose
$('#text').oninput=()=>{
  const f=selected()
  if($('#text').value.trim()===f.text)delete draft.copy[f.key]
  else draft.copy[f.key]=$('#text').value.trim()
  refresh()
}
$('#restore').onclick=()=>{delete draft.copy[selected().key];choose()}
$('#edit').onclick=()=>show(previous)
const dirty=()=>draft.featured!==data.draft.featured || fields.some(f=>draft.copy[f.key]!==data.draft.copy[f.key])
function refresh(){
  const invalid=fields.find(f=>draft.copy[f.key]==='')
  const empty=draft.copy[selected().key]===''
  $('#text').setAttribute('aria-invalid',String(empty))
  $('#save-error').textContent=invalid?'Add text for '+invalid.label+' before saving.':''
  $('#state').textContent=dirty()?'Unsaved changes':data.revision?'Saved revision '+data.revision:'Original copy'
  $('#save').disabled=!dirty() || !!invalid
  $('#limit').textContent=empty?'Enter some text or choose Use original.':$('#text').value.length+' / '+selected().max
  for(const b of all('#choices button'))b.setAttribute('aria-pressed',b.value===draft.featured)
  const changes=fields.filter(f=>f.key in draft.copy).map(f=>[f.label,f.text,draft.copy[f.key],f.key])
  if(draft.featured!=='els')changes.push(['Featured work',data.projects[0].name,data.projects.find(p=>p.id===draft.featured).name])
  for(const el of [$('#changes'),$('#comparison')])el.replaceChildren(...(changes.length?[]:[node('p','No changes to the public version.')]))
  for(const [label,original,proposed,key] of changes){
    const edit=node('button',label)
    edit.onclick=()=>{
      if(key)$('#field').value=key
      show(key?'copy':'feature')
    }
    $('#changes').append(node('p',label))
    const row=document.createElement('article')
    row.append(edit,node('p','Original · '+original),node('p','Proposed · '+(proposed||'Text required')))
    $('#comparison').append(row)
  }
  tell('')
  clearTimeout(previewTimer)
  generation++
  if(invalid)frame.removeAttribute('srcdoc')
  else if(!$('#draft-preview').hidden)previewTimer=setTimeout(preview,220)
}
$('#save').onclick=async()=>{
  const saved=structuredClone(draft)
  $('#save').disabled=true
  try{
    const result=await request('save',{...saved,revision:data.revision})
    data.revision=result.revision
    data.draft=saved
    refresh()
    tell('Draft saved on this computer.')
    $('#state').scrollIntoView({block:'center'})
  }catch(error){$('#save-error').textContent=error.message;$('#save').disabled=false}
}
async function preview(){
  const version=++generation
  const path=$('#path').value
  const anchor=previous==='feature' && path==='/'?'selected-work':selected().path.split('#')[1]
  try{
    const {html}=await request('preview',{...draft,path})
    if(version!==generation)return
    $('#frame-status').textContent=''
    frame.onload=()=>{
      const section=anchor && frame.contentDocument.getElementById(anchor)
      if(section)frame.contentWindow.scrollTo(0,section.getBoundingClientRect().top)
    }
    frame.srcdoc=html
  }catch(error){
    if(version===generation){
      frame.removeAttribute('srcdoc')
      $('#frame-status').textContent=error.message
    }
  }
}
$('#path').onchange=preview
function fit(){
  const available=frame.parentElement.clientWidth
  if(available)frame.style.zoom=Math.min(1,available/(frame.classList.contains('phone')?390:1280))
}
new ResizeObserver(fit).observe(frame.parentElement)
for(const size of ['desktop','mobile'])$('#'+size).onclick=()=>{
  $('#desktop').setAttribute('aria-pressed',size==='desktop')
  $('#mobile').setAttribute('aria-pressed',size==='mobile')
  frame.classList.toggle('phone',size==='mobile')
  fit()
}
