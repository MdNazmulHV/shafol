'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { FOODS } from '@/src/data/foods';
import { api, postJson, isApiOk, SectionHead, Reveal, yen, strings, type Lang, type Food } from './shared';
import SiteImage from './SiteImage';
import { clientImageSlug, firstKeyImage, useHubImages } from './images-client';

const ALL = FOODS as unknown as Food[];

export default function Foods({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [saveError, setSaveError] = useState('');
  const images = useHubImages(true, ['hub:food-']);

  useEffect(() => {
    api<{ foodIds?: string[] }>('/api/saved-foods').then((d) => { if (d?.foodIds) setSavedIds(d.foodIds); });
  }, []);

  const cats = useMemo(() => Array.from(new Set(ALL.map((f) => f.category))).sort(), []);
  const list = useMemo(() => ALL.filter((f) => {
    const hit = `${f.name} ${f.prefecture} ${f.category} ${f.description}`.toLowerCase().includes(q.trim().toLowerCase());
    return hit && (cat === 'All' || f.category === cat) && (!showSaved || savedIds.includes(f.id));
  }), [q, cat, showSaved, savedIds]);

  const toggleSave = (id: string) => {
    const prev = savedIds;
    const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
    setSavedIds(next);
    setSaveError('');
    void postJson('/api/saved-foods', { foodIds: next }).then((res) => {
      if (isApiOk(res)) return;
      // Roll back (unless a newer toggle replaced this state) and say so.
      setSavedIds((cur) => (cur.length === next.length && cur.every((v, i) => v === next[i]) ? prev : cur));
      setSaveError(bn
        ? 'সেভ করা যায়নি — পরিবর্তনটি ফিরিয়ে নেওয়া হয়েছে। আবার চেষ্টা করুন।'
        : 'Could not save — your change was undone. Please try again.');
    });
  };

  return (
    <section className="section" id="food">
      <div className="wrap">
        <SectionHead no="06" eyebrow={bn ? 'স্বাদে জাপান' : 'Taste of place'}
          title={bn ? 'বিখ্যাত খাবার ও পণ্য' : 'Famous Food & Products'}
          sub={bn ? 'প্রতিটি প্রিফেকচারের নিজস্ব স্বাদ আছে। পছন্দেরগুলো সেভ করে রাখুন — আপনার খাবারের তালিকা তৈরি।'
                  : 'Every prefecture tastes different. Save the ones you want to hunt down — your personal food list.'} />
        <div className="toolbar">
          <div className="grow">
            <input className="field" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={bn ? 'খাবার বা প্রিফেকচার খুঁজুন…' : 'Search food or prefecture…'} aria-label="Search food" />
          </div>
          <button type="button" className={`chip ${showSaved ? 'on' : ''}`} onClick={() => setShowSaved((s) => !s)}>
            ♥ {bn ? 'সেভ করা' : 'Saved'} ({savedIds.length})
          </button>
          <span className="muted small">{list.length} / {ALL.length}</span>
        </div>
        {saveError && <p className="notice" role="alert" style={{ marginBottom: 18 }}>{saveError}</p>}
        <div className="chip-row" style={{ marginBottom: 28 }}>
          {['All', ...cats].map((c) => (
            <button key={c} type="button" className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>
              {c === 'All' ? t.all : c}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <div className="empty">{showSaved && savedIds.length === 0
            ? (bn ? 'এখনো কিছু সেভ করেননি — কার্ডে ♥ চাপুন।' : 'Nothing saved yet — tap ♥ on a card.')
            : (bn ? 'কিছু পাওয়া যায়নি।' : 'Nothing found.')}</div>
        ) : (
          <div className="grid grid-4">
            {list.map((f, i) => {
              const on = savedIds.includes(f.id);
              return (
                <Reveal key={f.id} delay={(i % 4) * 50}>
                  <article className="card">
                    <SiteImage
                      image={firstKeyImage(images, [
                        `hub:food-${clientImageSlug(f.id)}`,
                        `hub:food-${clientImageSlug(f.name)}`,
                      ])}
                      alt={f.name}
                      lang={lang}
                      ratio="4-3"
                      fallbackLabel={f.name}
                      fallbackMark="🍜"
                    />
                    <div className="card-body">
                      <span className="tag">{f.category}</span>{' '}
                      <span className="tag tag-indigo">{f.prefecture}</span>
                      <h3 style={{ margin: '9px 0 4px', fontSize: '1.15rem' }}>{f.name}</h3>
                      <p className="small muted">{f.description}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                        <span className="price">{yen(f.priceYen)}</span>
                        <button type="button" className={`chip ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => toggleSave(f.id)}>
                          {on ? `♥ ${t.saved}` : `♡ ${t.save}`}
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
        <p className="small muted" style={{ marginTop: 16 }}>* {t.estimate}.</p>
      </div>
    </section>
  );
}
