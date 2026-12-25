'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import TravelMap from '@/components/TravelMap';
import Guide from '@/components/Guide';
import Planner from '@/components/Planner';
import Trains from '@/components/Trains';
// Lazy: the Knowledge Map is the heaviest home section (map + filters +
// place fetch), so split it out of the initial bundle and load it on demand.
const KnowledgeMap = dynamic(() => import('@/components/KnowledgeMap'), {
  ssr: false,
  loading: () => (
    <section className="section" id="knowledge-map" aria-busy="true">
      <div className="wrap"><div className="empty">Loading the Knowledge Map…</div></div>
    </section>
  ),
});
import HubSection from '@/components/HubSection';
import Foods from '@/components/Foods';
import Quiz from '@/components/Quiz';
import Shop from '@/components/Shop';
import AppSection from '@/components/AppSection';
import Diary from '@/components/Diary';
import Footer, { Sources } from '@/components/Footer';
import FloatingAssistant from '@/components/Assistant';
import { Reveal, type Lang } from '@/components/shared';

function Initiative({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  return (
    <div className="initiative">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow" style={{ color: '#ffd9a0' }}>{bn ? 'আমাদের উদ্যোগ' : 'Our initiative'}</p>
          <h2>{bn ? 'ম্যাপ জাপান: প্রতিটি প্রিফেকচার, মানচিত্রে।' : 'Map Japan: every prefecture, on the map.'}</h2>
          <p>
            {bn
              ? 'বেশিরভাগ ভ্রমণকারী জাপানের মাত্র কয়েকটি শহর দেখেন। আমাদের উদ্যোগ সহজ — ৪৭টি প্রিফেকচারের প্রতিটিকে মানচিত্রে, গল্পে আর স্বাদে তুলে ধরা, যাতে পরের যাত্রাটা হয় অদেখা পথে। আপনার ঘোরা প্রিফেকচার চিহ্নিত করুন, স্ট্যাম্প জমান, আর অন্যদেরও অদেখা জাপান আবিষ্কারে ডাকুন।'
              : 'Most visitors see only a handful of Japanese cities. Our initiative is simple — put all 47 prefectures on the map, in stories and in flavours, so the next journey goes somewhere unseen. Mark the prefectures you have visited, collect your stamps, and invite others to discover their own unseen Japan.'}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <a className="btn btn-light" href="#travel-map">{bn ? 'আপনার মানচিত্র শুরু করুন' : 'Start your map'}</a>
            <a className="btn" href="#guide" style={{ background: 'rgba(255,255,255,.16)', border: '1.5px solid rgba(255,255,255,.55)', boxShadow: 'none' }}>
              {bn ? '৪৭টি প্রিফেকচার দেখুন' : 'Explore the 47 prefectures'}
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function Page() {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <main>
      <Nav lang={lang} setLang={setLang} />
      <Hero lang={lang} />
      <Stats lang={lang} />
      <TravelMap lang={lang} />
      <Guide lang={lang} />
      <Planner lang={lang} />
      <Trains lang={lang} />
      <Initiative lang={lang} />
      <KnowledgeMap lang={lang} />
      <HubSection lang={lang} />
      <Foods lang={lang} />
      <Quiz lang={lang} />
      <Shop lang={lang} />
      <AppSection lang={lang} />
      <Diary lang={lang} />
      <Sources lang={lang} />
      <Footer lang={lang} />
      <FloatingAssistant lang={lang} />
    </main>
  );
}
