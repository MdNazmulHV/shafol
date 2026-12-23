'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { QUIZ_QUESTIONS, QUIZ_GAMES } from '@/src/data/quiz';
import { api, postJson, shuffle, SectionHead, Reveal, type Lang, type QuizGame, type QuizQuestion } from './shared';

const QUESTIONS = QUIZ_QUESTIONS as unknown as QuizQuestion[];
const GAMES = QUIZ_GAMES as unknown as QuizGame[];
const ROUND = 8;

interface ScoreRow { name?: string; score?: number; total?: number; game?: string; [k: string]: unknown; }

export default function Quiz({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [game, setGame] = useState<QuizGame | null>(null);
  const [round, setRound] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [board, setBoard] = useState<ScoreRow[]>([]);

  const loadBoard = () => {
    api<{ scores?: ScoreRow[] }>('/api/quiz-scores').then((d) => { if (d?.scores) setBoard(d.scores); });
  };
  useEffect(loadBoard, []);

  const start = (g: QuizGame) => {
    const key = `${g.id} ${g.name}`.toLowerCase();
    const matched = QUESTIONS.filter((qq) => key.includes(qq.category.toLowerCase()) || qq.category.toLowerCase().includes(g.id.toLowerCase()));
    const pool = matched.length >= 5 ? matched : QUESTIONS;
    setGame(g);
    setRound(shuffle(pool).slice(0, Math.min(ROUND, pool.length)));
    setIdx(0); setPicked(null); setScore(0); setFinished(false); setSubmitted(false);
  };

  const current: QuizQuestion | undefined = round[idx];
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
    await postJson('/api/quiz-scores', { name: name.trim() || 'Anonymous', score, total: round.length, game: game.id });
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
                  : `${GAMES.length} game modes and ${QUESTIONS.length}+ questions. ${ROUND} questions a round — get your name on the leaderboard.`} />

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(330px,1fr))', alignItems: 'start' }}>
          <Reveal>
            <div>
              <div className="preset-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', marginBottom: 22 }}>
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
                      <p className="notice" style={{ marginTop: 16 }}>{current.explanation}</p>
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
                  ) : <p className="notice" style={{ marginTop: 18 }}>{bn ? 'স্কোর জমা হয়েছে ✓' : 'Score submitted ✓'}</p>}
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
