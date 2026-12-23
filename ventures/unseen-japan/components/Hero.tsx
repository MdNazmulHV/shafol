'use client';
import React from 'react';
import { HERO_PHOTO } from '@/src/data/photos';
import { strings, type Lang, type Photo } from './shared';
import { AskBox } from './Assistant';

export function heroPhoto(): Photo {
  const h = HERO_PHOTO as unknown as Photo | string;
  if (typeof h === 'string') return { url: h, location: 'Mount Fuji, Japan', credit: '', licence: '', source: '' };
  return h;
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = strings(lang);
  const hero = heroPhoto();
  return (
    <header className="hero" id="top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-img" src={hero.url} alt={hero.location || 'Mount Fuji, Japan'} />
      <div className="hero-inner">
        <span className="hero-kicker">✿ {t.heroKicker}</span>
        <h1>{t.heroTitle1}<br /><span className="grad">{t.heroTitle2}</span></h1>
        <p className="hero-sub">{t.heroSub}</p>
        <div className="assistant-box">
          <h3><span className="assistant-dot" />{t.assistant}</h3>
          <AskBox lang={lang} />
        </div>
      </div>
      {hero.credit && <p className="hero-credit">{hero.location} · {hero.credit}{hero.licence ? ` · ${hero.licence}` : ''}</p>}
    </header>
  );
}
