'use client';
import React, { useMemo, useState } from 'react';
import { PREFECTURES, REGIONS } from '@/src/data/prefectures';
import { SectionHead, Reveal, yen, strings, BASE, type Lang, type Prefecture } from './shared';
import SiteImage from './SiteImage';
import { clientImageSlug, hubKeyImage, useHubImages } from './images-client';

const PREFS = PREFECTURES as unknown as Prefecture[];
const REGION_LIST = REGIONS as unknown as string[];

export default function Guide({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('All');
  const images = useHubImages(true, ['hub:prefecture-']);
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
                <a className="card pref-card" href={`${BASE}/prefectures/${clientImageSlug(p.name)}`} style={{ display: 'block', height: '100%' }}>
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
                    <p className="small" style={{ marginTop: 12, fontWeight: 700, color: 'var(--vermilion-dark)' }}>
                      {bn ? 'প্রিফেকচার গাইড খুলুন →' : 'Open prefecture guide →'}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
