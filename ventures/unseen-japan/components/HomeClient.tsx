'use client';
import React, { useState } from 'react';
import Nav from './Nav';
import Hero from './Hero';
import Stats from './Stats';
import HubSection from './HubSection';
import Footer from './Footer';
import { BASE, Reveal, SectionHead, type Lang } from './shared';
import type { SiteImage } from '@/src/lib/images';
import type { ImageMap } from './images-client';

/**
 * Lean multipage home: hero, highlights and teaser cards only.
 * Every tool lives on its own page (nav buttons open dedicated pages):
 * /map /guide /plan /train /knowledge-map /hub /food /quiz
 * /map-bundles /diary /blog /famous /search /about /credits
 */

interface ToolCard {
  href: string;
  icon: string;
  title: string;
  titleBn: string;
  body: string;
  bodyBn: string;
}

const TOOLS: ToolCard[] = [
  { href: '/map', icon: '🗾', title: 'Travel Map', titleBn: 'ভ্রমণ মানচিত্র', body: 'Stamp the 47 prefectures you have visited and see the gaps.', bodyBn: 'ঘোরা ৪৭টি প্রিফেকচারে স্ট্যাম্প দিন, বাকিগুলো দেখুন।' },
  { href: '/guide', icon: '🧭', title: 'Prefecture Guide & Unseen Guide', titleBn: 'প্রিফেকচার গাইড ও আনসিন গাইড', body: 'All 47 prefectures, plus ask the guide for a route shaped around you.', bodyBn: '৪৭টি প্রিফেকচার, আর আপনার জন্য সাজানো পথ গাইডের কাছে চান।' },
  { href: '/plan', icon: '🗓️', title: 'Trip Planner', titleBn: 'ট্রিপ প্ল্যানার', body: 'Days, travellers and budget turned into a day-by-day plan.', bodyBn: 'দিন, ভ্রমণকারী আর বাজেট থেকে দিনভিত্তিক পরিকল্পনা।' },
  { href: '/train', icon: '🚄', title: 'Trains of Japan', titleBn: 'জাপানের ট্রেন', body: 'Shinkansen and scenic local lines, durations and fares.', bodyBn: 'শিনকানসেন ও সুন্দর লোকাল লাইন, সময় আর ভাড়া।' },
  { href: '/knowledge-map', icon: '📍', title: 'Knowledge Map', titleBn: 'জ্ঞান মানচিত্র', body: 'All 917 places as pins. Filter, save and build an itinerary.', bodyBn: '৯১৭টি স্থান পিন হিসেবে। ফিল্টার, সেভ আর ভ্রমণসূচি।' },
  { href: '/food', icon: '🍜', title: 'Famous Food', titleBn: 'বিখ্যাত খাবার', body: 'What each prefecture tastes like, saved to your food list.', bodyBn: 'প্রতিটি প্রিফেকচারের স্বাদ, আপনার খাবারের তালিকায় সেভ করুন।' },
  { href: '/quiz', icon: '🎌', title: 'Japan Quiz', titleBn: 'জাপান কুইজ', body: 'Play a round, learn from every answer, climb the leaderboard.', bodyBn: 'এক রাউন্ড খেলুন, প্রতিটি উত্তরে শিখুন, লিডারবোর্ডে উঠুন।' },
  { href: '/map-bundles', icon: '🖼️', title: 'Map Bundles', titleBn: 'ম্যাপ বান্ডল', body: 'Our illustrated Japan maps for your wall, region by region.', bodyBn: 'আমাদের আঁকা জাপানের মানচিত্র, অঞ্চল ধরে ধরে।' },
  { href: '/diary', icon: '✎', title: 'Travel Diary', titleBn: 'ভ্রমণ ডায়েরি', body: 'Stories from the road, and write your own diary entries.', bodyBn: 'পথের গল্প, আর নিজের ডায়েরি লিখুন।' },
];

function Tools({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          no="01"
          eyebrow={bn ? 'প্রতিটি টুলের নিজের পেজ' : 'Every tool has its own page'}
          title={bn ? 'কোথা থেকে শুরু করবেন?' : 'Where will you start?'}
          sub={bn
            ? 'নেভিগেশনের প্রতিটি বোতাম আলাদা পেজ খোলে — মানচিত্র, প্ল্যানার, ট্রেন, কুইজ সব নিজের জায়গায়।'
            : 'Each navigation button opens its own page — map, planner, trains and quiz all live in their own place.'}
        />
        <div className="grid grid-3">
          {TOOLS.map((tool, i) => (
            <Reveal key={tool.href} delay={(i % 3) * 70}>
              <a className="card" href={`${BASE}${tool.href}`} style={{ display: 'block', height: '100%' }}>
                <div className="card-body">
                  <span style={{ fontSize: '1.8rem' }} aria-hidden="true">{tool.icon}</span>
                  <h3 style={{ margin: '10px 0 6px', fontSize: '1.25rem' }}>{bn ? tool.titleBn : tool.title}</h3>
                  <p className="small muted">{bn ? tool.bodyBn : tool.body}</p>
                  <p className="small" style={{ marginTop: 14, fontWeight: 700, color: 'var(--vermilion-dark)' }}>
                    {bn ? 'পেজ খুলুন' : 'Open page'} →
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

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
              ? 'বেশিরভাগ ভ্রমণকারী জাপানের মাত্র কয়েকটি শহর দেখেন। আমাদের উদ্যোগ সহজ — ৪৭টি প্রিফেকচারের প্রতিটিকে মানচিত্রে, গল্পে আর স্বাদে তুলে ধরা, যাতে পরের যাত্রাটা হয় অদেখা পথে।'
              : 'Most visitors see only a handful of Japanese cities. Our initiative is simple — put all 47 prefectures on the map, in stories and in flavours, so the next journey goes somewhere unseen.'}
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
            <a className="btn btn-light" href={`${BASE}/map`}>{bn ? 'আপনার মানচিত্র শুরু করুন' : 'Start your map'}</a>
            <a className="btn" href={`${BASE}/guide`} style={{ background: 'rgba(255,255,255,.16)', border: '1.5px solid rgba(255,255,255,.55)', boxShadow: 'none' }}>
              {bn ? '৪৭টি প্রিফেকচার দেখুন' : 'Explore the 47 prefectures'}
            </a>
            <a className="btn" href={`${BASE}/famous`} style={{ background: 'rgba(255,255,255,.16)', border: '1.5px solid rgba(255,255,255,.55)', boxShadow: 'none' }}>
              {bn ? 'বিখ্যাত স্থান' : 'Famous places'}
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function HomeClient({ heroImage, hubImages }: { heroImage: SiteImage | null; hubImages: ImageMap }) {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <main>
      <Nav lang={lang} setLang={setLang} />
      <Hero lang={lang} showAssistant={false} image={heroImage} />
      <Stats lang={lang} />
      <Tools lang={lang} />
      <HubSection lang={lang} images={hubImages} />
      <Initiative lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
