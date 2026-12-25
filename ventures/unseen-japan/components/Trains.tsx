'use client';
import React, { useMemo, useState } from 'react';
import { TRAINS } from '@/src/data/trains';
import { SectionHead, Reveal, yen, strings, type Lang, type Train } from './shared';
import SiteImage from './SiteImage';
import { clientImageSlug, hubKeyImage, useHubImages } from './images-client';

const ALL = TRAINS as unknown as Train[];

export default function Trains({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [q, setQ] = useState('');
  const [line, setLine] = useState('All');
  const images = useHubImages(true, ['hub:train-']);
  const lines = useMemo(() => Array.from(new Set(ALL.map((x) => x.line))).sort(), []);
  const list = useMemo(() => ALL.filter((x) => {
    const hit = `${x.name} ${x.line} ${x.from} ${x.to} ${x.notes}`.toLowerCase().includes(q.trim().toLowerCase());
    return hit && (line === 'All' || x.line === line);
  }), [q, line]);

  return (
    <section className="section" id="trains">
      <div className="wrap">
        <SectionHead no="04" eyebrow={bn ? 'রেলপথে জাপান' : 'Japan by rail'}
          title={bn ? 'ট্রেন' : 'Trains'}
          sub={bn ? 'শিনকানসেন থেকে পাহাড়ি লোকাল ট্রেন — সময় ও ভাড়া আনুমানিক, যাত্রার আগে যাচাই করুন।'
                  : 'From shinkansen to mountain local lines — durations and fares are estimates, check before you travel.'} />
        <div className="toolbar">
          <div className="grow">
            <input className="field" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={bn ? 'ট্রেন, শহর বা লাইন খুঁজুন…' : 'Search train, city or line…'} aria-label="Search trains" />
          </div>
          <select className="field" style={{ width: 'auto' }} value={line} onChange={(e) => setLine(e.target.value)} aria-label="Filter by line">
            <option value="All">{t.all} {bn ? 'লাইন' : 'lines'}</option>
            {lines.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <span className="muted small">{list.length} / {ALL.length}</span>
        </div>
        <Reveal>
          {list.length === 0 ? <div className="empty">{bn ? 'কোনো ট্রেন পাওয়া যায়নি।' : 'No trains found.'}</div> : (
            <div className="train-table-wrap">
              <table className="train-table">
                <thead><tr>
                  <th>{bn ? 'ট্রেন' : 'Train'}</th><th>{bn ? 'রুট' : 'Route'}</th>
                  <th>{bn ? 'সময়' : 'Duration'}*</th><th>{bn ? 'ভাড়া' : 'Fare'}*</th>
                  <th>{bn ? 'কতক্ষণ পরপর' : 'Frequency'}</th><th>{bn ? 'নোট' : 'Notes'}</th>
                </tr></thead>
                <tbody>
                  {list.map((x) => (
                    <tr key={x.id}>
                      <td>
                        {hubKeyImage(images, `train-${clientImageSlug(x.id)}`) ? (
                          <SiteImage
                            image={hubKeyImage(images, `train-${clientImageSlug(x.id)}`)}
                            alt={`${x.name} — ${x.line}`}
                            lang={lang}
                            ratio="3-2"
                            className="thumb-img train-thumb"
                          />
                        ) : null}
                        <b>{x.name}</b><br /><span className="tag tag-indigo">{x.line}</span>
                      </td>
                      <td>{x.from} → {x.to}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>⏱ {x.duration}</td>
                      <td className="price" style={{ fontSize: '1rem', whiteSpace: 'nowrap' }}>{yen(x.fareYen)}</td>
                      <td>{x.frequency}</td>
                      <td className="small muted">{x.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="small muted" style={{ marginTop: 12 }}>* {t.estimate}.</p>
        </Reveal>
      </div>
    </section>
  );
}
