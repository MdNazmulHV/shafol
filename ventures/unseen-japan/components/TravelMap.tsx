'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PREFECTURES } from '@/src/data/prefectures';
import { api, postJson, isApiOk, project, SectionHead, Reveal, type Lang, type Prefecture } from './shared';

const PREFS = PREFECTURES as unknown as Prefecture[];
const COUNTRIES = ['Japan', 'Bangladesh', 'India', 'Nepal', 'Thailand', 'Vietnam', 'Malaysia', 'Singapore', 'Indonesia', 'South Korea', 'China', 'Taiwan', 'Philippines', 'Sri Lanka', 'Bhutan', 'Maldives', 'UAE', 'Qatar', 'Saudi Arabia', 'Turkey', 'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'United States', 'Canada', 'Australia'];

export default function TravelMap({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [visited, setVisited] = useState<string[]>([]);
  const [countries, setCountries] = useState<string[]>([]);
  const [hover, setHover] = useState<Prefecture | null>(null);
  const [photo, setPhoto] = useState<string>('');
  const [toast, setToast] = useState('');
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    api<{ prefectures?: string[]; countries?: string[] }>('/api/visited').then((d) => {
      if (!d) return;
      // Visited prefectures are ids ("kyoto") everywhere; tolerate
      // display names from older data by mapping them back to ids.
      const byRef = new Map<string, string>();
      for (const p of PREFS) { byRef.set(p.id, p.id); byRef.set(p.name.toLowerCase(), p.id); }
      const ids = (d.prefectures ?? [])
        .map((v) => byRef.get(v.trim().toLowerCase()))
        .filter((v): v is string => Boolean(v));
      setVisited(Array.from(new Set(ids)));
      setCountries(d.countries ?? []);
    });
  }, []);

  const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((v, i) => v === b[i]);
  // Optimistic save with honest failure: on API failure, roll back to the
  // previous state (unless a newer toggle already replaced it) and say so.
  const persist = (p: string[], c: string[], prevP: string[], prevC: string[]) => {
    void postJson('/api/visited', { prefectures: p, countries: c }).then((res) => {
      if (isApiOk(res)) return;
      setVisited((cur) => (sameList(cur, p) ? prevP : cur));
      setCountries((cur) => (sameList(cur, c) ? prevC : cur));
      setToast(bn
        ? 'সেভ করা যায়নি — পরিবর্তনটি ফিরিয়ে নেওয়া হয়েছে। আবার চেষ্টা করুন।'
        : 'Could not save — your change was undone. Please try again.');
      setTimeout(() => setToast(''), 4200);
    });
  };
  const togglePref = (id: string) => {
    const next = visited.includes(id) ? visited.filter((v) => v !== id) : [...visited, id];
    setVisited(next); persist(next, countries, visited, countries);
  };
  const toggleCountry = (c: string) => {
    const next = countries.includes(c) ? countries.filter((v) => v !== c) : [...countries, c];
    setCountries(next); persist(visited, next, visited, countries);
  };

  const pct = Math.round((visited.length / Math.max(1, PREFS.length)) * 100);
  const regionsCovered = useMemo(
    () => Array.from(new Set(PREFS.filter((p) => visited.includes(p.id)).map((p) => p.region))),
    [visited],
  );
  const visitedPrefs = PREFS.filter((p) => visited.includes(p.id));

  const downloadPng = () => {
    const W = 1200, H = 1320;
    const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#101a38'); grad.addColorStop(0.6, '#2c3f74'); grad.addColorStop(1, '#7a3a56');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 58px Georgia, serif';
    ctx.fillText('My Unseen Japan', 60, 100);
    ctx.font = '30px sans-serif'; ctx.fillStyle = '#f2a7bb';
    ctx.fillText(`${visited.length} / ${PREFS.length} prefectures · ${pct}% explored`, 60, 150);
    PREFS.forEach((p) => {
      const { x, y } = project(p.lat, p.lng);
      const cx = 60 + (x / 100) * (W - 120), cy = 190 + (y / 100) * (H - 330);
      ctx.beginPath(); ctx.arc(cx, cy, visited.includes(p.id) ? 15 : 9, 0, Math.PI * 2);
      ctx.fillStyle = visited.includes(p.id) ? '#d94f2b' : 'rgba(255,255,255,.45)'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();
      if (visited.includes(p.id)) { ctx.fillStyle = '#fff'; ctx.font = 'bold 20px sans-serif'; ctx.fillText(p.name, cx + 20, cy + 7); }
    });
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = '24px sans-serif';
    ctx.fillText('Unseen Japan — by Shafol Ventures', 60, H - 50);
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png'); a.download = 'my-unseen-japan.png'; a.click();
  };

  const share = async () => {
    const text = `I have explored ${visited.length} of ${PREFS.length} prefectures of Japan (${pct}%) on Unseen Japan by Shafol Ventures.`;
    try {
      if (navigator.share) { await navigator.share({ title: 'My Unseen Japan', text, url: window.location.href }); return; }
      throw new Error('no share');
    } catch {
      try { await navigator.clipboard.writeText(`${text} ${window.location.href}`); setToast(bn ? 'লিংক কপি হয়েছে ✓' : 'Share text copied ✓'); }
      catch { setToast(text); }
      setTimeout(() => setToast(''), 3200);
    }
  };

  const onPhoto = (f: File | undefined) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result ?? ''));
    reader.readAsDataURL(f);
  };

  return (
    <section className="section" id="travel-map">
      <div className="wrap">
        <SectionHead no="01" eyebrow={bn ? 'আপনার জাপান' : 'Your Japan'}
          title={bn ? 'ভ্রমণ মানচিত্র' : 'Travel Map'}
          sub={bn ? 'যে প্রিফেকচারগুলো ঘুরেছেন, মানচিত্রে ট্যাপ করে চিহ্নিত করুন। আপনার অগ্রগতি, পাসপোর্ট স্ট্যাম্প আর শেয়ার করার মতো ছবি — সব এখানেই।'
                  : 'Tap every prefecture you have visited. Watch your progress grow, collect passport stamps, and download a shareable map of your Japan.'} />
        <div className="map-layout">
          <Reveal>
            <div className="map-box" role="group" aria-label="Map of Japan prefectures">
              {PREFS.map((p) => {
                const { x, y } = project(p.lat, p.lng);
                const on = visited.includes(p.id);
                return (
                  <React.Fragment key={p.id}>
                    <button type="button" className={`map-dot ${on ? 'visited' : ''}`}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      aria-label={`${p.name}${on ? ' (visited)' : ''}`} aria-pressed={on}
                      onClick={() => togglePref(p.id)}
                      onMouseEnter={() => setHover(p)} onFocus={() => setHover(p)} />
                    {(on || hover?.id === p.id) && (
                      <span className="map-dot-label always" style={{ left: `${x}%`, top: `${y}%` }}>{p.name}</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>
              {hover ? `${hover.name} ${hover.nameJa} · ${hover.region} · ${bn ? 'রাজধানী' : 'capital'} ${hover.capital}` : (bn ? 'একটি বিন্দুতে ট্যাপ করুন' : 'Tap a dot to mark it visited')}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="panel">
              <h3>{visited.length} / {PREFS.length} {bn ? 'প্রিফেকচার ঘোরা হয়েছে' : 'prefectures visited'} · {pct}%</h3>
              <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
              <p className="small muted" style={{ margin: '12px 0' }}>
                {bn ? 'অঞ্চল কভার হয়েছে' : 'Regions covered'}: <b>{regionsCovered.length}</b>
                {regionsCovered.length ? ` — ${regionsCovered.join(', ')}` : ''}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-sm" onClick={downloadPng}>⬇ PNG</button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={() => void share()}>{bn ? 'শেয়ার করুন' : 'Share'}</button>
                {visited.length > 0 && (
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setVisited([]); persist([], countries, visited, countries); }}>
                    {bn ? 'রিসেট' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            <div className="panel" style={{ marginTop: 18 }}>
              <h3>🛂 {bn ? 'পাসপোর্ট স্ট্যাম্প' : 'Passport stamps'}</h3>
              {visitedPrefs.length === 0
                ? <p className="muted small">{bn ? 'এখনো কোনো স্ট্যাম্প নেই — মানচিত্রে প্রথম প্রিফেকচারটি চিহ্নিত করুন।' : 'No stamps yet — mark your first prefecture on the map.'}</p>
                : visitedPrefs.map((p) => (
                  <span key={p.id} className="stamp"><span>{p.region}</span><b>{p.name}</b><span>{p.nameJa}</span></span>
                ))}
            </div>
          </Reveal>
        </div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', marginTop: 26 }}>
          <Reveal>
            <div className="panel" style={{ height: '100%' }}>
              <h3>🌏 {bn ? 'বিশ্ব মানচিত্র' : 'World map'} · {countries.length} {bn ? 'টি দেশ' : 'countries'}</h3>
              <p className="small muted" style={{ marginBottom: 14 }}>{bn ? 'যে দেশগুলো ঘুরেছেন সেগুলো বেছে নিন।' : 'Toggle the countries you have visited.'}</p>
              <div className="country-grid">
                {COUNTRIES.map((c) => (
                  <button key={c} type="button" className={`chip ${countries.includes(c) ? 'on' : ''}`} aria-pressed={countries.includes(c)} onClick={() => toggleCountry(c)}>
                    {countries.includes(c) ? '✓ ' : ''}{c}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="panel" style={{ height: '100%' }}>
              <h3>📷 {bn ? 'ফটো মানচিত্র' : 'Photo map'}</h3>
              <p className="small muted" style={{ marginBottom: 14 }}>
                {bn ? 'জাপানের নিজের ছবি আপলোড করুন — আপনার ঘোরা প্রিফেকচারগুলো ছবির ওপর দেখাবে। ছবি আপনার ব্রাউজারেই থাকে।'
                    : 'Upload your own Japan photo — your visited prefectures appear over it. The photo stays in your browser.'}
              </p>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onPhoto(e.target.files?.[0])} />
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => fileRef.current?.click()}>
                {photo ? (bn ? 'অন্য ছবি বেছে নিন' : 'Choose another photo') : (bn ? 'ছবি আপলোড করুন' : 'Upload a photo')}
              </button>
              {photo && (
                <div className="photo-preview" style={{ marginTop: 16 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo} alt="Your uploaded Japan photo" decoding="async" />
                  <div className="photo-overlay">
                    <b>{pct}% {bn ? 'জাপান ঘোরা' : 'of Japan explored'}</b>
                    <div>{visitedPrefs.length ? visitedPrefs.map((p) => p.name).join(' · ') : (bn ? 'এখনো কোনো প্রিফেকচার চিহ্নিত হয়নি' : 'No prefectures marked yet')}</div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
    </section>
  );
}
