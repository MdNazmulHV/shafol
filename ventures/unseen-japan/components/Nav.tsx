'use client';
import React, { useEffect, useState } from 'react';
import { api, postJson, strings, Modal, BASE, type Lang } from './shared';

export default function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = strings(lang);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [homeCity, setHomeCity] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    api<{ name?: string; homeCity?: string }>('/api/profile').then((p) => {
      if (p) { setName(p.name ?? ''); setHomeCity(p.homeCity ?? ''); }
    });
  }, [open]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await postJson('/api/profile', { name, homeCity });
    setMsg(lang === 'bn' ? 'প্রোফাইল সেভ হয়েছে ✓' : 'Profile saved ✓');
    setTimeout(() => { setOpen(false); setMsg(''); }, 900);
  };

  const links: Array<[string, string]> = [
    ['#travel-map', t.map], ['#guide', t.guide], ['#planner', t.planner], ['#trains', t.trains],
    ['#knowledge-map', t.tourist], [`${BASE}/hub`, lang === 'bn' ? 'জ্ঞান হাব' : 'Knowledge Hub'],
    ['#food', t.food], ['#quiz', t.quiz], ['#shop', t.shop], ['#diary', t.diary],
  ];
  return (
    <>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top" aria-label="Unseen Japan home">
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <span className="logo-name">Unseen Japan</span><br />
            <span className="logo-sub">by Shafol Ventures</span>
          </span>
        </a>
        <div className="nav-links">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
          <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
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
