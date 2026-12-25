'use client';
import React from 'react';
import { BASE, Reveal, SectionHead, type Lang } from './shared';
import SiteImage from './SiteImage';
import { firstKeyImage, useHubImages, type ImageMap } from './images-client';

/**
 * Home-page Knowledge Hub section, right after the Knowledge Map.
 * Links are BASE-aware so the section works standalone and integrated
 * under a subpath of the main site (e.g. /ventures/unseen-japan).
 */

interface HubCard {
  href: string;
  /** Manifest keys tried in order for the tile image. */
  imageKeys: string[];
  tag: string;
  tagBn: string;
  title: string;
  titleBn: string;
  body: string;
  bodyBn: string;
  cta: string;
  ctaBn: string;
}

const CARDS: HubCard[] = [
  {
    href: `${BASE}/hub`, imageKeys: ['hub:hub-index-hero'], tag: 'Start here', tagBn: 'এখান থেকে শুরু',
    title: 'Knowledge Hub', titleBn: 'জ্ঞান হাব',
    body: 'All 919 places in one hub — regions, prefectures, categories, seasons, station hubs and curated itineraries.',
    bodyBn: '৯১৯টি স্থান এক হাবে — অঞ্চল, প্রিফেকচার, ক্যাটাগরি, মৌসুম, স্টেশন হাব আর সাজানো ভ্রমণসূচি।',
    cta: 'Open the hub', ctaBn: 'হাব খুলুন',
  },
  {
    href: `${BASE}/knowledge-map`, imageKeys: ['hub:knowledge-map-hero', 'hub:hub-index-hero'], tag: 'Map', tagBn: 'মানচিত্র',
    title: 'Knowledge Map', titleBn: 'জ্ঞান মানচিত্র',
    body: 'Every place as a pin on one map. Filter by region, prefecture, category and season, then build your itinerary.',
    bodyBn: 'প্রতিটি স্থান এক মানচিত্রে পিন হিসেবে। অঞ্চল, প্রিফেকচার, ক্যাটাগরি ও মৌসুম দিয়ে ফিল্টার করে ভ্রমণসূচি বানান।',
    cta: 'Explore the map', ctaBn: 'মানচিত্র দেখুন',
  },
  {
    href: `${BASE}/explore/hidden`, imageKeys: ['hub:category-hidden-hero'], tag: 'Hidden', tagBn: 'গোপন',
    title: 'Hidden Japan', titleBn: 'গোপন জাপান',
    body: 'Quiet shrines, island villages and places most visitors never name — the unseen Japan this site is named for.',
    bodyBn: 'শান্ত মন্দির, দ্বীপের গ্রাম আর এমন স্থান যার নাম বেশিরভাগ পর্যটক জানেনই না — এই সাইটের নামের অদেখা জাপান।',
    cta: 'Find hidden places', ctaBn: 'গোপন স্থান খুঁজুন',
  },
  {
    href: `${BASE}/explore/food`, imageKeys: ['hub:category-food-hero'], tag: 'Food', tagBn: 'খাবার',
    title: 'Food Trail', titleBn: 'খাবারের পথ',
    body: 'Markets, sake districts, noodle streets and the dish each place is loved for — eat your way across the archipelago.',
    bodyBn: 'বাজার, সাকে জেলা, নুডলসের গলি আর প্রতিটি স্থানের প্রিয় খাবার — খেতে খেতে দ্বীপপুঞ্জ পাড়ি দিন।',
    cta: 'Taste the trail', ctaBn: 'স্বাদের পথে চলুন',
  },
  {
    href: `${BASE}/search`, imageKeys: ['hub:search-hero'], tag: 'Search', tagBn: 'খুঁজুন',
    title: 'Search 919 Places', titleBn: '৯১৯টি স্থান খুঁজুন',
    body: 'Search by name, Japanese name, prefecture, station or the food nearby — every result opens its full story.',
    bodyBn: 'নাম, জাপানি নাম, প্রিফেকচার, স্টেশন বা কাছের খাবার দিয়ে খুঁজুন — প্রতিটি ফলাফলে পুরো গল্প।',
    cta: 'Start searching', ctaBn: 'খোঁজা শুরু করুন',
  },
];

