'use client';
import React, { useEffect, useState } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import KnowledgeMap from '@/components/KnowledgeMap';
import Footer from '@/components/Footer';
import { BASE, strings, type Lang } from '@/components/shared';
import { firstKeyImage, useHubImages } from '@/components/images-client';
import { imageAltText, imageCreditText } from '@/components/SiteImage';

export default function KnowledgeMapPage() {
  const [lang, setLang] = useState<Lang>('en');
  const bn = lang === 'bn';
  const t = strings(lang);

  // Same language persistence as the main Nav ('uj-lang').
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('uj-lang');
      if (saved === 'bn' || saved === 'en') setLang(saved);
    } catch { /* storage unavailable: keep the page default */ }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);
  const chooseLang = (next: Lang) => {
    setLang(next);
    try { window.localStorage.setItem('uj-lang', next); } catch { /* ignore */ }
  };

  const links: Array<[string, string]> = [
    [`${BASE}/`, bn ? 'হোম' : 'Home'],
    [`${BASE}/map`, t.map], [`${BASE}/guide`, t.guide],
    [`${BASE}/plan`, t.planner], [`${BASE}/train`, t.trains],
    [`${BASE}/knowledge-map`, t.tourist],
    [`${BASE}/hub`, bn ? 'জ্ঞান হাব' : 'Knowledge Hub'],
    [`${BASE}/food`, t.food], [`${BASE}/quiz`, t.quiz],
    [`${BASE}/map-bundles`, t.shop], [`${BASE}/diary`, t.diary],
    [`${BASE}/blog`, bn ? 'ব্লগ' : 'Blog'],
    [`${BASE}/famous`, bn ? 'বিখ্যাত স্থান' : 'Famous'],
    [`${BASE}/search`, bn ? 'খুঁজুন' : 'Search'],
    [`${BASE}/about`, bn ? 'আমাদের কথা' : 'About'],
  ];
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
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </div>
        {/* Mobile menu (≤960px, where .nav-links is hidden). */}
        <details className="nav-menu">
          <summary aria-label={bn ? 'মেনু খুলুন' : 'Open menu'}>
            <span aria-hidden="true">☰</span> {bn ? 'মেনু' : 'Menu'}
          </summary>
          <div className="nav-menu-panel">
            {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </div>
        </details>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" className={lang === 'bn' ? 'on' : ''} onClick={() => chooseLang('bn')}>বাংলা</button>
          <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => chooseLang('en')}>EN</button>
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
