import { FormEvent, useEffect, useRef, useState } from 'react';
import { MessageCircle, MapPin, Clock, Phone, Send, CheckCircle2, Loader2, Facebook, Linkedin } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { getSupabase } from '@/lib/supabase';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/hooks/useLanguage';
import { waLink, WHATSAPP_DISPLAY, WHATSAPP_NUMBER, ADDRESS, ADDRESS_EN, HOURS, HOURS_EN, FACEBOOK_URL, LINKEDIN_URL } from '@/constants';

type Status = 'idle' | 'sending' | 'done' | 'error';

const toAsciiDigits = (s: string) => s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d).toString());

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', phone: '', message: '', website: '' });
  const [fieldError, setFieldError] = useState('');
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'done') successHeadingRef.current?.focus();
  }, [status]);
  const { t } = useLanguage();
  const waMsg = t(
    'আসসালামু আলাইকুম, আমি আমার ব্র্যান্ডের জন্য ওয়েবসাইট চাই।',
    'Hello, I want a website for my brand.',
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFieldError('');
    // Honeypot filled: a bot. Fake success, write nothing.
    if (form.website.trim()) {
      setStatus('done');
      return;
    }
    if (!form.name.trim() || !form.message.trim()) {
      setFieldError(t('আপনার নাম আর কথাটা লিখুন।', 'Please write your name and your message.'));
      return;
    }
    if (!/^\+?[0-9\s-]{7,18}$/.test(toAsciiDigits(form.phone.trim()))) {
      setFieldError(t('সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন (যেমন: 01521XXXXXX)।', 'Please write a valid phone number with country code if outside Bangladesh.'));
      return;
    }
    setStatus('sending');
    try {
      const { error } = await getSupabase().from('contact_messages').insert({
        name: form.name.trim(),
        phone: toAsciiDigits(form.phone.trim()),
        message: form.message.trim() + ' | Attribution: ' + ['utm_source','utm_medium','utm_campaign','fbclid','gclid'].map(k=>k+'='+(localStorage.getItem('shafol-'+k)||'')).join(' '),
      });
      try{localStorage.setItem('shafol-last-lead',JSON.stringify({name:form.name,phone:form.phone,message:form.message,at:new Date().toISOString()}))}catch{} setStatus(error ? 'error' : 'done');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(0,180,216,0.18), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
          <SectionHeading
          as="h1"
            title={t('কথা বলতে চান? আমরা পাশেই আছি', 'Want to talk? We are right here')}
            subtitle={t('সবচেয়ে দ্রুত উত্তর পেতে WhatsApp-এ মেসেজ করুন। অথবা নিচের ফর্মটি পূরণ করুন, আমরাই আপনাকে খুঁজে নেব।', 'For the fastest reply, message us on WhatsApp. Or fill in the form below, we will find you.')}
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-5">
            {/* Contact info cards */}
            <div className="space-y-5 lg:col-span-2">
              <Reveal>
                <a
                  href={waLink(waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover block rounded-3xl border border-[#25D366]/40 bg-[#25D366]/10 p-7"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366]/20 text-[#075E54]">
                      <MessageCircle size={28} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                        {t('সবচেয়ে দ্রুত', 'Fastest')}
                      </p>
                      <p className="text-2xl font-bold text-navy-900 dark:text-white">WhatsApp</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xl font-bold text-[#075E54]">{WHATSAPP_DISPLAY}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-900/70 dark:text-slate-300">
                    {t('ব্র্যান্ডের নাম বললেই আমরা বাকিটা বুঝে নেব।', 'Tell us your brand name and we will understand the rest.')}
                  </p>
                </a>
              </Reveal>

              <Reveal delay={120}>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover block rounded-3xl border border-[#1877F2]/40 bg-[#1877F2]/10 p-7"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1877F2]/20 text-[#0B5ED7]">
                      <Facebook size={28} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0B5ED7]">
                        {t('ফেসবুক পেজ', 'Facebook Page')}
                      </p>
                      <p className="text-2xl font-bold text-navy-900 dark:text-white">সফল Shafol</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-navy-900/70 dark:text-slate-300">
                    {t('আমাদের কাজের আপডেট আর নতুন ওয়েবসাইট দেখুন ফেসবুক পেজে।', 'See our work updates and new websites on the Facebook Page.')}
                  </p>
                </a>
              </Reveal>

              <Reveal delay={140}>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover block rounded-3xl border border-[#0A66C2]/40 bg-[#0A66C2]/10 p-7"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0A66C2]/20 text-[#0A66C2]">
                      <Linkedin size={28} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#0A66C2]">
                        {t('লিংকডইন পেজ', 'LinkedIn Page')}
                      </p>
                      <p className="text-2xl font-bold text-navy-900 dark:text-white">Shafol</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-navy-900/70 dark:text-slate-300">
                    {t('আমাদের professional আপডেট দেখুন LinkedIn Page এ।', 'See our professional updates on the LinkedIn Page.')}
                  </p>
                </a>
              </Reveal>

              <Reveal delay={160}>
                  <div className="card-hover rounded-3xl border border-aqua-200 bg-white p-7 dark:border-aqua-400/25 dark:bg-navy-900">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                        <MapPin size={24} />
                      </span>
                      <div>
                        <p className="font-bold text-navy-900 dark:text-white">{t('ঠিকানা', 'Address')}</p>
                        <p className="mt-1 leading-relaxed text-navy-900/70 dark:text-slate-300">
                          {t(ADDRESS, ADDRESS_EN)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-start gap-4 border-t border-slate-200 pt-5 dark:border-white/10">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                        <Clock size={24} />
                      </span>
                      <div>
                        <p className="font-bold text-navy-900 dark:text-white">{t('সময়', 'Hours')}</p>
                        <p className="mt-1 leading-relaxed text-navy-900/70 dark:text-slate-300">
                          {t(HOURS, HOURS_EN)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 flex items-start gap-4 border-t border-slate-200 pt-5 dark:border-white/10">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-aqua-50 text-aqua-700 dark:bg-aqua-400/10 dark:text-aqua-300">
                        <Phone size={24} />
                      </span>
                      <div>
                        <p className="font-bold text-navy-900 dark:text-white">{t('ফোন / WhatsApp', 'Phone / WhatsApp')}</p>
                        <p className="mt-1 text-navy-900/70 dark:text-slate-300"><a href={`tel:+${WHATSAPP_NUMBER}`} className="min-h-[44px] inline-flex items-center transition-colors hover:text-aqua-600">{WHATSAPP_DISPLAY}</a></p>
                      </div>
                    </div>
                  </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="card-hover rounded-3xl border border-aqua-200 bg-aqua-50 p-7 text-center dark:border-aqua-400/25 dark:bg-aqua-400/10">
                  <p className="text-lg font-semibold text-navy-900 dark:text-white">{t('ব্র্যান্ডের ওয়েবসাইট চান?', 'Want a website for your brand?')}</p>
                  <p className="mt-2 text-base leading-relaxed text-navy-900/70 dark:text-slate-300">
                    {t('ফর্ম পূরণ না করেও সরাসরি WhatsApp-এ মেসেজ করতে পারেন।', 'You can message us on WhatsApp directly, without filling in the form.')}
                  </p>
                  <a
                    href={waLink(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-aqua mt-5 inline-block rounded-2xl px-7 py-3.5 text-lg font-bold"
                  >
                    {t('WhatsApp-এ মেসেজ করুন', 'Message on WhatsApp')}
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              {status === 'done' ? (
                <Reveal className="h-full">
                  <div role="status" aria-live="polite" className="flex h-full flex-col items-center justify-center rounded-3xl border border-[#25D366]/40 bg-[#25D366]/10 p-10 text-center">
                    <CheckCircle2 size={64} className="text-[#25D366]" />
                    <h2 ref={successHeadingRef} tabIndex={-1} className="mt-5 text-2xl font-bold dark:text-white">{t('ধন্যবাদ!', 'Thank you!')}</h2>
                    <p className="mt-3 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">
                      {t('আপনার মেসেজ পেয়ে গেছি। আমরা যোগাযোগ করব।', 'We have got your message. We will get in touch.')}
                    </p>
                    <a
                      href={waLink(t('আসসালামু আলাইকুম, আমি যোগাযোগ ফর্ম পূরণ করেছি।', 'Hello, I have filled in the contact form.'))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 text-lg font-bold text-navy-950 transition-transform hover:scale-[1.03] active:scale-[0.97]"
                    >
                      <MessageCircle size={22} />
                      {t('তাড়াতাড়ি দরকার? WhatsApp করুন', 'Need it quickly? WhatsApp us')}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({ name: '', phone: '', message: '', website: '' });
                        setStatus('idle');
                      }}
                      className="btn-outline mt-4 inline-block rounded-2xl px-6 py-3 text-base font-bold"
                    >
                      {t('আরেকটি মেসেজ পাঠান', 'Send another message')}
                    </button>
                  </div>
                </Reveal>
              ) : (
                <Reveal delay={150} className="h-full">
                  <form
                    onSubmit={handleSubmit}
                    className="relative flex h-full flex-col rounded-3xl border border-aqua-200 bg-white p-8 dark:border-aqua-400/25 dark:bg-navy-900 md:p-10"
                  >
                    <h2 className="text-2xl font-bold dark:text-white">{t('মেসেজ পাঠান', 'Send a message')}</h2>
                    <p className="mt-2 text-base text-navy-900/70 dark:text-slate-300">
                      {t('নাম, ফোন আর কথাটা লিখুন, বাকিটা আমরা।', 'Write your name, phone and message, we will handle the rest.')}
                    </p>
                    <div className="mt-8 space-y-5">
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                          {t('আপনার নাম', 'Your name')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                        </span>
                        <input
                          required
                          autoComplete="name"
                          maxLength={100}
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          placeholder={t('যেমন: মোঃ করিম মিয়া', 'e.g. Md. Karim Mia')}
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                          {t('ফোন / WhatsApp নম্বর', 'Phone / WhatsApp number')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                        </span>
                        <input
                          required
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          maxLength={18}
                          pattern="^\+?[0-9\s-]{7,18}$" placeholder="+880 1XXX-XXXXXX or +1 555-0100"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: toAsciiDigits(e.target.value) }))}
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1.5 block text-sm font-semibold text-navy-900/70 dark:text-slate-300">
                          {t('আপনার কথা', 'Your message')} <span aria-hidden="true" className="text-aqua-600 dark:text-aqua-300">*</span>
                        </span>
                        <textarea
                          required
                          rows={5}
                          maxLength={1000}
                          value={form.message}
                          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                          placeholder={t('যেমন: আমার ফ্যাশন হাউসের জন্য ওয়েবসাইট চাই। কত টাকা লাগবে?', 'e.g. I want a website for my fashion house. How much will it cost?')}
                          className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-navy-900 placeholder:text-navy-900/60 dark:border-white/20 dark:bg-navy-950 dark:text-white dark:placeholder:text-slate-500 focus:border-aqua-400 focus:outline-none focus:ring-2 focus:ring-aqua-600 focus:ring-offset-2"
                        />
                      </label>
                    </div>

                    {fieldError && (
                      <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-base text-red-600 dark:text-red-400">
                        {fieldError}
                      </p>
                    )}

                    {/* Honeypot: off-screen, hidden from screen readers and
                        the keyboard. A bot that fills it never reaches Supabase. */}
                    <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
                      <label>
                        Website
                        <input
                          type="text"
                          name="website"
                          autoComplete="off"
                          tabIndex={-1}
                          value={form.website}
                          onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                        />
                      </label>
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-base text-red-600 dark:text-red-400">
                        {t('সমস্যা হয়েছে, আবার চেষ্টা করুন। কাজ না করলে WhatsApp-এ মেসেজ করুন।', 'Something went wrong, please try again. If it still does not work, message us on WhatsApp.')}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-aqua mt-auto flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-lg font-bold disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={22} className="animate-spin" />
                          {t('পাঠানো হচ্ছে...', 'Sending...')}
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          {t('মেসেজ পাঠান', 'Send message')}
                        </>
                      )}
                    </button>
                  </form>
                </Reveal>
              )}
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <h2 className="text-2xl font-bold text-navy-900 dark:text-white">{t('যোগাযোগের আগে যা জানা ভালো', 'Good to know before you contact us')}</h2>
            <p className="mt-3 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">{t('সফল Shafol টাঙ্গাইল, বাংলাদেশ ভিত্তিক ওয়েবসাইট ডিজাইন স্টুডিও, প্রতিষ্ঠাতা Md. Nazmul Hasan Bhuiyan, প্রতিষ্ঠা 1 December 2026। আমরা সারা বিশ্বে অনলাইনে কাজ করি, প্রতিদিন সকাল 9টা থেকে বিকাল 5টা, weekend বন্ধ নেই। প্যাকেজ Essential 3,999 BDT, Professional 6,999 BDT, Custom 14,999 BDT। মেসেজে আপনার নাম, পেশা বা ব্যবসা, পছন্দের প্যাকেজ আর কয়টি পেজ লাগবে লিখলে scope ও দাম দ্রুত নিশ্চিত করা যায়। Payment: কাজ শুরুর আগে 50%, কাজ শেষে বাকি 50%, deal ও content final হলে 7 দিনে initial draft। আমাদের যাচাই করা আসল কাজ English Language Society of MBSTU, আর 27টি Demo নমুনা হিসেবে চিহ্নিত।', 'Shafol is a website design studio based in Tangail, Bangladesh, founded on 1 December 2026 by Md. Nazmul Hasan Bhuiyan. We serve clients worldwide online, every day from 9 AM to 5 PM, with no weekend closure. Packages are Essential 3,999 BDT, Professional 6,999 BDT, and Custom 14,999 BDT. In your message, include your name, profession or business, the package you are considering, and how many pages you need, so scope and price can be confirmed quickly. Payment is 50% before work starts and 50% after work is complete, with an initial draft within 7 days after the deal, content, and advance are final. Our verified real work is the English Language Society of MBSTU website, and 27 demos are clearly labelled as demos.')}</p><p className="mt-3 text-lg leading-relaxed text-navy-900/75 dark:text-slate-300">{t('প্যাকেজ ঠিক থাকলে সরাসরি WhatsApp অর্ডার পেজ থেকে অর্ডার করতে পারেন। ওয়েবসাইট ব্যবহারে কোনো বাধা পেলে আমাদের অ্যাক্সেসিবিলিটি বিবৃতি দেখুন।', 'If you already know your package, you can order straight from the WhatsApp order page. If anything on this website is hard to use, see our accessibility statement.')} <Link className="text-aqua-700 underline dark:text-aqua-300" to="/whatsapp-order">{t('WhatsApp অর্ডার পেজ', 'WhatsApp order page')}</Link> · <Link className="text-aqua-700 underline dark:text-aqua-300" to="/accessibility">{t('অ্যাক্সেসিবিলিটি বিবৃতি', 'Accessibility statement')}</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
