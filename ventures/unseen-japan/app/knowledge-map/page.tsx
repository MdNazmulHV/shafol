'use client';
import React, { useState } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import KnowledgeMap from '@/components/KnowledgeMap';
import Footer from '@/components/Footer';
import { BASE, type Lang } from '@/components/shared';
import { firstKeyImage, useHubImages } from '@/components/images-client';
import { imageAltText, imageCreditText } from '@/components/SiteImage';

export default function KnowledgeMapPage() {
  const [lang, setLang] = useState<Lang>('en');
  const bn = lang === 'bn';
  const headerImage = firstKeyImage(useHubImages(true, ['hub:knowledge-map-hero', 'hub:hub-index-hero']), [
    'hub:knowledge-map-hero', 'hub:hub-index-hero',
  ]);
  const headerCredit = headerImage ? imageCreditText(headerImage) : '';
  return (
    <main>
      <nav className="nav" aria-label="Knowledge Map">
        <a className="logo" href={`${BASE}/`} aria-label="Unseen Japan home">
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <span className="logo-name">Unseen Japan</span><br />
            <span className="logo-sub">by Shafol Ventures</span>
          </span>
        </a>
        <div className="nav-links" style={{ marginLeft: 'auto' }}>
          <a href={`${BASE}/`}>{bn ? '← হোম' : '← Home'}</a>
          <a href={`${BASE}/plan`}>{bn ? 'ট্রিপ প্ল্যানার' : 'Trip Planner'}</a>
          <a href={`${BASE}/guide`}>{bn ? 'প্রিফেকচার' : 'Prefectures'}</a>
        </div>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
          <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </nav>

      <header className={`km-page-head${headerImage ? ' has-img' : ''}`}>
        {headerImage ? (
          <OptimizedImage
            className="hub-hero-img"
            src={headerImage.src.startsWith('/') ? headerImage.src : headerImage.url}
            alt={imageAltText(headerImage, lang, bn ? 'জ্ঞান মানচিত্র' : 'Knowledge Map')}
            sizes="100vw"
            eager
            width={headerImage.width}
            height={headerImage.height}
          />
        ) : null}
        <div className="wrap">
          <p className="eyebrow" style={{ color: '#ffd9a0' }}>
            {bn ? '০৫ · পিনে পিনে জাপান' : '05 · Pin by pin'}
          </p>
          <h1>{bn ? 'জ্ঞান মানচিত্র' : 'Knowledge Map'}</h1>
          <p>
            {bn
              ? 'জাপানের প্রতিটি অঞ্চলের স্থান, গল্প, গোপন টিপস, স্টেশন আর খাবার — এক মানচিত্রে। ফিল্টার করুন, পিনে ট্যাপ করুন, নিজের ভ্রমণসূচি বানান।'
              : 'Places, stories, hidden tips, stations and food from every region of Japan — on one map. Filter, tap a pin, and build your itinerary.'}
          </p>
        </div>
        {headerImage && headerCredit ? (
          <p className="img-credit">
            {bn ? 'ছবি: ' : 'Photo: '}
            {headerImage.sourceUrl ? (
              <a href={headerImage.sourceUrl} target="_blank" rel="noreferrer">{headerCredit}</a>
            ) : headerCredit}
          </p>
        ) : null}
      </header>

      <section className="section section-alt" style={{ paddingTop: 44 }}>
        <KnowledgeMap lang={lang} variant="page" />
      </section>

      <Footer lang={lang} />
    </main>
  );
}
