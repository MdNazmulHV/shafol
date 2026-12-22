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
    [t('Shafol যা পায়','Shafol gets'), t('10-15% share, লিখিত চুক্তি। Share ধাপে ধাপে কার্যকর হবে, প্রতি মাসে report যাবে, brand ও online সিদ্ধান্তে Shafol এর মতামত থাকবে। টাকা বিনিয়োগের প্রতিশ্রুতি নেই।','A 10-15% share by written agreement, earned step by step, with a monthly report and a say in brand and online decisions. No promise of cash investment.')],
    [t('Founder যা রাখে','Founder keeps'), t('Operations control, product, team, প্রতিদিনের সিদ্ধান্ত।','Operations control, product, team, daily decisions.')],
  ];
  const fields: [string, string, string][] = [
    ['business', t('ব্যবসার নাম','Business name'), 'text'], ['founder', t('Founder এর নাম','Founder name'), 'text'],
    ['product', t('Product বা service','Product or service'), 'text'], ['sales', t('বর্তমান বিক্রি','Current sales'), 'text'],
    ['team', t('Team কয়জন','Team size'), 'text'], ['why', t('এখনই কেন','Why now'), 'text'],
    ['facebook', 'Facebook link', 'url'], ['phone', t('Phone / WhatsApp','Phone / WhatsApp'), 'tel'],
  ];
  return (
    <main className="overflow-hidden bg-[#F7FAFC] pb-20 pt-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <section className="relative overflow-hidden rounded-[37px] field-navy px-6 py-12 text-white sm:px-10 md:py-16">
          <div aria-hidden="true" className="mnc-disc absolute -right-44 -top-52 h-[340px] w-[340px] rounded-full bg-[#00B4D8] md:-right-28 md:-top-36 md:h-[430px] md:w-[430px]" />
          <div aria-hidden="true" className="absolute -bottom-40 right-48 h-72 w-72 rounded-full border-[34px] border-white/10" />
          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-aqua-300">Shafol Ventures</p>
              <h1 className="mt-5 max-w-3xl text-[clamp(40px,6vw,72px)] font-semibold leading-[1.02] tracking-tight">
                {t('আমরা ব্যবসা বানাই, শুধু website না।','We build businesses, not only websites.')}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
                {t('প্রথম বছরে 50টি নতুন ও চলমান ব্যবসাকে ঠিকভাবে online এ তুলতে সাহায্য করতে চাই। Partner নেব অল্প কয়েকজনই, যাতে প্রত্যেককে ঠিকমতো সময় দেওয়া যায়।','In our first year, we want to help 50 new and running businesses come online properly. We take only a few partners, so each one gets proper time.')}
              </p>
              <p className="font-hero mt-6 text-2xl font-bold text-white">তুমি সফল হলে, <span className="text-aqua-300">সফল হবে বাংলাদেশ।</span></p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#ventures-apply" className="inline-flex min-h-[52px] items-center rounded-full bg-white px-7 py-3.5 font-bold text-navy-900">{t('Partner আবেদন','Apply as partner')}</a>
                <Link to="/pricing" className="inline-flex min-h-[52px] items-center rounded-full border border-white/50 px-7 py-3.5 font-bold text-white">{t('Paid service','Paid service')}</Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-[30px] bg-white p-7 text-navy-900 shadow-lift sm:p-8">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-aqua-700">{t('সৎ সংখ্যা','Honest numbers')}</p>
                <div className="mt-5 grid grid-cols-3 gap-4">
                  <div><p className="text-5xl font-bold tabular-nums">50</p><p className="mt-1 text-sm font-semibold text-[#475D65]">{t('সাহায্যের লক্ষ্য','Help goal')}</p></div>
                  <div><p className="whitespace-nowrap text-3xl font-bold tabular-nums text-aqua-700 sm:text-4xl">10-15%</p><p className="mt-1 text-sm font-semibold text-[#475D65]">{t('লিখিত share','Written share')}</p></div>
                  <div><p className="text-5xl font-bold tabular-nums">0</p><p className="mt-1 text-sm font-semibold text-[#475D65]">{t('Signed partner এখনো','Signed partners yet')}</p></div>
                </div>
                <div className="mt-7 flex items-center gap-4 border-t border-[#D7E6EC] pt-6">
                  <img src="/team/md-nazmul-hasan-bhuiyan.svg" alt={t('মোঃ নাজমুল হাসান ভূঁইয়া, সফলের প্রতিষ্ঠাতা','Md. Nazmul Hasan Bhuiyan, founder of Shafol')} width={800} height={800} loading="eager" className="h-16 w-16 rounded-2xl object-cover object-top ring-4 ring-aqua-100" />
                  <div><p className="font-bold">{t('মোঃ নাজমুল হাসান ভূঁইয়া','Md. Nazmul Hasan Bhuiyan')}</p><p className="text-sm font-semibold text-aqua-700">{t('প্রতিষ্ঠাতা, টাঙ্গাইল','Founder, Tangail')}</p></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {cards.map(([h, b], i) => (
            <article key={h} className={`rounded-[30px] p-8 ${i === 1 ? 'field-navy text-white' : 'border border-[#D7E6EC] bg-white'}`}>
              <h2 className="text-2xl font-bold">{h}</h2><p className={`mt-3 leading-relaxed ${i === 1 ? 'text-white/90' : 'text-[#475D65]'}`}>{b}</p>
            </article>
          ))}
        </div>
        <section className="relative mt-10 overflow-hidden rounded-[30px] border border-[#D7E6EC] bg-white p-8"><div aria-hidden="true" className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#00B4D8]" /><div className="relative max-w-3xl">
          <h2 className="text-2xl font-bold text-navy-900">{t('Partner হওয়ার পথে','Partner in progress')}</h2>
          <p className="mt-3 text-[#475D65]">{t('Jazura, customizable denim shoes। Agreement চলমান, sign না হওয়া পর্যন্ত signed বলছি না।','Jazura, customizable denim shoes. Agreement in progress. We do not claim signed until it is signed.')}</p>
          <p className="mt-3 text-[#475D65]">{t('আমরা দেখি আপনি কতটা serious, product কেমন, customer আছে কিনা, আর লাভের হিসাব ঠিক আছে কিনা।','We look at how serious you are, your product, your customers, and whether the numbers work.')}</p>
          </div>
        </section>
        <section id="ventures-apply" className="mt-10 scroll-mt-28 rounded-[30px] bg-white p-8 ring-1 ring-[#D7E6EC]">
          <h2 className="text-3xl font-bold text-navy-900">{t('Partner হিসেবে আবেদন','Apply as partner')}</h2>
          {status === 'done' ? <p className="mt-4 font-semibold text-aqua-700">{t('আবেদন পৌঁছেছে। দেখে আমরা জানিয়ে দেব।','Application received. We will review it and let you know.')}</p> : (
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
