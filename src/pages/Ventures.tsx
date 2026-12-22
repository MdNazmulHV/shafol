import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { getSupabase } from '@/lib/supabase';
import { waLink } from '@/constants';

export default function Ventures() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle'|'sending'|'done'|'error'>('idle');
  const [f, setF] = useState({ business:'', founder:'', product:'', sales:'', team:'', why:'', facebook:'', phone:'' });
  const set = (k: string) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const summary = `[Ventures application] Business: ${f.business}. Founder: ${f.founder}. Product: ${f.product}. Current sales: ${f.sales}. Team: ${f.team}. Why now: ${f.why}. Facebook: ${f.facebook}. Phone: ${f.phone}`;
  async function submit(e: FormEvent) {
    e.preventDefault(); setStatus('sending');
    try {
      const { error } = await getSupabase().from('contact_messages').insert({ name: f.founder.trim(), phone: f.phone.trim(), message: summary });
      setStatus(error ? 'error' : 'done');
    } catch { setStatus('error'); }
  }
  const cards = [
    [t('Partner যা পায়','Partner gets'), t('Identity direction, Page, Google, LinkedIn, website, content system, monthly growth review।','Identity direction, Page, Google, LinkedIn, website, content system, monthly growth review.')],
    [t('Shafol যা পায়','Shafol gets'), t('10-15% share, লিখিত চুক্তি, vesting, monthly report, brand ও online সিদ্ধান্তে অধিকার। Cash investment এর প্রতিশ্রুতি নেই।','10-15% share, written agreement, vesting, monthly report, decision rights on brand and online. No cash investment promise.')],
    [t('Founder যা রাখে','Founder keeps'), t('Operations control, product, team, প্রতিদিনের সিদ্ধান্ত।','Operations control, product, team, daily decisions.')],
  ];
  const fields: [string, string, string][] = [
    ['business', t('ব্যবসার নাম','Business name'), 'text'], ['founder', t('Founder এর নাম','Founder name'), 'text'],
    ['product', t('Product বা service','Product or service'), 'text'], ['sales', t('বর্তমান বিক্রি','Current sales'), 'text'],
    ['team', t('Team কয়জন','Team size'), 'text'], ['why', t('এখনই কেন','Why now'), 'text'],
    ['facebook', 'Facebook link', 'url'], ['phone', t('Phone / WhatsApp','Phone / WhatsApp'), 'tel'],
  ];
  return (
    <main className="bg-[#F7FAFC] pb-20 pt-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-aqua-700">Shafol Ventures</p>
        <h1 className="mt-4 max-w-3xl text-[clamp(36px,6vw,64px)] font-semibold leading-[1.05] text-navy-900">
          {t('আমরা ব্যবসা বানাই, শুধু website না।','We build businesses, not only websites.')}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#475D65]">
          {t('প্রথম বছরের লক্ষ্য 50টি startup ও ব্যবসাকে ঠিকভাবে online এ তোলা। অল্প কয়েকটাই বড় হবে, সেটাই খেলা: অনেক সৎ চেষ্টা, এক-দুটি শক্ত survivor।','Year 1 goal: help 50 startups and businesses come online properly. Only a few will become big. That is the game: many honest attempts, one or two strong survivors.')}
        </p>
        <p className="mt-3 font-semibold text-navy-900">{t('তুমি সফল হলে, সফল হবে বাংলাদেশ।','তুমি সফল হলে, সফল হবে বাংলাদেশ।')}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map(([h, b], i) => (
            <article key={h} className={`rounded-[30px] p-8 ${i === 1 ? 'field-navy text-white' : 'border border-[#D7E6EC] bg-white'}`}>
              <h2 className="text-2xl font-bold">{h}</h2><p className={`mt-3 leading-relaxed ${i === 1 ? 'text-white/90' : 'text-[#475D65]'}`}>{b}</p>
            </article>
          ))}
        </div>
        <section className="mt-10 rounded-[30px] border border-[#D7E6EC] bg-white p-8">
          <h2 className="text-2xl font-bold text-navy-900">{t('Partner হওয়ার পথে','Partner in progress')}</h2>
          <p className="mt-3 text-[#475D65]">{t('Jazura, customizable denim shoes। Agreement চলমান, sign না হওয়া পর্যন্ত signed বলছি না।','Jazura, customizable denim shoes. Agreement in progress. We do not claim signed until it is signed.')}</p>
          <p className="mt-3 text-[#475D65]">{t('বাছাই scorecard দিয়ে: commitment, product, market, margin, online fit, ethics।','Selection by scorecard: commitment, product, market, margin, online fit, ethics.')}</p>
        </section>
        <section className="mt-10 rounded-[30px] bg-white p-8 ring-1 ring-[#D7E6EC]">
          <h2 className="text-3xl font-bold text-navy-900">{t('Partner হিসেবে আবেদন','Apply as partner')}</h2>
          {status === 'done' ? <p className="mt-4 font-semibold text-aqua-700">{t('আবেদন পৌঁছেছে। Scorecard দেখে আমরা জানাবো।','Application received. We will reply after scorecard review.')}</p> : (
          <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
            {fields.map(([k, label, type]) => (
              <label key={k} className="block"><span className="mb-1 block text-sm font-semibold text-navy-900">{label}</span>
                <input required type={type} value={(f as Record<string,string>)[k]} onChange={set(k)} className="min-h-[48px] w-full rounded-2xl border border-[#D7E6EC] px-4 py-3" /></label>
            ))}
            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button disabled={status === 'sending'} className="btn-aqua min-h-[52px] rounded-full px-7 py-3.5 font-semibold disabled:opacity-60">{status === 'sending' ? t('পাঠাচ্ছি','Sending') : t('আবেদন পাঠান','Send application')}</button>
              <a href={waLink(summary)} target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex min-h-[52px] items-center rounded-full px-7 py-3.5 font-semibold">WhatsApp</a>
              <Link to="/pricing" className="inline-flex min-h-[52px] items-center px-4 font-semibold text-aqua-700">{t('Paid service প্যাকেজ','Paid service packages')}</Link>
            </div>
            {status === 'error' && <p className="font-semibold text-red-700 sm:col-span-2">{t('পাঠানো যায়নি। WhatsApp এ পাঠান।','Could not send. Please use WhatsApp.')}</p>}
          </form>)}
        </section>
      </div>
    </main>
  );
}
