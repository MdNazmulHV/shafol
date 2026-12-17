import { useState } from 'react';

const ITEMS = [
  'Legal business name, spelled the same way everywhere',
  'Office address in Bangladesh, with area and city',
  'Business email on your own domain, if you have one',
  'Phone and WhatsApp number that a real person answers',
  'Named contact person with role',
  'Honest product category list you can genuinely source',
  'Markets you have actually shipped to or currently serve',
  'Factory selection process, without naming partners without permission',
  'Quality control steps written in order',
  'Accurate compliance wording, with no copied claims',
  'Real office and team photos with permission',
  'Contact form tested and working on mobile',
];

export default function TrustChecklist() {
  const [checked, setChecked] = useState<boolean[]>(Array(ITEMS.length).fill(false));
  const [copied, setCopied] = useState(false);
  const count = checked.filter(Boolean).length;
  const message = count === 12
    ? 'Buyer ready on content. Now test it on a phone.'
    : count >= 9
      ? 'Nearly buyer ready. Check every claim once more.'
      : count >= 5
        ? 'Good base. Close the proof gaps next.'
        : 'Start with identity and contact details.';
  const toggle = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
    setCopied(false);
  };
  const copy = async () => {
    const text = ['Garment buying house trust checklist', `${count} of 12 ready`, ...ITEMS.map((item, i) => `${checked[i] ? '[x]' : '[ ]'} ${item}`), message].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="trust-checklist" aria-label="Garment buying house trust checklist" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Trust Checklist: is your buying house website buyer ready?</h2>
      <p className="mt-3 text-lg leading-relaxed">Tick each item your website already shows clearly. This checklist runs on your device. Nothing is sent to Shafol unless you message us.</p>
      <p className="mt-4 text-base font-semibold" aria-live="polite">{count} of 12 ready. {message}</p>
      <div className="mt-2 h-3 overflow-hidden rounded-full bg-white dark:bg-navy-950" aria-hidden="true"><div className="h-full rounded-full bg-[#00B4D8] transition-all duration-300" style={{ width: `${(count / ITEMS.length) * 100}%` }} /></div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {ITEMS.map((item, i) => (
          <label key={item} className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
            <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} className="mt-1 h-6 w-6 shrink-0 accent-[#00B4D8]" />
            <span className={checked[i] ? 'line-through opacity-70' : ''}>{item}</span>
          </label>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={copy} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">{copied ? 'Checklist copied' : 'Copy my checklist'}</button>
        <button type="button" onClick={() => window.print()} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Print checklist</button>
        <a className="inline-flex min-h-[48px] items-center rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white" href={`https://wa.me/8801521749687?text=${encodeURIComponent(`Hello Shafol, I did the buying house trust checklist. ${count} of 12 ready. I want to discuss my website.`)}`} target="_blank" rel="noreferrer">Talk to Shafol on WhatsApp</a>
        <button type="button" onClick={() => { setChecked(Array(ITEMS.length).fill(false)); setCopied(false); }} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset checklist</button>
      </div>
      <p className="mt-4 text-base leading-relaxed">No score is stored or sent anywhere. WhatsApp opens only if you tap the button, and you can edit the message before sending.</p>
      <noscript><p className="mt-4 text-lg leading-relaxed">Without JavaScript, use the 12 items above as a plain readable list and tick them on paper.</p></noscript>
    </section>
  );
}
