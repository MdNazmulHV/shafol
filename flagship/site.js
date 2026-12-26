const filters=document.querySelector('.filters')
if(filters){
  const links=[...filters.querySelectorAll('a')]
  const groups=links.slice(1).map(a=>document.querySelector(a.hash))
  function filterWork(){
    const target=document.getElementById(location.hash.slice(1))
    const active=groups.find(group=>group.contains(target))
    for(const group of groups) group.hidden=!!active && active!==group
    for(const a of links){
      if(a.hash===(active?'#'+active.id:'#all')) a.setAttribute('aria-current','true')
      else a.removeAttribute('aria-current')
    }
    if(active){
      target.focus({preventScroll:true})
      const anchor=target===active?filters:target
      anchor.scrollIntoView({behavior:'instant'})
    }
  }
  addEventListener('hashchange',filterWork)
  filterWork()
}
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



for (const item of document.querySelectorAll('.community details, .pricing details, .partnership details, .faq details')) {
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

const fold = document.querySelector('.fold')
if (fold) {
  const entries = [...document.querySelectorAll('.reader details')]
  const update = () => {fold.textContent = entries.every(e=>e.open) ? 'Collapse all' : 'Expand all'}
  fold.hidden = false
  fold.onclick = () => {
    const expand = !entries.every(e=>e.open)
    for (const entry of entries) entry.open = expand
  }
  for (const entry of entries) entry.addEventListener('toggle',update)
  window.addEventListener('pageshow',update)
}

const pageSearch = document.querySelector('#page-search')
if (pageSearch) {
  const map = document.querySelector('.map-list')
  const pages = [...map.querySelectorAll('a,[aria-current]')]
  const clear = pageSearch.nextElementSibling
  const filter = () => {
    const phrase = pageSearch.value.trim().toLowerCase()
    let count = 0
    for (const page of pages) {
      const label = [page.textContent,page.getAttribute('href'),page.closest('section')?.querySelector('h2').textContent].join(' ')
      page.hidden = !label.toLowerCase().includes(phrase)
      if (!page.hidden) count++
    }
    for (const group of map.querySelectorAll('section')) group.hidden = !group.querySelector('nav > :not([hidden])')
    clear.hidden = !pageSearch.value
    map.querySelector('[role=status]').textContent = !phrase ? '' : count ? count+(count===1?' page':' pages') : 'No matches. Try “work” or “pricing”.'
  }
  pageSearch.parentElement.hidden = false
  clear.onclick = () => {
    pageSearch.value = ''
    filter()
    pageSearch.focus()
  }
  pageSearch.addEventListener('input',filter)
  window.addEventListener('pageshow',filter)
  filter()
}

const faqSearch = document.querySelector('#faq-search')
if (faqSearch) {
  const nav = document.querySelector('#topics')
  const links = [...nav.querySelectorAll('a')]
  const answers = document.querySelector('.answers')
  const groups = [...answers.querySelectorAll('section')]
  const clear = faqSearch.nextElementSibling
  const index = [...answers.querySelectorAll('details')].map(item => ({
    item, text: [item.closest('section').querySelector('h2').textContent,item.textContent,item.dataset.keywords].join(' ').toLowerCase()
  }))
  function showAnswers() {
    const terms = faqSearch.value.toLowerCase().replace(/\b(?:how much|prices)\b/g,'price')
      .replace(/\b(?:does|will|a|the|is|it|for|my)\b/g,' ').replace(/[?.,]/g,'').split(/\s+/).filter(Boolean)
    const searching = terms.length > 0
    const topic = links.find(a => a.hash === location.hash) || links[0]
    for (const link of links) {
      if (!searching && link === topic) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
    let count = 0
    for (const {item,text} of index) {
      item.hidden = !terms.every(term => text.includes(term))
      if (!item.hidden) count++
    }
    for (const group of groups) {
      group.hidden = searching ? !group.querySelector('details:not([hidden])')
        : topic.hash !== '#all-questions' && topic.hash !== '#'+group.id
    }
    clear.hidden = !faqSearch.value
    answers.querySelector('[role=status]').textContent = !searching ? ''
      : !count ? 'No matches' : count+' matching question'+(count===1?'':'s')
    document.querySelector('#faq-empty').hidden = count !== 0
  }
  faqSearch.parentElement.hidden = false
  nav.lastElementChild.hidden = false
  faqSearch.addEventListener('input',showAnswers)
  faqSearch.addEventListener('keydown',event=>{
    if (event.key === 'Enter' && !event.isComposing) {
      answers.querySelector('section:not([hidden]) details:not([hidden]) summary')?.focus()
    }
  })
  clear.onclick = () => {
    faqSearch.value = ''
    showAnswers()
    faqSearch.focus()
  }
  for (const link of links) link.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null,'',link.hash)
    faqSearch.value = ''
    showAnswers()
    const target = document.getElementById(link.hash.slice(1))
    if (!event.detail) target.focus({preventScroll:true})
    const first = target.querySelector('summary')
    if (first.getBoundingClientRect().bottom > innerHeight || target.getBoundingClientRect().top < 0) {
      const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches
      target.scrollIntoView({block:'start',behavior:smooth?'smooth':'instant'})
    }
  })
  window.addEventListener('hashchange',showAnswers)
  window.addEventListener('pageshow',showAnswers)
  showAnswers()
}

