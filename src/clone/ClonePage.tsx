import { FormEvent, useEffect, useState } from 'react';
import Header from './parts/Header';
import Footer from './parts/Footer';
import Hero from './parts/Hero';
import { SECTIONS, NumberedSection } from './parts/Sections';
import { INNER_PAGES, InnerPageContent, type InnerPageSlug } from './parts/InnerPages';
import { getSupabase } from '@/lib/supabase';
import './clone.css';

export type ClonePageName = 'index' | InnerPageSlug;
const WA = 'https://wa.me/8801521749687?text=Hello%20Shafol%2C%20I%20want%20to%20book%20a%20meeting.';

function useReveal(page: string) {
  useEffect(() => {
    const els = document.querySelectorAll('.ub-intro,.ub-stats-item,.ub-sec,.ub-section,.ub-card,.ub-preview-card,.ub-band .ub-wrap,.ub-wa-in,.ub-proof .ub-wrap,.ub-inner-block,.ub-inner-hero');
    els.forEach((el, i) => { el.classList.add('ub-rv'); (el as HTMLElement).style.transitionDelay = `${(i % 4) * 70}ms`; });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('ub-in'); io.unobserve(e.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [page]);
}

function ContactForm() {
  const [status, setStatus] = useState<'idle'|'sending'|'done'|'error'>('idle');
  const [error, setError] = useState('');
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (String(d.get('website') || '').trim()) { setStatus('done'); return; }
    const name = String(d.get('name') || '').trim();
    const phone = String(d.get('phone') || '').trim();
    const message = String(d.get('message') || '').trim();
    if (!name || !message) { setError('Please write your name and your message.'); return; }
    if (!/^(\+?880|0)1[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ''))) { setError('Please write a valid Bangladesh mobile number.'); return; }
    setError(''); setStatus('sending');
    try {
      const { error: err } = await getSupabase().from('contact_messages').insert({ name, phone, message });
      setStatus(err ? 'error' : 'done');
    } catch { setStatus('error'); }
  }
  if (status === 'done') return <section className="ub-wrap"><h2 className="ub-h2">Message received.</h2><p>We will reply on WhatsApp.</p></section>;
  return (
    <section className="ub-wrap">
      <h2 className="ub-h2">Send a message.</h2>
      <form className="ub-form" onSubmit={submit} noValidate>
        <label htmlFor="ub-name">Your name</label>
        <input id="ub-name" name="name" autoComplete="name" required />
        <label htmlFor="ub-phone">Mobile number</label>
        <input id="ub-phone" name="phone" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" required />
        <label htmlFor="ub-msg">What do you sell?</label>
        <textarea id="ub-msg" name="message" rows={5} required />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
        {error && <p role="alert">{error}</p>}
        {status === 'error' && <p role="alert">The message did not send. Please use WhatsApp instead.</p>}
        <button className="ub-cta" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
      </form>
    </section>
  );
}

const GUIDES = [
  { href: '/services', img: '/demo-red-queen.jpg', tag: 'Guide', title: 'What a customer checks before calling you', text: 'Name, photos, hours, reviews and one clear contact button. The five checks that decide the call.' },
  { href: '/services', img: '/demo-kacchi-dine.jpg', tag: 'Guide', title: 'Facebook Page or website: what comes first?', text: 'Most businesses need both, in the right order. Here is how to choose by budget and goal.' },
  { href: '/work', img: '/els-homepage.webp', tag: 'Work', title: 'English Language Society of MBSTU, live', text: 'Our community build, live and in use. See what a complete online presence looks like.' },
  { href: '/pricing', img: '/demo-sadaikhana.jpg', tag: 'Pricing', title: 'What a Tk 9,999 business website should include', text: 'Pages, contact setup, Google presence and written scope. No hidden starting price.' },
];

function Home() {
  return (
    <main id="main">
      <Hero />
      <section className="ub-wrap ub-intro">
        <h2>Your whole business online, in one place.</h2>
        <p>From the first idea to the first customer: website, Page, Google, LinkedIn and content, built as one system.</p>
      </section>
      {SECTIONS.slice(0,4).map((s,i)=><NumberedSection key={s.number} section={s} flip={i%2===1}/>)}
      <section className="ub-band">
        <div className="ub-wrap">
          <p className="ub-num">SHAFOL VENTURES</p>
          <h2>Building a startup? We can build as your partner.</h2>
          <p>For selected new businesses, Shafol builds the digital side for a 10 to 15% share, by written agreement. You run the business.</p>
          <p><a className="ub-cta" href="/ventures">See Ventures</a></p>
        </div>
      </section>
      {SECTIONS.slice(4).map((s,i)=><NumberedSection key={s.number} section={s} flip={i%2===0}/>)}
      <section className="ub-wa-band"><div className="ub-wrap ub-wa-in"><div><p className="ub-num">BOOK A MEETING</p><h2>Your whole business, in your pocket.</h2><p>One WhatsApp message starts it. Tell us what you sell, we reply with relevant work and a written price.</p><ul><li>Reply on WhatsApp</li><li>Written scope and price</li><li>No obligation to proceed</li></ul></div><a className="ub-wa-card" href={WA} target="_blank" rel="noopener"><b>Shafol on WhatsApp</b><span>01521-749687</span><span>Tap to book a meeting →</span></a></div></section>
      <section className="ub-wrap ub-intro">
        <h2>Notes for business owners.</h2>
        <p>Short, practical reading before you spend a taka.</p>
      </section>
      <section className="ub-wrap"><div className="ub-cards">
        {GUIDES.map((g) => (
          <a className="ub-card" key={g.title} href={g.href}>
            <img src={g.img} alt={g.title} loading="lazy" />
            <div><p className="ub-num">{g.tag}</p><h3>{g.title}</h3><p>{g.text}</p><p className="ub-read">Read →</p></div></a>
        ))}
      </div></section>
      <section className="ub-proof">
        <div className="ub-wrap">
          <h2>Proof, labelled honestly.</h2>
          <p>Nothing is dressed up as more than it is.</p><div className="ub-chips"><span>ELS MBSTU live</span><span>CRC MBSTU preview</span><span>27 labelled demos</span><span>0 commercial clients</span></div>
          <p style={{ marginTop: 26 }}><a className="ub-cta" href={WA} target="_blank" rel="noopener">Book a meeting</a></p>
        </div>
      </section>
    </main>
  );
}

export default function ClonePage({ page }: { page: ClonePageName }) {
  useReveal(page);
  return (
    <div className="ub-shell"><a className="ub-skip" href="#main">Skip to content</a>
      <Header />
      {page === 'index' ? <Home /> : (
        <main id="main">
          <InnerPageContent page={INNER_PAGES[page]} />
          {page === 'contact' && <ContactForm />}
        </main>
      )}
      <Footer />
    </div>
  );
}
