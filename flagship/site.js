const menu = document.querySelector('.menu')
if (menu) {
  document.addEventListener('keydown', event => {
    if (menu.open && event.key === 'Escape') {
      menu.open = false
      menu.querySelector('summary').focus()
    }
  })
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) menu.open = false
  })
  menu.addEventListener('focusout', event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false
  })
  window.addEventListener('pageshow', () => {menu.open = false})
}

const offer = document.querySelector('#offer')
if (offer) {
  const cost = offer.querySelector('#cost')
  const price = offer.querySelector('#price')
  const result = offer.querySelector('output')
  const hint = result.textContent
  const compare = () => {
    if (!cost.validity.valid || !price.validity.valid) {
      result.value = 'Use zero or a positive amount with up to two decimal places.'
    } else if (!cost.value || !price.value) {
      result.value = hint
    } else {
      const amounts = [price,cost].map(input=>Math.round(input.valueAsNumber*100))
      if (!amounts.every(Number.isSafeInteger)) {
        result.value = 'Enter smaller amounts to compare them accurately.'
        return
      }
      const difference = amounts[0] - amounts[1]
      result.value = difference === 0 ? 'Your price just covers the cost you entered.'
        : 'Your price is '+(Math.abs(difference)/100).toFixed(2)+(difference>0?' above':' below')+' your cost per order.'
    }
  }
  offer.addEventListener('input',compare)
  window.addEventListener('pageshow',compare)
}

const checklist = document.querySelector('.community .launch')
if (checklist) {
  const tracker = document.querySelector('.step-count')
  const progress = tracker.querySelector('progress')
  progress.max = checklist.elements.length
  const updateCount = () => {
    progress.value = checklist.querySelectorAll(':checked').length
    tracker.querySelector('output').value = progress.value+' of '+progress.max+' steps complete'
  }
  updateCount()
  tracker.hidden = false
  checklist.addEventListener('change', updateCount)
  window.addEventListener('pageshow', updateCount)
}

for (const item of document.querySelectorAll('.community details, .pricing details')) {
  item.addEventListener('toggle', async () => {
    if (!item.open) return
    // The browser may fire toggle before the newly visible answer starts animating.
    await new Promise(requestAnimationFrame)
    await Promise.allSettled(item.getAnimations({subtree:true}).map(animation => animation.finished))
    const {top,bottom} = item.getBoundingClientRect()
    if (item.open && top >= 0 && top < innerHeight && bottom > innerHeight) {
      const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches
      item.scrollIntoView({block:'nearest',behavior:smooth?'smooth':'instant'})
    }
  })
}

