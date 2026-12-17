import { useState } from 'react';
import { Link } from 'react-router-dom';

const FIELDS = [
  { name: 'Marketing and social media', order: ['Home', 'Work', 'Skills', 'Experience', 'About', 'CV', 'Contact'], proof: 'Show campaigns, captions, posters or content calendars with your exact role.' },
  { name: 'Design and creative', order: ['Home', 'Work', 'About', 'Skills', 'Experience', 'CV', 'Contact'], proof: 'Show finished pieces first, then process and tools.' },
  { name: 'Business and management', order: ['Home', 'Experience', 'Work', 'Skills', 'About', 'CV', 'Contact'], proof: 'Show projects, reports, events and your part in each result.' },
  { name: 'Writing and media', order: ['Home', 'Work', 'About', 'Experience', 'Skills', 'CV', 'Contact'], proof: 'Link published pieces and name your role on each one.' },
  { name: 'Technology and web', order: ['Home', 'Work', 'Skills', 'Experience', 'About', 'CV', 'Contact'], proof: 'Link live work, state your role and label practice pieces honestly.' },
  { name: 'Teaching and community', order: ['Home', 'Experience', 'Work', 'About', 'Skills', 'CV', 'Contact'], proof: 'Show sessions, materials and community roles with dates.' },
];
const CHECKS = [
  { label: 'Headline names the role I want.', fix: 'Rewrite the headline to name the role, place and one proof line.' },
  { label: 'Three to six projects chosen.', fix: 'Pick your strongest pieces and remove thin or duplicate work.' },
  { label: 'Each project states my exact role.', fix: 'Add role, date and what you made to every project.' },
  { label: 'Team and practice work labelled honestly.', fix: 'Label team scope and practice pieces clearly.' },
  { label: 'About section is short and current.', fix: 'Cut the about section to five to eight short lines.' },
  { label: 'Skills list only what I can demonstrate.', fix: 'Remove any skill you could not show in a small task.' },
  { label: 'CV is current and matches the site.', fix: 'Update dates and titles so CV and site agree.' },
  { label: 'Contact route tested on a phone.', fix: 'Open the site on a phone and test work, CV and contact taps.' },
];

export default function PortfolioSectionBuilder() {
  const [field, setField] = useState(FIELDS[0]);
  const [done, setDone] = useState<boolean[]>(Array(CHECKS.length).fill(false));
  const [copied, setCopied] = useState('');
  const score = done.filter(Boolean).length;
  const fixes = CHECKS.filter((_, i) => !done[i]).slice(0, 3);
  const band = score <= 3 ? 'Starting out. Do the three fixes below first, then build.' : score <= 6 ? 'Nearly ready. Finish the fixes below before you apply.' : 'Ready to share. Add the link to your CV and professional profiles.';
  const copyText = [`Field: ${field.name}`, `Section order: ${field.order.join(', ')}`, `Proof prompt: ${field.proof}`, `Readiness score: ${score} of 8. ${band}`, 'Next fixes:', ...fixes.map((f, i) => `${i + 1}. ${f.fix}`)].join('\n');
  const copy = async () => {
    try { await navigator.clipboard.writeText(copyText); setCopied('Checklist copied.'); }
    catch { setCopied('Copy failed in this browser. Select the text in the box below and copy it manually.'); }
  };
  return (
    <section aria-label="Portfolio section builder" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Build your section order</h2>
      <p className="mt-3 text-lg leading-relaxed">Pick your target field and tick what you already have. Get your section order and next fixes. No data leaves your browser and no name, email or phone is collected.</p>
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose your target field">
        {FIELDS.map((f) => (
          <button key={f.name} type="button" onClick={() => setField(f)} aria-pressed={field.name === f.name} className={`min-h-[48px] rounded-full px-4 py-2 text-base font-semibold transition active:scale-[0.97] ${field.name === f.name ? 'bg-navy-900 text-white' : 'bg-white text-navy-900 border border-aqua-200 dark:bg-navy-950 dark:text-white'}`}>{f.name}</button>
        ))}
      </div>
      <ol className="mt-5 space-y-3">
        {CHECKS.map((c, i) => (
          <li key={c.label}>
            <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
              <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, j) => (j === i ? !v : v)))} className="mt-1 h-6 w-6 shrink-0 accent-[#0077B6]" />
              <span className={done[i] ? 'line-through opacity-60' : ''}>{c.label}</span>
            </label>
          </li>
        ))}
      </ol>
      <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-white p-4 dark:bg-navy-950">
        <p className="text-lg leading-relaxed"><strong>Section order for {field.name}:</strong> {field.order.join(', ')}.</p>
        <p className="mt-2 text-lg leading-relaxed">{field.proof}</p>
        <p className="mt-3 text-lg font-semibold">Readiness score: {score} of 8. {band}</p>
        {fixes.length > 0 && (<><p className="mt-3 text-lg font-semibold">Next three fixes:</p><ol className="mt-2 list-decimal space-y-2 pl-6 text-lg leading-relaxed">{fixes.map((f) => <li key={f.fix}>{f.fix}</li>)}</ol></>)}
        <p className="mt-4 text-lg leading-relaxed">Want Shafol to build it? Packages from Tk 3,999, draft within 7 days. Call 01521-749687 or <Link className="underline" to="/pricing">compare Shafol packages</Link>.</p>
      </div>
      <label className="mt-5 block text-base font-semibold" htmlFor="portfolio-checklist-text">Your checklist as plain text</label>
      <textarea id="portfolio-checklist-text" readOnly value={copyText} rows={8} className="mt-2 w-full rounded-2xl border border-aqua-200 bg-white p-4 text-base text-navy-900 dark:bg-navy-950 dark:text-white" />
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copy} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">Copy checklist</button>
        <button type="button" onClick={() => { setDone(Array(CHECKS.length).fill(false)); setCopied(''); }} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset builder</button>
      </div>
      {copied && <p role="status" aria-live="polite" className="mt-3 text-lg">{copied}</p>}
    </section>
  );
}
