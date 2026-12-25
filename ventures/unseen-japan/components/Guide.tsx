'use client';
import React, { useMemo, useState } from 'react';
import { PREFECTURES, REGIONS } from '@/src/data/prefectures';
import { SectionHead, Reveal, Modal, yen, num, strings, type Lang, type Prefecture } from './shared';
import SiteImage from './SiteImage';
import { clientImageSlug, hubKeyImage, useHubImages } from './images-client';

const PREFS = PREFECTURES as unknown as Prefecture[];
const REGION_LIST = REGIONS as unknown as string[];

export default function Guide({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('All');
  const [selected, setSelected] = useState<Prefecture | null>(null);
  const images = useHubImages();
  const prefImage = (p: Prefecture) =>
    hubKeyImage(images, `prefecture-${clientImageSlug(p.name)}-hero`);

  const list = useMemo(() => PREFS.filter((p) => {
    const hit = `${p.name} ${p.nameJa} ${p.capital} ${p.region} ${p.blurb}`.toLowerCase().includes(q.trim().toLowerCase());
    return hit && (region === 'All' || p.region === region);
  }), [q, region]);

  return (
    <section className="section section-alt" id="guide">
      <div className="wrap">
        <SectionHead no="02" eyebrow={bn ? '৪৭টি গল্প' : '47 stories'}
          title={bn ? 'প্রিফেকচার গাইড' : 'Prefecture Guide'}
          sub={bn ? 'হোক্কাইডোর বরফ থেকে ওকিনাওয়ার প্রবাল সাগর — প্রতিটি প্রিফেকচারের লুকানো রত্ন, যাতায়াত, খরচ আর সেরা মৌসুম।'
                  : 'From Hokkaido snow to Okinawa coral seas — every prefecture with its hidden gem, access, daily cost and best season.'} />
        <div className="toolbar">
          <div className="grow">
            <input className="field" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={bn ? 'প্রিফেকচার, রাজধানী বা অঞ্চল খুঁজুন…' : 'Search prefecture, capital or region…'} aria-label="Search prefectures" />
          </div>
          <span className="muted small">{list.length} / {PREFS.length}</span>
        </div>
        <div className="chip-row" style={{ marginBottom: 28 }}>
          {['All', ...REGION_LIST].map((r) => (
            <button key={r} type="button" className={`chip ${region === r ? 'on' : ''}`} onClick={() => setRegion(r)}>
              {r === 'All' ? t.all : r}
            </button>
          ))}
        </div>

        {list.length === 0 ? <div className="empty">{bn ? 'কিছু পাওয়া যায়নি — অন্য শব্দে খুঁজুন।' : 'Nothing found — try another search.'}</div> : (
          <div className="grid grid-3">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 70}>
                <button type="button" className="card pref-card" onClick={() => setSelected(p)}>
                  <SiteImage
                    image={prefImage(p)}
                    alt={p.name}
                    lang={lang}
                    fallbackLabel={`${p.name} ${p.nameJa}`}
                  />
                  <div className="card-body">
                    <span className="tag">{p.region}</span>{' '}
                    <span className="tag tag-indigo">{p.bestSeason}</span>
                    <h3 style={{ margin: '10px 0 4px', fontSize: '1.3rem' }}>{p.name} <span className="muted" style={{ fontSize: '1rem' }}>{p.nameJa}</span></h3>
                    <p className="small muted">{p.blurb}</p>
                    <div className="meta-row">
                      <span>🏙 {p.capital}</span>
                      <span>💴 {yen(p.costPerDayYen)}/{bn ? 'দিন' : 'day'}</span>
                      <span>✿ {p.hiddenGem}</span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <Modal wide title={`${selected.name} ${selected.nameJa}`} onClose={() => setSelected(null)}>
          <SiteImage
            image={prefImage(selected)}
            alt={selected.name}
            lang={lang}
            ratio="21-9"
            credit
            fallbackLabel={`${selected.name} ${selected.nameJa}`}
          />
          <span className="tag">{selected.region}</span>
          <p style={{ marginTop: 12 }}>{selected.blurb}</p>
          <div className="detail-grid">
            <div className="detail-cell"><b>{bn ? 'রাজধানী' : 'Capital'}</b>{selected.capital}</div>
            <div className="detail-cell"><b>{bn ? 'জনসংখ্যা' : 'Population'}</b>{num(selected.population)}</div>
            <div className="detail-cell"><b>{bn ? 'আয়তন' : 'Area'}</b>{num(selected.areaKm2)} km²</div>
            <div className="detail-cell"><b>{bn ? 'সেরা মৌসুম' : 'Best season'}</b>{selected.bestSeason}</div>
            <div className="detail-cell"><b>✿ {bn ? 'লুকানো রত্ন' : 'Hidden gem'}</b>{selected.hiddenGem}</div>
            <div className="detail-cell"><b>🚆 {bn ? 'কীভাবে যাবেন' : 'Getting there'}</b>{selected.access}</div>
            <div className="detail-cell"><b>💴 {bn ? 'দৈনিক খরচ (আনুমানিক)' : 'Cost per day (estimate)'}</b>{yen(selected.costPerDayYen)} {t.perPerson}</div>
            <div className="detail-cell"><b>🏨 {bn ? 'কোথায় থাকবেন' : 'Where to stay'}</b>{selected.stay}</div>
            <div className="detail-cell"><b>🍜 {bn ? 'যা খাবেন' : 'Eat this'}</b>{selected.food}</div>
            <div className="detail-cell"><b>🆘 {bn ? 'জরুরি' : 'Emergency'}</b>{selected.emergency}</div>
          </div>
          <h3 style={{ margin: '22px 0 10px' }}>{bn ? 'দর্শনীয় স্থান' : 'Places to see'}</h3>
          <div className="chip-row">
            {selected.places.map((pl) => <span key={pl} className="chip">📍 {pl}</span>)}
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a className="btn btn-sm" href="#planner" onClick={() => {
              window.dispatchEvent(new CustomEvent<string>('add-to-planner', { detail: selected.name }));
              setSelected(null);
            }}>{bn ? 'প্ল্যানারে যোগ করুন' : 'Add to trip planner'}</a>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setSelected(null)}>{t.close}</button>
          </div>
        </Modal>
      )}
    </section>
  );
}
