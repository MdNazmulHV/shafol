'use client';
import React from 'react';
import { HERO_PHOTO } from '@/src/data/photos';
import { strings, type Lang, type Photo } from './shared';
import { AskBox } from './Assistant';
import { homeHeroFromMap, useHubImages } from './images-client';
import { imageAltText, imageCreditText } from './SiteImage';

export function heroPhoto(): Photo {
  const h = HERO_PHOTO as unknown as Photo | string;
  if (typeof h === 'string') return { url: h, location: 'Mount Fuji, Japan', credit: '', licence: '', source: '' };
  return h;
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = strings(lang);
  const hero = heroPhoto();
  // Wired manifest hero (Mt Fuji place / hub index) when present; the
  // correctly-matched legacy Fuji photo is the immediate fallback.
  const wired = homeHeroFromMap(useHubImages());
  const wiredCredit = wired ? imageCreditText(wired) : '';
  return (
    <header className="hero" id="top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-img"
        src={wired ? wired.url : hero.url}
        alt={wired
          ? imageAltText(wired, lang, hero.location || 'Mount Fuji, Japan')
          : hero.location || 'Mount Fuji, Japan'}
        width={wired?.width}
        height={wired?.height}
        loading="eager"
        decoding="async"
      />
      <div className="hero-inner">
        <span className="hero-kicker">✿ {t.heroKicker}</span>
        <h1>{t.heroTitle1}<br /><span className="grad">{t.heroTitle2}</span></h1>
        <p className="hero-sub">{t.heroSub}</p>
        <div className="assistant-box">
          <h3><span className="assistant-dot" />{t.assistant}</h3>
          <AskBox lang={lang} />
        </div>
      </div>
      {wired ? (
        wiredCredit ? (
          <p className="hero-credit">
            {lang === 'bn' ? 'ছবি: ' : 'Photo: '}
            {wired.sourceUrl ? (
              <a href={wired.sourceUrl} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>
                {wiredCredit}
              </a>
            ) : wiredCredit}
          </p>
        ) : null
      ) : hero.credit && <p className="hero-credit">{hero.location} · {hero.credit}{hero.licence ? ` · ${hero.licence}` : ''}</p>}
    </header>
  );
}
