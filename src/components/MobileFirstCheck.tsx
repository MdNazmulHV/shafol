import { useState } from 'react';
import { Link } from 'react-router-dom';

const CHECKS = [
  { label: 'Home page opens acceptably on mobile data with Wi-Fi off.', fix: 'Compress photos, use one strong image per section and test again on mobile data with Wi-Fi off.' },
  { label: 'First screen shows what the business does and where it is.', fix: 'Put the business name, one plain service sentence, area and a call or WhatsApp button in the first screen.' },
  { label: 'Call button opens the dialler with the correct number.', fix: 'Make the phone number a tap to call link with the correct number, not plain text or text inside an image.' },
  { label: 'WhatsApp button opens a chat with a ready first message.', fix: 'Link WhatsApp with a ready first message so the customer does not have to think of the first line.' },
  { label: 'Price is found in two taps or fewer.', fix: 'Publish the price or starting price plainly where a phone visitor can find it in seconds.' },
  { label: 'Location and hours are found, and directions open in one tap.', fix: 'Show the address or area, opening hours including Friday, and a map link that opens in the phone map app.' },
  { label: 'Bangla text is readable without zooming.', fix: 'Use short Bangla lines, clear line spacing and a font size that needs no pinch zoom, checked on a real Android phone.' },
  { label: 'Menu reaches every main page without guessing.', fix: 'Use plain menu names such as Home, Services, Price, Work and Contact, opening in one tap.' },
];

export default function MobileFirstCheck() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(Array(CHECKS.length).fill(null));
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.filter((a) => a === true).length;
  const complete = answered === CHECKS.length;
  const failed = CHECKS.filter((_, i) => answers[i] === false);
  const band = score >= 7
    ? 'Strong mobile base. Fix the remaining point and keep testing on a real phone.'
    : score >= 4
      ? 'Usable, but customers are working too hard. Fix the failed points in the order listed below.'
      : 'The phone experience is blocking customers. Fix the first screen, speed, and contact buttons before anything else.';
  const waText = complete
    ? `Hello Shafol, I did the five minute mobile check. My score is ${score} of 8.${failed.length ? ` Failed checks: ${failed.map((f) => f.label).join(' ')}` : ' All checks passed.'}`
    : 'Hello Shafol, I want a mobile first check for my website.';
  const choose = (i: number, value: boolean) => {
    const next = [...answers];
    next[i] = value;
    setAnswers(next);
  };

  return (
    <section id="mobile-first-check" aria-label="Mobile first check, five minute self test" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Mobile First Check: five minute self test</h2>
      <p className="mt-3 text-lg leading-relaxed">Open your site, or a demo, on your phone and answer yes or no for each check. No account, no form submission, and no data leaves your phone.</p>
      <p className="mt-4 text-base font-semibold" aria-live="polite">{answered === 0 ? 'Answer the 8 checks to see your score.' : `Score so far: ${score} of 8 (${answered} answered)`}</p>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-white dark:bg-navy-950" aria-hidden="true"><div className="h-full rounded-full bg-[#00B4D8] transition-all duration-300" style={{ width: `${(answered / CHECKS.length) * 100}%` }} /></div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {CHECKS.map((check, i) => (
          <div key={check.label} className="rounded-2xl bg-white p-4 dark:bg-navy-950">
            <p className="text-lg font-semibold leading-relaxed">{i + 1}. {check.label}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" aria-pressed={answers[i] === true} onClick={() => choose(i, true)} className={`min-h-[48px] flex-1 rounded-full px-5 py-2 font-semibold active:scale-[0.97] ${answers[i] === true ? 'bg-navy-900 text-white' : 'border border-aqua-300 bg-white text-navy-900 dark:bg-navy-900 dark:text-white'}`}>Yes</button>
              <button type="button" aria-pressed={answers[i] === false} onClick={() => choose(i, false)} className={`min-h-[48px] flex-1 rounded-full px-5 py-2 font-semibold active:scale-[0.97] ${answers[i] === false ? 'bg-navy-900 text-white' : 'border border-aqua-300 bg-white text-navy-900 dark:bg-navy-900 dark:text-white'}`}>No</button>
            </div>
          </div>
        ))}
      </div>
      {complete && (
        <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-white p-5 dark:bg-navy-950">
          <h3 className="text-xl font-bold dark:text-white">Your result: {score} of 8</h3>
          <p className="mt-2 text-lg leading-relaxed">{band}</p>
          {failed.length > 0 && (
            <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-relaxed">
              {failed.map((f) => <li key={f.label}><strong>{f.label}</strong> Fix: {f.fix}</li>)}
            </ul>
          )}
        </div>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <a className="inline-flex min-h-[48px] items-center rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]" href={`https://wa.me/8801521749687?text=${encodeURIComponent(waText)}`} target="_blank" rel="noreferrer">WhatsApp my result to Shafol</a>
        <Link className="inline-flex min-h-[48px] items-center rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white" to="/pricing">See packages</Link>
        <button type="button" onClick={() => setAnswers(Array(CHECKS.length).fill(null))} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset check</button>
      </div>
      <noscript>
        <div className="mt-5 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
          <p>Without JavaScript, use the eight checks in Section 7 above as a plain list and write down every point that fails. That list is your repair list, in order.</p>
        </div>
      </noscript>
    </section>
  );
}
