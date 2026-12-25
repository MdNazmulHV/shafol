import {needs} from './intake.mjs'
import {link,tagline} from './components.mjs'

const topics = ['new','existing','profiles','venture','partner','community','other']
const goals = ['Understand our services','Browse a catalogue','Ask for a quote','Request an appointment','Find our location','Get in touch on WhatsApp']
function field(name,label,input) {
  return `<div class="field"><label for="${name}">${label}</label>
    ${input.replace('FIELD',`id="${name}" name="${name}" aria-describedby="${name}-error"`)}
    <p class="error" id="${name}-error"></p></div>`
}

export const contact = `<div class="wrap enquiry">
  <div>
    <h1>Book a meeting</h1>
    ${tagline}
    <p class="lead">Tell us what you want to build or ask a question. If you’d like a meeting, include a time that suits you and your time zone.</p>
    <p>We’ll use your contact details to reply. A meeting is booked once we agree on a time.</p>
    ${link('/tools','Plan your project first')}
  </div>
  <div>
    <p class="local" hidden>Local preview. Use sample details only. Requests stay on this device.</p>
    <form id="meeting" action="/api/meeting" method="post" data-goals="${goals.join('|')}">
      <fieldset class="intent"><legend>How can we help?</legend>
        <label><input type="radio" name="intent" value="meeting" checked> Request a meeting</label>
        <label><input type="radio" name="intent" value="question"> Ask a question</label>
      </fieldset>
      ${field('name','Your name','<input FIELD autocomplete="name" required maxlength="80">')}
      ${field('contact','Email or phone number','<input FIELD required maxlength="200" autocapitalize="none" spellcheck="false">')}
      ${field('business','Business or organisation (optional)','<input FIELD autocomplete="organization" maxlength="120">')}
      ${field('need','What would you like to discuss?',`<select FIELD required><option value="">Choose a topic</option>${needs.map((need,i)=>`<option data-topic="${topics[i]}">${need}</option>`).join('')}</select>`)}
      ${field('message','Your message','<textarea FIELD rows="4" maxlength="1500" required></textarea>')}
      <div hidden><label>Leave empty<input name="website" autocomplete="off" tabindex="-1"></label></div>
      <p class="small">Please leave out passwords, payment details and private documents. <a href="/privacy">How we use your details</a></p>
      <p class="error" role="alert" tabindex="-1"></p>
      <button class="button" type="submit">Send request</button>
    </form>
    <div id="confirmation" role="status" tabindex="-1" hidden>
      <h2></h2><p></p>${link('/','Back to Shafol')}
    </div>
  </div>
</div>`

export const planner = `<div class="wrap planner"><form id="planner" action="/contact" method="get">
  <fieldset><legend>What should visitors be able to do?</legend>
  ${goals.map((goal,i)=>
    `<label><input type="checkbox" value="${i}" name="goal"> ${goal}</label>`).join('')}
  </fieldset>
  <p>Choose any that apply. You can edit your answers in the enquiry form.</p>
  <button class="button" type="submit">Prepare my enquiry</button>
  <noscript><p>With JavaScript off, include your choices in the message on the next page.</p></noscript>
</form></div>`
