'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { QUIZ_QUESTIONS, QUIZ_GAMES } from '@/src/data/quiz';
import { api, postJson, isApiOk, shuffle, SectionHead, Reveal, BASE, type Lang, type QuizGame, type QuizQuestion } from './shared';

const QUESTIONS = QUIZ_QUESTIONS as unknown as QuizQuestion[];
const GAMES = QUIZ_GAMES as unknown as QuizGame[];
const ROUND = 8;

interface ScoreRow { name?: string; score?: number; total?: number; game?: string; [k: string]: unknown; }

/** A quiz question, optionally generated from a Knowledge Hub place. */
interface RoundQuestion extends QuizQuestion { placeId?: string; placeName?: string; }

interface KnowledgeSummaryLike {
  id: string; name: string; prefecture: string; region: string;
  categories: string[]; whyFamous: string; stationHub: string;
}

const KNOWLEDGE_GAME: QuizGame = {
  id: 'knowledge',
  name: 'Knowledge Quiz',
  description: 'Generated live from the 917-place Knowledge Hub — prefectures, stations and why each place is famous.',
};

const shortText = (text: string, max = 110): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
};

/** Build one round of questions from Knowledge Hub place summaries. */
function knowledgeRound(pool: KnowledgeSummaryLike[], bn: boolean): RoundQuestion[] {
  const usable = shuffle(pool.filter(
    (pl) => pl.prefecture !== 'Nationwide' && pl.whyFamous.trim().length > 40,
  ));
  const kinds = shuffle(['prefecture', 'station', 'famous', 'category', 'region',
    'prefecture', 'station', 'famous']);
  const questions: RoundQuestion[] = [];
  const used = new Set<string>();

  const makeOptions = (correct: string, distractors: string[]) => {
    const opts = shuffle([
      { text: correct, ok: true },
      ...[...new Set(distractors)].filter((d) => d && d !== correct).slice(0, 3)
        .map((text) => ({ text, ok: false })),
    ]);
    return { options: opts.map((o) => o.text), answerIndex: opts.findIndex((o) => o.ok) };
  };

  for (const place of usable) {
    if (questions.length >= ROUND) break;
    if (used.has(place.id)) continue;
    const kind = kinds[questions.length % kinds.length] as string;
    const others = shuffle(pool.filter((pl) => pl.id !== place.id));
    let question = '';
    let correct = '';
    let distractors: string[] = [];

    if (kind === 'prefecture') {
      question = bn ? `${place.name} কোন প্রিফেকচারে?` : `Which prefecture is ${place.name} in?`;
      correct = place.prefecture;
      distractors = others.map((pl) => pl.prefecture).filter((v) => v !== 'Nationwide');
    } else if (kind === 'region') {
      question = bn ? `${place.name} জাপানের কোন অঞ্চলে?` : `Which region of Japan is ${place.name} in?`;
      correct = place.region;
      distractors = others.map((pl) => pl.region).filter((v) => v !== 'Nationwide');
    } else if (kind === 'station' && place.stationHub && place.stationHub !== 'Nationwide') {
      question = bn
        ? `${place.name}-এর নিকটতম স্টেশন হাব কোনটি?`
        : `What is the nearest station hub for ${place.name}?`;
      correct = place.stationHub;
      distractors = others.map((pl) => pl.stationHub).filter((v) => v && v !== 'Nationwide');
    } else if (kind === 'category' && place.categories[0]) {
      question = bn
        ? `${place.name} সবচেয়ে বেশি কোন ধরনের স্থান হিসেবে পরিচিত?`
        : `${place.name} is best known as which kind of place?`;
      correct = place.categories[0];
      distractors = others.flatMap((pl) => pl.categories)
        .filter((c) => !place.categories.includes(c));
    } else {
      question = bn ? `${place.name} কেন বিখ্যাত?` : `Why is ${place.name} famous?`;
      correct = shortText(place.whyFamous);
      distractors = others.map((pl) => shortText(pl.whyFamous));
    }

    const { options, answerIndex } = makeOptions(correct, distractors);
    if (options.length < 4 || answerIndex < 0) continue;
    used.add(place.id);
    questions.push({
      id: `knowledge-${place.id}-${kind}`,
      category: 'Knowledge',
      question,
      options,
      answerIndex,
      explanation: `${place.name} (${place.prefecture}) — ${shortText(place.whyFamous, 200)}`,
      placeId: place.id,
      placeName: place.name,
    });
  }
  return questions;
}