export default function HubSection({ lang, images: provided }: { lang: Lang; images?: ImageMap }) {
  const bn = lang === 'bn';
  const fetched = useHubImages(!provided);
  const images: ImageMap = provided ?? fetched;
  const stats: Array<[string, string]> = [
    ['919', bn ? 'টি স্থান, গল্পসহ' : 'places with stories'],
    ['47', bn ? 'টি প্রিফেকচার' : 'prefectures'],
    ['13', bn ? 'টি ক্যাটাগরি' : 'categories'],
    ['9', bn ? 'টি অঞ্চল' : 'regions'],
  ];
  return (
    <section className="section" id="knowledge-hub">
      <div className="wrap">
        <SectionHead
          no="✿"
          eyebrow={bn ? 'জ্ঞানভাণ্ডার · Knowledge Hub' : 'The knowledge base · জ্ঞান হাব'}
          title={bn ? 'জ্ঞান হাব' : 'Knowledge Hub'}
          sub={bn
            ? 'একটি হাব, পুরো জাপান — প্রতিটি স্থানের গল্প, গোপন টিপস, নিকটতম স্টেশন আর কাছের খাবার। আনসিন গাইডও এই জ্ঞানভাণ্ডার থেকেই উত্তর দেয়।'
            : 'One hub, the whole of Japan — every place with its story, hidden tip, nearest station and food nearby. Unseen Guide answers from this same knowledge base.'}
        />
        <Reveal>
          <div className="km-stats" role="group" aria-label={bn ? 'জ্ঞান হাবের সংখ্যা' : 'Knowledge Hub in numbers'}>
            {stats.map(([num, label]) => (
              <div key={label} className="km-stat">
                <b>{num}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="grid grid-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.href} delay={i * 70}>
              <a className="card" href={card.href} style={{ display: 'block', height: '100%' }}>
                <SiteImage
                  image={firstKeyImage(images, card.imageKeys)}
                  alt={bn ? card.titleBn : card.title}
                  lang={lang}
                  fallbackLabel={bn ? card.titleBn : card.title}
                />
                <div className="card-body">
                  <span className="tag">{bn ? card.tagBn : card.tag}</span>
                  <h3 style={{ margin: '12px 0 8px', fontSize: '1.3rem' }}>
                    {bn ? card.titleBn : card.title}
                  </h3>
                  <p className="small muted">{bn ? card.bodyBn : card.body}</p>
                  <p className="small" style={{ marginTop: 14, fontWeight: 700, color: 'var(--vermilion-dark)' }}>
                    {bn ? card.ctaBn : card.cta} →
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
          <Reveal delay={CARDS.length * 70}>
            <a
              className="card"
              href={`${BASE}/guide`}
              style={{
                display: 'block',
                height: '100%',
                background: 'linear-gradient(150deg, var(--indigo-deep), var(--indigo-soft))',
                border: 'none',
              }}
            >
              <div className="card-body">
                <span className="tag" style={{ background: 'rgba(255,255,255,.16)', color: '#ffd9a0' }}>
                  {bn ? 'আনসিন গাইড' : 'Unseen Guide'}
                </span>
                <h3 style={{ margin: '12px 0 8px', fontSize: '1.3rem', color: '#fff' }}>
                  {bn ? 'গাইডকে জিজ্ঞেস করুন' : 'Ask Unseen Guide'}
                </h3>
                <p className="small" style={{ color: '#c3cdea' }}>
                  {bn
                    ? '“কিয়োটোতে কী খাব?” — গাইড জ্ঞানভাণ্ডারের স্থানগুলো লিংকসহ সাজিয়ে দেয়।'
                    : '“What should I eat in Kyoto?” — the guide answers with linked places from the knowledge base.'}
                </p>
                <p className="small" style={{ marginTop: 14, fontWeight: 700, color: '#ffd9a0' }}>
                  {bn ? 'গাইড পেজ খুলুন' : 'Open the guide page'} →
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
