import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const BUSINESS_TYPES = ['Portfolio or professional service', 'Local service', 'Shop or product inquiry', 'Education or training', 'Other service'];
const GOALS = ['Know the next step', 'Get a price estimate', 'Book or request a callback', 'Ask a general question'];
const CONTACTS = ['WhatsApp reply', 'Phone call', 'Email reply'];
const CHECKS = [
  'Services, location and hours are correct on the website.',
  'Repeated visitor questions are listed.',
  'AI answers are approved by owner or manager.',
  'Chat clearly identifies itself as AI.',
  'WhatsApp, phone or form handover is visible.',
  'Final price, booking, complaint and payment go to a human.',
  'One person owns replies and follow-up records.',
  'Sensitive questions were tested before launch.',
];
const RESULTS = [
  'Start with WhatsApp and form first. Your inquiry process needs basic clarity first. Fix website information, WhatsApp message and reply ownership before adding AI chat.',
  'Close, fix the missing items before AI launch. You have a base, but missing items can create wrong answers or lost inquiries. Complete the checklist, then test again.',
  'Ready for a careful AI chat pilot with human handover. You can pilot AI chat for approved common questions. Keep human handover visible and review answers monthly.',
];

export default function InquiryFlowBuilder() {
  const [businessType, setBusinessType] = useState(BUSINESS_TYPES[0]);
  const [service, setService] = useState('');
  const [area, setArea] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [contact, setContact] = useState(CONTACTS[0]);
  const [done, setDone] = useState<boolean[]>(Array(CHECKS.length).fill(false));
  const [copied, setCopied] = useState('');
  const [scored, setScored] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const score = done.filter(Boolean).length;
  const result = score <= 4 ? RESULTS[0] : score <= 6 ? RESULTS[1] : RESULTS[2];
  const serviceText = service.trim() || 'your service';
  const message = `Hello, I saw your website. I want to know about ${serviceText}.${area.trim() ? ` My area is ${area.trim()}.` : ''} My goal is: ${goal.toLowerCase()}. This is about a ${businessType.toLowerCase()}. Please reply by ${contact.toLowerCase()}.`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied('Message copied.'); }
    catch { setCopied('Copy failed in this browser. Select the message text and copy it manually.'); }
  };
  const clear = () => { setBusinessType(BUSINESS_TYPES[0]); setService(''); setArea(''); setGoal(GOALS[0]); setContact(CONTACTS[0]); setCopied(''); };
  const selectClass = 'mt-2 min-h-[48px] w-full rounded-2xl border border-aqua-200 bg-white px-4 py-2 text-lg text-navy-900 dark:bg-navy-950 dark:text-white';
  const inputClass = selectClass;

  return (
    <section id="inquiry-flow-builder" aria-label="Inquiry flow builder and AI readiness checker" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Build your inquiry flow</h2>
      <p className="mt-3 text-lg leading-relaxed">Build a clean WhatsApp pre-filled message, then check whether AI chat is ready to launch. This tool only creates text on your device. It does not send a message and does not collect your data.</p>

      <h3 className="mt-7 text-xl font-bold dark:text-white">Part A: WhatsApp message builder</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-base font-semibold" htmlFor="inquiry-business-type">Business type
          <select id="inquiry-business-type" value={businessType} onChange={(e) => setBusinessType(e.target.value)} className={selectClass}>{BUSINESS_TYPES.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
        <label className="block text-base font-semibold" htmlFor="inquiry-goal">Goal
          <select id="inquiry-goal" value={goal} onChange={(e) => setGoal(e.target.value)} className={selectClass}>{GOALS.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
        <label className="block text-base font-semibold" htmlFor="inquiry-service">Service needed ({service.length} of 80 characters)
          <input id="inquiry-service" type="text" maxLength={80} value={service} onChange={(e) => setService(e.target.value)} placeholder="Example: portfolio website" className={inputClass} />
        </label>
        <label className="block text-base font-semibold" htmlFor="inquiry-area">Visitor area ({area.length} of 60 characters)
          <input id="inquiry-area" type="text" maxLength={60} value={area} onChange={(e) => setArea(e.target.value)} placeholder="Example: Tangail" className={inputClass} />
        </label>
        <label className="block text-base font-semibold" htmlFor="inquiry-contact">Preferred contact
          <select id="inquiry-contact" value={contact} onChange={(e) => setContact(e.target.value)} className={selectClass}>{CONTACTS.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
      </div>
      <label className="mt-5 block text-base font-semibold" htmlFor="inquiry-message">Generated message preview</label>
      <textarea id="inquiry-message" readOnly value={message} rows={4} className="mt-2 w-full rounded-2xl border border-aqua-200 bg-white p-4 text-lg leading-relaxed text-navy-900 dark:bg-navy-950 dark:text-white" />
      <p className="mt-2 text-base leading-relaxed">Check the number before sending on WhatsApp. Example text only, no message is sent from here.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copy} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">Copy message</button>
        <button type="button" onClick={clear} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Clear fields</button>
      </div>
      {copied && <p role="status" aria-live="polite" className="mt-3 text-lg">{copied}</p>}

      <h3 className="mt-8 text-xl font-bold dark:text-white">Part B: AI chat readiness checker</h3>
      <p className="mt-2 text-lg leading-relaxed">Tick yes for each item that is already true.</p>
      <ol className="mt-4 space-y-3">
        {CHECKS.map((label, i) => (
          <li key={label}>
            <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
              <input type="checkbox" checked={done[i]} onChange={() => { setDone(done.map((v, j) => (j === i ? !v : v))); setScored(false); }} className="mt-1 h-6 w-6 shrink-0 accent-[#0077B6]" />
              <span className={done[i] ? 'line-through opacity-60' : ''}>{label}</span>
            </label>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => { setScored(true); requestAnimationFrame(() => resultRef.current?.focus()); }} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">Show readiness result</button>
        <button type="button" onClick={() => { setDone(Array(CHECKS.length).fill(false)); setScored(false); }} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset checker</button>
      </div>
      {scored && (
        <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-white p-5 dark:bg-navy-950">
          <h4 ref={resultRef} tabIndex={-1} className="text-xl font-bold dark:text-white">Readiness score: {score} of 8</h4>
          <p className="mt-2 text-lg leading-relaxed">{result}</p>
          <p className="mt-3 text-lg leading-relaxed">Plan your website inquiry flow with Shafol: <a className="font-bold underline" href="tel:+8801521749687">01521-749687</a> or <a className="font-bold underline" href="https://shafol.dpdns.org">shafol.dpdns.org</a>. <Link className="font-bold underline" to="/contact">Contact Shafol</Link>.</p>
        </div>
      )}
      <noscript>
        <div className="mt-5 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
          <p>Without JavaScript, use the message templates in Section 5 and the readiness checklist in Section 8 as static text.</p>
        </div>
      </noscript>
    </section>
  );
}
