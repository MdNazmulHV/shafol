'use client';
import React, { useState } from 'react';
import Nav from '@/components/Nav';
import Diary from '@/components/Diary';
import Footer from '@/components/Footer';
import { BASE, type Lang } from '@/components/shared';

export default function DiaryPage() {
  const [lang, setLang] = useState<Lang>('en');
  const bn = lang === 'bn';
  return (
    <main>
      <Nav lang={lang} setLang={setLang} />
      <section className="section" style={{ paddingTop: 140, paddingBottom: 0 }}>
        <div className="wrap">
          <p className="eyebrow">{bn ? 'ভ্রমণ ডায়েরি' : 'Travel Diary'}</p>
          <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)', margin: '8px 0 12px' }}>
            {bn ? 'পথের গল্প, আপনার ডায়েরি' : 'Stories from the road, your diary'}
          </h1>
          <p className="muted" style={{ maxWidth: 760 }}>
            {bn
              ? 'আমাদের লেখা পড়ুন, প্রতিদিনের বাছাই দেখুন, আর নিজের ভ্রমণের ডায়েরি লিখে সেভ করুন।'
              : 'Read our stories, see the daily picks, and write and save your own travel diary entries.'}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
            <a className="btn btn-sm" href={`${BASE}/blog`}>{bn ? 'সব ব্লগ পোস্ট' : 'All blog posts'}</a>
            <a className="btn btn-sm btn-ghost" href={`${BASE}/saved`}>{bn ? 'সেভ করা স্থান' : 'Saved places'}</a>
          </div>
        </div>
      </section>
      <Diary lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
