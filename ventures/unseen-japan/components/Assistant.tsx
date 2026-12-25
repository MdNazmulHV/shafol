'use client';
import React, { useState } from 'react';
import { BASE, postJson, strings, type Lang } from './shared';

export const SUGGESTIONS = [
  '3 quiet days near Kyoto?',
  'Best onsen towns in Kyushu',
  'How do I reach Shikoku?',
  'What should I eat in Hokkaido?',
];

export function useAssistant(lang: Lang) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [busy, setBusy] = useState(false);
  const ask = async (q?: string) => {
    const text = (q ?? question).trim();
    if (!text || busy) return;
    setQuestion(text); setBusy(true); setAnswer('');
    const res = await postJson<{ answer?: string }>('/api/assistant', { question: text });
    setAnswer(res?.answer ?? (lang === 'bn'
      ? 'দুঃখিত, আনসিন গাইড এখন উত্তর দিতে পারছে না। নিচের গাইড ও প্ল্যানার দেখে নিন — সেখানে ৪৭টি প্রিফেকচারের তথ্য আছে।'
      : 'Sorry, Unseen Guide cannot answer right now. Try the prefecture guide and trip planner below — all 47 prefectures are there.'));
    setBusy(false);
  };
  return { question, setQuestion, answer, busy, ask };
}

/** Render [text](/path) links in a guide answer as BASE-aware anchors. */
export function renderAnswer(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\((\/[A-Za-z0-9\-_/]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a
        key={key++}
        href={`${BASE}${match[2]}`}
        style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}
      >
        {match[1]}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function AskBox({ lang, dark = true }: { lang: Lang; dark?: boolean }) {
  const t = strings(lang);
  const a = useAssistant(lang);
  return (
    <div>
      <form className="ask-row" onSubmit={(e) => { e.preventDefault(); void a.ask(); }}>
        <input value={a.question} onChange={(e) => a.setQuestion(e.target.value)} placeholder={t.askPlaceholder} aria-label={t.assistant} />
        <button className="btn" type="submit" disabled={a.busy}>{a.busy ? '…' : t.ask}</button>
      </form>
      <div className="suggest-row">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" className="suggest" onClick={() => void a.ask(s)} style={dark ? undefined : undefined}>{s}</button>
        ))}
      </div>
      {a.busy && <div className="assistant-answer">{lang === 'bn' ? 'ভাবছি…' : 'Thinking…'}</div>}
      {a.answer && <div className="assistant-answer" aria-live="polite">{renderAnswer(a.answer)}</div>}
    </div>
  );
}

export default function FloatingAssistant({ lang }: { lang: Lang }) {
  const t = strings(lang);
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && (
        <div className="assistant-panel" role="dialog" aria-label={t.assistant}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ display: 'flex', gap: 9, alignItems: 'center' }}><span className="assistant-dot" />{t.assistant}</h3>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label={t.close}>✕</button>
          </div>
          <p className="small muted" style={{ marginTop: 6 }}>
            {lang === 'bn'
              ? 'কোন্নিচিওয়া! আমি আনসিন গাইড — ৯১৭টি স্থানের জ্ঞানভাণ্ডার থেকে উত্তর দিই, প্রতিটি উত্তরে স্থানের পেজের লিংকসহ।'
              : 'Konnichiwa! I am Unseen Guide — I answer from the 917-place Knowledge Hub, with links to each place page.'}
          </p>
          <AskBox lang={lang} dark={false} />
        </div>
      )}
      <button type="button" className="fab" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        ✿ {t.assistant}
      </button>
    </>
  );
}
