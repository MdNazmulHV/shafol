import { useState } from 'react';

const ROUTES = [
  { id: 'bkash', label: 'bKash merchant account', tasks: ['Confirm bKash merchant eligibility and required documents', 'Verify current bKash fees and who bears them', 'Verify current bKash limits', 'Verify current bKash settlement time and method', 'Verify the bKash refund process'] },
  { id: 'nagad', label: 'Nagad merchant account', tasks: ['Confirm Nagad merchant eligibility and required documents', 'Verify current Nagad fees and who bears them', 'Verify current Nagad limits', 'Verify current Nagad settlement time and method', 'Verify the Nagad refund process'] },
  { id: 'gateway', label: 'Payment gateway', tasks: ['Confirm gateway eligibility and required documents', 'Verify current gateway fees and who bears them', 'Verify current gateway limits', 'Verify current gateway settlement time and method', 'Verify the gateway refund process'] },
  { id: 'cod', label: 'Cash on delivery', tasks: ['Confirm courier cash collection process', 'Decide who pays delivery cost on a returned order', 'Write the cash on delivery wording for checkout'] },
  { id: 'manual', label: 'Manual transaction ID confirmation', tasks: ['Publish the correct payment number', 'Label the transaction ID field clearly at checkout', 'Write the order checking process for every transaction ID', 'Publish the support number for failed confirmations'] },
];

const READINESS = [
  'Delivery areas confirmed',
  'Delivery charges confirmed',
  'Return policy written',
  'Refund process verified',
  'Support number tested',
  'Test order completed',
];

