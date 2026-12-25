'use client';
import React, { useState } from 'react';
import Nav from '@/components/Nav';
import Foods from '@/components/Foods';
import Footer from '@/components/Footer';
import { BASE, type Lang } from '@/components/shared';

export default function FoodPage() {
  const [lang, setLang] = useState<Lang>('en');
  const bn = lang === 'bn';
  return (
    <main>
      <Nav lang={lang} setLang={setLang} />
      <section className="section" style={{ paddingTop: 140, paddingBottom: 0 }}>
        <div className="wrap">
          <p className="eyebrow">{bn ? 'স্বাদে জাপান' : 'Taste of place'}</p>
          <h1 style={{ fontSize: 'clamp(2rem,4.5vw,3.2rem)', margin: '8px 0 12px' }}>
            {bn ? 'বিখ্যাত খাবার ও পণ্য' : 'Famous Food & Products'}
          </h1>
          <p className="muted" style={{ maxWidth: 760 }}>
            {bn
              ? 'প্রতিটি প্রিফেকচারের নিজস্ব স্বাদ। পছন্দের খাবার সেভ করুন, আর খাবারের স্থানগুলো হাবে দেখুন।'
              : 'Every prefecture tastes different. Save the dishes you want to hunt down, then browse the food places in the hub.'}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
            <a className="btn btn-sm" href={`${BASE}/explore/food`}>{bn ? 'খাবারের স্থান (১৩০)' : 'Food places (130)'}</a>
            <a className="btn btn-sm btn-ghost" href={`${BASE}/search?q=ramen`}>{bn ? 'রামেন খুঁজুন' : 'Search ramen'}</a>
          </div>
        </div>
      </section>
      <Foods lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
