import { FormEvent, useEffect, useState } from 'react';
import pages from './pages.json';
import './v10.css';
import { getSupabase } from '@/lib/supabase';

type PageName = keyof typeof pages;

function ContactForm() {
  const [status, setStatus] = useState<'idle'|'sending'|'done'|'error'>('idle');
  const [error, setError] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (String(data.get('website') || '').trim()) { setStatus('done'); return; }
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !message) { setError('Please write your name and your message.'); return; }
    if (!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ''))) {
      setError('Please write a valid Bangladesh mobile number.'); return;
    }
    setError(''); setStatus('sending');
    try {
      const { error: insertError } = await getSupabase()
        .from('contact_messages')
        .insert({ name, phone, message });
      setStatus(insertError ? 'error' : 'done');
    } catch { setStatus('error'); }
  }
  if (status === 'done') return <section className="wrap v10-form" aria-live="polite"><h2>Message received.</h2><p>We will reply on WhatsApp. For a faster reply, use the Book a meeting button above.</p></section>;
  return (
    <section className="wrap v10-form">
      <h2>Send a message.</h2>
      <p>Prefer writing first? Send your name, mobile number and what you sell.</p>
      <form onSubmit={submit} noValidate>
        <label htmlFor="v10-name">Your name</label>
        <input id="v10-name" name="name" autoComplete="name" required />
        <label htmlFor="v10-phone">Mobile number</label>
        <input id="v10-phone" name="phone" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" required />
        <label htmlFor="v10-message">What do you sell?</label>
        <textarea id="v10-message" name="message" rows={5} required />
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {error && <p role="alert">{error}</p>}
        {status === 'error' && <p role="alert">The message did not send. Please use WhatsApp instead.</p>}
        <button className="cta" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
      </form>
    </section>
  );
}

export default function V10Page({ page }: { page: PageName }) {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll('.reveal,.rv').forEach((el) => io.observe(el));
    const menus = Array.from(document.querySelectorAll<HTMLDetailsElement>('.mobile-menu'));
    const onToggle = (menu: HTMLDetailsElement) => () => {
      const summary = menu.querySelector('summary');
      if (summary) summary.textContent = menu.open ? 'Close' : 'Menu';
    };
    const handlers = menus.map((menu) => { const h = onToggle(menu); menu.addEventListener('toggle', h); return [menu, h] as const; });
    return () => { io.disconnect(); handlers.forEach(([menu, h]) => menu.removeEventListener('toggle', h)); };
  }, [page]);

  const html = pages[page];
  if (page !== 'contact') return <div className="v10-shell" dangerouslySetInnerHTML={{ __html: html }} />;
  const [before, after] = html.split('<!--CONTACT_FORM-->');
  return <div className="v10-shell"><div dangerouslySetInnerHTML={{ __html: before }} /><ContactForm /><div dangerouslySetInnerHTML={{ __html: after }} /></div>;
}
