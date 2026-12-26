import {topics} from './intake.mjs'
import {link,tagline,whatsapp,escapeText} from './components.mjs'
import {model} from './features.mjs'

const goals = ['Understand our services','Browse a catalogue','Ask for a quote','Request an appointment','Find our location','Get in touch on WhatsApp']
function field(name,label,input) {
  return `<div class="field"><label for="${name}">${label}</label>
    ${input.replace('FIELD',`id="${name}" name="${name}" aria-describedby="${name}-error"`)}
    <p class="error" id="${name}-error"></p></div>`
}

const groups = {
  'Business help':['start','consulting','digital'],
  'Website work':['new','existing','profiles'],
  'Working with Shafol':['venture','partner','community','other']
}
const options = topic=>Object.entries(groups).map(([label,ids])=>
  `<optgroup label="${label}">${ids.map(id=>`<option data-topic="${id}"${id===topic?' selected':''}>${topics[id]}</option>`).join('')}</optgroup>`).join('')

// Static hosting stays on the direct contact route until hosted intake is ready.
export const contact = `<div class="wrap opener">
  <div><h1>Contact Shafol</h1>${tagline}
    <p class="lead">The form is temporarily unavailable. Ask a question or request a meeting on WhatsApp.</p>
    <div class="field" id="offline-plan" hidden>
      <label for="draft">Edit your draft and copy it into WhatsApp</label>
      <textarea id="draft" rows="4" data-goals="${goals.join('|')}"></textarea>
    </div>
    <div class="jump">${whatsapp('Chat on WhatsApp')}</div>
  </div>${model('connect',true)}
</div>`

export const enquiry=contact.replace('Contact Shafol','Book a meeting')

export function localContact(query,booking=false,values={},errors={}){
  const value=name=>escapeText(typeof values[name]==='string'?values[name]:'')
  const selected=Object.keys(topics).find(key=>topics[key]===values.need)
  const params=new URLSearchParams(query)
  const question=!booking && (params.get('intent')==='question'||(!params.has('intent')&&!params.has('topic')&&!params.has('goal')))
  return `<div class="wrap enquiry">
  <div>
    <h1>${question?'Ask a question':'Book a meeting'}</h1>${tagline}
    <p class="lead">Test entries stay on this computer. No message is sent or meeting booked.</p>
    ${model('connect',true)}
  </div>
  <div>
    <p class="local">Local preview. Use sample details only.</p>
    ${Object.keys(errors).length?'<p class="error" role="alert">'+escapeText(Object.values(errors).join(' '))+'</p>':''}
    <form id="meeting" action="/api/meeting" method="post" data-goals="${goals.join('|')}">
      <div id="enquiry-fields">
        <fieldset class="intent"><legend>How can we help?</legend>
          <label><input type="radio" name="intent" value="meeting"${question?'':' checked'}> Request a meeting</label>
          <label><input type="radio" name="intent" value="question"${question?' checked':''}> Ask a question</label>
        </fieldset>
        <div class="reply-details">
          ${field('name','Your name',`<input FIELD value="${value('name')}" autocomplete="name" required maxlength="80">`)}
          ${field('contact','Email or phone number',`<input FIELD value="${value('contact')}" required maxlength="200" autocapitalize="none" spellcheck="false">`)}
        </div>
        ${field('business','Business or organisation (optional)',`<input FIELD value="${value('business')}" autocomplete="organization" maxlength="120">`)}
        ${field('need','What would you like to discuss?',`<select FIELD required><option value="">Choose a topic</option>${options(selected||params.get('topic'))}</select><span class="topic-text" aria-hidden="true"></span>`)}
        <a class="link" href="/tools" hidden>Plan a website first</a>
        ${field('message','Where do you need help?',`<textarea FIELD rows="3" maxlength="1500" required>${value('message')}</textarea>`)}
        <div id="time-hint">${field('preferred','Preferred meeting time and zone (optional)',`<input FIELD value="${value('preferred')}" maxlength="100" placeholder="Sunday afternoon, Dhaka time">`)}</div>
        <label class="permission"><input type="checkbox" name="whatsapp" id="whatsapp" value="yes"${values.whatsapp==='yes'?' checked':''} aria-describedby="whatsapp-error"> You may reply on WhatsApp using the number above.</label>
        <p class="error" id="whatsapp-error"></p>
        <p class="small">By submitting, you agree to a reply about this request.</p>
        <div hidden><label>Leave empty<input name="website" autocomplete="off" tabindex="-1"></label></div>
        <p class="small">Leave out passwords, payment details and private documents. ${link('/privacy','Privacy')}</p>
      </div>
      <p class="error" role="alert" tabindex="-1"></p>
      <div class="send">
        <button class="button" type="submit">${question?'Send question':'Send request'}</button>
        <span hidden>${whatsapp('Use WhatsApp')}</span>
      </div>
    </form>
    <div id="confirmation" role="status" tabindex="-1" hidden>
      <svg width="48" height="40" viewBox="0 0 48 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path pathLength="1" d="M6 21l11 11L42 7"/>
      </svg>
      <h2></h2><p></p>${link('/','Back to Shafol')}
    </div>
  </div>
</div>`
}

export const planner = `<div class="wrap enquiry planner">
  <div>
    <h1>Plan your website</h1>
    <p class="lead">Pick as many goals as you like. Edit your draft on the next page.</p>
    ${link('/contact','Go straight to Contact')}
    ${model('plan')}
  </div>
  <form id="planner" action="/contact" method="get">
    <fieldset><legend>What should visitors be able to do?</legend>
      ${goals.map((goal,i)=>
        `<label><input type="checkbox" value="${i}" name="goal"> ${goal}</label>`).join('')}
    </fieldset>
    <div class="plan-summary" hidden>
      <output></output>
      <button type="button" class="link">Clear all</button>
    </div>
    <noscript><p>With JavaScript off, type your choices into the message on the next page.</p></noscript>
    <button class="button" type="submit">Prepare my enquiry</button>
  </form>
</div>`
