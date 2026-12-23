'use client';
import React, { useEffect, useRef, useState } from 'react';
import { PREFECTURES, REGIONS } from '@/src/data/prefectures';
import { PLACES } from '@/src/data/places';
import { FOODS } from '@/src/data/foods';
import { TRAINS } from '@/src/data/trains';
import { QUIZ_QUESTIONS } from '@/src/data/quiz';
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
  const stats: Array<[number, string, string]> = [
    [PREFECTURES.length, '', bn ? 'প্রিফেকচার' : 'Prefectures'],
    [(REGIONS as unknown as string[]).length, '', bn ? 'অঞ্চল' : 'Regions'],
    [PLACES.length, '+', bn ? 'দর্শনীয় স্থান' : 'Places mapped'],
    [FOODS.length, '+', bn ? 'বিখ্যাত খাবার' : 'Famous foods'],
    [TRAINS.length, '', bn ? 'ট্রেন রুট' : 'Train routes'],
    [QUIZ_QUESTIONS.length, '+', bn ? 'কুইজ প্রশ্ন' : 'Quiz questions'],
  ];
  return (
    <div className="stats-band" ref={ref}>
      <div className="wrap stats-grid">
        {stats.map(([v, s, l]) => <Stat key={l} value={v} suffix={s} label={l} run={run} />)}
      </div>
    </div>
  );
}