const form = document.querySelector('#meeting')
const offlineDraft = document.querySelector('#draft')
const query = new URLSearchParams(location.search)
const choices = query.getAll('goal')
const tasks = (form || offlineDraft)?.dataset.goals.split('|').filter((_,i) => choices.includes(String(i))) || []
const split = document.querySelector('.split')
if (split) {
  split.hidden = false
  const rows = [...split.querySelectorAll('.assignment')]
  const svg = split.querySelector('svg')
  // Keep the same strands for each task so changes can animate in place.
  const strands = rows.map(() => Array.from({length:15}, () => {
    const path = document.createElementNS(svg.namespaceURI,'path')
    svg.append(path)
    return path
  }))
  const draw = () => {
    const owners = rows.map((_,i) => Number(split.elements['role'+i].value))
    const [totals,summary] = split.querySelectorAll('.split-foot p span')
    const shafol = owners.filter(Boolean).length
    totals.textContent = 'Your team: '+(4-shafol)+'. Shafol: '+shafol+'. '
    if (owners.join('') === '0110') {
      summary.textContent = 'Imagine a tour website. You design it, Shafol builds it and visitors can ask your guides directly.'
    } else {
      const names = ['Your team','Shafol']
      const handoffs = owners.slice(1).filter((n,i) => owners[i] !== n).length
      summary.textContent = handoffs
        ? names[owners[0]]+' leads design. '+names[owners[3]]+' answers customers. '+handoffs+' handoff'+(handoffs === 1 ? '' : 's')+' between teams.'
        : names[owners[0]]+' leads all four tasks. Choose a role for '+names[1-owners[0]].replace('Your','your')+' or discuss another contribution.'
    }
    split.querySelectorAll('.sources b').forEach((label,owner) => {
      const count = owners.filter(n => n === owner).length
      label.textContent = count
      let lane = 0
      owners.forEach((n,i) => {
        if (owner !== n) return
        const y = 100+owner*200+(lane++-(count-1)/2)*16
        const end = 50+i*100
        for (let line=-7;line<=7;line++) {
          const path = strands[i][line+7]
          const bend = line*7
          path.setAttribute('d',`M0 ${y+line} C${200+bend} ${y+bend} ${200+bend} ${end-bend} 400 ${end+line}`)
          path.setAttribute('class',(owner ? 'shafol' : 'team')+(line ? '' : ' pulse'))
        }
      })
    })
  }
  split.addEventListener('change',draw)
  split.addEventListener('reset',() => requestAnimationFrame(draw))
  window.addEventListener('pageshow',draw)
  draw()
}
const roles = ['Visual design','Website build','Enquiry form','Customer replies'].map((task,i) => {
  const owner = query.get('role'+i)
  return owner === '0' || owner === '1' ? task+' by '+(owner === '0' ? 'our team' : 'Shafol') : ''
})
const partnership = query.get('topic') === 'partner' && roles.every(Boolean)
const draft = partnership ? 'Proposed partnership\n'+roles.join('\n')+'\n\nOur expertise and a public example: '
  : 'I want visitors to be able to:\n' + tasks.map(task => '• '+task).join('\n')
