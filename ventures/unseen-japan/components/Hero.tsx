'use client';
import React from 'react';
import OptimizedImage from './OptimizedImage';
import dynamic from 'next/dynamic';
import { HERO_PHOTO } from '@/src/data/photos';
import { strings, BASE, type Lang, type Photo } from './shared';
// Guide box only ships when a page actually shows it (home does not).
const AskBox = dynamic(() => import('./Assistant').then((m) => m.AskBox), { ssr: false });
import { homeHeroFromMap, useHubImages } from './images-client';
import { imageAltText, imageCreditText } from './SiteImage';
import type { SiteImage } from '@/src/lib/images';

export function heroPhoto(): Photo {
  const h = HERO_PHOTO as unknown as Photo | string;
  if (typeof h === 'string') return { url: h, location: 'Mount Fuji, Japan', credit: '', licence: '', source: '' };
  return h;
}

export default function Hero({ lang, showAssistant = true, image }: { lang: Lang; showAssistant?: boolean; image?: SiteImage | null }) {
  const t = strings(lang);
  const hero = heroPhoto();
  // Wired manifest hero (Mt Fuji place / hub index) when present; the
  // correctly-matched legacy Fuji photo is the immediate fallback.
  const fetched = homeHeroFromMap(useHubImages(image === undefined));
  const wired = image === undefined ? fetched : image;
  const wiredCredit = wired ? imageCreditText(wired) : '';
  return (
    <header className="hero" id="top">
      <OptimizedImage
        className="hero-img"
        src={wired ? (wired.src.startsWith('/') ? wired.src : wired.url) : hero.url}
        alt={wired
          ? imageAltText(wired, lang, hero.location || 'Mount Fuji, Japan')
          : hero.location || 'Mount Fuji, Japan'}
        sizes="100vw"
        eager
        width={wired?.width}
        height={wired?.height}
      />
      <div className="hero-inner">
        <span className="hero-kicker">✿ {t.heroKicker}</span>
        <h1>{t.heroTitle1}<br /><span className="grad">{t.heroTitle2}</span></h1>
        <p className="hero-sub">{t.heroSub}</p>
        {showAssistant ? (
          <div className="assistant-box">
            <h3><span className="assistant-dot" />{t.assistant}</h3>
            <AskBox lang={lang} />
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
            <a className="btn btn-light" href={`${BASE}/map`}>{lang === 'bn' ? 'মানচিত্র খুলুন' : 'Open the map'}</a>
            <a className="btn" href={`${BASE}/hub`}>{lang === 'bn' ? '৯১৭টি স্থান দেখুন' : 'Explore 917 places'}</a>
            <a className="btn" href={`${BASE}/guide`} style={{ background: 'rgba(255,255,255,.16)', border: '1.5px solid rgba(255,255,255,.55)', boxShadow: 'none' }}>{lang === 'bn' ? 'আনসিন গাইডকে জিজ্ঞেস করুন' : 'Ask Unseen Guide'}</a>
          </div>
        )}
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