export default function Quiz({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [game, setGame] = useState<QuizGame | null>(null);
  const [round, setRound] = useState<RoundQuestion[]>([]);
  const [knowledgeBusy, setKnowledgeBusy] = useState(false);
  const [knowledgeError, setKnowledgeError] = useState('');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitDurable, setSubmitDurable] = useState<boolean | null>(null);
  const [board, setBoard] = useState<ScoreRow[]>([]);

  const loadBoard = () => {
    api<{ scores?: ScoreRow[] }>('/api/quiz-scores').then((d) => { if (d?.scores) setBoard(d.scores); });
  };
  useEffect(loadBoard, []);

  const startKnowledge = async () => {
    setKnowledgeBusy(true);
    setKnowledgeError('');
    // Sample across categories so questions cover the whole hub; the
    // dataset itself stays server-side behind /api/places.
    const slices = await Promise.all(
      ['Famous', 'Hidden', 'Food', 'Nature'].map((category) =>
        api<{ results?: KnowledgeSummaryLike[] }>(`/api/places?category=${category}&limit=50`)),
    );
    const pool = slices.flatMap((d) => d?.results ?? []);
    const questions = pool.length ? knowledgeRound(pool, bn) : [];
    setKnowledgeBusy(false);
    if (questions.length < 4) {
      setKnowledgeError(bn
        ? 'জ্ঞান কুইজ এখন লোড করা যাচ্ছে না — একটু পরে আবার চেষ্টা করুন।'
        : 'The Knowledge Quiz could not load right now — please try again in a moment.');
      return;
    }
    setGame(KNOWLEDGE_GAME);
    setRound(questions);
    setIdx(0); setPicked(null); setScore(0); setFinished(false); setSubmitted(false); setSubmitError(''); setSubmitDurable(null);
  };

  const start = (g: QuizGame) => {
    if (g.id === KNOWLEDGE_GAME.id) { void startKnowledge(); return; }
    const key = `${g.id} ${g.name}`.toLowerCase();
    const matched = QUESTIONS.filter((qq) => key.includes(qq.category.toLowerCase()) || qq.category.toLowerCase().includes(g.id.toLowerCase()));
    const pool = matched.length >= 5 ? matched : QUESTIONS;
    setGame(g);
    setRound(shuffle(pool).slice(0, Math.min(ROUND, pool.length)));
    setIdx(0); setPicked(null); setScore(0); setFinished(false); setSubmitted(false); setSubmitError(''); setSubmitDurable(null);
  };

  const current: RoundQuestion | undefined = round[idx];
  const pick = (i: number) => {
    if (picked !== null || !current) return;
    setPicked(i);
    if (i === current.answerIndex) setScore((s) => s + 1);
  };
  const next = () => {
    if (idx + 1 >= round.length) setFinished(true);
    else { setIdx(idx + 1); setPicked(null); }
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!game) return;
    setSubmitError('');
    const res = await postJson<{ ok?: boolean; durable?: boolean }>('/api/quiz-scores', { name: name.trim() || 'Anonymous', score, total: round.length, game: game.id });
    if (!isApiOk(res)) {
      // Honest failure: no submitted message, no local leaderboard entry.
      setSubmitError(bn
        ? 'স্কোর জমা দেওয়া যায়নি — সার্ভারে পৌঁছায়নি। আবার চেষ্টা করুন।'
        : 'Your score could not be submitted — it did not reach the server. Please try again.');
      return;
    }
    setSubmitDurable(res?.durable ?? null);
    setSubmitted(true);
    setBoard((b) => [{ name: name.trim() || 'Anonymous', score, total: round.length, game: game.id }, ...b]);
    loadBoard();
  };

  const top = useMemo(
    () => [...board].sort((a, b) => (b.score ?? 0) - (a.score ?? 0)).slice(0, 10),
    [board],
  );

  return (
    <section className="section section-alt" id="quiz">
      <div className="wrap">
        <SectionHead no="07" eyebrow={bn ? 'জ্ঞান যাচাই' : 'Test yourself'}
          title={bn ? 'জাপান কুইজ' : 'Japan Quiz'}
          sub={bn ? `${GAMES.length}টি গেম মোড, ${QUESTIONS.length}+ প্রশ্ন। প্রতি রাউন্ডে ${ROUND}টি প্রশ্ন — স্কোর লিডারবোর্ডে তুলুন।`
                  : `${GAMES.length + 1} game modes and ${QUESTIONS.length}+ questions, plus a Knowledge Quiz generated from 917 places. ${ROUND} questions a round — get your name on the leaderboard.`} />

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(330px,1fr))', alignItems: 'start' }}>
          <Reveal>
            <div>
              <div className="preset-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', marginBottom: 22 }}>
                <button type="button" className="card pref-card"
                  style={{ outline: game?.id === KNOWLEDGE_GAME.id ? '2.5px solid var(--vermilion)' : 'none' }}
                  disabled={knowledgeBusy} onClick={() => void startKnowledge()}>
                  <div className="card-body">
                    <span className="tag">✿ {bn ? 'জ্ঞান হাব' : 'Knowledge Hub'}</span>
                    <h3 style={{ margin: '9px 0 4px', fontSize: '1.12rem' }}>
                      {bn ? 'জ্ঞান কুইজ' : KNOWLEDGE_GAME.name}
                    </h3>
                    <p className="small muted">
                      {knowledgeBusy
                        ? (bn ? 'প্রশ্ন তৈরি হচ্ছে…' : 'Generating questions…')
                        : (bn
                          ? '৯১৭টি স্থানের জ্ঞানভাণ্ডার থেকে সরাসরি তৈরি প্রশ্ন — প্রিফেকচার, স্টেশন আর কেন বিখ্যাত।'
                          : KNOWLEDGE_GAME.description)}
                    </p>
                  </div>
                </button>
                {GAMES.map((g) => (
                  <button key={g.id} type="button" className="card pref-card" style={{ outline: game?.id === g.id ? '2.5px solid var(--vermilion)' : 'none' }} onClick={() => start(g)}>
                    <div className="card-body">
                      <span className="tag">🎮 {bn ? 'গেম' : 'Game'}</span>
                      <h3 style={{ margin: '9px 0 4px', fontSize: '1.12rem' }}>{g.name}</h3>
                      <p className="small muted">{g.description}</p>
                    </div>
                  </button>
                ))}
              </div>

              {knowledgeError && <p className="notice" style={{ marginBottom: 18 }}>{knowledgeError}</p>}
              {!game && <div className="empty">{bn ? 'শুরু করতে একটি গেম বেছে নিন।' : 'Choose a game above to start.'}</div>}

              {game && !finished && current && (
                <div className="panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <span className="tag">{game.name}</span>
                    <span className="muted small">{bn ? 'প্রশ্ন' : 'Question'} {idx + 1} / {round.length} · {bn ? 'স্কোর' : 'Score'} {score}</span>
                  </div>
                  <div className="progress-track" style={{ margin: '14px 0 18px' }}>
                    <div className="progress-fill" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / round.length) * 100}%` }} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem' }}>{current.question}</h3>
                  {current.options.map((opt, i) => {
                    const cls = picked === null ? '' : i === current.answerIndex ? 'right' : i === picked ? 'wrong' : '';
                    return (
                      <button key={`${current.id}-${i}`} type="button" className={`quiz-option ${cls}`}
                        disabled={picked !== null} onClick={() => pick(i)}>
                        {String.fromCharCode(65 + i)}. {opt}
                        {picked !== null && i === current.answerIndex ? ' ✓' : ''}
                        {picked === i && i !== current.answerIndex ? ' ✕' : ''}
                      </button>
                    );
                  })}
                  {picked !== null && (
                    <>
                      <p className="notice" style={{ marginTop: 16 }}>
                        {current.explanation}
                        {current.placeId && (
                          <>
                            {' '}
                            <a href={`${BASE}/places/${current.placeId}`}
                              style={{ fontWeight: 700, color: 'var(--vermilion-dark)', textDecoration: 'underline' }}>
                              {bn ? 'পুরো গল্প →' : 'Full story →'}
                            </a>
                          </>
                        )}
                      </p>
                      <button type="button" className="btn" style={{ marginTop: 16 }} onClick={next}>
                        {idx + 1 >= round.length ? (bn ? 'ফলাফল দেখুন' : 'See result') : (bn ? 'পরের প্রশ্ন' : 'Next question')} →
                      </button>
                    </>
                  )}
                </div>
              )}

              {game && finished && (
                <div className="panel" style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '2.6rem' }}>{score >= round.length * 0.75 ? '🏆' : score >= round.length / 2 ? '🌸' : '🍵'}</p>
                  <h3 style={{ fontSize: '1.6rem', margin: '6px 0' }}>
                    {score} / {round.length}
                  </h3>
                  <p className="muted">{bn ? `${game.name} শেষ!` : `${game.name} complete!`}</p>
                  {!submitted ? (
                    <form onSubmit={submit} style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
                      <input className="field" style={{ maxWidth: 260 }} value={name} onChange={(e) => setName(e.target.value)}
                        placeholder={bn ? 'লিডারবোর্ডের জন্য নাম' : 'Your name for the leaderboard'} aria-label="Your name" />
                      <button className="btn" type="submit">{bn ? 'স্কোর জমা দিন' : 'Submit score'}</button>
                    </form>
                  ) : <p className="notice" style={{ marginTop: 18 }}>{submitDurable === false
                    ? (bn ? 'এখনকার মতো পাওয়া গেছে — সার্ভারে স্থায়ী সংরক্ষণ এখনো চালু হয়নি, তাই স্কোরটি পরে নাও থাকতে পারে। নিজের কাছে একটি কপি রাখুন।'
                          : 'Received for now — server storage is not configured yet, so this score may not stay on the leaderboard. Keep your own copy.')
                    : (bn ? 'স্কোর জমা হয়েছে ✓' : 'Score submitted ✓')}</p>}
                  {submitError && <p className="notice" role="alert" style={{ marginTop: 14 }}>{submitError}</p>}
                  <button type="button" className="btn btn-ghost" style={{ marginTop: 18 }} onClick={() => start(game)}>
                    {bn ? 'আবার খেলুন' : 'Play again'}
                  </button>
                </div>
              )}
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="panel">
              <h3>🏅 {bn ? 'লিডারবোর্ড' : 'Leaderboard'}</h3>
              {top.length === 0
                ? <p className="muted small">{bn ? 'এখনো কোনো স্কোর নেই — প্রথম নামটি আপনার হোক।' : 'No scores yet — be the first name here.'}</p>
                : top.map((r, i) => (
                  <div key={i} className="leader-row">
                    <span><b>{i + 1}.</b> {r.name ?? 'Anonymous'} <span className="muted small">· {r.game ?? ''}</span></span>
                    <b>{r.score ?? 0}/{r.total ?? ROUND}</b>
                  </div>
                ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