if (offlineDraft && (tasks.length || partnership)) {
  offlineDraft.parentElement.hidden = false
  offlineDraft.value ||= draft
  offlineDraft.rows = partnership ? 8 : tasks.length + 2
}
if (form) {
  const topic = [...form.elements.need.options].find(option => option.dataset.topic === query.get('topic'))
  if (topic) topic.selected = true
  if (partnership) {
    form.elements.message.value ||= draft
    form.elements.message.rows = 8
  }
  const fromPlanner = tasks.length > 0 && !topic
  if (fromPlanner) {
    form.elements.message.value ||= draft
    form.elements.message.rows = tasks.length + 2
    form.querySelector('[data-topic="new"]').selected = true
    // Review the plan before entering personal details, including in keyboard order.
    form.querySelector('#time-hint').after(form.querySelector('.reply-details'), form.elements.business.closest('.field'))
  }

  const alert = form.querySelector('[role="alert"]')
  const submit = form.querySelector('button')
  const fields = form.querySelector('#enquiry-fields')
  const fallback = form.querySelector('.send span')
  const heading = document.querySelector('.enquiry h1')
  const plannerLink = form.querySelector('[href="/tools"]')
  const messageLabel = form.querySelector('label[for="message"]')
  const defaultLabel = messageLabel.textContent
  const prompts = {
    community: 'Who uses your organisation’s site and who approves updates?',
    new: fromPlanner ? 'Review your draft' : 'What should customers be able to do on your website?',
    start: 'What’s your idea, who might buy it and what are you unsure about?',
    venture: 'What are you building and what can each founder contribute?',
    consulting: 'What happened and what have you tried? Leave out private business records.',
    digital: 'Which channels do you use and where should enquiries go?',
    existing: 'Which page is causing trouble and what did you try to do?',
    profiles: 'Where do customers find you now?',
    partner: partnership ? 'Review your partnership draft' : 'Which part of the project needs another team?',
    other: 'What would you like us to help with?'
  }
  const setLabel = () => {
    const question = form.elements.intent.value === 'question'
    const id = form.elements.need.selectedOptions[0]?.dataset.topic
    heading.textContent = question ? 'Ask a question' : 'Book a meeting'
    submit.textContent = question ? 'Send question' : 'Send request'
    messageLabel.textContent = prompts[id] || defaultLabel
    form.querySelector('#time-hint').hidden=question
    form.elements.preferred.disabled=question
    form.querySelector('.topic-text').textContent = form.elements.need.value
    plannerLink.hidden = !['new','existing'].includes(id) || tasks.length>0
  }
  if (location.pathname==='/contact' && query.get('intent') === 'question') form.elements.intent.value = 'question'
  setLabel()
  form.addEventListener('change', ({target}) => {
    if (target.name==='need' || target.name==='intent') setLabel()
  })
  window.addEventListener('pageshow', () => {if (!form.hidden && !submit.disabled) setLabel()})
  const result = document.querySelector('#confirmation')
  const showErrors = errors => {
    let first
    for (const input of fields.querySelectorAll('[id][name]')) {
      const message = errors[input.id]
      if (!message) continue
      document.getElementById(input.id+'-error').textContent = message
      input.setAttribute('aria-invalid','true')
      first ||= input
    }
    first?.focus()
    return !!first
  }
  form.noValidate = true
  form.addEventListener('input', ({target}) => {
    target.removeAttribute('aria-invalid')
    const error = document.getElementById(target.id+'-error')
    if (error) error.textContent = ''
  })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    if (submit.disabled) return
    alert.textContent = ''
    fallback.hidden = true
    if (showErrors({
      name: !form.elements.name.value.trim() && 'Enter your name.',
      contact: !form.elements.contact.value.trim() && 'Enter an email address or phone number.',
      need: !form.elements.need.value && 'Choose a topic.',
      message: !form.elements.message.value.trim() && 'Write a short message.'
    })) return
    submit.disabled = true
    submit.textContent = 'Sending…'
    fields.inert = true
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(),12000)
    try {
      const response = await fetch(form.action, {
        method:'POST', body:new URLSearchParams(new FormData(form)),
        signal:controller.signal, headers:{Accept:'application/json'},redirect:'error'
      })
      if (response.status >= 500) throw Error('Service unavailable')
      const data = await response.json()
      if (response.status === 201 && typeof data.message==='string' && data.message.trim()) {
        const question = form.elements.intent.value === 'question'
        result.querySelector('h2').textContent = data.local ? 'Local test complete' : question ? 'Question received' : 'Request received.'
        result.querySelector('p').textContent = data.message.replace(/^Request received\. /,'')
        form.hidden = true
        form.reset()
        result.hidden = false
        result.focus()
        return
      }
      fields.inert = false
      if (response.status===422 && showErrors(data.errors || {})) return
      const wait = Number(response.headers.get('Retry-After'))
      if (response.status===429 && Number.isSafeInteger(wait) && wait>0) {
        alert.textContent = 'Please wait '+wait+' second'+(wait===1?'':'s')+' before trying again.'
      } else if (response.status>=400 && data.message) {
        alert.textContent = data.errors?.form || data.message
      } else {
        throw Error('Missing confirmation')
      }
      alert.focus()
    } catch {
      alert.textContent = 'We couldn’t confirm your request. Your message is still here.'
      fallback.hidden = false
      alert.focus()
    } finally {
      clearTimeout(timer)
      fields.inert = false
      submit.disabled = false
      if (!form.hidden) {
        setLabel()
        if (!fallback.hidden) submit.textContent = 'Try again'
      }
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
  const about = group.matches('.market,.ways')
  for (const toggle of toggles) toggle.addEventListener('click',()=>{
    select(toggle)
    if (!about) return
    const panel = document.getElementById(toggle.getAttribute('aria-controls'))
    const bottom = panel.getBoundingClientRect().bottom
    if (bottom > innerHeight && bottom - toggle.getBoundingClientRect().top < innerHeight - 24) {
      const smooth = matchMedia('(prefers-reduced-motion: no-preference)').matches
      panel.scrollIntoView({block:'nearest',behavior:smooth?'smooth':'instant'})
    }
  })
  if (about) bar.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight'].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return
    event.preventDefault()
    const step = event.key === 'ArrowRight' ? 1 : -1
    const next = toggles[(toggles.indexOf(event.target)+step+toggles.length)%toggles.length]
    next.focus()
    next.click()
  })
  select(toggles[0])
  bar.hidden=false
}
const preview=document.querySelector('#preview')
if(preview?.showModal){
  const screens=preview.querySelectorAll('.preview-stage > div')
  const modes=preview.querySelectorAll('[aria-controls]')
  for(const figure of document.querySelectorAll('.portfolio .devices, .collection figure')){
    const images=figure.querySelectorAll('img')
    const project=figure.closest('.project')
    const name=project ? project.querySelector('strong').textContent : figure.closest('.case').querySelector('h2,h3').textContent
    const open=document.createElement('button')
    open.className='enlarge'
    open.innerHTML='<span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>Preview</span>'
    open.setAttribute('aria-label','Preview '+name)
    open.setAttribute('aria-haspopup','dialog')
    open.addEventListener('click',event=>{
      preview.querySelector('h2').textContent=project ? name+' (fictional demo)' : name
      if (project) {
        const link=project.querySelector('a')
        const visit=preview.querySelector('a')
        visit.href=link.href
        visit.setAttribute('aria-label',link.getAttribute('aria-label'))
        const image=new Image()
        image.src=images[0].src
        image.alt=name+' website'
        preview.querySelector('.demo-stage').replaceChildren(image)
        preview.showModal()
        return
      }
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
  const zoom=preview.querySelector('.zoom')
  if (zoom) {
    const stage=preview.querySelector('.demo-stage')
    zoom.addEventListener('click',()=>{
      const enlarged=stage.classList.toggle('enlarged')
      zoom.textContent=enlarged?'Fit image':'Zoom in'
      if (enlarged) {
        stage.scrollTo(0,0)
        stage.focus()
      }
    })
    preview.addEventListener('close',()=>{
      stage.classList.remove('enlarged')
      zoom.textContent='Zoom in'
    })
  }
}
const filter=document.querySelector('.filter')
if (filter) {
  const search=document.getElementById('demo-search')
  const category=document.getElementById('demo-category')
  const collections=[...document.querySelectorAll('.collection')]
  const count=document.getElementById('demo-count')
  const empty=document.getElementById('no-demos')
  const resetButton=document.getElementById('reset-demos')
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
    count.textContent=n===1?'1 demo':n+' demos'
    empty.hidden=n>0
    resetButton.hidden=!n
    for (const section of collections) section.querySelector('.link').hidden=n<=3
  }
  function changeFilters(){
    if (history.state?.gallery) history.replaceState(null,'')
    refine()
  }
  search.addEventListener('input',changeFilters)
  category.addEventListener('change',changeFilters)
  function reset(){
    search.value=''
    category.value=''
    changeFilters()
    search.focus()
  }
  resetButton.addEventListener('click',reset)
  empty.querySelector('button').addEventListener('click',reset)
  for (const section of collections) {
    const back=section.querySelector('.link')
    back.addEventListener('click',event=>{
      event.preventDefault()
      search.focus({preventScroll:true})
      filter.scrollIntoView({block:'start'})
    })
  }
  // Restore this history entry without exposing search text to another site.
  const saved=history.state?.gallery
  if (saved) {
    search.value=saved.search
    category.value=saved.category
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a:not([href^="#"])')
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (preview.open) preview.close()
    history.replaceState({gallery:{search:search.value,category:category.value,y:scrollY,link:link.href}},'')
  })
  filter.hidden=false
  refine()
  window.addEventListener('pageshow',event=>{
    refine()
    if (saved && !event.persisted) {
      const previous=[...document.querySelectorAll('.project .visit')].find(link=>link.href===saved.link)
      previous?.focus({preventScroll:true})
      window.scrollTo({top:saved.y,behavior:'instant'})
    }
  })
}

const planner = document.querySelector('#planner')
if (planner) {
  const summary = planner.querySelector('.plan-summary')
  const clear = summary.querySelector('button')
  const goals = planner.querySelectorAll('[name=goal]')
  const count = () => {
    const selected = planner.querySelectorAll(':checked').length
    summary.querySelector('output').value = selected+' selected'
    clear.hidden = !selected
  }
  const update = () => {
    count()
    // Keep Back and reload in sync with edits to a Pricing preset.
    const params = new URLSearchParams(new FormData(planner)).toString()
    history.replaceState(history.state, '', location.pathname + (params ? '?'+params : '') + location.hash)
  }
  for (const goal of goals) goal.checked = choices.includes(goal.value)
  count()
  summary.hidden = false
  planner.addEventListener('change', update)
  window.addEventListener('pageshow', count)
  clear.addEventListener('click', () => {
    planner.reset()
    update()
    goals[0].focus()
  })
}
