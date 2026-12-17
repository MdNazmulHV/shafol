import { useState } from 'react';
import { Link } from 'react-router-dom';

const QUESTIONS = [
  { q: 'Do you have one official website with your business name, services and phone in plain text?', fix: 'Publish a simple home, services and contact page first.' },
  { q: 'Is your phone number identical on your website, Google profile and Facebook Page?', fix: 'Pick one format and update every profile this week.' },
  { q: 'Does each main service have its own clear section or page?', fix: 'Split services so each one can be found and quoted on its own.' },
  { q: 'Do you answer price, time and booking questions directly?', fix: 'Add five real customer questions with direct answers.' },
  { q: 'Are your town and service area stated in words, not only on a map?', fix: 'Write the areas you serve in plain text.' },
  { q: 'Are your opening hours current everywhere?', fix: 'Update hours on every profile in the same week.' },
  { q: 'Do you have genuine customer reviews you earned honestly?', fix: 'Ask recent happy customers, once and politely, for an honest review.' },
  { q: 'Do you show real work examples with permission?', fix: 'Add one honest example and label any demo as a demo.' },
  { q: 'Can a visitor tap to call you from a phone in under ten seconds?', fix: 'Put a tappable phone number near the top of every page.' },
  { q: 'Have you updated your pages in the last three months?', fix: 'Review prices, hours and services, then date the update.' },
];

export default function AiAnswerReadinessChecker() {
  const [answers, setAnswers] = useState<(boolean | null)[]>(Array(QUESTIONS.length).fill(null));
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.filter((a) => a === true).length * 10;
  const band = score <= 30 ? 'Hard to find. Start with one clear website and matching profiles.' : score <= 70 ? 'Getting clear. Your facts exist but gaps remain.' : score <= 90 ? 'Easy to verify. Fix the last gaps and keep details fresh.' : 'Clear and consistent. Keep publishing helpful answers and genuine proof.';
  const fixes = QUESTIONS.filter((_, i) => answers[i] === false);
  return (
    <section aria-label="AI answer readiness checker" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Check your AI answer readiness</h2>
      <p className="mt-3 text-lg leading-relaxed">Answer honestly. This is a self-check, not a ranking promise. No data leaves your browser and no name, phone or email is collected.</p>
      <div className="mt-6" aria-label={`Answered ${answered} of ${QUESTIONS.length} questions, score ${score} of 100`}>
        <div className="flex items-center justify-between text-base font-semibold"><span>Progress</span><span>{answered} of {QUESTIONS.length} answered, score {score} of 100</span></div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white dark:bg-navy-950"><div className="h-full rounded-full bg-[#00B4D8] transition-all duration-300" style={{ width: `${answered * 10}%` }} /></div>
      </div>
      <div className="mt-5 space-y-3">
        {QUESTIONS.map((item, i) => (
          <fieldset key={item.q} className="rounded-2xl bg-white p-4 dark:bg-navy-950">
            <legend className="float-left w-full text-lg leading-relaxed"><strong>{i + 1}.</strong> {item.q}</legend>
            <div className="clear-both flex flex-wrap gap-2 pt-3">
              {([true, false] as const).map((v) => (
                <label key={String(v)} className={`flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border px-5 py-2 text-base font-semibold ${answers[i] === v ? 'border-navy-900 bg-navy-900 text-white' : 'border-aqua-200 bg-white text-navy-900 dark:bg-navy-900 dark:text-white'}`}>
                  <input type="radio" name={`ai-readiness-${i}`} checked={answers[i] === v} onChange={() => setAnswers(answers.map((a, j) => (j === i ? v : a)))} className="h-5 w-5 accent-[#0077B6]" />
                  {v ? 'Yes' : 'No'}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-white p-4 dark:bg-navy-950">
        <p className="text-lg font-semibold">Score: {score} of 100. {band}</p>
        {fixes.length > 0 && (<><p className="mt-3 text-lg font-semibold">Your fixes, in order:</p><ul className="mt-2 list-disc space-y-2 pl-6 text-lg leading-relaxed">{fixes.map((f) => <li key={f.fix}>{f.fix}</li>)}</ul></>)}
        <p className="mt-4 text-lg leading-relaxed">Want help building the clear website first? Call Shafol on 01521-749687 or <Link className="underline" to="/contact">contact Shafol</Link>.</p>
      </div>
      <button type="button" onClick={() => setAnswers(Array(QUESTIONS.length).fill(null))} className="mt-5 min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset checker</button>
    </section>
  );
}
