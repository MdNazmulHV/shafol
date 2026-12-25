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

const form = document.querySelector('#meeting')
if (form) {
  const query = new URLSearchParams(location.search)
  const topic = [...form.elements.need.options].find(option => option.dataset.topic === query.get('topic'))
  if (topic) topic.selected = true
  const choices = query.getAll('goal')
  const tasks = form.dataset.goals.split('|').filter((_,i) => choices.includes(String(i)))
  if (tasks.length && !form.elements.message.value) {
    form.elements.message.value = 'I want visitors to be able to:\n' + tasks.map(task => '• '+task).join('\n')
    form.elements.need.options[1].selected = true
  }

  const alert = form.querySelector('[role="alert"]')
  const submit = form.querySelector('button')
  const setLabel = () => {
    submit.textContent = form.elements.intent.value === 'question' ? 'Send question' : 'Send request'
  }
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