export default function PaymentReadinessPlanner() {
  const [routes, setRoutes] = useState<string[]>([]);
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [ready, setReady] = useState<boolean[]>(Array(READINESS.length).fill(false));
  const [copied, setCopied] = useState(false);
  const selected = ROUTES.filter((r) => routes.includes(r.id));
  const tasks = selected.flatMap((r) => r.tasks);
  const remaining = tasks.filter((t) => !doneTasks.includes(t));
  const readyCount = ready.filter(Boolean).length;
  const firstReadyGap = READINESS.find((_, i) => !ready[i]);
  const nextAction = routes.length === 0
    ? 'Select at least one payment route to see its verification tasks.'
    : remaining.length > 0
      ? remaining[0]
      : firstReadyGap
        ? firstReadyGap
        : 'All listed checks are done. Do a final test order before launch.';
  const toggleRoute = (id: string) => {
    setRoutes(routes.includes(id) ? routes.filter((r) => r !== id) : [...routes, id]);
    setCopied(false);
  };
  const toggleTask = (task: string) => {
    setDoneTasks(doneTasks.includes(task) ? doneTasks.filter((t) => t !== task) : [...doneTasks, task]);
    setCopied(false);
  };
  const toggleReady = (i: number) => {
    const next = [...ready];
    next[i] = !next[i];
    setReady(next);
    setCopied(false);
  };
  const copy = async () => {
    const text = [
      'Payment readiness launch checklist',
      `Routes selected: ${selected.map((r) => r.label).join(', ') || 'none yet'}`,
      `Verification tasks remaining: ${remaining.length}`,
      ...remaining.map((t) => `[ ] ${t}`),
      `Shop readiness: ${readyCount} of 6`,
      ...READINESS.map((item, i) => `${ready[i] ? '[x]' : '[ ]'} ${item}`),
      `Next action: ${nextAction}`,
      'Fees, limits, and settlement times are not shown here because provider terms change. Verify current provider terms with bKash, Nagad, or your gateway.',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="payment-readiness-planner" aria-label="Payment readiness planner" className="mt-10 rounded-3xl border border-aqua-200 bg-aqua-50 p-5 dark:border-white/10 dark:bg-navy-900 sm:p-7">
      <h2 className="text-2xl font-bold dark:text-white">Payment Readiness Planner</h2>
      <p className="mt-3 text-lg leading-relaxed">Select the payment routes you plan to offer, then work through the verification tasks for each route. No data is stored or sent anywhere.</p>
      <p className="mt-4 rounded-2xl bg-white p-4 text-lg font-semibold leading-relaxed dark:bg-navy-950">Fees, limits, and settlement times are not shown here because provider terms change. Verify current provider terms with bKash, Nagad, or your gateway.</p>
      <h3 className="mt-6 text-xl font-bold dark:text-white">Step 1: payment routes</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {ROUTES.map((route) => (
          <label key={route.id} className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
            <input type="checkbox" checked={routes.includes(route.id)} onChange={() => toggleRoute(route.id)} className="mt-1 h-6 w-6 shrink-0 accent-[#00B4D8]" />
            <span>{route.label}</span>
          </label>
        ))}
      </div>
      {tasks.length > 0 && (
        <>
          <h3 className="mt-6 text-xl font-bold dark:text-white">Verification tasks for your routes</h3>
          <div className="mt-3 grid gap-3">
            {tasks.map((task) => (
              <label key={task} className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
                <input type="checkbox" checked={doneTasks.includes(task)} onChange={() => toggleTask(task)} className="mt-1 h-6 w-6 shrink-0 accent-[#00B4D8]" />
                <span className={doneTasks.includes(task) ? 'line-through opacity-70' : ''}>{task}</span>
              </label>
            ))}
          </div>
        </>
      )}
      <h3 className="mt-6 text-xl font-bold dark:text-white">Step 2: shop readiness</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {READINESS.map((item, i) => (
          <label key={item} className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl bg-white p-4 text-lg leading-relaxed dark:bg-navy-950">
            <input type="checkbox" checked={ready[i]} onChange={() => toggleReady(i)} className="mt-1 h-6 w-6 shrink-0 accent-[#00B4D8]" />
            <span className={ready[i] ? 'line-through opacity-70' : ''}>{item}</span>
          </label>
        ))}
      </div>
      <div role="status" aria-live="polite" className="mt-5 rounded-2xl bg-white p-5 dark:bg-navy-950">
        <h3 className="text-xl font-bold dark:text-white">Summary</h3>
        <p className="mt-2 text-lg leading-relaxed">Routes selected: {selected.length ? selected.map((r) => r.label).join(', ') : 'none yet'}.</p>
        <p className="mt-2 text-lg leading-relaxed">Verification tasks remaining: {remaining.length}. Shop readiness: {readyCount} of 6.</p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-aqua-50 dark:bg-navy-900" aria-hidden="true"><div className="h-full rounded-full bg-[#00B4D8] transition-all duration-300" style={{ width: `${(readyCount / READINESS.length) * 100}%` }} /></div>
        <p className="mt-3 text-lg leading-relaxed"><strong>Next action:</strong> {nextAction}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={copy} className="min-h-[48px] rounded-full bg-navy-900 px-5 py-2 font-semibold text-white active:scale-[0.97]">{copied ? 'Checklist copied' : 'Copy my launch checklist'}</button>
        <button type="button" onClick={() => window.print()} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Print checklist</button>
        <a className="inline-flex min-h-[48px] items-center rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white" href={`https://wa.me/8801521749687?text=${encodeURIComponent(`Hello Shafol, I used the payment readiness planner. Routes: ${selected.map((r) => r.label).join(', ') || 'not selected yet'}. Readiness ${readyCount} of 6. I want to plan my online shop.`)}`} target="_blank" rel="noreferrer">Plan my shop on WhatsApp</a>
        <button type="button" onClick={() => { setRoutes([]); setDoneTasks([]); setReady(Array(READINESS.length).fill(false)); setCopied(false); }} className="min-h-[48px] rounded-full border border-aqua-300 bg-white px-5 py-2 font-semibold text-navy-900 active:scale-[0.97] dark:bg-navy-950 dark:text-white">Reset planner</button>
      </div>
      <p className="mt-4 text-base leading-relaxed">Nothing is stored or sent. WhatsApp opens only if you tap the button, and you can edit the message before sending. Never share a payment PIN or password with any shop or developer.</p>
      <noscript><p className="mt-4 text-lg leading-relaxed">Without JavaScript, use Step 1 and Step 2 above as a plain readable checklist, and verify current provider terms directly with bKash, Nagad, or your gateway.</p></noscript>
    </section>
  );
}
