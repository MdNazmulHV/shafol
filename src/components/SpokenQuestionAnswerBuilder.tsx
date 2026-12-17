import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SpokenQuestionAnswerBuilder() {
  const [question, setQuestion] = useState('');
  const [service, setService] = useState('');
  const [price, setPrice] = useState('');
  const [time, setTime] = useState('');
  const [area, setArea] = useState('');
  const [phone, setPhone] = useState('');
  const [language, setLanguage] = useState('both');
  const [copied, setCopied] = useState('');

  const q = question.trim().replace(/\s+/g, ' ');
  const isExample = !q && !service.trim() && !price.trim() && !time.trim() && !area.trim() && !phone.trim();
  const heading = q || 'Tangail e website banate khoroch koto?';

  const english: string[] = [];
  if (service.trim() && price.trim()) english.push(`${service.trim()} starts at Tk ${price.trim()}. The final price depends on the work you need.`);
  else if (service.trim()) english.push(`We offer ${service.trim()}. Call or WhatsApp for the exact price for your work.`);
  else if (price.trim()) english.push(`Price starts at Tk ${price.trim()}. The final price depends on the work you need.`);
  if (time.trim()) english.push(`Time needed: ${time.trim()}.`);
  if (area.trim()) english.push(`We serve ${area.trim()}.`);
  if (phone.trim()) english.push(`Call or WhatsApp ${phone.trim()} to ask your question.`);

  const bangla: string[] = [];
  if (service.trim() && price.trim()) bangla.push(`${service.trim()} শুরু Tk ${price.trim()} থেকে। শেষ দাম কাজের উপর নির্ভর করবে।`);
  else if (service.trim()) bangla.push(`আমরা ${service.trim()} সার্ভিস দিই। সঠিক দাম জানতে কল বা WhatsApp করুন।`);
  else if (price.trim()) bangla.push(`দাম শুরু Tk ${price.trim()} থেকে। শেষ দাম কাজের উপর নির্ভর করবে।`);
  if (time.trim()) bangla.push(`সময় লাগবে: ${time.trim()}।`);
  if (area.trim()) bangla.push(`আমরা ${area.trim()} এলাকায় সার্ভিস দিই।`);
  if (phone.trim()) bangla.push(`কল বা WhatsApp করুন ${phone.trim()}।`);

  const exampleAnswer = 'Website packages start at Tk 3,999. The first draft is ready in 7 days. We are based in Tangail and work across Bangladesh. Call or WhatsApp 01521-749687.';
  const parts: string[] = [];
  if (language === 'english' || language === 'both') parts.push(english.join(' '));
  if (language === 'bangla' || language === 'both') parts.push(bangla.join(' '));
  const answer = isExample ? exampleAnswer : parts.filter(Boolean).join(' ');
  const words = answer ? answer.split(/\s+/).filter(Boolean).length : 0;
  const draftText = `${heading}\n${answer}`;
  const waText = `Hello Shafol, here is my spoken question answer draft:\n${draftText}`;

  const copy = async () => {
    try { await navigator.clipboard.writeText(draftText); setCopied('Draft copied.'); }
    catch { setCopied('Copy failed in this browser. Select the preview text and copy it manually.'); }
  };
  const reset = () => {
    setQuestion(''); setService(''); setPrice(''); setTime(''); setArea(''); setPhone(''); setLanguage('both'); setCopied('');
  };
  const inputClass = 'mt-2 min-h-[48px] w-full rounded-2xl border border-aqua-200 bg-white px-4 py-2 text-lg text-navy-900 dark:bg-navy-950 dark:text-white';

  return (
    <section id="spoken-question-answer-builder" aria-label="Spoken question answer builder" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Spoken Question Answer Builder</h2>
      <p className="mt-3 text-lg leading-relaxed">Turn one real customer question into a ready FAQ block. No account, no submission, and no data leaves your phone. Nothing is invented: only what you type is used.</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="grid gap-4">
          <label className="block text-base font-semibold" htmlFor="spoken-question">Customer question as spoken
            <input id="spoken-question" type="text" maxLength={140} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Tangail e website banate khoroch koto?" className={inputClass} />
          </label>
          <label className="block text-base font-semibold" htmlFor="spoken-service">Service name
            <input id="spoken-service" type="text" maxLength={80} value={service} onChange={(e) => setService(e.target.value)} placeholder="Example: business website" className={inputClass} />
          </label>
          <label className="block text-base font-semibold" htmlFor="spoken-price">Starting price in Tk (optional)
            <input id="spoken-price" type="number" min="0" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Example: 3999" className={inputClass} />
          </label>
          <label className="block text-base font-semibold" htmlFor="spoken-time">Time needed
            <input id="spoken-time" type="text" maxLength={60} value={time} onChange={(e) => setTime(e.target.value)} placeholder="Example: first draft in 7 days" className={inputClass} />
          </label>
          <label className="block text-base font-semibold" htmlFor="spoken-area">Area served
            <input id="spoken-area" type="text" maxLength={80} value={area} onChange={(e) => setArea(e.target.value)} placeholder="Example: Tangail and across Bangladesh" className={inputClass} />
          </label>
          <label className="block text-base font-semibold" htmlFor="spoken-phone">Phone or WhatsApp number (optional)
            <input id="spoken-phone" type="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Example: 01521-749687" className={inputClass} />
          </label>
          <label className="block text-base font-semibold" htmlFor="spoken-language">Language of the answer draft
            <select id="spoken-language" value={language} onChange={(e) => setLanguage(e.target.value)} className={inputClass}>
              <option value="english">English</option>
              <option value="bangla">Bangla summary</option>
              <option value="both">Both</option>
            </select>
          </label>
        </div>
        <div>
          <div aria-live="polite" className="rounded-2xl bg-white p-5 dark:bg-navy-950 lg:sticky lg:top-24">
            {isExample && <p className="text-base font-semibold">Example preview. Type your own question to replace it.</p>}
            <h3 className="mt-2 text-xl font-bold dark:text-white">{heading}</h3>
            <p className="mt-2 text-lg leading-relaxed">{answer || 'Your direct answer will appear here as you type.'}</p>
            <p className="mt-3 text-base">Answer length: {words} words.{words > 60 ? ' Long answer. Try to answer in the first two or three sentences, then add detail below.' : ''}</p>
            {!isExample && !price.trim() && <p className="mt-2 text-base">No starting price added. Customers ask koto taka first. Add a starting price if you can.</p>}
            {!isExample && !area.trim() && <p className="mt-2 text-base">No area added. Local questions need an area, for example Tangail Sadar.</p>}
            {!isExample && !phone.trim() && <p className="mt-2 text-base">No contact added. Every answer needs a next step, such as call or WhatsApp.</p>}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={copy} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">Copy draft</button>
            <a className="inline-flex min-h-[48px] items-center rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white" href={`https://wa.me/8801521749687?text=${encodeURIComponent(waText)}`} target="_blank" rel="noreferrer">WhatsApp this draft to Shafol</a>
            <Link className="inline-flex min-h-[48px] items-center rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white" to="/pricing">See packages</Link>
            <button type="button" onClick={reset} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset builder</button>
          </div>
          {copied && <p role="status" aria-live="polite" className="mt-3 text-lg">{copied}</p>}
        </div>
      </div>
      <noscript>
        <div className="mt-5 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
          <p>Without JavaScript, use Sections 2 and 4 above: write the customer question as a heading, then answer with starting price, time, area and contact in the first two or three sentences.</p>
        </div>
      </noscript>
    </section>
  );
}
