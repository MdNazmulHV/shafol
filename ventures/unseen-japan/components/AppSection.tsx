'use client';
import OptimizedImage from './OptimizedImage';
import React, { useEffect, useState } from 'react';
import { SectionHead, Reveal, type Lang } from './shared';
import { heroPhoto } from './Hero';
import { homeHeroFromMap, useHubImages } from './images-client';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function AppSection({ lang }: { lang: Lang }) {
  const bn = lang === 'bn';
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const hero = heroPhoto();
  const wired = homeHeroFromMap(useHubImages());

  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setDeferred(e as BeforeInstallPromptEvent); };
    const onInstalled = () => { setInstalled(true); setDeferred(null); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === 'accepted') setInstalled(true);
    setDeferred(null);
  };

  return (
    <section className="section section-alt" id="app">
      <div className="wrap">
        <div className="app-layout">
          <Reveal>
            <SectionHead no="✿" eyebrow={bn ? 'পকেটে জাপান' : 'Japan in your pocket'}
              title={bn ? 'হোম স্ক্রিনে যোগ করুন' : 'Add Unseen Japan to your home screen'}
              sub={bn ? 'কোনো অ্যাপ স্টোর লাগবে না — এই ওয়েবসাইটটিই আপনার ফোনে অ্যাপের মতো বসে যাবে, মানচিত্র আর প্ল্যানার এক ট্যাপ দূরে।'
                      : 'No app store needed — this site installs like an app, keeping your map, planner and stamps one tap away.'} />
            {installed ? (
              <p className="notice">✓ {bn ? 'ইনস্টল হয়ে গেছে — হোম স্ক্রিন থেকে খুলুন।' : 'Installed — open it from your home screen.'}</p>
            ) : deferred ? (
              <button type="button" className="btn" onClick={() => void install()}>
                📲 {bn ? 'অ্যাপ ইনস্টল করুন' : 'Install the app'}
              </button>
            ) : (
              <ol className="step-list">
                <li><b className="num">1</b><b>{bn ? 'ব্রাউজার মেনু খুলুন' : 'Open your browser menu'}</b><br />
                  <span className="muted small">{bn ? 'Chrome-এ ⋮, Safari-তে শেয়ার বোতাম।' : 'The ⋮ menu in Chrome, or the Share button in Safari.'}</span></li>
                <li><b className="num">2</b><b>{bn ? '“হোম স্ক্রিনে যোগ করুন” বেছে নিন' : 'Choose “Add to Home Screen”'}</b><br />
                  <span className="muted small">{bn ? 'কিছু ব্রাউজারে “অ্যাপ ইনস্টল করুন” লেখা থাকে।' : 'Some browsers call it “Install app”.'}</span></li>
                <li><b className="num">3</b><b>{bn ? 'নতুন আইকন থেকে খুলুন' : 'Open from the new icon'}</b><br />
                  <span className="muted small">{bn ? 'পূর্ণ স্ক্রিনে, ঠিক অ্যাপের মতো।' : 'Full screen, just like an app.'}</span></li>
              </ol>
            )}
          </Reveal>
          <Reveal delay={120}>
            <div className="phone" aria-hidden="true">
              <div className="phone-screen">
                <div className="phone-notch" />
                <OptimizedImage src={wired ? (wired.src.startsWith('/') ? wired.src : wired.url) : hero.url} alt="" width={640} height={480} sizes="320px" />
                <div className="phone-body">
                  <span className="tag">✿ Unseen Japan</span>
                  <h4 style={{ margin: '10px 0 4px', fontSize: '1.25rem' }}>{bn ? 'আপনার জাপান, আপনার মানচিত্র' : 'Your Japan, your map'}</h4>
                  <p className="small muted">47 {bn ? 'প্রিফেকচার' : 'prefectures'} · {bn ? 'প্ল্যানার' : 'planner'} · {bn ? 'কুইজ' : 'quiz'}</p>
                  <div className="progress-track" style={{ marginTop: 14 }}>
                    <div className="progress-fill" style={{ width: '38%' }} />
                  </div>
                  <p className="small muted" style={{ marginTop: 8 }}>18 / 47 · 38%</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
