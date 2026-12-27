'use client';
import OptimizedImage from './OptimizedImage';
import React, { useMemo, useState } from 'react';
import { PLACES, PLACE_CATEGORIES } from '@/src/data/places';
import { SectionHead, Reveal, project, strings, type Lang, type Place } from './shared';

const ALL = PLACES as unknown as Place[];
const CATS = PLACE_CATEGORIES as unknown as string[];

export default function TouristMap({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState<Place | null>(null);
  const list = useMemo(() => ALL.filter((p) => cat === 'All' || p.category === cat), [cat]);

  const addToPlanner = (p: Place) => {
    window.dispatchEvent(new CustomEvent<string>('add-to-planner', { detail: p.prefecture }));
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="section section-alt" id="tourist-map">
      <div className="wrap">
        <SectionHead no="05" eyebrow={bn ? 'পিনে পিনে জাপান' : 'Pin by pin'}
          title={bn ? 'পর্যটন মানচিত্র' : 'Tourist Map'}
          sub={bn ? `${ALL.length}টি দর্শনীয় স্থান এক মানচিত্রে — ক্যাটাগরি বেছে নিন, পিনে ট্যাপ করুন, পছন্দের জায়গা প্ল্যানারে পাঠান।`
                  : `${ALL.length} places on one map — filter by category, tap a pin, and send favourites to your trip planner.`} />
        <div className="chip-row" style={{ marginBottom: 26 }}>
          {['All', ...CATS].map((c) => (
            <button key={c} type="button" className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
              {c === 'All' ? `${t.all} (${ALL.length})` : `${c} (${ALL.filter((p) => p.category === c).length})`}
            </button>
          ))}
        </div>

        <div className="map-layout">
          <Reveal>
            <div className="map-box" role="group" aria-label="Tourist map of Japan">
              {list.map((p) => {
                const { x, y } = project(p.lat, p.lng);
                return (
                  <button key={p.id} type="button" className="map-pin" style={{ left: `${x}%`, top: `${y}%` }}
                    aria-label={`${p.name}, ${p.prefecture}`} title={`${p.name} · ${p.prefecture}`}
                    onClick={() => setSelected(p)}>
                    {selected?.id === p.id ? '📍' : '📌'}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={100}>
            {selected ? (
              <div className="card">
                <OptimizedImage className="card-img" style={{ height: 230 }} src={selected.image} alt={selected.name} width={800} height={460} sizes="(max-width: 900px) 100vw, 560px" />
                <div className="card-body">
                  <span className="tag">{selected.category}</span>{' '}
                  <span className="tag tag-indigo">{selected.prefecture}</span>{' '}
                  <span className="tag tag-indigo">{selected.bestSeason}</span>
                  <h3 style={{ margin: '10px 0 6px', fontSize: '1.4rem' }}>{selected.name}</h3>
                  <p className="small muted">{selected.description}</p>
                  <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-sm" onClick={() => addToPlanner(selected)}>
                      {bn ? 'প্ল্যানারে যোগ করুন' : 'Add to planner'}
                    </button>
                    <button type="button" className="btn btn-sm btn-ghost" onClick={() => setSelected(null)}>{t.close}</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="panel">
                <h3>{bn ? 'একটি পিন বেছে নিন' : 'Pick a pin'}</h3>
                <p className="muted small">{bn ? 'মানচিত্রের যেকোনো পিনে অথবা নিচের তালিকার জায়গায় ট্যাপ করলে বিস্তারিত দেখাবে।' : 'Tap any pin on the map, or a place in the list below, to see its story.'}</p>
              </div>
            )}
          </Reveal>
        </div>

        <div className="grid grid-4" style={{ marginTop: 28 }}>
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 50}>
              <button type="button" className="card pref-card" onClick={() => setSelected(p)}>
                <OptimizedImage className="card-img" style={{ height: 140 }} src={p.image} alt={p.name} width={560} height={280} sizes="(max-width: 640px) 100vw, 300px" />
                <div className="card-body">
                  <span className="tag">{p.category}</span>
                  <h3 style={{ margin: '8px 0 2px', fontSize: '1.08rem' }}>{p.name}</h3>
                  <p className="small muted">📍 {p.prefecture} · {p.bestSeason}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
