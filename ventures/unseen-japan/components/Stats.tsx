'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useCountUp, type Lang } from './shared';

function Stat({ value, suffix, label, run }: { value: number; suffix: string; label: string; run: boolean }) {
  const v = useCountUp(value, run);
  return (
    <div>
      <div className="stat-num">{v.toLocaleString('en-US')}<span className="plus">{suffix}</span></div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Stats({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const bn = lang === 'bn';
  // Counts only — importing the data arrays here shipped prefectures,
  // places, foods, trains and quiz questions in the home bundle just to
  // read .length. Keep in sync with src/data (47 prefectures /
  // 9 regions / 917 knowledge places / 58 foods / 28 trains / 48 quiz).
  const stats: Array<[number, string, string]> = [
    [47, '', bn ? 'প্রিফেকচার' : 'Prefectures'],
    [9, '', bn ? 'অঞ্চল' : 'Regions'],
    [917, '', bn ? 'গল্পসহ স্থান' : 'Places with stories'],
    [58, '+', bn ? 'বিখ্যাত খাবার' : 'Famous foods'],
    [28, '', bn ? 'ট্রেন রুট' : 'Train routes'],
    [48, '+', bn ? 'কুইজ প্রশ্ন' : 'Quiz questions'],
  ];
  return (
    <div className="stats-band" ref={ref}>
      <div className="wrap stats-grid">
        {stats.map(([v, s, l]) => <Stat key={l} value={v} suffix={s} label={l} run={run} />)}
      </div>
    </div>
  );
}
