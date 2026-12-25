'use client';
import React, { useEffect, useState } from 'react';
import { api, postJson, isApiOk, strings, Modal, BASE, type Lang } from './shared';

export default function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = strings(lang);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [homeCity, setHomeCity] = useState('');
  const [msg, setMsg] = useState('');

  // Language persistence: restore the saved choice on mount (this also
  // covers the home page, whose lang state lives in HomeClient and is
  // set through this Nav), and keep <html lang> in sync afterwards.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('uj-lang');
      if (saved === 'bn' || saved === 'en') setLang(saved);
    } catch { /* storage unavailable: keep the page default */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  const chooseLang = (next: Lang) => {
    setLang(next);
    try { window.localStorage.setItem('uj-lang', next); } catch { /* ignore */ }
  };

  useEffect(() => {
    if (!open) return;
    // API contract: GET /api/profile returns { profile: { name, homeCity } }.
    api<{ profile?: { name?: string; homeCity?: string } | null }>('/api/profile').then((d) => {
      if (d?.profile) { setName(d.profile.name ?? ''); setHomeCity(d.profile.homeCity ?? ''); }
    });
  }, [open]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await postJson<{ ok?: boolean }>('/api/profile', { name, homeCity });
    if (isApiOk(res)) {
      setMsg(lang === 'bn' ? 'প্রোফাইল সেভ হয়েছে ✓' : 'Profile saved ✓');
      setTimeout(() => { setOpen(false); setMsg(''); }, 900);
    } else {
      setMsg(lang === 'bn' ? 'সেভ করা যায়নি — নাম ও নিজ শহর দুটোই দিন।' : 'Could not save — please fill in both name and home city.');
    }
  };

  const links: Array<[string, string]> = [
    [`${BASE}/map`, t.map], [`${BASE}/guide`, t.guide], [`${BASE}/plan`, t.planner], [`${BASE}/train`, t.trains],
    [`${BASE}/knowledge-map`, t.tourist], [`${BASE}/hub`, lang === 'bn' ? 'জ্ঞান হাব' : 'Knowledge Hub'],
    [`${BASE}/food`, t.food], [`${BASE}/quiz`, t.quiz], [`${BASE}/map-bundles`, t.shop], [`${BASE}/diary`, t.diary],
    [`${BASE}/blog`, lang === 'bn' ? 'ব্লগ' : 'Blog'],
    [`${BASE}/famous`, lang === 'bn' ? 'বিখ্যাত স্থান' : 'Famous'],
    [`${BASE}/search`, lang === 'bn' ? 'খুঁজুন' : 'Search'],
    [`${BASE}/about`, lang === 'bn' ? 'আমাদের কথা' : 'About'],
  ];
  return (
    <>
      <nav className="nav" aria-label="Main">
        <a className="logo" href={`${BASE}/`} aria-label="Unseen Japan home">
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <span className="logo-name">Unseen Japan</span><br />
            <span className="logo-sub">by Shafol Ventures</span>
          </span>
        </a>
        <div className="nav-links">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
        {/* Mobile menu (≤960px, where .nav-links is hidden): native
            details/summary, so it works without extra JS state. */}
        <details className="nav-menu">
          <summary aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Open menu'}>
            <span aria-hidden="true">☰</span> {lang === 'bn' ? 'মেনু' : 'Menu'}
          </summary>
          <div className="nav-menu-panel">
            {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </div>
        </details>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" className={lang === 'bn' ? 'on' : ''} onClick={() => chooseLang('bn')}>বাংলা</button>
          <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => chooseLang('en')}>EN</button>
        </div>
        <button type="button" className="profile-btn" onClick={() => setOpen(true)}>
          {name ? `👤 ${name.split(' ')[0]}` : `👤 ${t.profile}`}
        </button>
      </nav>
      {open && (
        <Modal title={lang === 'bn' ? 'আপনার প্রোফাইল' : 'Your profile'} onClose={() => setOpen(false)}>
          <form className="form-grid" onSubmit={save}>
            <div>
              <label className="lbl" htmlFor="pf-name">{lang === 'bn' ? 'নাম' : 'Name'}</label>
              <input id="pf-name" className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Nazmul" autoComplete="name" />
            </div>
            <div>
              <label className="lbl" htmlFor="pf-city">{lang === 'bn' ? 'নিজ শহর' : 'Home city'}</label>
              <input id="pf-city" className="field" value={homeCity} onChange={(e) => setHomeCity(e.target.value)} placeholder="e.g. Dhaka" autoComplete="address-level2" />
            </div>
            {msg && <p className="notice">{msg}</p>}
            <button className="btn" type="submit">{t.save}</button>
          </form>
        </Modal>
      )}
    </>
  );
}
