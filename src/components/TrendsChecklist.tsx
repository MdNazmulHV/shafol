import { useState } from 'react';

const CATEGORIES = [
  { name: 'Business and Industrial', tip: 'Good for services, B2B offers, buying houses, and local business topics.' },
  { name: 'Computers and Electronics', tip: 'Good for websites, software, AI tools, and digital services.' },
  { name: 'Internet and Telecom', tip: 'Good for online marketing, social media, and e-commerce topics.' },
  { name: 'Jobs and Education', tip: 'Good for student portfolio, career, internship, and course topics.' },
];

const STEPS = [
  'Set the country: Bangladesh for local customers, Worldwide for foreign clients.',
  'Ignore the search box at first. Broad keywords are crowded.',
  'Open Category and pick your industry.',
  'Pick a rising topic, not only a top topic.',
  'Go one level deeper into a specific subtopic.',
  'Check intent: learning, comparing, or ready to buy.',
  'Publish one useful page and link it to your service and pricing pages.',
];

export default function TrendsChecklist() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [done, setDone] = useState<boolean[]>(Array(STEPS.length).fill(false));
  const count = done.filter(Boolean).length;
  const percent = Math.round((count / STEPS.length) * 100);
  return (
    <section aria-label="Interactive Google Trends category checklist" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Try it now: category picker and 7 step checklist</h2>
      <p className="mt-3 text-lg leading-relaxed">Pick your category first, then tick each step as you do it in Google Trends. Your progress updates as you go.</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose a Google Trends category">
        {CATEGORIES.map((c) => (
          <button key={c.name} type="button" onClick={() => setCategory(c)} aria-pressed={category.name === c.name} className={`min-h-[48px] rounded-full px-4 py-2 text-base font-semibold transition active:scale-[0.97] ${category.name === c.name ? 'bg-navy-900 text-white' : 'bg-white text-navy-900 border border-aqua-200 dark:bg-navy-950 dark:text-white'}`}>
            {c.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-lg leading-relaxed"><strong>{category.name}:</strong> {category.tip}</p>
      <div className="mt-6" aria-label={`Checklist progress ${percent} percent`}>
        <div className="flex items-center justify-between text-base font-semibold"><span>Progress</span><span>{count} of {STEPS.length} steps, {percent}%</span></div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white dark:bg-navy-950"><div className="h-full rounded-full bg-aqua-500 transition-all duration-300" style={{ width: `${percent}%` }} /></div>
      </div>
      <ol className="mt-5 space-y-3">
        {STEPS.map((step, i) => (
          <li key={step}>
            <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
              <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, j) => (j === i ? !v : v)))} className="mt-1 h-6 w-6 shrink-0 accent-[#0077B6]" />
              <span className={done[i] ? 'line-through opacity-60' : ''}><strong>Step {i + 1}.</strong> {step}</span>
            </label>
          </li>
        ))}
      </ol>
      {count === STEPS.length && <p className="mt-5 text-lg font-semibold">Done. You now have one specific topic. Write the page, answer the question in the first paragraph, and link it to your service page.</p>}
      <button type="button" onClick={() => setDone(Array(STEPS.length).fill(false))} className="mt-5 min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset checklist</button>
    </section>
  );
}
