'use client';
import React, { useEffect, useRef, useState } from 'react';

export type Lang = 'en' | 'bn';
export interface Prefecture { id: string; name: string; nameJa: string; region: string; capital: string; population: number; areaKm2: number; places: string[]; hiddenGem: string; access: string; costPerDayYen: number; stay: string; food: string; bestSeason: string; emergency: string; lat: number; lng: number; image: string; blurb: string; }
export interface Train { id: string; name: string; line: string; from: string; to: string; duration: string; fareYen: number; frequency: string; notes: string; }
export interface Food { id: string; name: string; prefecture: string; category: string; description: string; image: string; priceYen: number; }
export interface Place { id: string; name: string; prefecture: string; category: string; lat: number; lng: number; description: string; image: string; bestSeason: string; }
export interface QuizQuestion { id: string; category: string; question: string; options: string[]; answerIndex: number; explanation: string; }
export interface QuizGame { id: string; name: string; description: string; }
export interface Article { id: string; slug: string; title: string; lang: string; category: string; excerpt: string; body: string[]; image: string; date: string; readMins: number; }
export interface Photo { url: string; location: string; credit: string; licence: string; source: string; }

export const yen = (n: number): string => '¥' + Math.round(n).toLocaleString('en-US');
export const num = (n: number): string => Math.round(n).toLocaleString('en-US');

/** Base path when hosted under a subpath (e.g. /ventures/unseen-japan); '' standalone. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Fetch JSON, never throw — local state must keep working offline.
 *  Failures still return null (existing callers rely on that), but are
 *  surfaced to the console instead of vanishing silently. */
export async function api<T>(path: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, { headers: { 'Content-Type': 'application/json' }, ...init });
    if (!res.ok) {
      let detail = '';
      try {
        const body = (await res.json()) as { error?: unknown };
        if (typeof body?.error === 'string') detail = `: ${body.error}`;
      } catch { /* non-JSON error body */ }
      console.error(`[api] ${init?.method ?? 'GET'} ${path} failed (${res.status})${detail}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[api] ${init?.method ?? 'GET'} ${path} failed`, err);
    return null;
  }
}
export const postJson = <T,>(path: string, body: unknown): Promise<T | null> =>
  api<T>(path, { method: 'POST', body: JSON.stringify(body) });

/** True only when an api()/postJson() result is a success payload ({ ok: true }).
 *  Use before showing success UI or clearing local state (cart, form, …). */
export const isApiOk = (res: unknown): boolean =>
  Boolean(res) && typeof res === 'object' && (res as { ok?: unknown }).ok === true;

/** Project lat/lng into a 0–100 box framing Japan (incl. Okinawa). */
export function project(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - 127.5) / (146.8 - 127.5)) * 100;
  const y = ((46.2 - lat) / (46.2 - 24.8)) * 100;
  return { x: Math.min(98, Math.max(2, x)), y: Math.min(97, Math.max(3, y)) };
}
export function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371, d = Math.PI / 180;
  const h = Math.sin(((bLat - aLat) * d) / 2) ** 2 + Math.cos(aLat * d) * Math.cos(bLat * d) * Math.sin(((bLng - aLng) * d) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i] as T; a[i] = a[j] as T; a[j] = t; }
  return a;
}

const STRINGS = {
  en: {
    map: 'Travel Map', guide: 'Prefectures', planner: 'Trip Planner', trains: 'Trains', tourist: 'Knowledge Map',
    food: 'Food', quiz: 'Quiz', shop: 'Map Shop', diary: 'Diary', profile: 'Profile',
    heroKicker: '47 prefectures · one archipelago · endless detours',
    heroTitle1: 'The Japan', heroTitle2: 'you have not seen yet.',
    heroSub: 'Beyond the Golden Route lies a quieter Japan — island shrines, onsen towns, mountain railways and prefectures most visitors never name. Map it, plan it, taste it.',
    askPlaceholder: 'Ask anything — “3 quiet days near Kyoto?”',
    ask: 'Ask', assistant: 'Unseen Guide',
    visited: 'visited', search: 'Search…', all: 'All', close: 'Close', save: 'Save', saved: 'Saved',
    estimate: 'Estimate — check before you travel', perPerson: 'per person',
  },
  bn: {
    map: 'ভ্রমণ মানচিত্র', guide: 'প্রিফেকচার', planner: 'ট্রিপ প্ল্যানার', trains: 'ট্রেন', tourist: 'জ্ঞান মানচিত্র',
    food: 'খাবার', quiz: 'কুইজ', shop: 'ম্যাপ শপ', diary: 'ডায়েরি', profile: 'প্রোফাইল',
    heroKicker: '৪৭টি প্রিফেকচার · এক দ্বীপপুঞ্জ · অফুরন্ত পথ',
    heroTitle1: 'সেই জাপান,', heroTitle2: 'যা এখনো দেখা হয়নি।',
    heroSub: 'গোল্ডেন রুটের বাইরে আছে শান্ত এক জাপান — দ্বীপের মন্দির, অনসেন শহর, পাহাড়ি রেলপথ আর এমন প্রিফেকচার যার নাম বেশিরভাগ পর্যটক জানেনই না। মানচিত্রে দেখুন, পরিকল্পনা করুন, স্বাদ নিন।',
    askPlaceholder: 'যেকোনো প্রশ্ন করুন — “কিয়োটোর কাছে শান্ত ৩ দিন?”',
    ask: 'জিজ্ঞেস করুন', assistant: 'আনসিন গাইড',
    visited: 'ঘোরা হয়েছে', search: 'খুঁজুন…', all: 'সব', close: 'বন্ধ করুন', save: 'সেভ করুন', saved: 'সেভ হয়েছে',
    estimate: 'আনুমানিক — যাত্রার আগে যাচাই করুন', perPerson: 'প্রতি জন',
  },
} as const;
export type Strings = { [K in keyof typeof STRINGS.en]: string };
export const strings = (lang: Lang): Strings => STRINGS[lang];

export function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }), { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${shown ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function SectionHead({ no, eyebrow, title, sub }: { no: string; eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="section-head">
      <div className="section-no">{no}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {sub ? <p className="section-sub">{sub}</p> : null}
      </div>
    </Reveal>
  );
}

export function Modal({ title, onClose, children, wide = false }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', fn);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', fn); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close">✕</button></div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function useCountUp(target: number, run: boolean, ms = 1400): number {
  // Initialise at the final value so counters read correctly before the
  // animation runs (SSR / no-JS / not yet scrolled into view); when `run`
  // flips true the count-up animation replays from 0.
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!run) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / ms); setV(Math.round(target * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [run, target, ms]);
  return v;
}