const form = document.querySelector('#meeting')
if (form) {
  const query = new URLSearchParams(location.search)
  const topic = [...form.elements.need.options].find(option => option.dataset.topic === query.get('topic'))
  if (topic) topic.selected = true
  const choices = query.getAll('goal')
  const tasks = form.dataset.goals.split('|').filter((_,i) => choices.includes(String(i)))
  if (tasks.length && !form.elements.message.value) {
    form.elements.message.value = 'I want visitors to be able to:\n' + tasks.map(task => '• '+task).join('\n')
    form.querySelector('[data-topic="new"]').selected = true
  }

  const alert = form.querySelector('[role="alert"]')
  const submit = form.querySelector('button')
  const messageLabel = form.querySelector('label[for="message"]')
  const defaultLabel = messageLabel.textContent
  const prompts = {
    community: 'What is your organisation, who does it serve and what do you need help with?',
    new: 'What should customers be able to do on your website?',
    start: 'What’s your idea, who might buy it and what are you unsure about?',
    venture: 'Who needs your product, what can each founder contribute and where could Shafol help? Leave out private records.',
    consulting: 'What did you expect, what happened and what have you tried? Leave out customer details and private business records.'
  }
  const setLabel = () => {
    submit.textContent = form.elements.intent.value === 'question' ? 'Send question' : 'Send request'
    messageLabel.textContent = prompts[form.elements.need.selectedOptions[0]?.dataset.topic] || defaultLabel
  }
  if (query.get('intent') === 'question') form.elements.intent.value = 'question'
  setLabel()
  form.addEventListener('change', () => {if (!submit.disabled) setLabel()})
  const result = document.querySelector('#confirmation')
  form.addEventListener('input', ({target}) => {
    target.removeAttribute('aria-invalid')
    const error = document.getElementById(target.id+'-error')
    if (error) error.textContent = ''
    alert.textContent = ''
  })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (submit.disabled) return
    submit.disabled = true
    submit.textContent = 'Submitting…'
    alert.textContent = ''
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(),12000)
    try {
      const response = await fetch(form.action, {
        method:'POST', body:new URLSearchParams(new FormData(form)),
        signal:controller.signal, headers:{Accept:'application/json'},redirect:'error'
      })
      const data = await response.json()
      if (response.status === 201 && data.message) {
        form.reset()
        form.hidden = true
        result.hidden = false
        result.querySelector('h2').textContent = data.local ? 'Local test complete' : 'Request received'
        result.querySelector('p').textContent = data.message
        result.focus()
        return
      }
      let first
      for (const [id,message] of Object.entries(data.errors || {})) {
        const error = document.getElementById(id+'-error')
        if (!error) continue
        error.textContent = message
        const input = form.elements.namedItem(id)
        input.setAttribute('aria-invalid','true')
        first ||= input
      }
      alert.textContent = data.errors?.form || data.message || 'Please check your request.'
      const target = first || alert
      target.focus()
    } catch {
      alert.textContent = 'We could not confirm your request. Your details are still here. Please try again.'
      alert.focus()
    } finally {
      clearTimeout(timer)
      submit.disabled = false
      setLabel()
    }
  })
}
// All work is readable as a stack when scripting is unavailable.
for (const group of document.querySelectorAll('[data-switcher]')) {
  const bar=group.querySelector('.switches')
  const toggles=[...bar.querySelectorAll('button[aria-controls]')]
  const select=selected=>{
    for (const toggle of toggles) {
      const active=toggle===selected
      toggle.setAttribute('aria-pressed',String(active))
      document.getElementById(toggle.getAttribute('aria-controls')).hidden=!active
    }
  }
  for (const toggle of toggles) toggle.addEventListener('click',()=>select(toggle))
  select(toggles[0])
  bar.hidden=false
}
const preview=document.querySelector('#preview')
if(preview?.showModal){
  const screens=preview.querySelectorAll('.preview-stage > div')
  const modes=preview.querySelectorAll('[aria-controls]')
  for(const figure of document.querySelectorAll('.portfolio .devices')){
    const images=figure.querySelectorAll('img')
    const name=figure.closest('.case').querySelector('h2,h3').textContent
    const open=document.createElement('button')
    open.className='enlarge'
    open.innerHTML='<span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>Preview</span>'
    open.setAttribute('aria-label','Preview '+name)
    open.setAttribute('aria-haspopup','dialog')
    open.addEventListener('click',event=>{
      preview.querySelector('h2').textContent=name
      screens.forEach((screen,i)=>{
        const image=new Image()
        image.src=images[i].src
        image.alt=name+' on '+modes[i].textContent.toLowerCase()
        screen.replaceChildren(image)
      })
      const tapped=event.detail && event.target===open &&
        document.elementsFromPoint(event.clientX,event.clientY).find(el=>el.classList.contains('screen'))
      const mobile=tapped ? tapped.classList.contains('phone-screen') : matchMedia('(max-width:740px)').matches
      const selected=modes[mobile?1:0]
      selected.click()
      preview.showModal()
      selected.focus()
    })
    figure.append(open)
  }
  preview.addEventListener('click',event=>{
    if(event.target===preview||event.target.closest('.preview-stage'))preview.close()
  })
}
const filter=document.querySelector('.filter')
if (filter) {
  const search=document.getElementById('demo-search')
  const category=document.getElementById('demo-category')
  const collections=[...document.querySelectorAll('.collection')]
  const count=document.getElementById('demo-count')
  function refine(){
    const words=search.value.toLowerCase().trim().split(/\s+/)
    let n=0
    for (const section of collections) {
      const group=section.querySelector('h2').textContent.toLowerCase()
      let visible=0
      for (const item of section.querySelectorAll('.project')) {
        const haystack=item.dataset.search.toLowerCase()+' '+group
        const matches=words.every(word=>haystack.includes(word))&&(!category.value||section.id===category.value)
        item.hidden=!matches
        if(matches)visible++
      }
      section.hidden=!visible
      n+=visible
    }
    count.textContent=n===0?'No demos match. Try another term or reset the filters.':n===1?'1 demo':n+' demos'
  }
  search.addEventListener('input',refine)
  category.addEventListener('change',refine)
  document.getElementById('reset-demos').addEventListener('click',()=>{
    search.value=''
    category.value=''
    refine()
    search.focus()
  })
  filter.hidden=false
  refine()
  window.addEventListener('pageshow',refine)
}

const planner=document.querySelector('#planner')
if(planner){
  const prefill=new URLSearchParams(location.search).getAll('goal')
  for(const goal of planner.querySelectorAll('[name="goal"]')){
    if(prefill.includes(goal.value))goal.checked=true
  }
}
