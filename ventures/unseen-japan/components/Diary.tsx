'use client';
import React, { useState } from 'react';
import { ARTICLES } from '@/src/data/diary';
import { SectionHead, Reveal, Modal, strings, type Lang, type Article } from './shared';

const ALL = ARTICLES as unknown as Article[];

export default function Diary({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [open, setOpen] = useState<Article | null>(null);

  return (
    <section className="section" id="diary">
      <div className="wrap">
        <SectionHead no="✎" eyebrow={bn ? 'পথের গল্প' : 'Stories from the road'}
          title={bn ? 'ভ্রমণ ডায়েরি' : 'Travel Diary'}
          sub={bn ? 'ধীর ট্রেন, ছোট শহর আর মানচিত্রের কিনারা থেকে লেখা।'
                  : 'Notes from slow trains, small towns and the edges of the map.'} />
        <div className="grid grid-3">
          {ALL.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 70}>
              <button type="button" className="card diary-card" onClick={() => setOpen(a)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="card-img" src={a.image} alt={a.title} loading="lazy" />
                <div className="card-body">
                  <span className="tag">{a.category}</span>{' '}
                  <span className="tag tag-indigo">{a.lang === 'bn' ? 'বাংলা' : 'English'}</span>
                  <h3 style={{ margin: '10px 0 6px', fontSize: '1.25rem' }}>{a.title}</h3>
                  <p className="small muted">{a.excerpt}</p>
                  <p className="small muted" style={{ marginTop: 12 }}>
                    {a.date} · {a.readMins} {bn ? 'মিনিট পড়া' : 'min read'} · <b style={{ color: 'var(--vermilion)' }}>{bn ? 'পড়ুন →' : 'Read →'}</b>
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open && (
        <Modal wide title={open.title} onClose={() => setOpen(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="modal-hero" src={open.image} alt={open.title} />
          <p className="small muted" style={{ marginBottom: 18 }}>
            <span className="tag">{open.category}</span>{'  '}{open.date} · {open.readMins} {bn ? 'মিনিট পড়া' : 'min read'}
          </p>
          <div className="article-body">
            {open.body.map((para, i) => <p key={i}>{para}</p>)}
          </div>
          <button type="button" className="btn btn-ghost" onClick={() => setOpen(null)}>{t.close}</button>
        </Modal>
      )}
    </section>
  );
}
