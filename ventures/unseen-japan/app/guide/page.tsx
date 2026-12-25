'use client';
import React, { useState } from 'react';
import Nav from '@/components/Nav';
import Guide from '@/components/Guide';
import Footer from '@/components/Footer';
import { AskBox } from '@/components/Assistant';
import { BASE, strings, type Lang } from '@/components/shared';

export default function GuidePage() {
  const [lang, setLang] = useState<Lang>('en');
  const bn = lang === 'bn';
  const t = strings(lang);
  return (
    <main>
      <Nav lang={lang} setLang={setLang} />
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="wrap">
          <p className="eyebrow">{bn ? 'আনসিন গাইড' : 'Unseen Guide'}</p>
          <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)', margin: '8px 0 12px' }}>
            {bn ? 'গাইডকে জিজ্ঞেস করুন' : 'Ask Unseen Guide'}
          </h1>
          <p className="muted" style={{ maxWidth: 760, marginBottom: 24 }}>
            {bn
              ? '৯১৭টি স্থানের জ্ঞানভাণ্ডার থেকে গাইড উত্তর দেয়, লিংকসহ। নিচে ৪৭টি প্রিফেকচারের পুরো গাইডও আছে।'
              : 'The guide answers from the 917-place knowledge base, with linked places. The full 47-prefecture guide is below.'}
          </p>
          <div className="assistant-box" style={{ maxWidth: 760 }}>
            <h3><span className="assistant-dot" />{t.assistant}</h3>
            <AskBox lang={lang} />
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <a className="btn btn-sm" href={`${BASE}/plan`}>{bn ? 'ট্রিপ প্ল্যানার' : 'Trip Planner'}</a>
            <a className="btn btn-sm btn-ghost" href={`${BASE}/knowledge-map`}>{bn ? 'জ্ঞান মানচিত্র' : 'Knowledge Map'}</a>
            <a className="btn btn-sm btn-ghost" href={`${BASE}/search`}>{bn ? 'স্থান খুঁজুন' : 'Search places'}</a>
          </div>
        </div>
      </section>
      <Guide lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
