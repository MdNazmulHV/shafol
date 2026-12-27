'use client';
import React, { useEffect, useRef, useState } from 'react';
import OptimizedImage from './OptimizedImage';
import { PHOTOS } from '@/src/data/photos';
import { BASE, postJson, isApiOk, Reveal, type Lang, type Photo } from './shared';

const PHOTO_LIST = PHOTOS as unknown as Photo[];

export function Sources({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [showCredits, setShowCredits] = useState(false);
  return (
    <section className="section section-alt" id="sources" style={{ padding: '60px 0' }}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{bn ? 'তথ্যসূত্র' : 'Sources & credits'}</p>
          <h2 style={{ fontSize: 'clamp(1.6rem,3.4vw,2.3rem)', margin: '6px 0 12px' }}>
            {bn ? 'তথ্য কোথা থেকে এসেছে' : 'Where the information comes from'}
          </h2>
          <p className="muted" style={{ maxWidth: 780 }}>
            {bn
              ? 'প্রিফেকচারের তথ্য Wikipedia ও জাপান জাতীয় পর্যটন সংস্থা (JNTO)-এর প্রকাশিত তথ্যের ভিত্তিতে সাজানো। ছবিগুলো Wikimedia Commons থেকে, প্রতিটির লাইসেন্স অনুযায়ী কৃতিত্বসহ — পূর্ণ তালিকা ছবির কৃতিত্ব পেজে রয়েছে। ভাড়া, দাম ও সময় আনুমানিক; যাত্রার আগে যাচাই করুন।'
              : 'Prefecture facts are drawn from Wikipedia and published material from the Japan National Tourism Organization (JNTO). Photographs come from Wikimedia Commons and are credited under their individual licences — the full list is on the photo credits page. Fares, prices and times are estimates; check before you travel.'}
          </p>
          <button type="button" className="btn btn-sm btn-ghost" style={{ marginTop: 18 }} onClick={() => setShowCredits((s) => !s)} aria-expanded={showCredits}>
            {showCredits ? (bn ? 'ছবির কৃতিত্ব লুকান' : 'Hide photo credits') : `📷 ${bn ? 'ছবির কৃতিত্ব দেখুন' : 'Show photo credits'} (${PHOTO_LIST.length})`}
          </button>
          {showCredits && (
            <div className="grid grid-3" style={{ marginTop: 20 }}>
              {PHOTO_LIST.map((p, i) => (
                <div key={`${p.url}-${i}`} className="panel" style={{ padding: 14 }}>
                  <b className="small">{p.location}</b>
                  <p className="small muted">{p.credit}{p.licence ? ` · ${p.licence}` : ''}{p.source ? ` · ${p.source}` : ''}</p>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}


const FOOTER_ART = [
  { src: '/images/places/fujiyoshida-chureito-pagoda/hero.webp', label: 'Chureito Pagoda with Mt. Fuji', labelBn: 'চুরেইতো প্যাগোডা ও মাউন্ট ফুজি', season: 'Spring', credit: 'Dang Son / CC0' },
  { src: '/images/places/arashiyama-bamboo-grove/hero.webp', label: 'Arashiyama Bamboo Grove, Kyoto', labelBn: 'আরাশিয়ামা বাঁশবন, কিয়োটো', season: 'Summer', credit: 'Bjørn Christian Tørrissen / CC BY-SA 4.0' },
  { src: '/images/places/itsukushima-shrine-miyajima/hero.webp', label: 'Itsukushima Shrine, Miyajima', labelBn: 'ইতসুকুশিমা মন্দির, মিয়াজিমা', season: 'Autumn', credit: 'phosphor / CC BY 3.0' },
  { src: '/images/places/shirakawa-go-winter-village/hero.webp', label: 'Shirakawa-go in snow', labelBn: 'তুষারে শিরাকাওয়া-গো', season: 'Winter', credit: 'Raita Futo / CC BY 2.0' },
];

function FooterArt({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [index, setIndex] = useState(0);
  useEffect(() => { setIndex(Math.floor(new Date().getMonth() / 3) % FOOTER_ART.length); }, []);
  const artRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = artRef.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => setVisible(e.isIntersecting)), { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    // Rotate only while on screen: off-screen rotation kept downloading
    // a fresh full-size hero every 6 seconds for nobody.
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % FOOTER_ART.length), 6000);
    return () => clearInterval(t);
  }, [visible]);
  const current = FOOTER_ART[index];
  return (
    <div className="footer-art" ref={artRef} role="img" aria-label={bn ? current.labelBn : current.label}>
      {/* Only the active season is in the DOM: four stacked heroes meant
          four full-size downloads for one visible banner. */}
      <OptimizedImage key={current.src} src={current.src} alt="" ariaHidden
        sizes="(max-width: 1240px) 100vw, 1220px"
        className="footer-art-img is-active" />
      <div className="footer-art-shade" aria-hidden="true" />
      <div className="footer-art-caption">
        <span className="footer-art-season">{current.season}</span>
        <b>{bn ? current.labelBn : current.label}</b>
        <span>{current.credit} · Wikimedia Commons · <a href={`${BASE}/credits`}>{bn ? 'কৃতিত্ব' : 'Credits'}</a></span>
      </div>
      <div className="footer-art-dots">
        {FOOTER_ART.map((a, i) => (
          <button key={a.src} type="button" aria-label={a.label} aria-pressed={i === index}
            className={i === index ? 'is-active' : ''} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div>
  );
}

export default function Footer({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setSendError(''); setSent(false);
    const res = await postJson<{ ok?: boolean }>('/api/messages', form);
    setBusy(false);
    if (isApiOk(res)) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    } else {
      setSendError(bn ? 'বার্তা পাঠানো যায়নি — আবার চেষ্টা করুন।' : 'Could not send the message — please try again.');
    }
  };

  return (
    <footer id="contact">
      <div className="wrap">
        <FooterArt lang={lang} />
        <div className="footer-grid">
          <div>
            <a className="logo" href={`${BASE}/`} style={{ marginBottom: 16 }}>
              <span className="logo-mark" aria-hidden="true" />
              <span>
                <span className="logo-name" style={{ color: '#fff' }}>Unseen Japan</span><br />
                <span className="logo-sub" style={{ color: '#9fb0d8' }}>by Shafol Ventures</span>
              </span>
            </a>
            <p style={{ color: '#c3cdea', maxWidth: 460, marginTop: 14 }}>
              {bn
                ? 'জাপানের ৪৭টি প্রিফেকচারের একটি ভালোবাসার মানচিত্র — যারা গোল্ডেন রুটের বাইরেও যেতে চান, তাদের জন্য।'
                : 'A love letter to all 47 prefectures of Japan — for travellers who want to go beyond the Golden Route.'}
            </p>
            <p style={{ marginTop: 18, color: '#c3cdea' }}>
              ✉ {bn ? 'যোগাযোগের ঠিকানা' : 'Contact'}: <b style={{ color: '#fff' }}>{bn ? 'শীঘ্রই জানানো হবে' : 'to be announced'}</b>
            </p>
            <div
              className="footer-links"
              style={{
                marginTop: 22, display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                columnGap: 28,
              }}
            >
              <a href={`${BASE}/hub`}>{bn ? 'জ্ঞান হাব' : 'Knowledge Hub'}</a>
              <a href={`${BASE}/places`}>{bn ? 'সব স্থান' : 'All Places'}</a>
              <a href={`${BASE}/explore`}>{bn ? 'ক্যাটাগরি অনুযায়ী' : 'Explore Categories'}</a>
              <a href={`${BASE}/prefectures`}>{bn ? 'সব প্রিফেকচার' : 'All Prefectures'}</a>
              <a href={`${BASE}/regions`}>{bn ? 'অঞ্চল' : 'Regions'}</a>
              <a href={`${BASE}/seasons`}>{bn ? 'মৌসুম' : 'Seasons'}</a>
              <a href={`${BASE}/map`}>{bn ? 'ভ্রমণ মানচিত্র' : 'Travel Map'}</a>
              <a href={`${BASE}/guide`}>{bn ? 'প্রিফেকচার গাইড' : 'Prefecture Guide'}</a>
              <a href={`${BASE}/plan`}>{bn ? 'ট্রিপ প্ল্যানার' : 'Trip Planner'}</a>
              <a href={`${BASE}/search`}>{bn ? 'খুঁজুন' : 'Search'}</a>
              <a href={`${BASE}/anime`}>{bn ? 'অ্যানিমে ও মাঙ্গা' : 'Anime & Manga'}</a>
              <a href={`${BASE}/festivals`}>{bn ? 'উৎসব' : 'Festivals'}</a>
              <a href={`${BASE}/samurai`}>{bn ? 'সামুরাই ও ইতিহাস' : 'Samurai & History'}</a>
              <a href={`${BASE}/practical`}>{bn ? 'ব্যবহারিক গাইড' : 'Practical Guides'}</a>
              <a href={`${BASE}/quiz`}>{bn ? 'কুইজ' : 'Quiz'}</a>
              <a href={`${BASE}/diary`}>{bn ? 'ভ্রমণ ডায়েরি' : 'Travel Diary'}</a>
              <a href={`${BASE}/blog`}>{bn ? 'ব্লগ' : 'Blog'}</a>
              <a href={`${BASE}/about`}>{bn ? 'আমাদের কথা' : 'About'}</a>
              <a href={`${BASE}/credits`}>{bn ? 'তথ্যসূত্র, কৃতিত্ব ও লাইসেন্স' : 'Sources, credits & licences'}</a>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: '1.7rem', marginBottom: 8 }}>{bn ? 'আমাদের লিখুন' : 'Write to us'}</h2>
            <p className="small" style={{ color: '#c3cdea', marginBottom: 18 }}>
              {bn ? 'প্রশ্ন, সংশোধন, বা আপনার নিজের অদেখা জাপানের গল্প।' : 'Questions, corrections, or your own unseen-Japan story.'}
            </p>
            {sent && <p className="notice" style={{ marginBottom: 16 }}>{bn ? 'বার্তা পাঠানো হয়েছে ✓ ধন্যবাদ!' : 'Message sent ✓ Thank you!'}</p>}
            {sendError && <p className="notice" role="alert" style={{ marginBottom: 16 }}>{sendError}</p>}
            <form className="form-grid" onSubmit={submit}>
              <div>
                <label className="lbl" htmlFor="ct-name">{bn ? 'নাম' : 'Name'}</label>
                <input id="ct-name" className="field" required value={form.name} autoComplete="name"
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="lbl" htmlFor="ct-email">Email</label>
                <input id="ct-email" className="field" type="email" required value={form.email} autoComplete="email"
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="lbl" htmlFor="ct-msg">{bn ? 'বার্তা' : 'Message'}</label>
                <textarea id="ct-msg" className="field" required rows={4} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <button className="btn" type="submit" disabled={busy} style={{ justifySelf: 'start' }}>
                {busy ? '…' : (bn ? 'পাঠান' : 'Send message')}
              </button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Unseen Japan — {bn ? 'শাফল ভেঞ্চারসের একটি উদ্যোগ' : 'a Shafol Ventures project'}.</span>
          <span>{bn ? 'ভাড়া ও দাম আনুমানিক · ছবি: Wikimedia Commons (কৃতিত্বসহ)' : 'Fares & prices are estimates · Photos: Wikimedia Commons, credited'}</span>
        </div>
      </div>
    </footer>
  );
}
