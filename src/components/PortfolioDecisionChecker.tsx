import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const QUESTIONS = [
  { q: 'What is your main goal?', options: ['Job application profile', 'Freelance client inquiries', 'Consulting or leadership profile', 'Business or brand presence'], scores: [0, 1, 2, 2] },
  { q: 'How much proof will you show?', options: ['Few similar projects', 'Several projects with different stories', 'Services plus projects plus writing'], scores: [0, 1, 2] },
  { q: 'Do you need separate pages?', options: ['One page is enough', 'A few pages', 'Many pages including blog or resources'], scores: [0, 1, 2] },
  { q: 'How should visitors contact you?', options: ['Email or form only', 'Phone or WhatsApp', 'Structured inquiry with service selection'], scores: [0, 1, 2] },
  { q: 'How often will you update?', options: ['Rarely', 'Every few months', 'Every month'], scores: [0, 1, 2] },
  { q: 'How unique must the design feel?', options: ['Clean and standard is fine', 'Should match my field', 'Must stand apart from similar profiles'], scores: [0, 1, 2] },
];

const RESULTS = [
  { band: '0 to 4', title: 'Start simple, but keep proof honest.', body: 'A template or simple profile can work if your content fits. Prepare clear text, selected projects and one contact path.', next: 'See Shafol packages.' },
  { band: '5 to 8', title: 'A small custom profile fits you better.', body: 'Your proof or pages need more control than a standard template gives. Plan pages first, then design.', next: 'Talk to Shafol: 01521-749687.' },
  { band: '9 to 12', title: 'Plan a custom website from the start.', body: 'Your goal, proof and inquiry flow need a structure built around you. List pages and content before choosing a package.', next: 'Visit shafol.dpdns.org.' },
];

export default function PortfolioDecisionChecker() {
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null));
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState('');
  const [editing, setEditing] = useState(false);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const done = answers.every((a) => a !== null);
  const score = answers.reduce<number>((sum, a, i) => sum + (a === null ? 0 : QUESTIONS[i].scores[a]), 0);
  const result = score <= 4 ? RESULTS[0] : score <= 8 ? RESULTS[1] : RESULTS[2];
  const copyText = `${result.title} Score ${score} of 12 (band ${result.band}). ${result.body} Next step: ${result.next}`;

  useEffect(() => { if (done && !editing) resultRef.current?.focus(); }, [done, editing]);

  const choose = (option: number) => {
    const next = [...answers];
    next[step] = option;
    setAnswers(next);
    setCopied('');
    if (step < QUESTIONS.length - 1) setStep(step + 1); else setEditing(false);
  };
  const restart = () => { setAnswers(Array(QUESTIONS.length).fill(null)); setStep(0); setCopied(''); setEditing(false); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(copyText); setCopied('Result copied.'); }
    catch { setCopied('Copy failed in this browser. Select the result text and copy it manually.'); }
  };

  return (
    <section id="decision-checker" aria-label="Template vs custom decision checker" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Template vs custom: 1-minute decision checker</h2>
      <p className="mt-3 text-lg leading-relaxed">Answer 6 questions. No name, phone or email is collected and no data leaves your browser.</p>
      {(!done || editing) && (
        <div className="mt-5">
          <p className="text-base font-semibold" aria-live="polite">Question {step + 1} of 6</p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white dark:bg-navy-950" aria-hidden="true"><div className="h-full rounded-full bg-[#00B4D8] transition-all duration-300" style={{ width: `${((step + 1) / 6) * 100}%` }} /></div>
          <fieldset className="mt-5 rounded-2xl bg-white p-4 dark:bg-navy-950">
            <legend className="float-left w-full text-lg font-bold leading-relaxed">{QUESTIONS[step].q}</legend>
            <div className="clear-both space-y-2 pt-3">
              {QUESTIONS[step].options.map((label, i) => (
                <label key={label} className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2 text-lg leading-relaxed ${answers[step] === i ? 'border-navy-900 bg-navy-900 text-white' : 'border-aqua-200 bg-white text-navy-900 dark:bg-navy-900 dark:text-white'}`}>
                  <input type="radio" name={`portfolio-decision-${step}`} checked={answers[step] === i} onChange={() => choose(i)} className="h-5 w-5 shrink-0 accent-[#0077B6]" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 disabled:opacity-50 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Back</button>
            <button type="button" onClick={restart} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Restart checker</button>
          </div>
        </div>
      )}
      {done && !editing && (
        <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-white p-5 dark:bg-navy-950">
          <h3 ref={resultRef} tabIndex={-1} className="text-xl font-bold dark:text-white">{result.title}</h3>
          <p className="mt-2 text-lg leading-relaxed">Score: {score} of 12 (band {result.band}). {result.body}</p>
          <p className="mt-3 text-lg leading-relaxed">
            {score <= 4 && <Link className="font-bold underline" to="/pricing">See Shafol packages</Link>}
            {score >= 5 && score <= 8 && <>Talk to Shafol: <a className="font-bold underline" href="tel:+8801521749687">01521-749687</a> or <Link className="font-bold underline" to="/contact">contact Shafol</Link>.</>}
            {score >= 9 && <>Visit <a className="font-bold underline" href="https://shafol.dpdns.org">shafol.dpdns.org</a> or <Link className="font-bold underline" to="/pricing">compare Shafol packages</Link>.</>}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={copy} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">Copy result</button>
            <button type="button" onClick={() => { setStep(0); setEditing(true); }} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Change answers</button>
            <button type="button" onClick={restart} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Restart checker</button>
          </div>
          {copied && <p role="status" aria-live="polite" className="mt-3 text-lg">{copied}</p>}
        </div>
      )}
      <noscript>
        <div className="mt-5 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
          <p>Without JavaScript, answer the 6 questions in Section 5 above and count mostly first, second or third options. Mostly first options: a template may be enough. Mixed answers: a small custom profile is likely better. Mostly last options: plan a custom website.</p>
        </div>
      </noscript>
    </section>
  );
}
