'use client';
import React, { useEffect, useState } from 'react';
import { ARTICLES } from '@/src/data/diary';
import { api, SectionHead, Reveal, Modal, strings, BASE, type Lang, type Article } from './shared';
import SiteImage from './SiteImage';
import { clientImageSlug, hubKeyImage, useHubImages } from './images-client';
import type { SiteImage as SiteImageData } from '@/src/lib/images';

const ALL = ARTICLES as unknown as Article[];

interface DiaryPick {
  id: string; name: string; japanese: string; prefecture: string;
  categories: string[]; whyFamous: string; stationHub: string; bestSeason: string;
  image?: SiteImageData | null;
}

const seasonNow = (): string => {
  const month = new Date().getMonth() + 1;
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'autumn';
  return 'winter';
};

const dayOfYear = (): number => {
  const now = new Date();
  return Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000);
};

export default function Diary({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const t = strings(lang);
  const [open, setOpen] = useState<Article | null>(null);
  const [picks, setPicks] = useState<Array<{ label: string; labelBn: string; place: DiaryPick }>>([]);
  const images = useHubImages();
  const articleImage = (a: Article) =>
    hubKeyImage(images, `diary-${clientImageSlug(a.slug || a.id)}`);

  // Knowledge-driven diary cards from the 919-place hub: place of the
  // day, a hidden pick and a seasonal pick, rotating daily. The dataset
  // stays server-side; these come from /api/places.
  useEffect(() => {
    let alive = true;
    const season = seasonNow();
    const day = dayOfYear();
    const pickFrom = (results: DiaryPick[] | undefined, salt: number): DiaryPick | undefined =>
      results && results.length ? results[(day + salt) % results.length] : undefined;
    Promise.all([
      api<{ results?: DiaryPick[] }>('/api/places?category=Famous&limit=60'),
      api<{ results?: DiaryPick[] }>('/api/places?category=Hidden&limit=60'),
      api<{ results?: DiaryPick[] }>(`/api/places?season=${season}&limit=60`),
    ]).then(([famous, hidden, seasonal]) => {
      if (!alive) return;
      const seasonLabel = season[0]?.toUpperCase() + season.slice(1);
      const next = [
        { label: '✿ Place of the day', labelBn: '✿ আজকের স্থান', place: pickFrom(famous?.results, 0) },
        { label: 'Hidden pick', labelBn: 'গোপন পছন্দ', place: pickFrom(hidden?.results, 13) },
        { label: `${seasonLabel} pick`, labelBn: 'এই মৌসুমের পছন্দ', place: pickFrom(seasonal?.results, 29) },
      ].filter((entry): entry is { label: string; labelBn: string; place: DiaryPick } => Boolean(entry.place));
      // Avoid showing the same place twice.
      setPicks(next.filter((entry, i) => next.findIndex((e) => e.place.id === entry.place.id) === i));
    });
    return () => { alive = false; };
  }, []);

  return (
    <section className="section" id="diary">
      <div className="wrap">
        <SectionHead no="✎" eyebrow={bn ? 'পথের গল্প' : 'Stories from the road'}
          title={bn ? 'ভ্রমণ ডায়েরি' : 'Travel Diary'}
          sub={bn ? 'ধীর ট্রেন, ছোট শহর আর মানচিত্রের কিনারা থেকে লেখা।'
                  : 'Notes from slow trains, small towns and the edges of the map.'} />
        {picks.length > 0 && (
          <>
            <div className="grid grid-3" style={{ marginBottom: 26 }}>
              {picks.map(({ label, labelBn, place }, i) => (
                <Reveal key={place.id} delay={i * 70}>
                  <a className="card" href={`${BASE}/places/${place.id}`} style={{ display: 'block', height: '100%' }}>
                    <SiteImage
                      image={place.image}
                      alt={place.name}
                      lang={lang}
                      fallbackLabel={place.japanese || place.name}
                    />
                    <div className="card-body">
                      <span className="tag">{bn ? labelBn : label}</span>{' '}
                      <span className="tag tag-indigo">{place.prefecture}</span>
                      <h3 style={{ margin: '10px 0 6px', fontSize: '1.25rem' }}>{place.name}</h3>
                      {place.japanese && <p className="small muted">{place.japanese}</p>}
                      <p className="small muted" style={{ marginTop: 4 }}>{place.whyFamous}</p>
                      <p className="small muted" style={{ marginTop: 12 }}>
                        🚉 {place.stationHub} · 🗓 {place.bestSeason} ·{' '}
                        <b style={{ color: 'var(--vermilion)' }}>{bn ? 'পুরো গল্প →' : 'Full story →'}</b>
                      </p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
            <p className="small muted" style={{ marginBottom: 22 }}>
              {bn
                ? 'প্রতিদিন নতুন পছন্দ — ৯১৯টি স্থানের জ্ঞান হাব থেকে।'
                : 'Fresh picks every day, from the 919-place Knowledge Hub.'}{' '}
              <a href={`${BASE}/hub`} style={{ fontWeight: 700, color: 'var(--vermilion-dark)' }}>
                {bn ? 'জ্ঞান হাব খুলুন →' : 'Open the Knowledge Hub →'}
              </a>
            </p>
          </>
        )}
        <div className="grid grid-3">
          {ALL.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 70}>
              <button type="button" className="card diary-card" onClick={() => setOpen(a)}>
                <SiteImage
                  image={articleImage(a)}
                  alt={a.title}
                  lang={lang}
                  fallbackLabel={a.category}
                  fallbackMark="✎"
                />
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
          <SiteImage
            image={articleImage(open)}
            alt={open.title}
            lang={lang}
            ratio="21-9"
            credit
            fallbackLabel={open.category}
            fallbackMark="✎"
          />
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
