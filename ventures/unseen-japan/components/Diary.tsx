'use client';
import React, { useEffect, useState } from 'react';
import { ARTICLES } from '@/src/data/diary';
import { api, postJson, SectionHead, Reveal, Modal, strings, BASE, type Lang, type Article } from './shared';
import SiteImage from './SiteImage';
import { clientImageSlug, hubKeyImage, useHubImages } from './images-client';
import type { SiteImage as SiteImageData } from '@/src/lib/images';

const ALL = ARTICLES as unknown as Article[];

interface MyEntry {
  id: string; title: string; body: string; place?: string; createdAt: string;
}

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
  const [myEntries, setMyEntries] = useState<MyEntry[]>([]);
  const [entryTitle, setEntryTitle] = useState('');
  const [entryPlace, setEntryPlace] = useState('');
  const [entryBody, setEntryBody] = useState('');
  const [entryNote, setEntryNote] = useState('');
  const [savingEntry, setSavingEntry] = useState(false);
  const [picks, setPicks] = useState<Array<{ label: string; labelBn: string; place: DiaryPick }>>([]);
  const images = useHubImages(true, ['hub:diary-']);
  const articleImage = (a: Article) =>
    hubKeyImage(images, `diary-${clientImageSlug(a.slug || a.id)}`);

  // Knowledge-driven diary cards from the 917-place hub: place of the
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

  useEffect(() => {
    let alive = true;
    api<{ entries?: MyEntry[] }>('/api/diary').then((d) => {
      if (alive && d?.entries) setMyEntries(d.entries);
    });
    return () => { alive = false; };
  }, []);

  const saveEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = entryBody.trim();
    if (!body || savingEntry) return;
    setSavingEntry(true);
    setEntryNote('');
    const res = await postJson<{ ok?: boolean; entry?: MyEntry }>('/api/diary', {
      title: entryTitle.trim(),
      place: entryPlace.trim(),
      body,
    });
    setSavingEntry(false);
    if (res?.entry) {
      setMyEntries((prev) => [res.entry as MyEntry, ...prev]);
      setEntryTitle('');
      setEntryPlace('');
      setEntryBody('');
      setEntryNote(bn ? 'সংরক্ষিত হয়েছে — এই ডিভাইসেই থাকবে।' : 'Saved — it stays on this device.');
    } else {
      setEntryNote(bn ? 'সংরক্ষণ করা যায়নি, আবার চেষ্টা করুন।' : 'Could not save just now — please try again.');
    }
  };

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
                ? 'প্রতিদিন নতুন পছন্দ — ৯১৭টি স্থানের জ্ঞান হাব থেকে।'
                : 'Fresh picks every day, from the 917-place Knowledge Hub.'}{' '}
              <a href={`${BASE}/hub`} style={{ fontWeight: 700, color: 'var(--vermilion-dark)' }}>
                {bn ? 'জ্ঞান হাব খুলুন →' : 'Open the Knowledge Hub →'}
              </a>
            </p>
          </>
        )}
        <Reveal>
          <div className="panel" style={{ marginBottom: 26 }}>
            <h3>✎ {bn ? 'আপনার নিজের ডায়েরি' : 'Your own diary'}</h3>
            <p className="small muted" style={{ marginBottom: 16 }}>
              {bn
                ? 'আজকের হাঁটা, ট্রেনের জানালা, ছোট্ট কোনো আবিষ্কার — নিজের ভাষায় লিখে রাখুন। লেখাগুলো শুধু এই ডিভাইসের জন্যই সংরক্ষিত থাকে।'
                : 'Write down the day as you lived it — a walk, a train window, a small discovery. Entries are kept for this device only.'}
            </p>
            <form className="form-grid" onSubmit={saveEntry}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
                <input
                  className="field"
                  value={entryTitle}
                  onChange={(e) => setEntryTitle(e.target.value)}
                  maxLength={120}
                  placeholder={bn ? 'শিরোনাম (ঐচ্ছিক)' : 'Title (optional)'}
                  aria-label={bn ? 'ডায়েরির শিরোনাম' : 'Diary entry title'}
                />
                <input
                  className="field"
                  value={entryPlace}
                  onChange={(e) => setEntryPlace(e.target.value)}
                  maxLength={120}
                  placeholder={bn ? 'জায়গা (ঐচ্ছিক)' : 'Place (optional)'}
                  aria-label={bn ? 'ডায়েরির জায়গা' : 'Diary entry place'}
                />
              </div>
              <textarea
                className="field"
                value={entryBody}
                onChange={(e) => setEntryBody(e.target.value)}
                rows={4}
                maxLength={5000}
                required
                placeholder={bn ? 'আজ কী দেখলেন?' : 'What did today look like?'}
                aria-label={bn ? 'ডায়েরির লেখা' : 'Diary entry text'}
              />
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-sm" disabled={savingEntry || !entryBody.trim()}>
                  {savingEntry ? (bn ? 'সংরক্ষণ হচ্ছে…' : 'Saving…') : (bn ? 'লেখাটি রাখুন' : 'Keep this entry')}
                </button>
                {entryNote && <span className="small muted" role="status">{entryNote}</span>}
              </div>
            </form>
            {myEntries.length > 0 ? (
              <div style={{ marginTop: 22, display: 'grid', gap: 14 }}>
                {myEntries.map((entry) => (
                  <article key={entry.id} style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                    <h4 style={{ margin: '0 0 4px', fontSize: '1.05rem' }}>{entry.title}</h4>
                    <p className="small muted" style={{ marginBottom: 8 }}>
                      {new Date(entry.createdAt).toLocaleDateString(bn ? 'bn-BD' : 'en-GB', {
                        day: 'numeric', month: 'short', year: 'numeric',
                      })}
                      {entry.place ? ` · ${entry.place}` : ''}
                    </p>
                    <p className="small" style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{entry.body}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="small muted" style={{ marginTop: 18 }}>
                {bn ? 'এখনো কোনো লেখা নেই — প্রথমটি আজই হোক।' : 'No entries yet — let the first one be today.'}
              </p>
            )}
          </div>
        </Reveal>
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
